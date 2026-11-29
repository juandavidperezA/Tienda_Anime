import { CONFIG } from './config.js';
async function request(path, method='GET', body) {
  const response = await fetch(CONFIG.apiBaseUrl + path, {method, headers:{Accept:'application/json', ...(body ? {'Content-Type':'application/json'} : {})}, ...(body ? {body:JSON.stringify(body)} : {})});
  const data = await response.json().catch(()=>null);
  if (!response.ok) throw new Error(data?.detail || `Error HTTP ${response.status}`);
  return data;
}
// Solo rutas comprobadas en la rama brayan.
export const api = { categories: {list:()=>request('/api/categorias'), get:id=>request('/api/categorias/'+encodeURIComponent(id)), create:nombre=>request('/api/categorias','POST',{nombre})} };
