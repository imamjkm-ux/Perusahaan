// layar penuh dan putar layar, langsung dari game
const full=()=>document.fullscreenElement||document.webkitFullscreenElement;
async function masukFull(){const el=document.documentElement,f=el.requestFullscreen||el.webkitRequestFullscreen;if(!f)throw 0;await f.call(el)}
document.getElementById('full').onclick=async()=>{try{if(full())await(document.exitFullscreen||document.webkitExitFullscreen).call(document);else await masukFull()}catch{say('Browser ini tidak mendukung layar penuh. Coba di Chrome.')}};
document.getElementById('rotate').onclick=async()=>{try{if(!full())await masukFull();await screen.orientation.lock(screen.orientation.type.startsWith('landscape')?'portrait':'landscape')}catch{say('Browser ini tidak mengizinkan putar layar. Coba di Chrome Android.')}};
for(const n of['fullscreenchange','webkitfullscreenchange'])document.addEventListener(n,()=>{document.getElementById('full').textContent=full()?'Keluar penuh':'Layar penuh';setTimeout(()=>engine.resize(),200)});
