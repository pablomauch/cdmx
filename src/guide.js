/* ======================= HISTORIAS DE GUÍA (flujo continuo) =======================
   Se eligen por cercanía (lat/lng) o, si no tienen lugar, como historia general.      */
const GUIDE = [
 {id:"aguila", t:"El águila sobre el nopal", x:`Te cuento la leyenda de la fundación. Los mexicas eran un pueblo nómada que venía del norte, de un lugar mítico llamado Aztlán. De ahí viene la palabra azteca. Su dios, Huitzilopochtli, les había prometido una tierra, y les dio una señal para reconocerla: un águila parada sobre un nopal, devorando una serpiente.

Caminaron durante generaciones. Cuando llegaron al valle de México, las mejores tierras ya tenían dueño, y los otros pueblos los trataban como intrusos. Los arrinconaron en unos islotes pantanosos del lago. Y ahí, en 1325, según la leyenda, vieron el águila.

Sobre ese pantano construyeron, en menos de doscientos años, una ciudad de canales, templos y jardines flotantes. La escena está hoy en el centro de la bandera de México.`},
 {id:"chinampas", t:"Una ciudad sobre el agua", x:`Tenochtitlan era una ciudad de canales, como Venecia. La gente se movía en canoas. Tres grandes calzadas la unían a tierra firme, y un acueducto de piedra traía agua dulce desde el cerro de Chapultepec, porque el agua del lago era salada.

Para cultivar, los mexicas inventaron las chinampas: islas artificiales de barro y raíces, ancladas con árboles, donde sembraban maíz, frijol, calabaza, chile y flores. Daban varias cosechas al año. Todavía existen en Xochimilco, al sur de la ciudad, donde los paseos en trajinera, las barcas de colores, son un clásico de los domingos.

Después de la conquista, los españoles fueron rellenando los canales para hacer calles. Muchas de las calles del Centro que estás caminando fueron canales.`},
 {id:"malinche", t:"La Malinche", x:`En la conquista de México hay una figura clave de la que poco se habla fuera del país: una mujer indígena llamada Malinalli, que los españoles bautizaron como Marina y la historia recuerda como la Malinche.

Fue regalada a Cortés como esclava, junto con otras diecinueve mujeres, en la costa de Tabasco. Hablaba náhuatl y maya, y aprendió español rápidamente. Se convirtió en la intérprete y consejera de Cortés: sin ella, la conquista habría sido casi imposible. Tuvo un hijo con él, Martín, considerado uno de los primeros mestizos.

Durante siglos fue vista como una traidora. En México, la palabra malinchista se usa todavía para hablar de alguien que prefiere lo extranjero a lo propio. Hoy muchos historiadores la ven de otro modo: una mujer esclavizada que sobrevivió como pudo en un mundo que se derrumbaba.`},
 {id:"virgen", t:"La Virgen de Guadalupe", x:`Si ves imágenes de una virgen morena con un manto verde azulado lleno de estrellas, es la Virgen de Guadalupe, la figura más querida de México.

Según la tradición, en diciembre de 1531, diez años después de la conquista, se le apareció a un indígena llamado Juan Diego en el cerro del Tepeyac, al norte de la ciudad. El obispo no le creía, y la Virgen le pidió que juntara rosas en el cerro, en pleno invierno. Cuando Juan Diego abrió su manta frente al obispo, cayeron las rosas y apareció la imagen de la Virgen pintada en la tela.

La basílica que guarda esa manta es el santuario católico más visitado del mundo. Y justo en estos días, en las semanas antes del 12 de diciembre, que es su fiesta, millones de peregrinos caminan desde todo el país para llegar a ella. Quizás veas grupos de peregrinos con estandartes por la ciudad.`},
 {id:"revolucion", t:"La Revolución en el Centro", x:`En 1910, el país llevaba más de treinta años gobernado por Porfirio Díaz, que modernizó México con trenes y edificios afrancesados, pero con una enorme desigualdad: la mayoría de los campesinos no tenía tierra.

Francisco Madero lo desafió en elecciones y llamó a levantarse en armas. En el norte surgió Pancho Villa, con su caballería; en el sur, Emiliano Zapata, con su lema "la tierra es de quien la trabaja". Díaz se fue al exilio. Lo que siguió fueron diez años de guerra, con alrededor de un millón de muertos.

En diciembre de 1914, Villa y Zapata entraron juntos a la ciudad. Se sacaron una foto famosa en el Palacio Nacional: Villa sentado en la silla presidencial, riéndose, y Zapata a su lado, serio, con su sombrero en las rodillas. Villa dijo después que la silla era demasiado incómoda para él.`},
 {id:"diadmuertos", t:"El Día de Muertos", x:`Si ves calaveras de colores, figuras de esqueletos elegantes o flores anaranjadas en las tiendas, son restos del Día de Muertos, que acaba de pasar, el 1 y 2 de noviembre.

En México se cree que esos días las almas de los muertos vuelven a visitar a sus familias. Se les arma un altar en casa con sus fotos, la comida y la bebida que les gustaba, velas, pan de muerto y flores de cempasúchil, que con su color y su olor les marcan el camino.

La Catrina, la calavera de mujer con sombrero de plumas, la inventó un grabador, José Guadalupe Posada, a principios del siglo veinte, para burlarse de los mexicanos ricos que se vestían a la francesa. Diego Rivera la hizo famosa en su mural de la Alameda. La muerte, en México, es algo con lo que se convive y hasta se bromea.`},
 {id:"maiz", t:"El país del maíz", x:`El maíz se domesticó en México hace unos nueve mil años, a partir de una planta silvestre con mazorcas diminutas, el teocintle. Para los pueblos mesoamericanos era sagrado: según el libro maya del Popol Vuh, los dioses crearon a los seres humanos con masa de maíz.

La tortilla se hace con un proceso inventado aquí, la nixtamalización: el maíz se cocina con cal, lo que lo hace más nutritivo y fácil de moler. Sin ese truco, comer solo maíz produce enfermedades. Por eso, cuando el maíz llegó a Europa sin la receta, hubo epidemias de pelagra entre los campesinos pobres.

Hoy un mexicano come en promedio más de setenta kilos de tortilla por año. Fíjate en las tortillerías del Centro: venden por kilo, calientes, envueltas en papel.`},
 {id:"ruido", t:"Los sonidos del Centro", x:`Presta atención a los sonidos del Centro. Ese silbido agudo y largo que se oye a veces es el carrito del camotero, que vende camotes y plátanos asados: el vapor de su horno sale por un silbato.

Esa campanita es el camión de la basura: los vecinos salen a entregar sus bolsas cuando la oyen. Y si escuchas una voz grabada que repite "se compran colchones, tambores, refrigeradores, estufas, lavadoras, microondas, o algo de fierro viejo que vendan", es uno de los sonidos más famosos de la ciudad: lo grabó una niña en los años noventa, y hoy suena en camionetas de todo el país.`}
];
