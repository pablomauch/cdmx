/* ======================= FOTOS (Wikimedia Commons) ======================= */
const WM = f => "https://commons.wikimedia.org/wiki/Special:FilePath/" + encodeURIComponent(f) + "?width=1200";
const PH = {
  zocalo:   WM("Plaza de la Constitución - Zócalo de la Ciudad de México - 6.jpg"),
  zocCat:   WM("Mexico City Zocalo Cathedral.jpg"),
  catedral: WM("Catedral Metropolitana de la Ciudad de México 1.jpg"),
  templo:   WM("Templo Mayor 2015 010.jpg"),
  temploC:  WM("TemploMayorCathedralMexicoCity.JPG"),
  coyol:    WM("La Coyolxauhqui en el Templo Mayor 2015.jpg"),
  bellas:   WM("Palacio de Bellas Artes, Mexico City, MX.jpg"),
  bellasN:  WM("Palacio de Bellas Artes CDMX.JPG"),
  bellasT:  WM("Palacio bellas artes desde torre latino.jpg"),
  azulejos: WM("Casa de Azulejos 3.jpg"),
  postal:   WM("Palacio Postal, México D.F., México, 2013-10-16, DD 54.JPG"),
  postalT:  WM("Palacio Postal, México D.F., México, 2013-10-16, DD 59.JPG"),
  torre:    WM("Torre Latinoamericana y Calle Madero.JPG"),
  madero:   WM("Avenida Francisco I. Madero, Centro Histórico, Ciudad de México - Torre Latinoamericana.jpg"),
  sol:      WM("Piedra del Sol - Sala Mexica del Museo Nacional de Antropología.jpg"),
  vista:    WM("Zocalo and surroundings as seen from Torre Latinoamericana, Mexico City.jpg")
};
const IMG = { zocalo:PH.zocalo, catedral:PH.catedral, templomayor:PH.templo, madero:PH.madero, azulejos:PH.azulejos, torrelatino:PH.torre,
  bellasartes:PH.bellas, palaciopostal:PH.postal, antropologia:PH.sol, balcon:PH.zocCat };
/* sin foto propia: fondo de color + ícono */
const PICON = { alameda:"🌳", palacionacional:"🎨", sanildefonso:"🖌️", santodomingo:"✍️", mercadosanjuan:"🥭", garibaldi:"🎺",
  elmoro:"🥖", cocuyos:"🌮", cardenal:"🍲", tacuba:"☕", corona:"🍺", pavo:"🦃", limosneros:"🍽️", hotel:"✈️" };
const SLIDES = [
  [PH.zocalo,"El Zócalo, el corazón del país"],
  [PH.bellas,"El Palacio de Bellas Artes"],
  [PH.templo,"El Templo Mayor de Tenochtitlan"],
  [PH.catedral,"La Catedral Metropolitana"],
  [PH.postal,"El Palacio Postal"],
  [PH.azulejos,"La Casa de los Azulejos"],
  [PH.vista,"La ciudad desde la Torre Latinoamericana"]
];
const SPLASH = [PH.bellasN, PH.zocalo, PH.templo, PH.postalT, PH.bellasT];
