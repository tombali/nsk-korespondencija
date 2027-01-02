// The dark or the light theme, remembered in this browser; dark unless light was chosen. Loaded in the head, so that a page is
// never drawn in the other one first; without it (no JavaScript, or the charts page) the page is dark and the switch is not shown.
// The switch (#theme) says the theme with aria-checked; every change is announced as the event "themechange", on which the graph
// is drawn again (app.js). Another open page of the site follows by the storage event.
(()=>{const root=document.documentElement;let light=false;try{light=localStorage.getItem('theme')==='light'}catch(e){}
 const set=on=>{light=on;root.dataset.theme=on?'light':'dark';const b=document.getElementById('theme');if(b)b.setAttribute('aria-checked',String(on))};
 set(light);
 addEventListener('storage',e=>{if(e.key==='theme'&&(e.newValue==='light')!==light){set(!light);dispatchEvent(new Event('themechange'))}});
 document.addEventListener('DOMContentLoaded',()=>{const b=document.getElementById('theme');if(!b)return;set(light);
  b.onclick=()=>{set(!light);try{localStorage.setItem('theme',light?'light':'dark')}catch(e){}dispatchEvent(new Event('themechange'))}})})();
