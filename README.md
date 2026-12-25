# Folleto digital para una consultora de Natura y Avon

Trabajo real para una clienta: una consultora de belleza que tiene su propio emprendimiento de venta de productos de Natura y Avon.

**[Ver la página online](https://lla687.github.io/cliente-antonela-bonomi-natura-avon/)**

![Capturas de la página en el celular: portada, productos con el pedido armado y medios de pago](captura.jpg)

## El problema

La clienta vendía solo por WhatsApp. No tenía un lugar para mostrar sus ofertas, y eso le hacía perder ventas y le dificultaba conseguir clientes nuevos.

## La solución

Un folleto digital pensado para el celular, que se abre desde el link de su Instagram. Muestra las rebajas de cada ciclo de venta y permite armar el pedido y enviarlo por WhatsApp.

## Qué hace

- Muestra las ofertas del ciclo, con filtros por marca y categoría.
- Calcula solo el porcentaje de descuento, las promos 2x1 y los precios por cantidad.
- Arma el mensaje de WhatsApp con los productos, las cantidades y el total.
- Guarda el pedido en el navegador, para que no se pierda al cerrar la página, y permite vaciarlo con dos toques.
- Enlaza a las revistas digitales y a la tienda online de la consultora.
- Muestra primero los productos con entrega inmediata, con las unidades que quedan.
- Lee ese stock de una planilla de Google: la consultora anota una venta y la página se actualiza sola. Si la planilla no responde, usa una lista de respaldo.
- Calcula las cuotas sin interés según el total del pedido.
- Puede avisar cuando un ciclo terminó, para no mostrar precios viejos.

## Tecnologías

- HTML, CSS y JavaScript, sin frameworks
- `localStorage` para guardar el pedido
- `fetch` para leer el stock de una hoja de Google publicada como CSV
- Git y GitHub Pages para publicar

## Cómo está organizado

| Archivo | Para qué sirve |
| --- | --- |
| `index.html` | La estructura de la página |
| `estilos.css` | Los colores y el diseño |
| `productos.js` | Los datos que cambian en cada ciclo |
| `app.js` | Los filtros, el pedido y WhatsApp |
| `img/` | Las fotos de los productos |

## Cómo se actualiza en cada ciclo

Los ciclos los define la marca y pueden durar 15 días o un mes.

1. En `productos.js`, cambiar `CICLO`, `CICLO_HASTA` y los tres links de las revistas. Si cambió la promo de cuotas, cambiar también `CUOTAS`.
2. Reemplazar los productos por las rebajas nuevas. Con `antes` y `precio`, el descuento se calcula solo.
3. Subir las fotos nuevas a `img`: cuadradas (600 x 600), en `.jpg` y sin repetir nombres.
4. Cambiar el `AVISO` y su fecha.
5. La entrega inmediata no se toca acá: los precios y las unidades salen de la planilla (`LINK_STOCK`). `STOCK` es la lista de respaldo y conviene ponerla al día en cada ciclo.
6. Hacer un pedido de prueba desde el celular.

## Autor

[@lla687](https://github.com/lla687)

---

Página de una consultora independiente. No es un sitio oficial de Natura ni de Avon. Las marcas y las fotos de los productos pertenecen a sus dueños.
