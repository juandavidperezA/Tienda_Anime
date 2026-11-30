import {CONFIG} from './config.js';
import {api,session} from './api.js';

const admin=session.isAdmin();
const state={categories:[],products:[],orders:[]}, cart=new Map();
if(!session.get()) location.replace('index.html?expired=1');
window.addEventListener('session-expired',()=>location.replace('index.html?expired=1'));
const view=document.querySelector('#view'), notice=document.querySelector('#notice');
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money=v=>new Intl.NumberFormat(CONFIG.locale,{style:'currency',currency:CONFIG.currency}).format(v);
const msg=t=>notice.textContent=t;
const routes=['Inicio','Catálogo','Categorías','Carrito','Pedidos'];
let route=routes[0];
document.querySelector('#mode').textContent=admin?'ADMINISTRADOR':'CLIENTE';
document.querySelector('aside').insertAdjacentHTML('beforeend','<button id="logout" class="secondary">Cerrar sesión</button>');
document.querySelector('#logout').addEventListener('click',()=>{session.clear();location.assign('index.html');});
msg('Cargando datos del servidor...');
function table(headers,rows){return `<div class="table-wrap"><table><thead><tr>${headers.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.join('')}</tbody></table></div>`}
function render(){document.querySelector('#heading').textContent=route;document.querySelector('#nav').innerHTML=routes.map(r=>`<button data-route="${r}" class="${r===route?'active':''}">${r}${r==='Carrito'?` (${cart.size})`:''}</button>`).join('');
    if(route==='Inicio'){view.innerHTML=`<div class="hero"><div><small>BIENVENIDO A TU UNIVERSO</small><h2>Tu pasión, <em>sin límites.</em></h2><p>Descubre figuras y coleccionables.</p><button data-route="Catálogo">Explorar catálogo →</button></div><img src="img/login_img.png" alt="Mascota"></div><div class="grid">${[['Productos',state.products.length],['Categorías',state.categories.length],['Pedidos',state.orders.length],['Total de pedidos',money(state.orders.reduce((s,o)=>s+o.total,0))]].map(([k,v])=>`<div class="stat">${k}<strong>${v}</strong></div>`).join('')}</div>`;}
    if(route==='Catálogo'){view.innerHTML=`<div class="toolbar"><input id="search" placeholder="Buscar producto"><select id="filter"><option value="">Todas las categorías</option>${state.categories.map(c=>`<option value="${c.id}">${esc(c.nombre)}</option>`).join('')}</select></div>${admin?`<form id="product" class="panel"><h2>Nuevo producto</h2><div class="form-grid"><label>Nombre<input name="nombre" maxlength="150" required></label><label>Precio<input name="precio" type="number" min="0.01" step="0.01" required></label><label>Stock<input name="cantidad" type="number" min="0" step="1" required></label><label>Categoría<select name="categoriaId" required>${state.categories.map(c=>`<option value="${c.id}">${esc(c.nombre)}</option>`).join('')}</select></label></div><button>Crear producto</button></form>`:''}<div class="grid" id="products"></div>`;products();}
    if(route==='Categorías'){view.innerHTML=`${admin?'<form id="category" class="panel"><h2>Nueva categoría</h2><label>Nombre<input name="nombre" maxlength="100" required></label><button>Crear categoría</button></form>':''}<div class="panel"><button class="secondary" data-refresh>Actualizar</button>${table(['ID','Nombre'],state.categories.map(c=>`<tr><td>${esc(c.id)}</td><td>${esc(c.nombre)}</td></tr>`))}</div>`;}
    if(route==='Carrito'){const lines=[...cart].map(([id,q])=>[state.products.find(p=>p.id===id),q]);view.innerHTML=`<div class="panel">${lines.length?table(['Producto','Cantidad','Importe',''],lines.map(([p,q])=>`<tr><td>${esc(p.nombre)}</td><td><input aria-label="Cantidad" data-quantity="${p.id}" type="number" min="1" max="${p.cantidad}" value="${q}"></td><td>${money(p.precio*q)}</td><td><button class="secondary" data-remove="${p.id}">Quitar</button></td></tr>`)):'<p>Tu carrito está vacío.</p>'}<div class="total">Total estimado: ${money(lines.reduce((s,[p,q])=>s+p.precio*q,0))}</div><form id="order"><button ${lines.length?'':'disabled'}>Confirmar pedido</button></form></div>`;}
    if(route==='Pedidos'){view.innerHTML=`<div class="panel">${table(['ID','Cliente','Fecha','Estado','Total'],state.orders.map(o=>`<tr><td>#${o.id}</td><td>${esc(o.usuarioId)}</td><td>${esc(o.fecha)}</td><td>${esc(o.estado)}</td><td>${money(o.total)}</td></tr>`))}${state.orders.length?'':'<p>No hay pedidos registrados.</p>'}</div>${state.orders.map(o=>`<div class="panel"><h3>Pedido #${esc(o.id)}</h3><p>Subtotal: ${money(o.subtotal)} · Descuento: ${Number(o.descuento)*100}% · Total: ${money(o.total)}</p>${table(['Producto','Cantidad','Importe'],o.detalles.map(d=>`<tr><td>${esc(d.productosNombre)}</td><td>${d.cantidad}</td><td>${money(d.importe)}</td></tr>`))}</div>`).join('')}`;}}
function products(){const search=document.querySelector('#search').value.toLowerCase(), filter=document.querySelector('#filter').value;document.querySelector('#products').innerHTML=state.products.filter(p=>p.nombre.toLowerCase().includes(search)&&(!filter||String(p.categoriaId)===filter)).map(p=>`<article class="product"><div class="art">${({1:'⚔️',2:'🧸',3:'🎮'})[p.categoriaId]||'📦'}</div><small>${esc(p.nombreCategoria)}</small><h3>${esc(p.nombre)}</h3><p>Stock: ${p.cantidad}</p><strong>${money(p.precio)}</strong><button data-add="${p.id}" ${p.cantidad?'':'disabled'}>Agregar al carrito</button></article>`).join('')||'<p>No hay productos.</p>';}

let busy=false;
async function refresh(){
    const results=await Promise.allSettled([api.categories.list(),api.products.list(),admin?api.orders.list():api.orders.mine()]);
    const names=['categories','products','orders'], errors=[];
    results.forEach((result,i)=>{
        if(result.status==='fulfilled') state[names[i]]=result.value;
        else errors.push(result.reason.message);
    });
    for(const [id,q] of cart){
        const p=state.products.find(p=>p.id===id);
        if(!p||p.cantidad<=0) cart.delete(id);
        else if(q>p.cantidad) cart.set(id,p.cantidad);
    }
    render();
    if(errors.length) throw Error([...new Set(errors)].join(' '));
}
async function reload(){
    if(busy)return;
    busy=true;
    try{await refresh();msg('Datos actualizados desde Spring Boot.');}
    catch(error){msg(error.message);}
    finally{busy=false;}
}
document.addEventListener('click',event=>{
    const button=event.target.closest('button');
    if(!button)return;
    if(busy && (button.dataset.route||button.dataset.add||button.dataset.remove)){msg('Espera a que termine la operación.');return;}
    if(button.dataset.route){route=button.dataset.route;render();}
    if(button.dataset.add){
        const id=Number(button.dataset.add),p=state.products.find(p=>p.id===id),quantity=cart.get(id)||0;
        if(!p||quantity>=p.cantidad){msg('No hay más existencias disponibles.');return;}
        cart.set(id,quantity+1);render();msg('Producto agregado al carrito.');
    }
    if(button.dataset.remove){cart.delete(Number(button.dataset.remove));render();}
    if(button.hasAttribute('data-refresh'))reload();
});
document.addEventListener('input',event=>{if(event.target.id==='search')products();});
document.addEventListener('change',event=>{
    if(event.target.id==='filter')products();
    if(event.target.dataset.quantity){
        const id=Number(event.target.dataset.quantity),quantity=Number(event.target.value),p=state.products.find(p=>p.id===id);
        if(busy){render();return;}
        if(p&&Number.isSafeInteger(quantity)&&quantity>=1&&quantity<=p.cantidad)cart.set(id,quantity);
        else msg('Cantidad inválida o superior a las existencias.');
        render();
    }
});
document.addEventListener('submit',async event=>{
    const form=event.target;
    if(!['category','product','order'].includes(form.id))return;
    event.preventDefault();
    if(busy||!form.reportValidity())return;
    busy=true;
    const button=form.querySelector('button'),data=Object.fromEntries(new FormData(form));
    button.disabled=true;
    let saved=false,success='';
    try{
        if(form.id==='category'){
            if(!admin)throw Error('Solo un administrador puede crear categorías.');
            const nombre=data.nombre.trim();
            if(!nombre)throw Error('Escribe un nombre.');
            await api.categories.create(nombre);success='Categoría guardada.';
        }
        if(form.id==='product'){
            if(!admin)throw Error('Solo un administrador puede crear productos.');
            const body={nombre:data.nombre.trim(),precio:Number(data.precio),cantidad:Number(data.cantidad),categoriaId:Number(data.categoriaId)};
            if(!body.nombre||!Number.isFinite(body.precio)||body.precio<=0||!Number.isSafeInteger(body.cantidad)||body.cantidad<0||!Number.isSafeInteger(body.categoriaId)||body.categoriaId<=0)throw Error('Revisa los datos del producto.');
            await api.products.create(body);success='Producto guardado.';
        }
        if(form.id==='order'){
            if(!cart.size)throw Error('El carrito está vacío.');
            const detalles=[...cart].map(([productoId,cantidad])=>({productoId,cantidad}));
            const order=await api.orders.create(detalles);
            cart.clear();route='Pedidos';
            success='Pedido #'+order.id+' guardado. Total: '+money(order.total);
        }
        saved=true;form.reset();
        try{await refresh();msg(success);}
        catch(error){msg(success+' No se pudo actualizar toda la vista: '+error.message);}
    }catch(error){
        msg(error.message);
    }finally{
        busy=false;button.disabled=false;
        if(saved)render();
    }
});
render();
if(session.get())reload();

