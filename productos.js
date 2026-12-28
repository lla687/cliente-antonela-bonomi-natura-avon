// ESTE ES EL ÚNICO ARCHIVO QUE HAY QUE TOCAR EN CADA CICLO

const CICLO = "ciclo 2 · 2027";

// Último día del ciclo (año-mes-día). Al día siguiente la página avisa sola
// que los precios pueden haber cambiado. Si lo dejás vacío "", no avisa.
const CICLO_HASTA = "";

// Cuotas sin interés de Natura Pay (promo de la marca, vigente hasta el ciclo 3)
// Desde TRES_CUOTAS_DESDE son 3 cuotas. Si el pedido es menor, son 2.
const CUOTAS = "hasta 3 cuotas sin interés";
const TRES_CUOTAS_DESDE = 80000;

// Links fijos
const WHATSAPP = "5493487658332";
const LINK_TIENDA = "https://www.naturacosmeticos.com.ar/consultoria/antonelabonomi";
const LINK_INSTAGRAM = "https://www.instagram.com/anto.naturayavon/";

// Hoja "Web" de la planilla de Anto. De acá salen los productos de entrega inmediata.
// Es la única hoja pública: solo tiene productos, precios y unidades
const LINK_STOCK = "https://docs.google.com/spreadsheets/d/e/2PACX-1vTO_1oSTyBnY9jiB7YLYkcfydOwKfrXWJG1_SK0E8L-m7eiZTLlqV_gS5IZe2mRo3Z4IIfDg5UdDkbp/pub?gid=172062717&single=true&output=csv";

// Links de las revistas: cambian en cada ciclo
const LINK_NATURA = "https://short.natura.com/Vu0fJJD";
const LINK_AVON = "https://encurtador.naturaavon.com/U9_nBVI";
const LINK_CASA = "https://encurtador.naturaavon.com/PkLLqFZ";

// Aviso de arriba. "hasta" es el último día que se muestra (año-mes-día)
const AVISO = {
  texto: "Reyes: tengo regalos con entrega inmediata",
  link: "#stock",
  hasta: "2027-01-06"
};

// ---------- ENTREGA INMEDIATA ----------
// Lo que la clienta ya tiene en su casa. La página lo lee de la planilla (LINK_STOCK).
// Esta lista es la copia de respaldo: se ve mientras carga la planilla o si no responde.
// Para cambiar un precio o las unidades, hacelo en la planilla, no acá.
// Es igual a un producto común, más "unidades": cuántas quedan.
// La categoria arma los botones de la sección: perfumes, cuerpo, maquillaje, rostro, cabello, solares, desodorantes.
// Los primeros 6 se ven siempre. El resto aparece al tocar "ver todo".
// Ejemplo:
//   { nombre: "Luna clásico", detalle: "Eau de toilette 75 ml", marca: "Natura", categoria: "perfumes", precio: 50000, antes: 78100, unidades: 2, img: "luna" },
const STOCK = [
  { nombre: "Kaiak urbe", detalle: "masculino, 100 ml", marca: "Natura", categoria: "perfumes", precio: 40000, antes: 66200, unidades: 1, img: "stock/kaiak-urbe" },
  { nombre: "Essencial Oud", detalle: "femenino, 100 ml", marca: "Natura", categoria: "perfumes", precio: 75000, antes: 107800, unidades: 2, img: "stock/essencial-oud" },
  { nombre: "Essencial Mirra", detalle: "masculino, 100 ml", marca: "Natura", categoria: "perfumes", precio: 60000, antes: 107800, unidades: 1, img: "stock/essencial-mirra" },
  { nombre: "Luna Nuit", detalle: "femenino, 75 ml", marca: "Natura", categoria: "perfumes", precio: 49000, antes: 78100, unidades: 1, img: "stock/luna-nuit" },
  { nombre: "Kaiak aventura (masculino)", detalle: "masculino, 100 ml", marca: "Natura", categoria: "perfumes", precio: 40000, antes: 66200, unidades: 1, img: "stock/kaiak-aventura" },
  { nombre: "Body splash mango rosa y agua de coco", detalle: "Tododia, 200 ml", marca: "Natura", categoria: "cuerpo", precio: 26000, antes: 33100, unidades: 3, img: "stock/splash-mango" },
  { nombre: "Kaiak clásico (femenino)", detalle: "femenino, 100 ml", marca: "Natura", categoria: "perfumes", precio: 45000, antes: 66200, unidades: 2, img: "stock/kaiak-clasico-fem" },
  { nombre: "Kaiak aventura (femenino)", detalle: "femenino, 100 ml", marca: "Natura", categoria: "perfumes", precio: 44000, antes: 66200, unidades: 1, img: "stock/kaiak-aventura-fem" },
  { nombre: "Essencial Safrán", detalle: "masculino, 100 ml", marca: "Natura", categoria: "perfumes", precio: 70000, antes: 107800, unidades: 1, img: "stock/essencial-safran" },
  { nombre: "Luna Atitude", detalle: "femenino, 50 ml", marca: "Natura", categoria: "perfumes", precio: 55000, antes: 81900, unidades: 1, img: "stock/luna-atitude" },
  { nombre: "Homem clásico", detalle: "masculino, 100 ml", marca: "Natura", categoria: "perfumes", precio: 51000, antes: 75000, unidades: 1, img: "stock/homem" },
  { nombre: "Homem Evolut.io", detalle: "masculino, 100 ml", marca: "Natura", categoria: "perfumes", precio: 65000, antes: 103300, unidades: 1, img: "stock/homem-evolutio" },
  { nombre: "Humor transforma", detalle: "unisex, 75 ml", marca: "Natura", categoria: "perfumes", precio: 38000, antes: 63600, unidades: 1, img: "stock/humor-transforma" },
  { nombre: "Humor a dois", detalle: "masculino, 75 ml", marca: "Natura", categoria: "perfumes", precio: 40000, antes: 63600, unidades: 1, img: "stock/humor-dois" },
  { nombre: "Meu primeiro Humor", detalle: "femenino, 75 ml", marca: "Natura", categoria: "perfumes", precio: 44000, antes: 63600, unidades: 1, img: "stock/humor-primeiro" },
  { nombre: "Caja trío Kaiak femenino", detalle: "3 minis de 25 ml: clásico, vital y aventura", marca: "Natura", categoria: "perfumes", precio: 45000, unidades: 1, img: "stock/kaiak-trio" },
  { nombre: "Caja Kaiak clásico masculino", detalle: "mini 25 ml + shampoo 50 ml + gel 2 en 1 50 g", marca: "Natura", categoria: "perfumes", precio: 23000, unidades: 1, img: "stock/kaiak-viaje" },
  { nombre: "Mini Kaiak clásico", detalle: "femenino, 25 ml", marca: "Natura", categoria: "perfumes", precio: 18000, unidades: 2, img: "stock/kaiak-mini" },
  { nombre: "Exclusive", detalle: "masculino, eau de toilette", marca: "Avon", categoria: "perfumes", precio: 18000, antes: 56500, unidades: 1, img: "stock/avon-exclusive" },
  { nombre: "Mini Essencial Sentir", detalle: "masculino, 25 ml", marca: "Natura", categoria: "perfumes", precio: 23000, antes: 26950, unidades: 1, img: "stock/mini-sentir" },
  { nombre: "Repuesto Essencial Oud", detalle: "masculino, 100 ml", marca: "Natura", categoria: "perfumes", precio: 50000, antes: 86200, unidades: 1, img: "stock/repuesto-oud" },
  { nombre: "Repuesto Ekos frescor maracuyá", detalle: "eau de toilette, 150 ml", marca: "Natura", categoria: "perfumes", precio: 28000, antes: 38400, unidades: 1, img: "stock/repuesto-maracuya" },
  { nombre: "Body splash frambuesa y pimienta rosa", detalle: "Tododia, 200 ml", marca: "Natura", categoria: "cuerpo", precio: 26000, antes: 33100, unidades: 1, img: "stock/splash-frambuesa" },
  { nombre: "Body splash té de manzanilla y lavanda", detalle: "Tododia, 200 ml", marca: "Natura", categoria: "cuerpo", precio: 26000, antes: 33100, unidades: 1, img: "stock/splash-manzanilla" },
  { nombre: "Crema pera y flor de loto", detalle: "Tododia, 400 ml", marca: "Natura", categoria: "cuerpo", precio: 16000, antes: 22400, unidades: 1, img: "stock/crema-pera" },
  { nombre: "Crema en gel mango rosa y agua de coco", detalle: "Tododia, 250 g", marca: "Natura", categoria: "cuerpo", precio: 18000, antes: 22400, unidades: 1, img: "stock/gel-mango" },
  { nombre: "Repuesto crema frambuesa y pimienta rosa", detalle: "Tododia, 400 ml", marca: "Natura", categoria: "cuerpo", precio: 13500, antes: 17000, unidades: 5, img: "stock/repuesto-frambuesa" },
  { nombre: "Jabones mango rosa y agua de coco", detalle: "Tododia, 5 de 90 g", marca: "Natura", categoria: "cuerpo", precio: 13000, antes: 16200, unidades: 1, img: "stock/jabones-mango" },
  { nombre: "Jabones frambuesa y pimienta rosa", detalle: "Tododia, 5 de 90 g", marca: "Natura", categoria: "cuerpo", precio: 13000, antes: 16200, unidades: 1, img: "stock/jabones-frambuesa" },
  { nombre: "Body splash cereza negra y praliné", detalle: "Tododia, 200 ml", marca: "Natura", categoria: "cuerpo", precio: 30000, antes: 33100, unidades: 2, img: "stock/splash-cereza" },
  { nombre: "Crema cereza negra y praliné", detalle: "Tododia, 400 ml", marca: "Natura", categoria: "cuerpo", precio: 20000, antes: 22400, unidades: 2, img: "stock/crema-cereza" },
  { nombre: "Jabones cereza negra y praliné", detalle: "Tododia, 5 de 90 g", marca: "Natura", categoria: "cuerpo", precio: 15000, antes: 16200, unidades: 1, img: "stock/jabones-cereza" },
  { nombre: "Jabones mora roja y jabuticaba", detalle: "Tododia, 5 de 90 g", marca: "Natura", categoria: "cuerpo", precio: 14000, antes: 16200, unidades: 1, img: "stock/jabones-mora" },
  { nombre: "Body splash mora y flor de durazno", detalle: "Tododia, 200 ml", marca: "Natura", categoria: "cuerpo", precio: 26000, antes: 33100, unidades: 1, img: "stock/splash-mora-durazno" },
  { nombre: "Crema mora y flor de durazno", detalle: "Tododia, 400 ml", marca: "Natura", categoria: "cuerpo", precio: 16000, antes: 22400, unidades: 1, img: "stock/crema-mora-durazno" },
  { nombre: "Jabones mora y flor de durazno", detalle: "Tododia, 5 unidades", marca: "Natura", categoria: "cuerpo", precio: 14000, antes: 16200, unidades: 1, img: "stock/jabones-mora-durazno" },
  { nombre: "Crema de noche té de manzanilla y lavanda", detalle: "Tododia, 400 ml", marca: "Natura", categoria: "cuerpo", precio: 16000, antes: 22400, unidades: 1, img: "stock/crema-manzanilla" },
  { nombre: "Body splash mora roja y jabuticaba", detalle: "Tododia, 200 ml", marca: "Natura", categoria: "cuerpo", precio: 26000, antes: 33100, unidades: 1, img: "stock/splash-mora" },
  { nombre: "Crema nuez pecán y cacao", detalle: "Tododia, 80 ml", marca: "Natura", categoria: "cuerpo", precio: 9000, unidades: 2, img: "stock/crema-pecan" },
  { nombre: "Caja de 4 jabones corazón", detalle: "Tododia, edición especial, ideal para regalar", marca: "Natura", categoria: "cuerpo", precio: 11000, unidades: 1, img: "stock/jabones-corazon" },
  { nombre: "Jabones Ekos exfoliantes y refrescantes", detalle: "4 de 100 g", marca: "Natura", categoria: "cuerpo", precio: 18000, antes: 23000, unidades: 1, img: "stock/jabones-ekos" },
  { nombre: "Jabones Mamá y Bebé", detalle: "5 de 100 g", marca: "Natura", categoria: "cuerpo", precio: 17000, antes: 21600, unidades: 1, img: "stock/jabones-bebe" },
  { nombre: "Jabones Toy Story para chicos", detalle: "Avon, 3 de 50 g", marca: "Avon", categoria: "cuerpo", precio: 6500, unidades: 5, img: "stock/jabones-toy" },
  { nombre: "Jabón líquido cereza y avellana", detalle: "Tododia, en gel, 300 ml", marca: "Natura", categoria: "cuerpo", precio: 10000, antes: 13300, unidades: 2, img: "stock/jabon-cereza" },
  { nombre: "Crema frambuesa y pimienta roja", detalle: "Tododia, 100 ml", marca: "Natura", categoria: "cuerpo", precio: 9000, unidades: 1, img: "stock/crema-frambuesa" },
  { nombre: "Jabón exfoliante mora roja y jabuticaba", detalle: "Tododia, líquido, 100 g", marca: "Natura", categoria: "cuerpo", precio: 9000, unidades: 1, img: "stock/exfoliante-mora" },
  { nombre: "Crema de manos pitanga", detalle: "Ekos, 75 g", marca: "Natura", categoria: "cuerpo", precio: 11000, antes: 15500, unidades: 1, img: "stock/manos-pitanga" },
  { nombre: "Crema de manos flor de manzana", detalle: "Tododia, 50 ml", marca: "Natura", categoria: "cuerpo", precio: 8000, antes: 11000, unidades: 1, img: "stock/manos-manzana" },
  { nombre: "Crema de manos cereza y avellana", detalle: "Tododia, 50 ml", marca: "Natura", categoria: "cuerpo", precio: 8000, antes: 11000, unidades: 1, img: "stock/manos-cereza" },
  { nombre: "Crema de manos lichi y aloe vera", detalle: "Avon Care, 75 g", marca: "Avon", categoria: "cuerpo", precio: 5500, unidades: 1, img: "stock/manos-lichi" },
  { nombre: "Base sérum Nude Me", detalle: "Una, 30 ml, tono 24F", marca: "Natura", categoria: "maquillaje", precio: 42000, antes: 62300, unidades: 1, img: "stock/nude-me" },
  { nombre: "Base líquida Power Stay", detalle: "30 ml, tono 140 Q", marca: "Avon", categoria: "maquillaje", precio: 16000, antes: 39400, unidades: 1, img: "stock/base-power-stay" },
  { nombre: "Máscara de volumen para pestañas", detalle: "Make Up + Care, 10 ml", marca: "Avon", categoria: "maquillaje", precio: 18000, antes: 39900, unidades: 2, img: "stock/mascara-volumen" },
  { nombre: "Máscara alargadora para pestañas", detalle: "Color Trend Super Looong, 8 ml", marca: "Avon", categoria: "maquillaje", precio: 10000, antes: 16800, unidades: 1, img: "stock/mascara-alargadora" },
  { nombre: "Rubor en polvo red", detalle: "Ultra Color, 8 g", marca: "Avon", categoria: "maquillaje", precio: 16000, antes: 29900, unidades: 1, img: "stock/rubor" },
  { nombre: "Gloss labial con sérum cereza cristal", detalle: "Make Up + Care, FPS 20", marca: "Avon", categoria: "maquillaje", precio: 16900, antes: 30700, unidades: 1, img: "stock/gloss-cereza" },
  { nombre: "Labial mate roseberry red", detalle: "Ultra Color, 3,6 g", marca: "Avon", categoria: "maquillaje", precio: 12000, antes: 19400, unidades: 1, img: "stock/labial-roseberry" },
  { nombre: "Labial fucsia", detalle: "Color Trend Kiss Hidra, 3,6 g", marca: "Avon", categoria: "maquillaje", precio: 6000, antes: 10700, unidades: 1, img: "stock/labial-fucsia" },
  { nombre: "Labial cremoso pink paradise", detalle: "Faces Multimix, 3,5 g", marca: "Natura", categoria: "maquillaje", precio: 9000, antes: 12500, unidades: 1, img: "stock/labial-faces" },
  { nombre: "Sérum para cejas", detalle: "Una, 4 g", marca: "Natura", categoria: "maquillaje", precio: 15000, antes: 39600, unidades: 1, img: "stock/serum-cejas" },
  { nombre: "Pincel delineador para cejas", detalle: "Una, 1,1 ml, tono castaño", marca: "Natura", categoria: "maquillaje", precio: 14000, antes: 26800, unidades: 1, img: "stock/delineador-cejas" },
  { nombre: "Delineador líquido negro", detalle: "Faces, 3,5 ml, para ojos", marca: "Natura", categoria: "maquillaje", precio: 12000, antes: 18300, unidades: 1, img: "stock/delineador-liquido" },
  { nombre: "Mini lápiz negro para ojos", detalle: "Faces, 0,8 g", marca: "Natura", categoria: "maquillaje", precio: 6000, antes: 8700, unidades: 2, img: "stock/mini-lapiz" },
  { nombre: "Base para uñas Primer 3D Gel", detalle: "Una, 8 ml", marca: "Natura", categoria: "maquillaje", precio: 11000, antes: 17400, unidades: 2, img: "stock/primer-unas" },
  { nombre: "Rubor líquido cushion coral", detalle: "Una, 10 g", marca: "Natura", categoria: "maquillaje", precio: 20800, antes: 41600, unidades: 1, img: "stock/rubor-coral" },
  { nombre: "Labial líquido uva rosado", detalle: "Power Stay Creamy Vinyl, 7 ml", marca: "Avon", categoria: "maquillaje", precio: 16000, unidades: 1, img: "stock/labial-uva" },
  { nombre: "Crema facial Power", detalle: "Anew, 50 g, con Protinol y niacinamida", marca: "Avon", categoria: "rostro", precio: 19000, antes: 48900, unidades: 1, img: "stock/anew-power" },
  { nombre: "Desmaquillante bifásico", detalle: "Anew, 150 ml, para maquillaje a prueba de agua", marca: "Avon", categoria: "rostro", precio: 12000, antes: 22300, unidades: 1, img: "stock/micelar" },
  { nombre: "Bálsamo labial reparador", detalle: "Chronos Derma, 15 ml", marca: "Natura", categoria: "rostro", precio: 12000, antes: 17200, unidades: 1, img: "stock/balsamo-chronos" },
  { nombre: "Mascarilla facial hidratante", detalle: "Faces, 20 ml", marca: "Natura", categoria: "rostro", precio: 5000, unidades: 2, img: "stock/mascara-hidratante" },
  { nombre: "Mascarilla facial refrescante", detalle: "Faces, 20 ml", marca: "Natura", categoria: "rostro", precio: 5000, unidades: 1, img: "stock/mascara-refrescante" },
  { nombre: "Shampoo fuerza y reparación", detalle: "Lumina, 300 ml", marca: "Natura", categoria: "cabello", precio: 11000, antes: 14200, unidades: 1, img: "stock/cab-shampoo-fuerza" },
  { nombre: "Acondicionador fuerza y reparación", detalle: "Lumina, 300 ml", marca: "Natura", categoria: "cabello", precio: 11000, antes: 14200, unidades: 1, img: "stock/cab-acond-fuerza" },
  { nombre: "Acondicionador daños extremos", detalle: "Lumina, 300 ml", marca: "Natura", categoria: "cabello", precio: 11000, antes: 14200, unidades: 1, img: "stock/cab-acond-danos" },
  { nombre: "Shampoo nutrición", detalle: "Tododia durazno y almendras, 300 ml", marca: "Natura", categoria: "cabello", precio: 9000, antes: 11100, unidades: 1, img: "stock/cab-shampoo-nutri" },
  { nombre: "Acondicionador nutrición", detalle: "Tododia durazno y almendras, 280 ml", marca: "Natura", categoria: "cabello", precio: 9000, antes: 11100, unidades: 1, img: "stock/cab-acond-nutri" },
  { nombre: "Repuesto máscara nutrición de nanoprecisión", detalle: "Lumina, 250 ml", marca: "Natura", categoria: "cabello", precio: 11500, antes: 14600, unidades: 1, img: "stock/cab-nano" },
  { nombre: "Repuesto máscara cabello seco o reseco", detalle: "Lumina nutrición y reparación, 250 ml", marca: "Natura", categoria: "cabello", precio: 12000, antes: 14600, unidades: 1, img: "stock/cab-nutricion" },
  { nombre: "Repuesto máscara liso prolongado", detalle: "Lumina, para cabello liso o alisado, 250 ml", marca: "Natura", categoria: "cabello", precio: 12000, antes: 14600, unidades: 1, img: "stock/cab-liso" },
  { nombre: "Repuesto máscara hidratación", detalle: "Tododia manzana verde y aloe vera, 250 ml", marca: "Natura", categoria: "cabello", precio: 9000, antes: 11300, unidades: 1, img: "stock/cab-hidrata" },
  { nombre: "Repuesto máscara reparación", detalle: "Tododia flor de cereza y palta, 250 ml", marca: "Natura", categoria: "cabello", precio: 9000, antes: 11300, unidades: 1, img: "stock/cab-repara" },
  { nombre: "Repuesto shampoo antioleosidad", detalle: "Lumina, 300 ml", marca: "Natura", categoria: "cabello", precio: 9000, antes: 11600, unidades: 1, img: "stock/cab-shampoo-oleo" },
  { nombre: "Repuesto acondicionador antioleosidad", detalle: "Lumina, 300 ml", marca: "Natura", categoria: "cabello", precio: 9000, antes: 11600, unidades: 1, img: "stock/cab-acond-oleo" },
  { nombre: "Repuesto acondicionador antiseñales", detalle: "Lumina, 300 ml", marca: "Natura", categoria: "cabello", precio: 9000, antes: 11600, unidades: 1, img: "stock/cab-acond-antisenales" },
  { nombre: "Repuesto acondicionador reparación", detalle: "Tododia flor de cereza y palta, 280 ml", marca: "Natura", categoria: "cabello", precio: 7500, antes: 9000, unidades: 1, img: "stock/cab-acond-repara" },
  { nombre: "Protector solar corporal FPS 30", detalle: "Natura Solar, 200 ml", marca: "Natura", categoria: "solares", precio: 22000, antes: 29900, unidades: 2, img: "stock/solar-30" },
  { nombre: "Protector solar facial FPS 50", detalle: "Natura Solar, piel normal a seca, 50 ml", marca: "Natura", categoria: "solares", precio: 22000, antes: 29800, unidades: 3, img: "stock/solar-facial-50" },
  { nombre: "Protector solar facial FPS 30", detalle: "Anew, extra mate para piel oleosa, 40 g", marca: "Avon", categoria: "solares", precio: 18000, antes: 31000, unidades: 1, img: "stock/solar-anew-30" },
  { nombre: "Protector solar para niños FPS 50", detalle: "Avon Care Sun+ Kids, 120 ml", marca: "Avon", categoria: "solares", precio: 15100, unidades: 1, img: "stock/solar-kids" },
  { nombre: "Roll on avellana y casis", detalle: "Tododia, 70 ml", marca: "Natura", categoria: "desodorantes", precio: 6000, antes: 7300, unidades: 3, img: "stock/deo-avellana" },
  { nombre: "Roll on sin perfume", detalle: "Tododia, 70 ml", marca: "Natura", categoria: "desodorantes", precio: 6000, antes: 7300, unidades: 3, img: "stock/deo-sin-perfume" },
  { nombre: "Roll on algodón", detalle: "Tododia, 70 ml", marca: "Natura", categoria: "desodorantes", precio: 6000, antes: 7300, unidades: 1, img: "stock/deo-algodon" },
  { nombre: "Roll on zero aluminio", detalle: "Tododia, 70 ml", marca: "Natura", categoria: "desodorantes", precio: 6000, antes: 7300, unidades: 2, img: "stock/deo-zero" },
  { nombre: "Roll on Kaiak clásico", detalle: "femenino, 75 ml", marca: "Natura", categoria: "desodorantes", precio: 6000, antes: 7300, unidades: 2, img: "stock/deo-kaiak-fem" },
  { nombre: "Roll on Kaiak aventura", detalle: "masculino, 75 ml", marca: "Natura", categoria: "desodorantes", precio: 6000, antes: 7300, unidades: 1, img: "stock/deo-kaiak-aventura" },
  { nombre: "Roll on Homem clásico", detalle: "masculino, 75 ml", marca: "Natura", categoria: "desodorantes", precio: 6000, antes: 7300, unidades: 2, img: "stock/deo-homem" },
  { nombre: "Roll on Homem sin perfume", detalle: "masculino, 75 ml", marca: "Natura", categoria: "desodorantes", precio: 6000, antes: 7300, unidades: 1, img: "stock/deo-homem-sin" },
  { nombre: "Desodorante en crema erva doce", detalle: "80 g", marca: "Natura", categoria: "desodorantes", precio: 6000, antes: 7300, unidades: 1, img: "stock/deo-crema-erva" },
  { nombre: "Desodorante en crema mango rosa y coco", detalle: "Tododia, 50 g", marca: "Natura", categoria: "desodorantes", precio: 5500, antes: 5800, unidades: 2, img: "stock/deo-crema-mango" },
  { nombre: "Spray corporal Kaiak clásico", detalle: "femenino, 100 ml", marca: "Natura", categoria: "desodorantes", precio: 14000, antes: 16700, unidades: 1, img: "stock/deo-spray-kaiak" },
  { nombre: "Kaiak clásico (masculino)", detalle: "masculino, 100 ml", marca: "Natura", categoria: "perfumes", precio: 44000, antes: 66200, unidades: 1, img: "stock/kaiak-clasico-masc" },
  { nombre: "Rubor en polvo rosa toscano", detalle: "Ultra Color, 8 g", marca: "Avon", categoria: "maquillaje", precio: 16000, antes: 29900, unidades: 1, img: "stock/rubor-rosa-toscano" },
  { nombre: "Rubor en polvo uva borgoña", detalle: "Ultra Color, 8 g", marca: "Avon", categoria: "maquillaje", precio: 16000, antes: 29900, unidades: 1, img: "stock/rubor-uva-borgona" },
  { nombre: "Gloss con sérum rosa encanto", detalle: "Make Up + Care, FPS 20", marca: "Avon", categoria: "maquillaje", precio: 16900, antes: 30700, unidades: 1, img: "stock/gloss-rosa-encanto" },
  { nombre: "Gloss con sérum nude rosado", detalle: "Make Up + Care, FPS 20", marca: "Avon", categoria: "maquillaje", precio: 16900, antes: 30700, unidades: 1, img: "stock/gloss-nude-rosado" },
  { nombre: "Delineador en fibra negro", detalle: "Faces, caneta para ojos, 1 ml", marca: "Natura", categoria: "maquillaje", precio: 7000, antes: 10800, unidades: 1, img: "stock/delineador-fibra" },
  { nombre: "Una Art", detalle: "femenino, eau de parfum, 50 ml", marca: "Natura", categoria: "perfumes", precio: 65000, antes: 119900, unidades: 1, img: "stock/una-art" }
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
  { nombre: "Dúo Humor beija", detalle: "Eau de toilette femenino + masculino, 75 ml cada uno", marca: "Natura", categoria: "regalos", precio: 78800, antes: 131400, img: "duo-beija" },
  { nombre: "Kit Kaiak aventura femenino", detalle: "Eau de toilette 100 ml + hidratante 2 en 1 390 ml", marca: "Natura", categoria: "regalos", precio: 64800, antes: 92500, img: "kit-aventura" },
  { nombre: "Paris Très Chic", detalle: "Eau de parfum 30 ml, 6 fragancias", marca: "Avon", categoria: "perfumería", precio: 28380, antes: 35520, aclarar: "fragancia", img: "paris-chic" },
  { nombre: "Essencial Único", detalle: "Eau de parfum 90 ml, femenino o masculino", marca: "Natura", categoria: "perfumería", precio: 95500, antes: 136500, aclarar: "femenino o masculino", img: "essencial-unico" },
  { nombre: "Kit Blush Bouquet", detalle: "Eau de parfum 30 ml + labial cremoso nude terracota", marca: "Avon", categoria: "regalos", precio: 39000, antes: 60120, img: "blush-bouquet" },
  { nombre: "Kaiak 21K femenino", detalle: "Eau de toilette 100 ml", marca: "Natura", categoria: "perfumería", precio: 48200, antes: 68900, img: "kaiak-21k" },
  { nombre: "Kit Homem Elo", detalle: "Eau de parfum 100 ml + crema para antes y después de afeitar 75 ml + 3 jabones", marca: "Natura", categoria: "regalos", precio: 82400, antes: 117700, img: "kit-elo" },
  { nombre: "Luna intenso", detalle: "Eau de parfum femenino 50 ml", marca: "Natura", categoria: "perfumería", precio: 60400, antes: 86400, img: "luna-intenso" },
  { nombre: "Delineador Glimmerstick", detalle: "Lápiz retráctil, varios tonos", marca: "Avon", categoria: "maquillaje", precio: 13300, dosPorUno: true, aclarar: "tonos", img: "glimmerstick" },
  { nombre: "Chronos Derma lifting y firmeza", detalle: "Sérum intensivo 30 ml", marca: "Natura", categoria: "rostro", precio: 54860, antes: 84400, img: "chronos-lifting" },
  { nombre: "Máscara de pestañas Faces", detalle: "7 ml, mega fantástica o incolora", marca: "Natura", categoria: "maquillaje", precio: 12100, antes: 17300, aclarar: "mega fantástica o incolora", img: "mascara-faces" },
  { nombre: "Esmaltes Color Trend", detalle: "7 ml, varios tonos", marca: "Avon", categoria: "maquillaje", precio: 3000, antes: 6000, aclarar: "tono", img: "esmaltes" }
];
