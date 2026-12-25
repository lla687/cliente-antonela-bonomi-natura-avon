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

buscar("detalle-cuotas").textContent = "3 cuotas en compras desde " + plata(TRES_CUOTAS_DESDE) + " y 2 cuotas en montos menores.";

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

// ---------- PRODUCTOS ----------
// Cada producto lleva un id. Los de stock empiezan con "stock-", así el mismo
// perfume puede estar en las dos listas sin mezclarse
let enStock = [];
let TODOS = [];
for (const p of PRODUCTOS) p.id = p.img;

// Pone en la página la lista de entrega inmediata
function usarStock(lista) {
  enStock = lista.filter(p => p.unidades > 0);
  for (const p of enStock) p.id = "stock-" + p.img;
  TODOS = [...enStock, ...PRODUCTOS];

  // Si se agotó la categoría que estaba mirando, vuelve a "todos"
  if (!enStock.some(p => p.categoria === filtroStock)) filtroStock = "todos";

  mostrarFiltros();
  mostrarProductos();
  mostrarPedido();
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

// Si el cliente guardó más unidades de las que quedan, se ajusta
function ajustarPedido() {
  for (const p of enStock) {
    if (pedido[p.id] > p.unidades) pedido[p.id] = p.unidades;
  }
  guardarPedido();
}

function cambiarCantidad(id, cuanto) {
  const producto = TODOS.find(p => p.id === id);
  const cantidad = (pedido[id] || 0) + cuanto;
  if (producto.unidades && cantidad > producto.unidades) return; // no quedan más

  if (cantidad > 0) {
    pedido[id] = cantidad;
  } else {
    delete pedido[id];
  }
  guardarPedido();
  mostrarProductos();
  mostrarPedido();
}

function mostrarPedido() {
  const elegidos = TODOS.filter(p => pedido[p.id]);
  buscar("pedido").hidden = elegidos.length === 0;

  let total = 0;
  let mensaje = "¡Hola Anto! Quiero hacer este pedido (" + CICLO + "):\n";
  let grupo = "";

  for (const p of elegidos) {
    const cantidad = pedido[p.id];
    // Si hay stock cargado, separa el mensaje en dos partes
    const suGrupo = p.unidades ? "Entrega inmediata" : "Por encargo";
    if (enStock.length > 0 && suGrupo !== grupo) {
      mensaje += "\n" + suGrupo + ":\n";
      grupo = suGrupo;
    }
    total += subtotal(p, cantidad);
    mensaje += "• " + cantidad + " x " + p.nombre + " (" + p.marca + "): " + plata(subtotal(p, cantidad)) + "\n";
    if (p.aclarar) {
      mensaje += "   (" + p.aclarar + ": ____ )\n";
    }
  }
  mensaje += "\nTotal: " + plata(total) + "\nQuiero pagar con: ____\n¿Tenés stock?";

  buscar("pedido-texto").textContent = "Total " + plata(total);
  buscar("pedido-enviar").href = linkWhatsapp(mensaje);

  // Muestra las cuotas según el total. Ejemplo: 2 x $33.100 sin interés
  const cuotas = total >= TRES_CUOTAS_DESDE ? 3 : 2;
  buscar("pedido-cuotas").textContent = cuotas + " x " + plata(total / cuotas) + " sin interés";
}

// ---------- FILTROS ----------
let filtro = "todos";
let filtroStock = "todos";
const categorias = new Set(PRODUCTOS.map(p => p.categoria)); // Set saca los repetidos
const FILTROS = ["todos", "Natura", "Avon", ...categorias];

function botonesFiltro(lista, elegido) {
  return lista.map(f =>
    `<button data-filtro="${f}" aria-pressed="${f === elegido}">${f}</button>`
  ).join("");
}

function mostrarFiltros() {
  const FILTROS_STOCK = ["todos", ...new Set(enStock.map(p => p.categoria))];
  buscar("filtros").innerHTML = botonesFiltro(FILTROS, filtro);
  buscar("filtros-stock").innerHTML = botonesFiltro(FILTROS_STOCK, filtroStock);
}

// ---------- TARJETAS ----------
// Cartelito de la foto. Ejemplo: antes 48000 y ahora 33600 -> "30% off"
function etiqueta(p) {
  if (p.etiqueta) return p.etiqueta;
  if (p.dosPorUno) return "2x1";
  if (p.antes) return Math.round((1 - p.precio / p.antes) * 100) + "% off";
  return "";
}

function promo(p) {
  const cantidad = pedido[p.id] || 0;
  if (p.unidades === 1) return "¡última unidad!";
  if (p.unidades) return "quedan " + p.unidades;
  if (p.dosPorUno && cantidad % 2 === 1) return "¡sumá otro, va gratis!";
  if (p.dosPorUno) return "2x1: te quedan a " + plata(p.precio / 2) + " c/u";
  if (p.precioDesde2) return "2 o más: " + plata(p.precioDesde2) + " c/u";
  return "";
}

function botonera(p) {
  const cantidad = pedido[p.id];
  if (!cantidad) {
    return `<button class="boton naranja" data-sumar="${p.id}" aria-label="lo quiero: ${p.nombre}">lo quiero</button>`;
  }
  return `<div class="cantidad">
    <button data-restar="${p.id}" aria-label="quitar uno: ${p.nombre}">−</button>
    <b>${cantidad}</b>
    <button data-sumar="${p.id}" aria-label="agregar uno: ${p.nombre}" ${cantidad === p.unidades ? "disabled" : ""}>+</button>
  </div>`;
}

function tarjeta(p) {
  return `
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
    </article>`;
}

let verTodo = false; // cambia a true al tocar "ver todo"

function mostrarProductos() {
  const lista = PRODUCTOS.filter(p => filtro === "todos" || p.marca === filtro || p.categoria === filtro);
  buscar("grilla").innerHTML = lista.map(tarjeta).join("");

  // En "todos" se ven 6 hasta que tocan "ver todo". En una categoría se ve completa
  const listaStock = enStock.filter(p => filtroStock === "todos" || p.categoria === filtroStock);
  const cortar = filtroStock === "todos" && !verTodo;
  const visibles = cortar ? listaStock.slice(0, 6) : listaStock;
  buscar("grilla-stock").innerHTML = visibles.map(tarjeta).join("");
  buscar("ver-todo").hidden = visibles.length === listaStock.length;
  buscar("ver-todo").textContent = "ver todo lo que tengo (" + enStock.length + ")";
  buscar("stock").hidden = enStock.length === 0;
  buscar("por-encargo").hidden = enStock.length === 0;
}

// ---------- CLICS ----------
buscar("filtros").addEventListener("click", evento => {
  const boton = evento.target.closest("button");
  if (!boton) return;
  filtro = boton.dataset.filtro;
  mostrarFiltros();
  mostrarProductos();
});

buscar("filtros-stock").addEventListener("click", evento => {
  const boton = evento.target.closest("button");
  if (!boton) return;
  filtroStock = boton.dataset.filtro;
  mostrarFiltros();
  mostrarProductos();
});

function clicEnTarjeta(evento) {
  const boton = evento.target.closest("button");
  if (!boton) return;
  if (boton.dataset.sumar) cambiarCantidad(boton.dataset.sumar, 1);
  if (boton.dataset.restar) cambiarCantidad(boton.dataset.restar, -1);
}
buscar("grilla").addEventListener("click", clicEnTarjeta);
buscar("grilla-stock").addEventListener("click", clicEnTarjeta);
buscar("ver-todo").addEventListener("click", () => {
  verTodo = true;
  mostrarProductos();
});

// ---------- STOCK DE LA PLANILLA ----------
// "$40.000" -> 40000
function numero(texto) {
  return Number(texto.split(",")[0].replace(/\D/g, ""));
}

// Separa un renglón por comas, sin cortar los textos entre comillas
function separar(renglon) {
  const celdas = renglon.split(/,(?=(?:[^"]*"[^"]*")*[^"]*$)/);
  return celdas.map(c => c.replace(/^"|"$/g, "").replaceAll('""', '"'));
}

// Convierte el texto de la planilla en una lista igual a STOCK
function leerPlanilla(texto) {
  const renglones = texto.split(/\r?\n/).map(separar);
  const titulos = renglones.shift(); // el primer renglón: nombre, detalle, marca...
  const lista = [];

  for (const celdas of renglones) {
    const p = {};
    titulos.forEach((titulo, i) => p[titulo] = celdas[i] || "");
    if (!p.nombre || !p.img) continue; // renglón vacío o producto sin foto
    p.precio = numero(p.precio);
    p.antes = numero(p.antes);
    p.unidades = numero(p.unidades);
    lista.push(p);
  }
  return lista;
}

async function traerStock() {
  try {
    const respuesta = await fetch(LINK_STOCK);
    const lista = leerPlanilla(await respuesta.text());
    if (respuesta.ok && lista.length > 0) usarStock(lista);
  } catch (error) {
    // Si la planilla no responde, queda la lista de respaldo
  }
  ajustarPedido();
  mostrarProductos();
  mostrarPedido();
}

// ---------- VACIAR EL PEDIDO ----------
// El primer toque pregunta "¿seguro?" y el segundo borra. A los 4 segundos se cancela solo
buscar("pedido-vaciar").addEventListener("click", () => {
  const boton = buscar("pedido-vaciar");

  if (boton.textContent === "vaciar") {
    boton.textContent = "¿seguro?";
    setTimeout(() => boton.textContent = "vaciar", 4000);
    return;
  }

  pedido = {};
  boton.textContent = "vaciar";
  guardarPedido();
  mostrarProductos();
  mostrarPedido();
});

// ---------- ARRANQUE ----------
usarStock(STOCK); // muestra enseguida la lista de respaldo
traerStock();     // y la reemplaza con lo que dice la planilla
