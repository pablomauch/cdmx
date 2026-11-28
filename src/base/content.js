/* ======================= CATÁLOGO DE LUGARES =======================
   cats: imperdible | extra | comida
   hours: [Dom,Lun,Mar,Mié,Jue,Vie,Sáb]  ""=cerrado · "24h" · "HH:MM-HH:MM"
   le: minutos antes del cierre en que termina el acceso
   approach: lo que la guía cuenta mientras caminas hacia el lugar
   narr: el relato que se escucha al llegar                              */
const HOTEL = { id:"hotel", name:"Aeropuerto, Terminal 1", lat:19.43630, lng:-99.07210 };
const CITY = "Ciudad de México";
const INTRO = "Hola, Alex. Soy tu guía en Ciudad de México. Tienes unas seis horas y las vamos a aprovechar al máximo. Te voy a llevar de un lugar a otro por el camino más corto, y mientras caminas te cuento historias, leyendas y secretos de las calles que pisas. Cuando llegues a cada lugar, te cuento su historia. Si tienes la ubicación activada, me doy cuenta sola de que llegaste. Si no, toca el botón Llegué. Y no te preocupes por la hora: yo te aviso cuando sea momento de volver al aeropuerto. Vamos.";
const ALL7 = h => [h,h,h,h,h,h,h];
const TUE_SUN = h => [h,"",h,h,h,h,h];
const PLACES = [
{
 id:"zocalo", name:"El Zócalo", hu:"Plaza de la Constitución", cats:["imperdible","dia"], lat:19.43262, lng:-99.13321, r:120, visit:20,
 hours:ALL7("24h"), le:0,
 hnote:"Plaza pública, siempre abierta. En diciembre suelen armar ahí actividades navideñas o una pista de hielo, así que puede haber estructuras que tapen parte de la vista.",
 short:"Una de las plazas más grandes del mundo, sobre el centro de Tenochtitlan",
 approach:`Vamos al Zócalo, el corazón de México. Mientras llegas, un dato para que lo mires con otros ojos: estás caminando sobre una isla. Hace quinientos años, todo esto era un lago, y en medio del lago había una ciudad de unas doscientas mil personas, más grande que cualquier ciudad de Europa de la época. Se llamaba México-Tenochtitlan.

Cuando llegues a la plaza, busca el centro y gira despacio sobre ti mismo. Vas a ver casi quinientos años de historia en una sola vuelta.`,
 narr:`Estás en el Zócalo. Su nombre oficial es Plaza de la Constitución, pero nadie le dice así.

Gira despacio. Al norte, la Catedral Metropolitana. Al este, el Palacio Nacional, la casa del gobierno, con su fachada de tezontle, esa piedra volcánica rojiza. Al lado de la Catedral, medio hundido, el Templo Mayor de los mexicas. Y al sur y al oeste, los edificios del gobierno de la ciudad y los antiguos portales de los comerciantes.

En este mismo lugar estaba el recinto sagrado de Tenochtitlan. Los mexicas fundaron su ciudad en 1325, según la leyenda, donde vieron un águila parada sobre un nopal devorando una serpiente. Es la escena que está en la bandera de México.

Cuando los españoles conquistaron la ciudad, en 1521, Hernán Cortés decidió construir la nueva capital exactamente encima de la vieja. Usaron las piedras de los templos para levantar las iglesias y los palacios. Era un mensaje: el poder cambió de manos, pero el centro del mundo sigue siendo este.

¿Y por qué Zócalo? En 1843, el presidente Santa Anna mandó construir un gran monumento a la Independencia en el centro de la plaza. Solo se llegó a hacer la base, el zócalo. El monumento nunca se terminó, pero la gente empezó a decir que se juntaba en el zócalo, y el nombre quedó. Hoy, en todo México, la plaza principal de cualquier ciudad se llama zócalo.

Aquí se celebra todo: el Grito de Independencia cada 15 de septiembre, los conciertos gratuitos, las marchas, el desfile de Día de Muertos. Y cada mañana, a las ocho, soldados salen del Palacio Nacional a izar una bandera enorme, de cincuenta metros por catorce. Por la tarde la arrían y la doblan entre decenas de soldados.`,
 reto:"Mira el piso de la Catedral y el de los edificios de alrededor. ¿Notas algo raro en cómo están parados?",
 ans:"Están inclinados y hundidos. La ciudad está construida sobre el lecho blando de un lago, y se hunde varios centímetros por año en algunas zonas. La Catedral se inclinó tanto que en los años noventa tuvieron que hacer una obra de ingeniería enorme para estabilizarla.",
 tip:"Cuidado con el sol: a 2.240 metros de altura quema aunque no haga calor. Si quieres una foto de toda la plaza desde arriba, sube a una de las terrazas de los hoteles del lado oeste, como el Balcón del Zócalo."
},
{
 id:"catedral", name:"Catedral Metropolitana", hu:"Catedral Metropolitana de la Asunción de María", cats:["imperdible","dia"], lat:19.43442, lng:-99.13315, r:70, visit:30,
 hours:ALL7("08:00-20:00"), le:15,
 hnote:"Entrada libre. Horario aproximado; durante las misas se pide silencio y no recorrer la nave central. Hay recorridos a los campanarios con costo aparte, según el día.",
 short:"La catedral más grande de América, construida durante 250 años",
 approach:`Vamos a la Catedral Metropolitana. Se tardó en construir casi dos siglos y medio, de 1573 a 1813, y por eso es un catálogo de estilos: tiene partes renacentistas, barrocas y neoclásicas. Los arquitectos que la empezaron nunca la vieron terminada, ni sus hijos, ni sus nietos.

Antes de entrar, mira las dos torres: tienen forma de campana. Arriba hay más de veinte campanas, y cada una tiene nombre propio.`,
 narr:`Estás frente a la Catedral Metropolitana, la más grande de América Latina.

Se empezó a construir sobre una parte del recinto sagrado de los mexicas, y muchas de sus piedras salieron de los templos antiguos. Cuando en los años setenta y ochenta se hicieron excavaciones al lado, aparecieron restos de templos justo debajo de sus cimientos.

Ese es su gran problema: el suelo. La ciudad está sobre el lecho de un lago, un barro blando, y la Catedral pesa unas ciento treinta mil toneladas. Durante siglos se fue hundiendo, y no de forma pareja. En 1990 estaba tan torcida que había peligro de que se partiera. Los ingenieros hicieron algo increíble: en vez de levantar la parte hundida, excavaron por debajo de la parte más alta para que bajara, de a poco, hasta enderezarla. Al entrar, mira el gran péndulo que cuelga en la nave: sirve para medir si el edificio se sigue moviendo.

Adentro, lo más impresionante es el Altar de los Reyes, al fondo, todo dorado, en estilo barroco churrigueresco, con columnas cubiertas de adornos que parecen moverse. Y busca la capilla del Señor del Veneno, a la derecha de la entrada: un Cristo negro. Cuenta la leyenda que un hombre devoto besaba los pies de ese crucifijo todos los días, y que un enemigo los untó con veneno para matarlo. Cuando el hombre fue a besarlo, el Cristo se volvió negro y absorbió el veneno para salvarlo.`,
 reto:"Adentro, busca el péndulo que cuelga del techo. ¿Hacia dónde está desplazado respecto del círculo del piso?",
 ans:"Está corrido, porque el edificio se sigue inclinando de a poco. Es un instrumento de medición: muestra cuánto se movió la Catedral desde que la estabilizaron.",
 tip:"Al salir, a la derecha, está el Sagrario Metropolitano, la iglesia pegada a la Catedral, con una fachada barroca impresionante. No hace falta entrar: mírala de frente un minuto."
},
{
 id:"templomayor", name:"Museo del Templo Mayor", hu:"Templo Mayor de Tenochtitlan", cats:["imperdible","dia"], lat:19.43470, lng:-99.13190, r:70, visit:75,
 hours:TUE_SUN("09:00-17:00"), le:30,
 hnote:"Martes a domingo, 9:00 a 17:00; lunes cerrado. Entrada para extranjeros: 210 pesos (tarifa INAH 2026). Incluye las ruinas al aire libre y el museo. No se puede entrar con comida.",
 short:"Las ruinas del gran templo de los mexicas, descubiertas por casualidad",
 approach:`Vamos al Templo Mayor, el templo más importante de Tenochtitlan. Lo más increíble es que durante cuatrocientos años nadie sabía exactamente dónde estaba. Estaba ahí, bajo tus pies, debajo de las casas coloniales.

En 1978, unos trabajadores de la compañía de luz estaban cavando en una esquina de esta calle y se toparon con una piedra enorme tallada. Era la Coyolxauhqui, la diosa de la luna. Ese hallazgo cambió todo: el gobierno decidió demoler una manzana entera de edificios para excavar, y apareció el templo.`,
 narr:`Estás en el Templo Mayor, el centro del mundo para los mexicas.

Era una pirámide doble, de unos cuarenta y cinco metros de altura, con dos templos arriba. Uno, pintado de azul, para Tláloc, el dios de la lluvia, que daba el agua y la comida. El otro, pintado de rojo, para Huitzilopochtli, el dios de la guerra y del sol, el dios patrono de los mexicas. Agua y guerra: las dos cosas de las que dependía el imperio.

Lo que vas a ver no es una pirámide, sino varias, una dentro de la otra, como una cebolla. Cada gobernante que llegaba al poder construía un templo nuevo encima del anterior, más grande. Los arqueólogos encontraron siete etapas de construcción. Por eso, al recorrer las pasarelas, ves escaleras y serpientes de distintas épocas.

Busca las cabezas de serpiente que salen de la base, y el muro de cráneos, el tzompantli. Ahí se exhibían las cabezas de los sacrificados. Los sacrificios humanos eran parte central de la religión mexica: creían que el sol necesitaba sangre para seguir saliendo cada mañana.

Cuando entres al museo, busca la piedra de la Coyolxauhqui, la que encontraron los trabajadores de la luz. Es un disco de más de tres metros con una diosa desmembrada. Según el mito, Huitzilopochtli nació ya armado del vientre de su madre, la Tierra, para defenderla de su hermana, la Luna, que quería matarla. La venció y la arrojó desde lo alto del cerro, y su cuerpo se rompió en pedazos al caer. Por eso la piedra estaba al pie de la escalera del templo de Huitzilopochtli: para que cada sacrificado que caía por esas gradas repitiera el mito.`,
 reto:"En las ruinas, busca una cabeza de serpiente que todavía conserva restos de pintura. ¿De qué colores la ves?",
 ans:"Algunas conservan rastros de rojo, azul y ocre. Los templos no eran de piedra gris como los vemos hoy: estaban estucados y pintados de colores vivos.",
 tip:"Calcula una hora y cuarto como mínimo. Si vas justo de tiempo, recorre las ruinas de afuera y en el museo ve directo a la sala de la Coyolxauhqui y a la del gran monolito de Tlaltecuhtli, la diosa de la tierra."
},
{
 id:"madero", name:"Calle Madero", hu:"Avenida Francisco I. Madero", cats:["imperdible","dia"], lat:19.43385, lng:-99.13730, r:150, visit:20,
 hours:ALL7("24h"), le:0,
 hnote:"Calle peatonal. Los sábados está muy llena: guarda el celular y la billetera en un bolsillo delantero.",
 short:"La peatonal más transitada del país, del Zócalo a Bellas Artes",
 approach:`Vamos a la calle Madero, la que une el Zócalo con Bellas Artes. Es la calle peatonal más concurrida de México: los fines de semana pasan por aquí más de doscientas mil personas por día.

Fue la calle elegante de la ciudad durante siglos. Primero se llamó calle de los Plateros, porque aquí estaban los talleres de los orfebres que trabajaban la plata de las minas.`,
 narr:`Estás en la calle Madero. Lleva el nombre de Francisco I. Madero, el hombre que empezó la Revolución Mexicana en 1910 contra el dictador Porfirio Díaz.

Cuando Madero ganó, el gran revolucionario Pancho Villa vino a la ciudad y él mismo subió a una escalera para cambiar la placa de la calle, que se llamaba San Francisco, y poner el nombre de su líder. Madero fue asesinado poco después, en 1913, en un golpe de Estado. Villa lloró en su tumba.

Mientras caminas, mira hacia arriba, no hacia las tiendas. Los pisos bajos están llenos de marcas modernas, pero las fachadas son de los siglos dieciocho y diecinueve. Vas a pasar por la iglesia de La Profesa, por el Palacio de Iturbide, un palacio barroco con una entrada enorme donde vivió el primer emperador de México, y casi al final, por el Templo de San Francisco, que está más abajo que la calle: hay que bajar escalones para entrar, porque la ciudad se fue elevando y la iglesia se fue hundiendo.

Al fondo te espera la Casa de los Azulejos, y del otro lado del Eje Central, la Torre Latinoamericana y Bellas Artes.`,
 reto:"Busca en la calle un edificio que sea notoriamente más bajo que la vereda. ¿Cuántos escalones hay que bajar para entrar?",
 ans:"El Templo de San Francisco, casi al llegar al Eje Central, está varios escalones por debajo del nivel de la calle. Es el efecto del hundimiento de la ciudad.",
 tip:"El Palacio de Iturbide (Madero 17) suele tener exposiciones gratuitas en su patio. Si está abierto, asómate dos minutos: el patio con columnas es precioso."
},
{
 id:"azulejos", name:"Casa de los Azulejos", hu:"Palacio de los Condes del Valle de Orizaba · Sanborns", cats:["imperdible","dia","comida"], lat:19.43415, lng:-99.14055, r:40, visit:20,
 hours:ALL7("07:00-01:00"), le:30,
 hnote:"Hoy es un restaurante y tienda Sanborns. Se puede entrar libremente a ver el patio y el mural de la escalera. Horario aproximado.",
 short:"El palacio cubierto de azulejos de Puebla, por una apuesta familiar",
 approach:`Vamos a la Casa de los Azulejos. Su historia empieza con un reproche de un padre a su hijo.

El hijo de los condes del Valle de Orizaba era un joven derrochador, y su padre le dijo un día, con desprecio: "Tú nunca vas a hacer casa de azulejos". Era un dicho de la época para decir que alguien nunca iba a llegar a nada. El hijo se lo tomó al pie de la letra.`,
 narr:`Estás frente a la Casa de los Azulejos.

Cuenta la leyenda que el hijo de los condes, después de aquel reproche de su padre, cambió de vida, sentó cabeza, y cuando heredó el palacio lo mandó cubrir entero de azulejos de cerámica de Puebla, blanca y azul. Para que todos vieran que sí había hecho su casa de azulejos. La fachada es de mediados del siglo dieciocho.

A principios del siglo veinte, la casa la compraron los hermanos Sanborn, dos estadounidenses que tenían una farmacia con fuente de sodas, y la convirtieron en un restaurante. Fue uno de los lugares de moda de la ciudad. En 1914, durante la Revolución, entraron aquí los soldados del ejército de Emiliano Zapata, campesinos del sur. Hay una foto famosa de ellos tomando café y chocolate en la barra, con sombreros y cananas, atendidos por las meseras de uniforme.

Entra al patio. Tiene una fuente y columnas, y en la escalera hay un mural de José Clemente Orozco, uno de los tres grandes muralistas mexicanos, de 1925. Se llama Omnisciencia.`,
 reto:"Entra al patio y busca el mural de la escalera. ¿Cuántas manos grandes ves en la parte de arriba?",
 ans:"Hay dos manos grandes abiertas en la parte superior del mural, que simbolizan las fuerzas que guían al ser humano.",
 tip:"Si quieres probar algo aquí: unas enchiladas suizas, el plato que según dicen se inventó en Sanborns, con salsa verde y crema. O solo un café en el patio."
},
{
 id:"torrelatino", name:"Mirador de la Torre Latinoamericana", hu:"Torre Latinoamericana · piso 44", cats:["extra","dia"], lat:19.43395, lng:-99.14070, r:40, visit:45,
 hours:ALL7("09:00-22:00"), le:30,
 hnote:"Horario y precio aproximados; la entrada al mirador se paga en la planta baja. Los días despejados se ven los volcanes Popocatépetl e Iztaccíhuatl.",
 short:"La mejor vista de la ciudad, desde el rascacielos que resistió dos terremotos",
 approach:`Vamos a la Torre Latinoamericana. Cuando se inauguró, en 1956, era el edificio más alto de América Latina, con ciento ochenta y dos metros.

Lo increíble es dónde está: sobre el lodo de un lago, en una de las ciudades con más terremotos del mundo. Los ingenieros que la diseñaron la apoyaron sobre más de trescientos pilotes de concreto clavados hasta la capa firme del suelo.`,
 narr:`Estás en la Torre Latinoamericana.

Un año después de inaugurarla, en 1957, hubo un terremoto muy fuerte. Muchos edificios se cayeron. La torre no sufrió daños. En 1985 vino el terremoto más terrible de la historia de la ciudad: miles de muertos y cientos de edificios destruidos. La torre, de nuevo, quedó en pie. Se convirtió en un símbolo de que se podía construir alto en la Ciudad de México, y le dieron un premio de ingeniería por resistir sismos.

Sube al mirador del piso cuarenta y cuatro. Mira hacia el este: verás el Zócalo y la Catedral. Hacia el oeste, la Alameda y el Palacio de Bellas Artes, con su cúpula anaranjada. Y si el día está claro, al sureste, los dos volcanes nevados: el Popocatépetl, que todavía echa humo, y el Iztaccíhuatl, la mujer dormida.

Ahora fíjate en la ciudad: se pierde en el horizonte en todas las direcciones. El área metropolitana tiene más de veinte millones de personas. Y todo eso, hace quinientos años, era un lago con una isla.`,
 reto:"Desde el mirador, busca el Palacio de Bellas Artes. ¿De qué color es su cúpula?",
 ans:"Anaranjada y amarilla, con un águila encima. Está cubierta de azulejos de colores.",
 tip:"Si hay nubes bajas o mucha contaminación, no vale la pena el precio: usa ese tiempo en otra cosa. En el piso 41 hay una cafetería con vista."
},
{
 id:"bellasartes", name:"Palacio de Bellas Artes", hu:"Palacio de Bellas Artes", cats:["imperdible","dia"], lat:19.43520, lng:-99.14120, r:70, visit:30,
 hours:TUE_SUN("10:00-18:00"), le:30,
 hnote:"El vestíbulo se puede ver gratis. Para ver los murales de los pisos superiores se paga entrada al museo (martes a domingo, 10:00 a 18:00, aproximado). Lunes cerrado.",
 short:"Mármol blanco por fuera, art déco y murales por dentro",
 approach:`Vamos al Palacio de Bellas Artes, el teatro nacional de México. Su historia es la de un edificio que tardó treinta años en terminarse y cambió de estilo por el camino.

Lo empezó en 1904 el dictador Porfirio Díaz, que quería una capital como París. Contrató a un arquitecto italiano y trajo mármol de Carrara. Pero en 1910 empezó la Revolución, Díaz se fue al exilio y la obra quedó abandonada durante años.`,
 narr:`Estás frente al Palacio de Bellas Artes.

Por fuera es de mármol blanco, en el estilo que estaba de moda en Europa hacia 1900: lleno de esculturas, flores y figuras. Cuando la obra se retomó, en los años treinta, ya era otra época. El interior se terminó en art déco, con geometría, metal y luces, y con motivos mexicanos: máscaras de dioses prehispánicos, serpientes y mazorcas.

Igual que la Catedral, el palacio se hundió. Es tan pesado que en los primeros años bajó casi dos metros. Por eso, si te fijas, la plaza que lo rodea está más baja que la calle.

Adentro hay dos tesoros. Uno es el telón de la sala de teatro: no es de tela, sino de vidrio. Lo hizo la casa Tiffany de Nueva York con casi un millón de piezas de cristal, y representa los dos volcanes, el Popocatépetl y el Iztaccíhuatl. El otro son los murales de los grandes pintores mexicanos: Rivera, Orozco, Siqueiros, Tamayo.

El más famoso tiene una historia de película. En 1933, Diego Rivera pintaba un mural en el Rockefeller Center de Nueva York, y puso en él la cara de Lenin. Rockefeller le pidió que la quitara, Rivera se negó y el mural fue destruido. Rivera lo volvió a pintar aquí, en Bellas Artes, con un detalle de venganza: agregó al propio Rockefeller tomando un cóctel en un club nocturno, junto a unas bacterias de enfermedades venéreas.`,
 reto:"Mira la cúpula. ¿Qué animal hay arriba de todo?",
 ans:"Un águila, el símbolo de México. Y la cúpula está cubierta de azulejos amarillos y anaranjados.",
 tip:"Si tienes tiempo y el museo está abierto, sube a ver el mural de Rivera, El hombre en el cruce de caminos. Si no, el vestíbulo, que es gratis, ya vale la visita."
},
{
 id:"palaciopostal", name:"Palacio Postal", hu:"Palacio de Correos de México", cats:["imperdible","dia"], lat:19.43580, lng:-99.14020, r:45, visit:15,
 hours:["","08:00-19:00","08:00-19:00","08:00-19:00","08:00-19:00","08:00-19:00","09:00-16:00"], le:10,
 hnote:"Es una oficina de correos que funciona: la entrada es libre. Horario aproximado; los sábados cierra más temprano.",
 short:"La oficina de correos más linda del mundo, con escaleras de bronce",
 approach:`Vamos al Palacio Postal, frente a Bellas Artes. Es la oficina de correos central de México, y todavía funciona como tal: la gente viene aquí a mandar cartas. Pero entra como si fuera un museo.

Lo construyó el mismo arquitecto italiano de Bellas Artes, Adamo Boari, y se inauguró en 1907.`,
 narr:`Estás en el Palacio Postal.

Por fuera, el estilo mezcla el gótico veneciano con el renacimiento español: parece un palacio de cuento. Por dentro es lo mejor: un gran vestíbulo con escaleras de mármol y bronce que se abren como un abanico, barandales de hierro forjado hechos en Florencia, y lámparas y ventanillas de bronce pulido.

Boari diseñó todo, hasta el último detalle: los muebles, los buzones, las manijas. Era una época en la que el correo era la gran red de comunicación del país, como hoy internet, y el gobierno quería un edificio a la altura.

Fíjate en las ventanillas: todavía tienen los letreros antiguos, como Lista de Correos o Apartados. Y si te dan ganas, puedes comprar una estampilla y mandarle una postal a alguien desde aquí. Llega, aunque tarda.

En el piso de arriba hay un pequeño museo postal y una biblioteca, cuando están abiertos.`,
 reto:"Busca los buzones antiguos de la planta baja. ¿De qué material son?",
 ans:"De bronce, como las ventanillas y los barandales. Todo el interior está pensado en bronce, mármol y hierro.",
 tip:"La mejor foto es desde el primer descanso de la escalera, mirando hacia abajo y hacia arriba."
},
{
 id:"alameda", name:"Alameda Central", hu:"Alameda Central · Hemiciclo a Juárez", cats:["extra","dia"], lat:19.43570, lng:-99.14450, r:120, visit:20,
 hours:ALL7("24h"), le:0,
 hnote:"Parque público. Mejor de día.",
 short:"El parque público más antiguo de América",
 approach:`Vamos a la Alameda Central, al lado de Bellas Artes. Es el parque público más antiguo del continente: lo mandó hacer un virrey en 1592, y su nombre viene de los álamos que plantaron entonces.`,
 narr:`Estás en la Alameda Central.

Durante la época colonial, aquí paseaba la aristocracia en carruaje. Pero la Alameda tuvo también una historia oscura: en su extremo oeste estaba el quemadero de la Inquisición, donde se ejecutaba a los condenados.

Hoy es un parque de fuentes, árboles y bancas, donde los chilangos, como se les dice a los habitantes de la ciudad, vienen a pasear los fines de semana. En el centro del lado sur está el Hemiciclo a Juárez, un semicírculo de mármol blanco con columnas. Benito Juárez fue un indígena zapoteco que llegó a presidente y defendió a México de la invasión francesa en el siglo diecinueve. Es uno de los grandes héroes del país, y su frase más famosa es: "Entre los individuos, como entre las naciones, el respeto al derecho ajeno es la paz".

A pocas cuadras, en el Museo Mural Diego Rivera, está el mural Sueño de una tarde dominical en la Alameda Central, donde Rivera pintó a cientos de personajes de la historia de México paseando por este parque, incluido él mismo de niño, de la mano de una calavera elegante, la Catrina.`,
 reto:"En el Hemiciclo a Juárez, ¿cuántas columnas ves?",
 ans:"Doce columnas dóricas de mármol, en semicírculo, con la estatua de Juárez en el centro.",
 tip:"Es un buen lugar para sentarse diez minutos a la sombra con un elote o un agua fresca de algún puesto."
},
{
 id:"palacionacional", name:"Murales de Diego Rivera en Palacio Nacional", hu:"Palacio Nacional", cats:["extra","dia"], lat:19.43240, lng:-99.13150, r:70, visit:60,
 hours:TUE_SUN("10:00-17:00"), le:60,
 hnote:"El acceso para turistas es intermitente: a veces está cerrado por actos oficiales o por seguridad. Se pide pasaporte original. Entrada gratuita. Pregunta en la puerta antes de contar con él.",
 short:"La historia de México pintada en la escalera del gobierno",
 approach:`Vamos al Palacio Nacional, el lado este del Zócalo. Aquí estaban las casas del emperador Moctezuma. Cortés construyó encima su propio palacio, después fue la residencia de los virreyes, y hoy es la sede del gobierno federal. El presidente de México vive y trabaja aquí.`,
 narr:`Estás en el Palacio Nacional.

Si consigues entrar, sube por la escalera principal. Entre 1929 y 1935, Diego Rivera pintó aquí la historia de México de una forma que nunca se había visto: en un solo muro gigante, con cientos de personajes, desde el mundo prehispánico hasta la Revolución.

A la derecha, el pasado indígena, con Quetzalcóatl, la serpiente emplumada. En el centro, la conquista, la colonia, la independencia y las guerras del siglo diecinueve, todo apretado. Arriba, en el arco central, el águila sobre el nopal. A la izquierda, el México de su tiempo, con obreros, campesinos y Karl Marx señalando el futuro.

En el pasillo del primer piso, Rivera pintó también escenas de la vida en Tenochtitlan. La más famosa muestra el gran mercado de Tlatelolco, con el lago y los volcanes al fondo. Fíjate en la mujer elegante del centro, con flores en el pelo y una pierna tatuada: es una cortesana, y se dice que Rivera le dio la cara de una de sus amantes. Y fíjate en la mujer de espaldas, con la cara de Frida Kahlo, que era su esposa.`,
 reto:"En el mural de la escalera, busca el águila sobre el nopal. ¿Qué tiene en el pico?",
 ans:"Una serpiente, como en la bandera. Es la señal que, según la leyenda, les indicó a los mexicas dónde fundar su ciudad.",
 tip:"La entrada para visitantes suele estar por la calle Moneda, al costado norte, no por la puerta central del Zócalo. Si hay fila larga o está cerrado, no insistas."
},
{
 id:"sanildefonso", name:"Antiguo Colegio de San Ildefonso", hu:"San Ildefonso · murales de Orozco", cats:["extra","dia"], lat:19.43610, lng:-99.13040, r:50, visit:45,
 hours:TUE_SUN("10:00-18:00"), le:30,
 hnote:"Horario y precio aproximados; martes a domingo. Detrás del Templo Mayor, a 3 minutos a pie.",
 short:"Donde nació el muralismo mexicano",
 approach:`Vamos a San Ildefonso, detrás del Templo Mayor. Fue un colegio de los jesuitas en la época colonial y después la escuela preparatoria más importante del país. Aquí, en 1922, el gobierno de la Revolución invitó a un grupo de pintores jóvenes a cubrir las paredes con murales. Así nació el muralismo mexicano.`,
 narr:`Estás en el Antiguo Colegio de San Ildefonso.

Después de la Revolución, el ministro de Educación, José Vasconcelos, tuvo una idea: la mayoría de los mexicanos no sabía leer, así que el arte tenía que estar en las paredes, a la vista de todos, para contar la historia del país. Llamó a Diego Rivera, José Clemente Orozco, David Alfaro Siqueiros y otros.

Los murales de Orozco, en el patio grande, son los más fuertes: la Revolución vista sin héroes, con soldados que se despiden de sus mujeres, campesinos cansados, y una escena famosa, la Trinchera, con tres hombres caídos que forman una cruz.

A los estudiantes conservadores de la época no les gustaron nada estos murales: los rayaron y los atacaron con piedras. Orozco tuvo que volver a pintar varias partes. Hoy son de los murales más admirados del mundo.

Y en este colegio estudió una alumna que se metía en problemas: Frida Kahlo. Aquí conoció a Diego Rivera, que pintaba un mural en el anfiteatro. Ella tenía quince años y le hacía bromas, escondida, mientras él trabajaba.`,
 reto:"En el patio, busca el mural de la Trinchera. ¿Qué forma hacen los cuerpos de los hombres?",
 ans:"Una cruz. Orozco convirtió la escena de guerra en una imagen de sacrificio.",
 tip:"Si te interesa el arte, este es el mejor lugar del Centro para entender el muralismo. Si no, salta directo a la plaza de Santo Domingo, que queda a dos cuadras."
},
{
 id:"santodomingo", name:"Plaza de Santo Domingo", hu:"Plaza de Santo Domingo · Portal de los Evangelistas", cats:["extra","dia"], lat:19.43740, lng:-99.13360, r:70, visit:15,
 hours:ALL7("24h"), le:0,
 hnote:"Plaza pública.",
 short:"La plaza de los escribanos y del palacio de la Inquisición",
 approach:`Vamos a la plaza de Santo Domingo, tres cuadras al norte del Zócalo. Es una de las plazas más bonitas y menos turísticas del Centro. Y tiene una historia oscura: en una de sus esquinas estaba el tribunal de la Santa Inquisición.`,
 narr:`Estás en la plaza de Santo Domingo.

En el lado norte, la iglesia de Santo Domingo, de piedra rojiza. En la esquina noreste, un palacio con la puerta en diagonal, cortando la esquina: era el Palacio de la Inquisición. Durante la colonia, aquí se juzgaba a herejes, judíos conversos, supuestas brujas y blasfemos. Hoy es un museo de medicina.

Y en el lado oeste, bajo los arcos, el Portal de los Evangelistas. Durante siglos, aquí se sentaban los evangelistas, que no eran predicadores sino escribanos: escribían cartas por encargo para la gente que no sabía leer ni escribir. Cartas de amor, reclamos al gobierno, pedidos de dinero a la familia. Todavía quedan algunos, con imprentas pequeñas, que hacen invitaciones, tarjetas y, se dice, algún que otro documento de dudosa legalidad.`,
 reto:"Busca el palacio de la esquina con la puerta en diagonal. ¿Por qué crees que la hicieron así?",
 ans:"Para que la entrada mirara de frente a la plaza y a la iglesia de Santo Domingo, la orden de los dominicos, que controlaba la Inquisición. Es una de las esquinas más originales de la arquitectura colonial.",
 tip:"Es un buen desvío rápido entre el Templo Mayor y Bellas Artes, tomando la calle República de Brasil y después Tacuba."
},
{
 id:"mercadosanjuan", name:"Mercado de San Juan", hu:"Mercado de San Juan Pugibet", cats:["extra","dia","comida"], lat:19.43050, lng:-99.14460, r:50, visit:40,
 hours:ALL7("08:00-17:00"), le:15,
 hnote:"Horario aproximado; los locales cierran temprano por la tarde.",
 short:"El mercado de los cocineros: quesos, frutas exóticas y bichos",
 approach:`Vamos al Mercado de San Juan, a unas cuadras al sur de la Alameda. Es el mercado al que van los chefs de la ciudad a comprar lo que no se consigue en otro lado: carnes exóticas, quesos importados, hongos raros, frutas de todo el país. Y se puede probar casi todo.`,
 narr:`Estás en el Mercado de San Juan.

Recorre los pasillos sin apuro. Vas a ver frutas que seguramente no conoces: mamey, con la pulpa anaranjada y dulce; zapote negro, que parece chocolate; pitaya, chicozapote, guanábana. Muchos puestos te dan a probar.

Hay también una tradición muy prehispánica: los insectos. Chapulines, que son saltamontes tostados con limón y chile; escamoles, que son huevos de hormiga y se les llama el caviar mexicano; y gusanos de maguey. Los mexicas ya los comían, y hoy son un lujo en los restaurantes de alta cocina.

Si te animas, busca los puestos que preparan tacos o tostadas en el momento con lo que venden: hay de todo, desde pulpo hasta carnes que no verías en otro lugar.`,
 reto:"Prueba un chapulín. ¿A qué te sabe?",
 ans:"Sobre todo a limón, sal y chile, con un toque tostado. La textura es crocante. La mayoría de la gente se sorprende de que es más rico de lo que esperaba.",
 tip:"Pide siempre el precio antes de que te sirvan, sobre todo en las carnes exóticas, que se venden por peso."
},
{
 id:"garibaldi", name:"Plaza Garibaldi", hu:"Plaza Garibaldi · mariachis", cats:["extra","dia"], lat:19.44045, lng:-99.13920, r:80, visit:30,
 hours:ALL7("24h"), le:0,
 hnote:"De día está tranquila y con menos mariachis. La zona de alrededor no es buena para caminar: ve y vuelve en Uber.",
 short:"La plaza de los mariachis",
 approach:`Vamos a la Plaza Garibaldi, la casa de los mariachis. Te recomiendo ir en Uber: son unos minutos, y las calles de alrededor no son las más seguras para caminar con cara de turista.`,
 narr:`Estás en la Plaza Garibaldi.

El mariachi nació en el estado de Jalisco, en el occidente de México, y llegó a la capital a principios del siglo veinte. Desde los años veinte, los músicos se juntaban en esta plaza a esperar clientes. Hoy es el lugar donde se contrata un mariachi para una fiesta, una serenata o una pedida de mano: los grupos esperan con sus trajes de charro, y quien quiere música se acerca, negocia el precio y elige las canciones.

En 2011, la Unesco declaró el mariachi Patrimonio Cultural Inmaterial de la Humanidad. Aquí mismo está el Museo del Tequila y el Mezcal.

Si quieres una canción, pregunta el precio por canción antes de que empiecen. Pide un clásico: Cielito lindo, El rey o Volver, volver.`,
 reto:"Cuenta los instrumentos de un grupo de mariachis. ¿Cuál es el más grande?",
 ans:"El guitarrón, una guitarra enorme de cuerpo profundo que hace los bajos. Los mariachis llevan también violines, trompetas, guitarra y vihuela.",
 tip:"De día hay menos ambiente que de noche, pero igual suele haber grupos. Pacta el precio antes."
},
{
 id:"antropologia", name:"Museo Nacional de Antropología", hu:"Museo Nacional de Antropología · Chapultepec", cats:["extra","dia"], lat:19.42600, lng:-99.18630, r:90, visit:120,
 hours:TUE_SUN("09:00-18:00"), le:30,
 hnote:"Martes a domingo, 9:00 a 18:00. Entrada para extranjeros: 210 pesos (2026). Queda lejos del Centro: 20 a 30 minutos en Uber desde el Zócalo, y más de 45 hasta el aeropuerto. Si lo eliges, reemplaza parte del Centro.",
 short:"El mejor museo de México, con la Piedra del Sol",
 approach:`Vamos al Museo Nacional de Antropología, en el bosque de Chapultepec. Es uno de los grandes museos del mundo y queda lejos del Centro, así que este tramo es en Uber.

Mientras vas, un dato: en el museo hay piezas de todas las culturas antiguas de México, de los olmecas a los mayas. Si lo recorrieras entero, necesitarías un día completo. Tú vas a ir a lo esencial.`,
 narr:`Estás en el Museo Nacional de Antropología, inaugurado en 1964.

Al entrar, en el patio, mira el gran paraguas: una columna de bronce que sostiene un techo enorme, del que cae una cortina de agua. Representa un árbol de la vida.

Ve directo a la Sala Mexica, al fondo del patio. Ahí está la pieza más famosa de México: la Piedra del Sol, mal llamada calendario azteca. Es un disco de basalto de casi cuatro metros y veinticuatro toneladas. En el centro hay un rostro con la lengua afuera, que es un cuchillo de sacrificio: puede ser el dios del sol o el de la tierra. Alrededor están los cuatro soles, las cuatro eras del mundo que, según los mexicas, ya habían sido destruidas, y los veinte signos de los días.

Fue enterrada después de la conquista, y apareció en 1790, cuando se empedraba el Zócalo. Estuvo casi un siglo empotrada en una torre de la Catedral, a la vista de todos.

En la misma sala busca la Coatlicue, la diosa madre, con falda de serpientes y collar de manos y corazones. Era tan aterradora que, cuando la desenterraron, los frailes la volvieron a enterrar.

Si te sobra tiempo, la sala maya tiene la reproducción de la tumba del rey Pakal de Palenque, con su máscara de jade.`,
 reto:"En la Piedra del Sol, ¿qué hay en el centro del rostro, saliendo de la boca?",
 ans:"Una lengua en forma de cuchillo de pedernal, de sacrificio. El rostro tiene garras a los lados, sosteniendo corazones.",
 tip:"Solo vale la pena si cambias el Centro por esto. Ve en Uber, compra la entrada al llegar y vuelve en Uber directo al aeropuerto a más tardar a las 15:45."
},
/* ======================= COMER ======================= */
{
 id:"elmoro", name:"Churrería El Moro", hu:"El Moro · Eje Central 42", cats:["imperdible","comida"], lat:19.43290, lng:-99.14125, r:35, visit:25,
 hours:ALL7("24h"), le:0,
 hnote:"La sucursal histórica del Eje Central abre todo el día (horario aproximado). Suele haber fila, pero avanza rápido.",
 short:"Churros con chocolate desde 1935",
 approach:`Vamos a la churrería El Moro, a una cuadra de Bellas Artes. La abrió en 1935 un inmigrante español, Francisco Iriarte, y desde entonces no ha cambiado la receta.`,
 narr:`Estás en El Moro.

Mira a los churreros trabajar a través del vidrio: la masa sale en una espiral larga dentro del aceite y la cortan después en tiras. Aquí se piden los churros con azúcar y canela, y para mojar, una taza de chocolate. Hay varios estilos: el mexicano, con canela, que es más ligero; el español, espeso; el francés, más suave; y el especial.

El azulejo azul y blanco del local es parte del encanto. Muchas familias de la ciudad tienen la costumbre de venir aquí después del cine o en la madrugada, después de una fiesta: por eso abre tantas horas.`,
 reto:"¿Cuántos churros trae una orden?",
 ans:"Normalmente cuatro. Un truco: pide el chocolate mexicano, que es el más típico.",
 tip:"Ideal como postre después del almuerzo, justo antes de pedir el Uber al aeropuerto."
},
{
 id:"cocuyos", name:"Taquería Los Cocuyos", hu:"Los Cocuyos · Bolívar", cats:["comida"], lat:19.43070, lng:-99.13740, r:30, visit:25,
 hours:ALL7("24h"), le:0,
 hnote:"Puesto pequeño, se come de pie. Abre prácticamente todo el día. Lleva efectivo.",
 short:"Tacos de suadero y longaniza, en la taquería que hizo famosa Bourdain",
 approach:`Vamos a Los Cocuyos, una taquería diminuta que se hizo famosa en el mundo entero cuando el cocinero Anthony Bourdain la puso en su programa. Funciona desde 1980, y es casi un mostrador con un gran cazo de metal donde se cocinan las carnes.`,
 narr:`Estás en Los Cocuyos.

Mira el gran comal redondo, con un círculo en el centro y un anillo alrededor: las carnes se cocinan lentamente en su propia grasa. Es la técnica de la ciudad para el suadero, un corte de res muy jugoso.

Pide un taco de suadero y uno campechano, que mezcla suadero con longaniza. Si eres valiente, de cabeza, de ojo o de lengua: aquí son una especialidad.

Ahora, la regla del taco: se come con la mano, inclinando la cabeza, no el taco. Arriba se le pone cebolla con cilantro, unas gotas de limón y salsa. Pregunta cuál pica menos, porque en México "no pica" a veces significa que pica bastante.`,
 reto:"Mira las salsas del mostrador. ¿Cuál crees que pica más?",
 ans:"Casi siempre, la más oscura o la roja con semillas. Prueba una gota primero.",
 tip:"Pide de a dos o tres tacos y repite si te quedaste con hambre. Es más rápido que un restaurante: perfecto si vas justo de tiempo."
},
{
 id:"cardenal", name:"El Cardenal", hu:"Restaurante El Cardenal · Palma 23", cats:["comida"], lat:19.43340, lng:-99.13550, r:30, visit:60,
 hours:ALL7("08:00-18:30"), le:45,
 hnote:"Horario aproximado. Los sábados al mediodía suele haber espera: llega antes de las 13:30.",
 short:"Cocina mexicana clásica en una casona del Centro",
 approach:`Vamos a El Cardenal, uno de los restaurantes clásicos de la ciudad. Es el lugar al que los chilangos llevan a las visitas cuando quieren mostrar buena comida mexicana de toda la vida.`,
 narr:`Estás en El Cardenal.

Es un buen lugar para probar platos que no se comen en la calle. Te sugiero empezar con una sopa de tortilla, o con escamoles, los huevos de hormiga salteados con mantequilla y epazote, si estás en temporada y te animas. De fondo, un mole poblano: pollo bañado en una salsa espesa de chiles, especias y un poco de chocolate. Cuenta la leyenda que lo inventaron unas monjas de Puebla para un virrey, mezclando todo lo que tenían en la cocina.

El pan dulce de la casa, y su chocolate, también son famosos. Si es por la mañana, pide una concha, el pan redondo con la cubierta de azúcar en forma de caracol.`,
 reto:"Mira la carta: ¿cuántos chiles distintos se mencionan?",
 ans:"Muchos: ancho, mulato, pasilla, chipotle, guajillo, poblano. El mole poblano lleva varios de ellos a la vez.",
 tip:"Es la opción para un almuerzo más tranquilo y sentado. Calcula una hora."
},
{
 id:"tacuba", name:"Café de Tacuba", hu:"Café de Tacuba · Tacuba 28", cats:["comida"], lat:19.43640, lng:-99.13800, r:30, visit:50,
 hours:ALL7("08:00-23:30"), le:45,
 hnote:"Horario aproximado.",
 short:"Un clásico desde 1912, con azulejos, vitrales y enchiladas",
 approach:`Vamos al Café de Tacuba, que abrió en 1912 en una casona del siglo diecisiete. El nombre te puede sonar: el grupo de rock mexicano Café Tacvba se llama así por este café.`,
 narr:`Estás en el Café de Tacuba.

Mira las paredes: azulejos de Puebla, vitrales, cuadros antiguos y techos altos. Es como comer dentro de un convento. Aquí se celebró, según cuentan, la fiesta de bodas del pintor Diego Rivera con su segunda esposa, Lupe Marín.

Pide unas enchiladas o unos tamales con un chocolate caliente. Y si quieres terminar con algo dulce, el pastel tres leches, empapado en tres tipos de leche.`,
 reto:"¿Puedes encontrar algún vitral con una figura religiosa?",
 ans:"Sí, varios vitrales y cuadros tienen motivos religiosos y coloniales: la casa perteneció a un convento.",
 tip:"Queda a dos cuadras de Bellas Artes por la calle Tacuba. Buena opción si el almuerzo coincide con ese tramo."
},
{
 id:"corona", name:"Salón Corona", hu:"Salón Corona · Bolívar 24", cats:["comida"], lat:19.43310, lng:-99.13755, r:30, visit:35,
 hours:ALL7("08:00-23:59"), le:30,
 hnote:"Horario aproximado. Cantina familiar, ruidosa y rápida.",
 short:"Tacos, tortas y cerveza de barril en una cantina de 1928",
 approach:`Vamos al Salón Corona, una cantina popular que abrió en 1928. Es ruidosa, rápida y siempre está llena de gente de todos lados: oficinistas, familias y fanáticos del fútbol.`,
 narr:`Estás en el Salón Corona.

Es el lugar para probar la cerveza de barril mexicana con algo para picar. La especialidad son los tacos de bacalao y las tortas, que son sándwiches en pan blanco crocante. Pide una torta de pierna o unos tacos de pulpo.

Fíjate en las pantallas: si hay partido, todos gritan a la vez. El fútbol en México se vive con pasión, y los equipos de la ciudad, el América, los Pumas y el Cruz Azul, tienen rivalidades que dividen familias.`,
 reto:"Pide una michelada y descubre qué tiene además de cerveza.",
 ans:"Limón, sal en el borde y, según el estilo, salsas picantes, salsa inglesa y chile. Hay versiones más suaves: pregunta por una chelada, que lleva solo limón y sal.",
 tip:"Rápido y barato. Ideal si quieres comer algo en media hora."
},
{
 id:"pavo", name:"La Casa del Pavo", hu:"La Casa del Pavo · Motolinía 40", cats:["comida"], lat:19.43180, lng:-99.13640, r:30, visit:30,
 hours:ALL7("09:00-21:00"), le:30,
 hnote:"Horario aproximado. Fonda sencilla, desde 1901.",
 short:"La fonda de las tortas de pavo, salió en la película Roma",
 approach:`Vamos a La Casa del Pavo, una fonda que funciona desde 1901. Es tan de la ciudad que aparece en una escena de Roma, la película de Alfonso Cuarón que ganó el Oscar.`,
 narr:`Estás en La Casa del Pavo.

Aquí se come pavo, que en México se llama guajolote, un animal domesticado por los pueblos indígenas mucho antes de que llegaran los españoles. Pide una torta de pavo, con aguacate, o unos tacos. Si tienes hambre de verdad, el plato de pavo con mole.

Es un lugar sencillo, de mesas compartidas y meseros que llevan décadas atendiendo. Comida de verdad, sin pretensiones.`,
 reto:"¿Sabías que el pavo es originario de México? ¿Cómo le dicen los mexicanos?",
 ans:"Guajolote, del náhuatl huexólotl. Los españoles lo llevaron a Europa en el siglo dieciséis.",
 tip:"Buena opción rápida y económica entre el Zócalo y la calle Madero."
},
{
 id:"limosneros", name:"Limosneros", hu:"Limosneros · Allende 3", cats:["comida"], lat:19.43660, lng:-99.13900, r:30, visit:70,
 hours:["13:00-18:00","","13:00-23:00","13:00-23:00","13:00-23:00","13:00-23:00","13:00-23:00"], le:60,
 hnote:"Horario aproximado. Conviene reservar. Es la opción más cara.",
 short:"Cocina mexicana de autor, para un almuerzo especial",
 approach:`Vamos a Limosneros, un restaurante de cocina mexicana contemporánea. El nombre viene de que el edificio está sobre un antiguo canal donde, en la época colonial, los mendigos pedían limosna.`,
 narr:`Estás en Limosneros.

Aquí la cocina mexicana se reinterpreta con ingredientes de todo el país. Busca en la carta algo con insectos, como escamoles o chapulines, si quieres probarlos en versión fina, o algún plato con mole. Y para tomar, una buena selección de mezcales: pide que te recomienden uno suave y que te lo sirvan como corresponde, con naranja y sal de gusano.

Es el almuerzo para darse un gusto. Calcula más de una hora.`,
 reto:"Si pides mezcal, mira cómo te lo sirven. ¿Qué lo acompaña?",
 ans:"Rodajas de naranja y sal de gusano, una sal mezclada con chile y gusano de maguey tostado y molido. El mezcal se toma a sorbos, nunca de golpe.",
 tip:"Solo si vas con tiempo: es un almuerzo largo. Ojo con el mezcal: vuelas a las 19:50."
},
{
 id:"balcon", name:"Balcón del Zócalo", hu:"Terraza del Hotel Zócalo Central", cats:["extra","comida"], lat:19.43355, lng:-99.13420, r:30, visit:30,
 hours:ALL7("08:00-23:00"), le:30,
 hnote:"Horario aproximado. Puede haber espera para las mesas del borde.",
 short:"Un café con la mejor vista del Zócalo y la Catedral",
 approach:`Vamos al Balcón del Zócalo, la terraza de un hotel en la esquina de la plaza. Es el lugar para ver el Zócalo y la Catedral desde arriba, sentado, con algo en la mano.`,
 narr:`Estás en el Balcón del Zócalo.

Desde aquí se entiende el tamaño de la plaza: casi doscientos metros por lado. Mira la bandera en el centro, la Catedral a la izquierda, el Palacio Nacional al frente, y abajo, en la esquina, el Templo Mayor.

Pide un café de olla, el café típico mexicano, preparado en olla de barro con canela y piloncillo, que es azúcar de caña sin refinar. O un agua fresca, si hace calor.`,
 reto:"Desde aquí, ¿puedes ver las ruinas del Templo Mayor?",
 ans:"Sí, al fondo a la derecha, junto a la Catedral, se ven las excavaciones con sus techos protectores.",
 tip:"Es el mejor lugar para una foto de toda la plaza."
}
];
