
const WORKER = "js/pdf.worker.min.js";
let workerReady;

fetch("issues.json").then(r=>r.json()).then(data=>{
  document.title = data.title;
  document.getElementById("t").textContent = data.title;
  document.getElementById("tag").textContent = data.tagline || "";
  const issues = [...data.issues].sort((a,b)=> b.date.localeCompare(a.date));
  const app = document.getElementById("app"); app.replaceChildren();
  if(!issues.length){ app.innerHTML = '<p class="msg">Nenhuma edição ainda. Adicione uma ou mais edições ao issues.json.</p>'; return; }
  const [latest, ...rest] = issues;
  const sec = document.createElement("section"); sec.className = "latest";
  const info = document.createElement("div");
  info.innerHTML = '<span class="tag">Últimas edições</span><h2></h2><p></p>';
  info.querySelector("h2").textContent = latest.title;
  info.querySelector("p").textContent = latest.summary || "";
  info.append(buttons(latest, true));
  sec.append(coverEl(latest), info); app.append(sec);
  const byYear = {};
  rest.forEach(i=>{ (byYear[i.date.slice(0,4)] ||= []).push(i); });
  Object.keys(byYear).sort().reverse().forEach(y=>{
    const h = document.createElement("h2"); h.className = "year"; h.textContent = y;
    const g = document.createElement("div"); g.className = "grid";
    byYear[y].forEach(i=>{
      const it = document.createElement("div"); it.className = "item";
      const t = document.createElement("h3"); t.textContent = i.title;
      it.append(coverEl(i), t, buttons(i,false)); g.append(it);
    });
    app.append(h, g);
  });
}).catch(()=>{ document.getElementById("app").innerHTML = '<p class="msg">Não foi possível carregar issues.json.</p>'; });




