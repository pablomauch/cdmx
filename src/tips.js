/* ======================= GUÍA PRÁCTICA ======================= */
const TIPS = [
{ic:"✈️", t:"Tu escala, paso a paso", h:`
<ul>
<li><b>08:25 · Llegas a la Terminal 2</b> en el vuelo de Aeroméxico desde Cancún. Es un vuelo nacional: ya entraste a México en Cancún, así que <b>no pasas por migración ni aduana</b>. Con tu carry-on, sales directo.</li>
<li><b>Aerotrén de la T2 a la T1</b>: es gratis, tarda unos cinco minutos y funciona de 5:00 a 23:00. En la T2 la estación está junto a la puerta 4. Hay que mostrar la reserva o la tarjeta de embarque: <b>haz el check-in online de LATAM antes</b> y llévala en el teléfono.</li>
<li><b>Consigna en la T1</b>: hay guardaequipaje en las dos terminales, abierto las 24 horas. En la T1 cuesta unos 200 a 250 pesos por día según el tamaño. Dejarlo en la T1 te ahorra el cambio de terminal al volver.</li>
<li><b>Uber o DiDi al Zócalo</b>: unos 30 a 45 minutos un sábado por la mañana.</li>
<li><b>16:00 · Uber de vuelta a la T1</b>. Es la hora tope, aunque te falte algo por ver. El sábado por la tarde hay tráfico.</li>
<li><b>~16:50 · En la T1</b>: retiras la maleta, pasas el control de seguridad y la migración de salida, porque el vuelo a Santiago es internacional.</li>
<li><b>19:50 · Vuelo LATAM a Santiago</b>.</li>
</ul>
<p>Si tu carry-on es chico y cómodo, puedes llevarlo encima y saltarte el Aerotrén y la consigna: ganas unos treinta minutos.</p>`},
{ic:"🚕", t:"Moverse por la ciudad", h:`
<ul>
<li><b>Uber y DiDi</b> funcionan muy bien y son baratos. En el aeropuerto recogen en puntos señalizados afuera de la terminal.</li>
<li><b>Taxi autorizado del aeropuerto</b>: se paga en los módulos dentro de la terminal, antes de salir, con precio fijo por zona. <b>Nunca aceptes</b> un taxi que te ofrezcan en el pasillo.</li>
<li>En la calle, no pares taxis al azar: pide siempre por app.</li>
<li><b>El Centro se camina entero</b>: del Zócalo a Bellas Artes son unos quince minutos por la calle Madero.</li>
<li>Metrobús Línea 4 y Metro Línea 5 llegan al aeropuerto y son muy baratos, pero necesitan tarjeta de movilidad y son más lentos y llenos. Con el tiempo justo, mejor Uber.</li>
</ul>`},
{ic:"💵", t:"Plata y propinas", h:`
<ul>
<li>Moneda: <b>peso mexicano</b>. Tarjeta en restaurantes, Uber y museos; <b>efectivo</b> para taquerías, puestos, mercados y propinas.</li>
<li>Saca pesos en un <b>cajero de un banco</b>, dentro del aeropuerto o de una sucursal. Si el cajero te ofrece cobrarte en tu moneda, elige siempre pagar en pesos.</li>
<li><b>Propina</b>: en restaurantes, entre 10 y 15 por ciento. No viene incluida. En taquerías se deja algo suelto.</li>
<li>Museos del INAH, como el Templo Mayor o Antropología: <b>210 pesos</b> para extranjeros.</li>
</ul>`},
{ic:"🌮", t:"Qué comer", h:`
<ul>
<li><b>Tacos al pastor</b>: cerdo adobado al trompo, con piña. El taco de la ciudad.</li>
<li><b>Suadero</b>: taco de res muy jugoso, típico chilango. <b>Campechano</b>: mezcla de carnes.</li>
<li><b>Mole poblano</b>: salsa espesa de chiles, especias y chocolate, con pollo o pavo.</li>
<li><b>Chilaquiles</b>: totopos bañados en salsa verde o roja, con crema y queso. Desayuno.</li>
<li><b>Sopa de tortilla</b>, <b>enchiladas suizas</b>, <b>tamales</b> y la <b>guajolota</b>, un tamal dentro de un pan.</li>
<li><b>Churros con chocolate</b> en El Moro, <b>elote</b> o <b>esquites</b> en la calle.</li>
<li>Para tomar: <b>aguas frescas</b> de horchata, jamaica o tamarindo; <b>café de olla</b>; y si te animas, un <b>mezcal</b>, a sorbos.</li>
<li><b>Picante</b>: pregunta siempre cuál salsa pica menos y prueba una gota primero.</li>
<li><b>Agua</b>: no tomes de la llave. Compra agua embotellada. Las aguas frescas de los restaurantes se hacen con agua purificada.</li>
</ul>`},
{ic:"⚠️", t:"Seguridad y trampas", h:`
<ul>
<li>El Centro Histórico, de día y por las calles principales, es tranquilo, pero los sábados está <b>muy lleno</b>: celular y billetera en bolsillos delanteros, mochila adelante.</li>
<li>No saques el teléfono para mirar el mapa en medio de la multitud: párate en una entrada o una tienda.</li>
<li>Al norte del Zócalo, más allá de la plaza de Santo Domingo, y hacia Garibaldi y Tepito, mejor no caminar: <b>usa Uber</b>.</li>
<li>Los mariachis y algunos puestos cobran según la cara: <b>pregunta el precio antes</b>.</li>
<li>Si alguien te ofrece ayuda insistente para comprar entradas o te quiere llevar a una tienda, di que no, gracias, y sigue caminando.</li>
</ul>`},
{ic:"☀️", t:"Clima y altura", h:`
<ul>
<li>A principios de diciembre: mañanas frescas, de unos 8 a 10 grados, y tardes agradables, de unos 20 a 23. Casi nunca llueve en esta época.</li>
<li>Estás a <b>2.240 metros</b>: el sol quema fuerte aunque no haga calor. <b>Bloqueador, lentes y gorra</b>.</li>
<li>La altura cansa: camina tranquilo, toma agua y no te excedas con el alcohol, que pega más.</li>
<li>Lleva una capa liviana para la mañana y para el avión.</li>
</ul>`},
{ic:"🆘", t:"Emergencias", h:`
<ul>
<li><b>911</b>: número único de emergencias en todo México.</li>
<li><b>Consulado de Chile en México</b>: si pierdes el pasaporte, contacta al consulado. Busca los datos actualizados en chile.gob.cl/mexico.</li>
<li>Farmacias: hay en casi todas las cuadras del Centro, muchas abiertas las 24 horas.</li>
<li>Si algo se complica con el tiempo, <b>prioridad absoluta: volver a la T1</b>. Desde cualquier punto del Centro, pide un Uber y di "Aeropuerto, Terminal 1".</li>
</ul>`}
];
