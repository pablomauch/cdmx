/* ======================= VISITA GUIADA EN PROFUNDIDAD =======================
   Se suman a CHAPTERS: al llegar, la guía encadena el relato principal y estas historias.  */
const DEEP = {};
for(const k in DEEP){ CHAPTERS[k]=(CHAPTERS[k]||[]).concat(DEEP[k]); }
