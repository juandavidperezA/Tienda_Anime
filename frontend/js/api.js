import { CONFIG } from './config.js';

const KEY = 'tienda-anime-session';
export const session = {
  clear() { sessionStorage.removeItem(KEY); },
  get() {
    try {
      const value = JSON.parse(sessionStorage.getItem(KEY));
      if (!value || value.expiresAt <= Date.now()) { this.clear(); return null; }
      return value;
    } catch { this.clear(); return null; }
  },
  save(response) {
    if (!response.accessToken || !(response.expiresIn > 0)) throw Error('Respuesta de autenticación inválida.');
    // El rol solo adapta la interfaz. El backend verifica la firma y los permisos.
    const part = response.accessToken.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
    const claims = JSON.parse(atob(part));
    const value = {
      accessToken: response.accessToken,
      expiresAt: Math.min(Date.now() + response.expiresIn * 1000, claims.exp * 1000),
      roles: Array.isArray(claims.roles) ? claims.roles : []
    };
    sessionStorage.setItem(KEY, JSON.stringify(value));
    return value;
  },
  isAdmin() { return this.get()?.roles.includes('ADMIN') || false; }
};

export class ApiError extends Error {
  constructor(message, status) { super(message); this.status = status; }
}

async function request(path, method = 'GET', body, authenticated = true) {
  const current = session.get();
  if (authenticated && !current) {
    window.dispatchEvent(new Event('session-expired'));
    throw new ApiError('Inicia sesión para continuar.', 401);
  }
  let response;
  try {
    response = await fetch(CONFIG.apiBaseUrl.replace(/\/$/, '') + path, {
      method,
      headers: {
        Accept: 'application/json',
        ...(body !== undefined ? {'Content-Type': 'application/json'} : {}),
        ...(authenticated ? {Authorization: 'Bearer ' + current.accessToken} : {})
      },
      ...(body !== undefined ? {body: JSON.stringify(body)} : {})
    });
  } catch {
    throw new ApiError('No se pudo conectar con el backend. Comprueba que esté iniciado y que permita el origen del frontend en CORS.', 0);
  }
  const data = await response.json().catch(() => null);
  if (!response.ok) {
    if (response.status === 401 && authenticated) {
      session.clear();
      window.dispatchEvent(new Event('session-expired'));
    }
    const fallback = response.status === 403 ? 'Tu cuenta no tiene permiso para realizar esta acción.'
        : response.status === 401 ? 'Correo o contraseña incorrectos, o sesión vencida.'
            : 'Error HTTP ' + response.status;
    throw new ApiError(data?.detail || data?.message || fallback, response.status);
  }
  return data;
}

const idPath = id => encodeURIComponent(id);
export const api = {
  auth: {
    login: body => request('/api/auth/login', 'POST', body, false),
    register: body => request('/api/auth/registrarse', 'POST', body, false)
  },
  categories: {
    list: () => request('/api/categorias'),
    get: id => request('/api/categorias/' + idPath(id)),
    create: nombre => request('/api/categorias', 'POST', {nombre})
  },
  products: {
    list: () => request('/api/productos'),
    get: id => request('/api/productos/' + idPath(id)),
    create: body => request('/api/productos', 'POST', body)
  },
  orders: {
    list: () => request('/api/pedidos'),
    mine: () => request('/api/pedidos/misPedidos'),
    get: id => request('/api/pedidos/' + idPath(id)),
    create: detalles => request('/api/pedidos', 'POST', {detalles})
  }
};

