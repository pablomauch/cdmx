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
  activeDay=a.day||curDay; const target=a.ids[Math.min(a.idx||0,a.ids.length-1)];
  /* se retoma con el orden fijo del plan; si ibas a un lugar fuera del plan, se intercala en su lugar */
  STOPS=(plan[activeDay]&&plan[activeDay].length?orderIds(activeDay):a.ids).map(P).filter(Boolean);
  if(target&&!STOPS.some(s=>s.id===target)&&P(target)){ const f=STOPS.findIndex(s=>!visited[s.id]); STOPS.splice(f<0?STOPS.length:f,0,P(target)); }
  if(!STOPS.length) return false;
  idx=Math.max(0,STOPS.findIndex(s=>s.id===target));
  if(visited[STOPS[idx].id]&&(store.get("cdmx_live")||{}).mode!=="stop"){ const n=nextUnvisited(); if(n>=0) idx=n; }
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

/* si iOS recargó la app mientras caminabas (cambiaste de app, bloqueaste el teléfono), vuelve directo
   al recorrido, al mismo destino y sin volver a narrar desde el principio */
(function autoResume(){ try{
  const live=store.get("cdmx_live"), a=store.get("cdmx_active");
  if(!live||!a||!a.ids||!a.ids.length||Date.now()-live.t>8*3600*1000||live.view==="plan") return;
  if(!a.ids.some(id=>!visited[id])) return;
  const sp=$("#splash"); if(sp) sp.remove();
  enterApp(); if(!restoreActive()){ goPlanner(); return; }
  startCompass(); keepAwake(); if(!map) initMap(); else rebuildStopMarkers();
  if(live.mode==="stop" && STOPS[idx] && visited[STOPS[idx].id]){ mode="stop"; view="guide"; render(); }
  else { mode="walk"; view="guide"; startLeg(); render(); }
  setTimeout(()=>{ if(map) map.resize(); },120);
  toast("↩︎ Seguimos donde estabas: "+STOPS[idx].name);
}catch(e){} })();
/* guarda el estado al salir de la app y cada tanto, para poder retomarlo */
document.addEventListener("visibilitychange",()=>{ if(document.visibilityState==="hidden"&&STOPS.length&&view!=="plan") save(); });
addEventListener("pagehide",()=>{ if(STOPS.length&&view!=="plan") save(); });
setInterval(()=>{ if(STOPS.length&&view!=="plan") save(); },15000);

/* ======================= FICHA RÁPIDA AL TOCAR UN PUNTO DEL MAPA ======================= */
function mapPop(id){
  const p=P(id); if(!p) return;
  let el=$("#mpop"); if(!el){ el=document.createElement("div"); el.id="mpop"; document.body.appendChild(el); }
  const i=STOPS.findIndex(s=>s.id===id), cur=STOPS.length&&i===idx&&view!=="plan";
  const d=pos?walkD(pos,p):null;
  const dTx=d==null?"":(d<1000?Math.round(d/10)*10+" m":(d/1000).toFixed(1).replace(".",",")+" km")+" a pie · ~"+Math.max(1,Math.round(legMin(d)))+" min";
  const n=new Date(); const w=win(p,n.getDay()); const stt=w&&w.all?{k:"ok",t:"Siempre abierto"}:statusAt(p,n.getDay(),n.getHours()*60+n.getMinutes());
  el.innerHTML=`<button class="mp-x" aria-label="Cerrar">✕</button>
   <div class="mp-top"><div class="mp-th" style="${thumbStyle(id)}">${thumbInner(id)}</div>
   <div class="mp-tx"><b>${p.name}</b><span>${p.short||""}</span>
   <em>${i>=0?"Parada "+(i+1)+(visited[id]?" · ✓ visitada":"")+" · ":""}<i class="${stt.k}">${stt.t}</i>${dTx?" · "+dTx:""}</em></div></div>
   <div class="mp-b">${cur?`<button class="btn" disabled>📍 Es tu destino actual</button>`:`<button class="btn gold" id="mpGo">🧭 Ir ahí</button>`}<button class="btn" id="mpInfo">📖 Ver ficha</button></div>`;
  el.classList.add("on");
  el.querySelector(".mp-x").onclick=closeMapPop;
  const g=$("#mpGo"); if(g) g.onclick=()=>{ closeMapPop(); if(document.body.classList.contains("pfull")) setPlanFull(false); goToPlace(id); };
  $("#mpInfo").onclick=()=>{ closeMapPop(); if(document.body.classList.contains("pfull")) setPlanFull(false); if(mapFull) setFull(false); openPlace(id); };
}
function closeMapPop(){ const el=$("#mpop"); if(el) el.classList.remove("on"); }
setTimeout(()=>{ try{ if(pmap) pmap.on("click",closeMapPop); if(map) map.on("click",closeMapPop); }catch(e){} },3000);
