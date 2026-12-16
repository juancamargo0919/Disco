// Ideas de productos nuevos y dónde comprar materia prima, según la categoría del emprendimiento.
// Las categorías son las mismas del creador de logos (src/content/logos.ts).

export type IdeaCrecer = { id: string; titulo: string; texto: string };

export const ideasProductos: Record<string, IdeaCrecer[]> = {
  comida: [
    { id: "prod-comida-1", titulo: "Combo o kit para compartir", texto: "Arma una caja con 3 o 4 de tus productos para reuniones, cumpleaños o fines de semana. Se vende a mejor precio que por separado." },
    { id: "prod-comida-2", titulo: "Sabor de temporada", texto: "Saca un sabor especial por tiempo limitado: Halloween, Navidad, Amor y Amistad. Lo limitado hace que la gente compre ya." },
    { id: "prod-comida-3", titulo: "Versión mini", texto: "Haz tu producto en tamaño pequeño y más barato. Así lo prueban personas nuevas y luego vuelven por el grande." },
    { id: "prod-comida-4", titulo: "Kit para hacer en casa", texto: "Vende los ingredientes listos con la receta para que el cliente lo prepare. Es un regalo diferente y divertido." },
  ],
  moda: [
    { id: "prod-moda-1", titulo: "Personalizado con nombre", texto: "Ofrece poner nombres, iniciales o fechas. A la gente le encanta lo único y paga un poco más por eso." },
    { id: "prod-moda-2", titulo: "Set de regalo", texto: "Combina 2 o 3 productos en un empaque bonito para regalar. Perfecto para fechas especiales." },
    { id: "prod-moda-3", titulo: "Colección cápsula", texto: "Lanza 3 o 4 piezas con el mismo tema o color, por poco tiempo. Crea emoción y se comparte en redes." },
    { id: "prod-moda-4", titulo: "Accesorio que combina", texto: "Si vendes ropa, ofrece algo que combine: manillas, bolsos, moños. El cliente se lleva el look completo." },
  ],
  hogar: [
    { id: "prod-hogar-1", titulo: "Kit de inicio", texto: "Un paquete con todo lo necesario para empezar: por ejemplo planta + matera + abono, o comida + juguete para mascota." },
    { id: "prod-hogar-2", titulo: "Suscripción mensual", texto: "Envía algo cada mes: snacks para mascotas, una planta nueva o velas. Así tienes ventas seguras cada mes." },
    { id: "prod-hogar-3", titulo: "Versión personalizada", texto: "Placa con el nombre de la mascota, matera pintada a mano, cojín con frase. Lo personal se vende mejor." },
    { id: "prod-hogar-4", titulo: "Producto para regalar", texto: "Una versión con empaque de regalo y tarjeta. Piensa en Día de la Madre, Navidad y cumpleaños." },
  ],
  arte: [
    { id: "prod-arte-1", titulo: "Stickers y separadores", texto: "Convierte tus diseños en stickers, separadores o postales. Son baratos de hacer y fáciles de vender." },
    { id: "prod-arte-2", titulo: "Encargos personalizados", texto: "Ofrece retratos, canciones o diseños a pedido. Cobra un anticipo antes de empezar." },
    { id: "prod-arte-3", titulo: "Clases o talleres", texto: "Enseña lo que sabes hacer en un taller corto, en persona o por videollamada." },
    { id: "prod-arte-4", titulo: "Edición limitada", texto: "Haz pocas unidades numeradas de un diseño. Lo exclusivo vale más." },
  ],
  tecnologia: [
    { id: "prod-tec-1", titulo: "Accesorios personalizados", texto: "Fundas, stickers para computador o controles con diseños únicos." },
    { id: "prod-tec-2", titulo: "Plan mensual", texto: "Si haces entrenamientos, reparaciones o soporte, ofrece un plan por mes con varias sesiones." },
    { id: "prod-tec-3", titulo: "Guía o curso corto", texto: "Enseña algo que sabes: armar un PC, editar videos, una rutina de ejercicio. Puede ser un PDF o videos." },
    { id: "prod-tec-4", titulo: "Torneo o reto", texto: "Organiza un torneo de videojuegos o un reto deportivo con inscripción y premio." },
  ],
  servicios: [
    { id: "prod-serv-1", titulo: "Paquete de servicios", texto: "Junta varios servicios en un paquete con un precio un poco más bajo. El cliente siente que ahorra." },
    { id: "prod-serv-2", titulo: "Versión exprés", texto: "Ofrece una opción más rápida por un precio extra, para los que tienen afán." },
    { id: "prod-serv-3", titulo: "Tarjeta de regalo", texto: "Vende tu servicio como regalo: una tarjeta que otra persona puede usar después." },
    { id: "prod-serv-4", titulo: "Plan por suscripción", texto: "Un precio fijo cada mes por un servicio que se repite. Te da ingresos seguros." },
  ],
};

export const materiaPrima: Record<string, IdeaCrecer[]> = {
  comida: [
    { id: "mat-comida-1", titulo: "Plaza de mercado", texto: "Frutas, verduras y huevos son más baratos y frescos en la plaza que en el supermercado. Ve temprano." },
    { id: "mat-comida-2", titulo: "Tiendas de repostería al por mayor", texto: "Harina, azúcar, chocolate, moldes y empaques salen más baratos comprando en cantidad." },
    { id: "mat-comida-3", titulo: "Empaques por paquete", texto: "Busca distribuidores de desechables y empaques: comprar 100 unidades sale mucho más barato que de a pocas." },
  ],
  moda: [
    { id: "mat-moda-1", titulo: "Zonas textiles de tu ciudad", texto: "Busca la zona de telas y confección (en Bogotá, por ejemplo, San Victorino). Compara precios en varios locales." },
    { id: "mat-moda-2", titulo: "Mayoristas de bisutería", texto: "Piedras, hilos, broches y cadenas se consiguen por paquete en tiendas de bisutería al por mayor." },
    { id: "mat-moda-3", titulo: "Pide muestras primero", texto: "Antes de comprar mucho, compra poquito para probar calidad. Así no pierdes plata." },
  ],
  hogar: [
    { id: "mat-hogar-1", titulo: "Viveros", texto: "Las plantas, tierra y materas salen más baratas en viveros que en tiendas de decoración." },
    { id: "mat-hogar-2", titulo: "Distribuidores para mascotas", texto: "Concentrado, juguetes y accesorios se consiguen al por mayor en distribuidores de productos para mascotas." },
    { id: "mat-hogar-3", titulo: "Materiales reciclados", texto: "Frascos, cajas y madera reutilizada pueden ser tu materia prima casi gratis. ¡Y a los clientes les encanta lo ecológico!" },
  ],
  arte: [
    { id: "mat-arte-1", titulo: "Papelerías al por mayor", texto: "Pinturas, papel y marcadores salen más baratos en papelerías mayoristas o comprando con amigos." },
    { id: "mat-arte-2", titulo: "Imprentas y litografías", texto: "Para stickers, postales o tarjetas, pide cotización en varias imprentas: el precio baja mucho si imprimes más." },
    { id: "mat-arte-3", titulo: "Tiendas online", texto: "Compara precios en tiendas online grandes; a veces el envío sale más barato que ir hasta la tienda." },
  ],
  tecnologia: [
    { id: "mat-tec-1", titulo: "Centros de tecnología", texto: "En los centros comerciales de tecnología hay muchos locales: compara precios en al menos 3 antes de comprar." },
    { id: "mat-tec-2", titulo: "Proveedores con garantía", texto: "Compra a quien te dé factura y garantía. Si algo sale malo, no pierdes la plata." },
    { id: "mat-tec-3", titulo: "Tiendas deportivas mayoristas", texto: "Si vendes algo de deporte, pregunta por precios de mayorista: muchas tiendas los dan desde 6 unidades." },
  ],
  servicios: [
    { id: "mat-serv-1", titulo: "Compara 3 proveedores", texto: "Antes de comprar cualquier cosa, pide precio en 3 lugares distintos. Anota en una tabla y elige." },
    { id: "mat-serv-2", titulo: "Compra en cantidad con otros", texto: "Únete con otros emprendedores para comprar al por mayor y repartir. Todos ahorran." },
    { id: "mat-serv-3", titulo: "Lleva tus cuentas", texto: "Anota cuánto te cuesta cada material. Así sabes cuánto ganas de verdad en cada venta." },
  ],
};

export const todasLasIdeasProductos = Object.values(ideasProductos).flat();
export const todaLaMateriaPrima = Object.values(materiaPrima).flat();
