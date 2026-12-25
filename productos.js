// ESTE ES EL ÚNICO ARCHIVO QUE HAY QUE TOCAR EN CADA CICLO

const CICLO = "ciclo 1 · 2027";

// Último día del ciclo (año-mes-día). Al día siguiente la página avisa sola
// que los precios pueden haber cambiado. Si lo dejás vacío "", no avisa.
const CICLO_HASTA = "2026-12-29";

// Cuotas sin interés de Natura Pay (promo de la marca, vigente hasta el ciclo 3)
// Desde TRES_CUOTAS_DESDE son 3 cuotas. Si el pedido es menor, son 2.
const CUOTAS = "hasta 3 cuotas sin interés";
const TRES_CUOTAS_DESDE = 80000;

// Links fijos
const WHATSAPP = "5493487658332";
const LINK_TIENDA = "https://www.naturacosmeticos.com.ar/consultoria/antonelabonomi";
const LINK_INSTAGRAM = "https://www.instagram.com/anto.naturayavon/";

// Links de las revistas: cambian en cada ciclo
const LINK_NATURA = "https://short.natura.com/zLK0kbG";
const LINK_AVON = "https://encurtador.naturaavon.com/v1l8G-m";
const LINK_CASA = "https://encurtador.naturaavon.com/zBT1-1z";

// Aviso de arriba. "hasta" es el último día que se muestra (año-mes-día)
const AVISO = {
  texto: "Reyes: pedí tus regalos hasta el 29/12",
  link: LINK_CASA,
  hasta: "2026-12-29"
};

// ---------- ENTREGA INMEDIATA ----------
// Lo que la clienta ya tiene en su casa. Si la lista está vacía, la sección no se ve.
// Es igual a un producto común, más "unidades": cuántas quedan.
// Cuando se vende el último, borrá el renglón o poné unidades: 0
// Ejemplo:
//   { nombre: "Luna clásico", detalle: "Eau de toilette 75 ml", marca: "Natura", precio: 50000, antes: 78100, unidades: 2, img: "luna" },
const STOCK = [
];

// ---------- OFERTAS DEL CICLO (por encargo) ----------
// Cada producto necesita: nombre, detalle, marca, categoria, precio, img (la foto, sin .jpg)
// Opcionales:
//   antes:   precio sin descuento
//   etiqueta: cartelito sobre la foto (si no la ponés, el % de descuento se calcula solo)
//   dosPorUno: true  -> llevás 2 y pagás 1
//   precioDesde2: precio de cada uno si llevan 2 o más
//   aclarar: lo que el cliente tiene que elegir (tono, versión). Se lo pide en el WhatsApp
const PRODUCTOS = [
  { nombre: "Kaiak urbe masculino", detalle: "Eau de toilette 100 ml", marca: "Natura", categoria: "perfumería", precio: 66200, dosPorUno: true, img: "kaiak" },
  { nombre: "Essencial exclusivo floral", detalle: "Eau de parfum femenino 100 ml", marca: "Natura", categoria: "perfumería", precio: 75400, antes: 107800, img: "essencial" },
  { nombre: "Chronos Derma antioleosidad", detalle: "Limpieza 130 g + sérum 30 ml + protector FPS 30 50 ml", marca: "Natura", categoria: "rostro", precio: 87000, antes: 158300, img: "chronos" },
  { nombre: "Kit Today Tomorrow Always This Love", detalle: "Eau de parfum 50 ml + 15 ml", marca: "Avon", categoria: "regalos", precio: 58800, antes: 107000, img: "tta" },
  { nombre: "Luna clásico o absoluta", detalle: "Eau de toilette femenino 75 ml", marca: "Natura", categoria: "perfumería", precio: 54600, antes: 78100, aclarar: "clásico o absoluta", img: "luna" },
  { nombre: "Avon Care Sun+ FPS 50", detalle: "Protector solar rostro y cuerpo 250 g", marca: "Avon", categoria: "cuidados corporales", precio: 30200, antes: 46500, img: "sun" },
  { nombre: "Tododia mora y flor de durazno", detalle: "Crema nutritiva corporal 400 ml", marca: "Natura", categoria: "cuidados corporales", precio: 19000, antes: 22400, img: "tododia" },
  { nombre: "Avon Care aceite de coco", detalle: "Crema corporal edición verano 1 L", marca: "Avon", categoria: "cuidados corporales", precio: 20700, antes: 31900, img: "coco" },
  { nombre: "Humor transforma", detalle: "Eau de toilette unisex 75 ml", marca: "Natura", categoria: "perfumería", precio: 44500, antes: 63600, img: "humor" },
  { nombre: "Una gloss labial", detalle: "Brillo labial 5 ml, varios tonos", marca: "Natura", categoria: "maquillaje", precio: 22425, antes: 29900, precioDesde2: 19435, etiqueta: "hasta 35% off", aclarar: "tono", img: "una" },
  { nombre: "Ekos frescor cupuaçu", detalle: "Eau de toilette 150 ml", marca: "Natura", categoria: "perfumería", precio: 33600, antes: 48000, img: "ekos" },
  { nombre: "Power Stay", detalle: "Eau de parfum 50 ml", marca: "Avon", categoria: "perfumería", precio: 49000, antes: 70200, img: "power" }
];
