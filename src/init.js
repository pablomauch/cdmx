/* ======================= ARRANQUE ======================= */
view="plan";
/* traer la voz elegida en otras apps del mismo sitio */
(function migrate(){ try{ if(!localStorage.getItem("cdmx_prefs")){ const t=JSON.parse(localStorage.getItem("vie_prefs")||localStorage.getItem("bud_prefs")||localStorage.getItem("toledo_prefs")||"null"); if(t){ ["rate","prov","key","ovoice","evoice","auto","sys","voiceURI","voice","v2"].forEach(k=>{ if(t[k]!=null) prefs[k]=t[k]; }); if(t.voiceURI&&!t.sys) delete prefs.sys; sysLang=prefs.sys||null; store.set("cdmx_prefs",prefs); if(prefs.rate) rate=prefs.rate; if(prefs.auto===false) autoVoice=false; loadVoices(); } } }catch(e){} })();
/* la clave de voz premium vive en el teléfono: si acá falta, la toma de la app de Budapest o de Toledo (mismo sitio) */
(function shareKey(){ try{ if(prefs.key) return;
  for(const k of ["vie_prefs","bud_prefs","toledo_prefs"]){ const t=JSON.parse(localStorage.getItem(k)||"null");
    if(t&&t.key){ prefs.key=t.key; prefs.prov=t.prov||prefs.prov; if(t.ovoice) prefs.ovoice=t.ovoice; if(t.evoice) prefs.evoice=t.evoice; store.set("cdmx_prefs",prefs); setTimeout(()=>toast("🔑 Usando la voz premium que configuraron en "+({vie_prefs:"Viena",bud_prefs:"Budapest"}[k]||"Toledo")),1500); return; } }
 }catch(e){} })();
{ const _up=updatePlayer; updatePlayer=function(){ _up();
  /* el reproductor solo aparece cuando hay algo que escuchar: algo sonando o un recorrido en marcha */
  const show=!$("#app").classList.contains("hidden") && (speaking||paused||(view!=="plan"&&STOPS.length>0));
  $("#player").classList.toggle("hidden",!show); document.body.classList.toggle("hasplayer",show); const on=speaking&&!paused; const p=pdId&&P(pdId); $("#pd").classList.toggle("playing",!!(on&&p&&nowLabel===p.name)); const pl=$("#pdListen .pl"); if(pl) pl.textContent=(on&&p&&nowLabel===p.name)?"❚❚":"▶"; }; }
function enterApp(){
  unlockAudio();
  $("#landing").classList.add("hidden"); $("#app").classList.remove("hidden"); updatePlayer();
  window.scrollTo({top:0}); startGeo();
}
function restoreActive(){
  const a=store.get("cdmx_active"); if(!a||!a.ids||!a.ids.length) return false;
  STOPS=a.ids.map(P).filter(Boolean); if(!STOPS.length) return false;
  activeDay=a.day||curDay; idx=Math.min(a.idx||0,STOPS.length-1); if(visited[STOPS[idx].id]){ const n=STOPS.findIndex(s=>!visited[s.id]); if(n>=0) idx=n; }
  return true;
}
$("#go").onclick=()=>{ enterApp(); goPlanner(); };
{ const a=store.get("cdmx_active"); if(a&&a.ids&&a.ids.length&&a.ids.some(id=>!visited[id])){ const d=DAYS.find(x=>x.k===a.day); const r=$("#resume"); r.classList.remove("hidden"); r.textContent=`▶ Seguir el recorrido del ${d?d.label:"día"} (${a.ids.filter(id=>visited[id]).length} de ${a.ids.length} visitados)`;
  r.onclick=()=>{ enterApp(); if(restoreActive()){ startCompass(); keepAwake(); initMap(); beginLeg(false); } else goPlanner(); }; } }
const _beginLeg=beginLeg; beginLeg=function(intro){ if(!map) initMap(); else rebuildStopMarkers(); _beginLeg(intro); };
updStoryCount(); $("#score").textContent="⭐ "+quizState.score;

$("#bNextStory").onclick=()=>{ unlockAudio(); const s=STOPS[idx], ch=CHAPTERS[s.id]||[]; if(!ch.some((c,k)=>!told["ch_"+s.id+"_"+k])){ toast("Ya te conté todas las historias de este lugar"); return; } nextStory(); };
/* ======================= CUENTA REGRESIVA DE LA ESCALA ======================= */
(function layover(){
  const OFF=-6, at=(h,m)=>Date.UTC(2026,11,5,h-OFF,m), LAND=at(8,25), LEAVE=at(16,0), FLY=at(19,50);
  const fmtD=ms=>{ const m=Math.max(0,Math.floor(ms/60000)), h=Math.floor(m/60); return h>=24?`${Math.floor(h/24)} d ${h%24} h`:`${h} h ${String(m%60).padStart(2,"0")}`; };
  let warned={};
  function tick(){
    const n=Date.now(), p=$("#leftPill"), c=$("#cdChip");
    let t;
    if(n<LAND) t=`✈️ Faltan ${fmtD(LAND-n)}`;
    else if(n<LEAVE) t=`⏳ ${fmtD(LEAVE-n)} para volver`;
    else if(n<FLY) t=`✈️ ¡A la T1! Vuelo ${fmtD(FLY-n)}`;
    else t="✈️ Buen viaje";
    if(p){ p.textContent=n<LAND?`✈️ ${fmtD(LAND-n)}`:n<LEAVE?`⏳ ${fmtD(LEAVE-n)}`:n<FLY?"✈️ ¡A la T1!":"✈️"; p.className="pill "+(n>=LAND&&n<LEAVE&&LEAVE-n<45*60?"warn":(n>=LEAVE&&n<FLY?"warn":"")); }
    if(c) c.textContent=n<LAND?`⏳ Sábado 5 de diciembre · faltan ${fmtD(LAND-n)}`:t;
    if(n>=LAND&&n<FLY){
      const left=LEAVE-n;
      [[60,"⏰ Queda una hora para pedir el Uber al aeropuerto. Ve cerrando el recorrido."],[30,"⏰ En media hora tienes que salir al aeropuerto. Si estás almorzando, pide la cuenta."],[0,"✈️ Son las 16:00: hora de pedir el Uber o DiDi a la Terminal 1."]].forEach(([m,msg])=>{
        if(left<=m*60000&&left>(m-10)*60000&&!warned[m]){ warned[m]=1; toast(msg); try{ if(autoVoice) sayBetween(msg.replace(/^\S+ /,"")); }catch(e){} }
      });
    }
  }
  tick(); setInterval(tick,30000);
})();
/* botón ✕ arriba en todas las hojas */
document.querySelectorAll("[data-x]").forEach(b=>b.onclick=()=>{ const k=b.dataset.x; if(k==="tips") openTips(false); else if(k==="pro") openProl(false); else openSheet(false); });
/* reiniciar la experiencia: borra todo lo guardado menos la voz */
{ let arm=false, t=null; const b=$("#bReset");
  if(b) b.onclick=()=>{
    if(!arm){ arm=true; b.textContent="Toca otra vez para borrar todo"; clearTimeout(t); t=setTimeout(()=>{ arm=false; b.textContent="↺ Reiniciar la experiencia"; },5000); return; }
    try{ stopVoice(); }catch(e){}
    try{ Object.keys(localStorage).filter(k=>k.startsWith("cdmx_")&&k!=="cdmx_prefs").forEach(k=>localStorage.removeItem(k)); }catch(e){}
    toast("✓ Listo: la app quedó como nueva"); setTimeout(()=>location.replace(location.pathname+"?v="+Date.now()),900);
  }; }
