
function initWorker(){
  if(!workerReady) workerReady = fetch(WORKER).then(r=>r.blob()).then(b=>{pdfjsLib.GlobalWorkerOptions.workerSrc = URL.createObjectURL(b)});
  return workerReady;
}

async function renderFirstPage(url, box){
  try{
    await initWorker();
    const pdf = await pdfjsLib.getDocument(url).promise;
    const page = await pdf.getPage(1);
    const base = page.getViewport({scale:1});
    const vp = page.getViewport({scale: 480/base.width});
    const c = document.createElement("canvas");
    c.width = vp.width; c.height = vp.height;
    await page.render({canvasContext:c.getContext("2d"), viewport:vp}).promise;
    box.replaceChildren(c); box.classList.remove("empty");
  }catch(e){ box.textContent = "No preview"; }
}

function coverEl(issue){
  const a = document.createElement("a");
  a.className = "cover"; a.href = issue.file; a.target = "_blank"; a.rel = "noopener";
  a.setAttribute("aria-label","Ler "+issue.title);
  if(issue.cover){ const i = document.createElement("img"); i.src = issue.cover; i.alt = "Cape de "+issue.title; i.loading="lazy"; a.append(i); }
  else { a.classList.add("empty"); a.textContent = "Carregando prévia…"; renderFirstPage(issue.file, a); }
  return a;
}

function buttons(issue, primary){
  const d = document.createElement("div"); d.className = "btns";
  const r = document.createElement("a"); r.className = "btn"+(primary?" primary":""); r.href = issue.file; r.target="_blank"; r.rel="noopener"; r.textContent = "Ler";
  const dl = document.createElement("a"); dl.className = "btn"; dl.href = issue.file; dl.download = ""; dl.textContent = "Baixar PDF";
  d.append(r, dl); return d;
}