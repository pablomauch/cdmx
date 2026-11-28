/* ======================= PRÓLOGO: LA HISTORIA DE LA CIUDAD DE MÉXICO ======================= */
const PROLOGUE = [
{t:"Por qué Ciudad de México", x:`Hola, Alex. Antes de aterrizar, te quiero contar la historia de la ciudad a la que estás llegando. No la de un monumento, sino la de toda la ciudad, para que cada cosa que veas hoy tenga sentido.

La Ciudad de México es una de las ciudades más grandes del mundo: con su área metropolitana, más de veinte millones de personas. Está en un valle rodeado de montañas y volcanes, a dos mil doscientos cuarenta metros de altura.

Y tiene algo único: es la ciudad más antigua de América que sigue siendo capital. Fue la capital de los mexicas, después la del virreinato de la Nueva España, que llegaba desde California hasta Centroamérica y Filipinas, y desde 1821 es la capital del México independiente. Tres mundos, uno encima del otro, en el mismo lugar. Hoy vas a caminar sobre los tres.`},
{t:"Tenochtitlan, la ciudad del lago", x:`Hace setecientos años, el valle de México era un gran lago. A su alrededor vivían muchos pueblos. En 1325, según la leyenda, llegó uno más, pobre y despreciado: los mexicas. Buscaban la señal que les había prometido su dios, un águila sobre un nopal devorando una serpiente, y la encontraron en un islote en medio del lago.

En menos de doscientos años, ese pueblo de refugiados construyó un imperio. Su capital, México-Tenochtitlan, llegó a tener unas doscientas mil personas, con canales, calzadas, acueductos, mercados enormes y, en el centro, un recinto sagrado con decenas de templos. El más alto era el Templo Mayor, doble, dedicado a la lluvia y a la guerra.

Los mexicas cobraban tributo a decenas de pueblos: cacao, plumas, oro, telas, cautivos para los sacrificios. Eso los hizo ricos y poderosos, pero también odiados. Y ese odio fue decisivo cuando llegaron los españoles.`},
{t:"La conquista", x:`En 1519 desembarcó en la costa de Veracruz Hernán Cortés, con unos quinientos hombres, caballos y cañones. Con la ayuda de una intérprete indígena, la Malinche, se alió con los pueblos enemigos de los mexicas, sobre todo los tlaxcaltecas, y marchó hacia Tenochtitlan.

El emperador Moctezuma lo recibió en la ciudad. Pocos meses después, Moctezuma estaba preso y muerto, y los españoles fueron expulsados en una noche sangrienta, la Noche Triste.

Volvieron un año después, con miles de aliados indígenas y barcos construidos para el lago. Pero el arma más letal no la llevaban a propósito: la viruela, una enfermedad que los pueblos americanos no conocían, mató a una enorme parte de la población. En agosto de 1521, tras un sitio terrible, cayó Tenochtitlan. El último emperador, Cuauhtémoc, fue capturado en una canoa.`},
{t:"Tres siglos de Nueva España", x:`Cortés decidió construir la capital española encima de las ruinas de la mexica. La plaza principal, el Zócalo, quedó donde estaba el recinto sagrado. La Catedral se levantó con piedras de los templos.

La Ciudad de México se convirtió en la capital de la Nueva España, la joya del imperio español. Gracias a la plata de las minas mexicanas, llegó a ser una de las ciudades más ricas del mundo: la llamaban la ciudad de los palacios. Tuvo la primera imprenta y la primera universidad del continente.

Pero también fue una sociedad de castas, donde el color de la piel y el origen definían todo. Y los españoles fueron secando el lago para evitar inundaciones. Por eso hoy la ciudad está sobre un suelo blando que se hunde, y vas a ver edificios inclinados por todos lados.`},
{t:"Independencia, guerras y revolución", x:`En 1810, un cura de pueblo, Miguel Hidalgo, tocó la campana de su iglesia y llamó a la rebelión contra España. Once años después, en 1821, México fue independiente.

El siglo diecinueve fue caótico: el país perdió la mitad de su territorio frente a Estados Unidos, incluidos California y Texas, y fue invadido por Francia, que impuso como emperador a un príncipe austríaco, Maximiliano. Lo fusilaron en 1867. El héroe de esa época es Benito Juárez, un indígena zapoteco que llegó a presidente.

Después vino Porfirio Díaz, treinta años en el poder, que llenó la ciudad de edificios a la francesa, como Bellas Artes o el Palacio Postal. En 1910 estalló la Revolución, con Pancho Villa y Emiliano Zapata. De ella nació el México moderno, y también el arte de los muralistas, como Diego Rivera, que pintaron la historia del país en las paredes para que todos la pudieran leer.`},
{t:"Bajando sobre el valle", x:`Si estás leyendo esto, probablemente el avión ya está bajando sobre el valle de México. Si vas del lado de la ventana y el día está claro, busca hacia el sur dos volcanes nevados: el Popocatépetl, que todavía echa humo, y el Iztaccíhuatl, la mujer dormida, que parece una mujer acostada de perfil.

Abajo vas a ver la ciudad extenderse hasta donde alcanza la vista, sin un solo hueco. Todo eso era un lago. Hacia el noreste, a veces se ve lo que queda del lago de Texcoco, una mancha plana y seca junto al aeropuerto.

Vas a aterrizar en la Terminal 2. Desde ahí, el plan es simple: toma el Aerotrén a la Terminal 1, de la que sale tu vuelo a Santiago, deja la maleta en la consigna si quieres caminar liviano, y pide un Uber al Zócalo. En media hora estarás parado en el corazón de Tenochtitlan.

Bienvenido a la Ciudad de México.`}
];
/* puntos para avisar en el descenso: el valle al este del aeropuerto */
const TRAIN_SPOTS = [{lat:19.40, lng:-98.65, r:28000, id:"valle"}];
