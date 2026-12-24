// Atajo para buscar un elemento por su id
function buscar(id) {
  return document.getElementById(id);
}

// 66200 -> $66.200
function plata(numero) {
  return "$" + Math.round(numero).toLocaleString("es-AR");
}

// Arma un link de WhatsApp con el mensaje ya escrito
function linkWhatsapp(mensaje) {
  return "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(mensaje);
}

// ---------- LINKS ----------
buscar("link-whatsapp").href = linkWhatsapp("¡Hola Anto! Vengo de tu página y quiero hacerte una consulta 😊");
buscar("link-sumate").href = linkWhatsapp("¡Hola Anto! Quiero saber cómo sumarme como consultora Natura y Avon");
buscar("link-tienda").href = LINK_TIENDA;
buscar("link-tienda-pago").href = LINK_TIENDA;
buscar("link-pago").href = linkWhatsapp("¡Hola Anto! Quiero pagar con link de Natura Pay. ¿Me lo pasás?");
buscar("link-natura").href = LINK_NATURA;
buscar("link-avon").href = LINK_AVON;
buscar("link-casa").href = LINK_CASA;
buscar("link-instagram").href = LINK_INSTAGRAM;
buscar("ciclo").textContent = CICLO;

for (const lugar of document.querySelectorAll(".texto-cuotas")) {
  lugar.textContent = CUOTAS;
}

// ---------- AVISO ----------
const finDelAviso = new Date(AVISO.hasta + "T23:59:59");
if (new Date() <= finDelAviso) {
  buscar("aviso").textContent = AVISO.texto + " →";
  buscar("aviso").href = AVISO.link;
  buscar("aviso").hidden = false;
}

// ---------- FIN DEL CICLO ----------
if (CICLO_HASTA && new Date() > new Date(CICLO_HASTA + "T23:59:59")) {
  buscar("ciclo-vencido").hidden = false;
}

// ---------- PEDIDO ----------
// El pedido guarda la cantidad de cada producto. Ejemplo: { kaiak: 2, luna: 1 }
// Queda guardado en el celular del cliente, así no lo pierde si cierra la página
const CLAVE = "pedido " + CICLO;
let pedido = {};
try {
  pedido = JSON.parse(localStorage.getItem(CLAVE)) || {};
} catch (error) {
  pedido = {};
}

function guardarPedido() {
  try {
    localStorage.setItem(CLAVE, JSON.stringify(pedido));
  } catch (error) {
    // Si el navegador no deja guardar, la página funciona igual
  }
}

// Cuánto sale un producto según la cantidad y su promo
function subtotal(producto, cantidad) {
  if (producto.dosPorUno) {
    return producto.precio * Math.ceil(cantidad / 2);
  }
  if (producto.precioDesde2 && cantidad >= 2) {
    return producto.precioDesde2 * cantidad;
  }
  return producto.precio * cantidad;
}

function cambiarCantidad(img, cuanto) {
  const cantidad = (pedido[img] || 0) + cuanto;
  if (cantidad > 0) {
    pedido[img] = cantidad;
  } else {
    delete pedido[img];
  }
  guardarPedido();
  mostrarProductos();
  mostrarPedido();
}

function mostrarPedido() {
  const elegidos = PRODUCTOS.filter(p => pedido[p.img]);
  buscar("pedido").hidden = elegidos.length === 0;

  let total = 0;
  let unidades = 0;
  let mensaje = "¡Hola Anto! Quiero hacer este pedido (" + CICLO + "):\n";

  for (const p of elegidos) {
    const cantidad = pedido[p.img];
    total += subtotal(p, cantidad);
    unidades += cantidad;
    mensaje += "• " + cantidad + " x " + p.nombre + " (" + p.marca + "): " + plata(subtotal(p, cantidad)) + "\n";
    if (p.aclarar) {
      mensaje += "   (" + p.aclarar + ": ____ )\n";
    }
  }
  mensaje += "Total: " + plata(total) + "\nQuiero pagar con: ____\n¿Tenés stock?";

  buscar("pedido-texto").textContent = unidades + (unidades === 1 ? " producto" : " productos") + " · " + plata(total);
  buscar("pedido-enviar").href = linkWhatsapp(mensaje);
}

// ---------- FILTROS ----------
let filtro = "todos";
const categorias = new Set(PRODUCTOS.map(p => p.categoria)); // Set saca los repetidos
const FILTROS = ["todos", "Natura", "Avon", ...categorias];

function mostrarFiltros() {
  buscar("filtros").innerHTML = FILTROS.map(f =>
    `<button data-filtro="${f}" aria-pressed="${f === filtro}">${f}</button>`
  ).join("");
}

// ---------- PRODUCTOS ----------
// Cartelito de la foto. Ejemplo: antes 48000 y ahora 33600 -> "30% off"
function etiqueta(p) {
  if (p.etiqueta) return p.etiqueta;
  if (p.dosPorUno) return "2x1";
  if (p.antes) return Math.round((1 - p.precio / p.antes) * 100) + "% off";
  return "";
}

function promo(p) {
  const cantidad = pedido[p.img] || 0;
  if (p.dosPorUno && cantidad % 2 === 1) return "¡sumá otro, va gratis!";
  if (p.dosPorUno) return "2x1: te quedan a " + plata(p.precio / 2) + " c/u";
  if (p.precioDesde2) return "2 o más: " + plata(p.precioDesde2) + " c/u";
  return "";
}

function botonera(p) {
  const cantidad = pedido[p.img];
  if (!cantidad) {
    return `<button class="boton naranja" data-sumar="${p.img}" aria-label="lo quiero: ${p.nombre}">lo quiero</button>`;
  }
  return `<div class="cantidad">
    <button data-restar="${p.img}" aria-label="quitar uno: ${p.nombre}">−</button>
    <b>${cantidad}</b>
    <button data-sumar="${p.img}" aria-label="agregar uno: ${p.nombre}">+</button>
  </div>`;
}

function mostrarProductos() {
  const lista = PRODUCTOS.filter(p => filtro === "todos" || p.marca === filtro || p.categoria === filtro);

  buscar("grilla").innerHTML = lista.map(p => `
    <article>
      <div class="foto">
        <img src="img/${p.img}.jpg" alt="${p.nombre}" width="600" height="600">
        ${etiqueta(p) ? `<span>${etiqueta(p)}</span>` : ""}
      </div>
      <small class="${p.marca}">${p.marca}</small>
      <h3>${p.nombre}</h3>
      <p class="gris">${p.detalle}</p>
      <p class="precio">
        ${p.antes ? `<s>${plata(p.antes)}</s>` : ""}
        <b>${plata(p.precio)}</b>
        <em>${promo(p)}</em>
      </p>
      ${botonera(p)}
    </article>`).join("");
}

// ---------- CLICS ----------
buscar("filtros").addEventListener("click", evento => {
  const boton = evento.target.closest("button");
  if (!boton) return;
  filtro = boton.dataset.filtro;
  mostrarFiltros();
  mostrarProductos();
});

buscar("grilla").addEventListener("click", evento => {
  const boton = evento.target.closest("button");
  if (!boton) return;
  if (boton.dataset.sumar) cambiarCantidad(boton.dataset.sumar, 1);
  if (boton.dataset.restar) cambiarCantidad(boton.dataset.restar, -1);
});

// ---------- ARRANQUE ----------
mostrarFiltros();
mostrarProductos();
mostrarPedido();
