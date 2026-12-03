const FONTS=["Poppins","Montserrat","Playfair Display","Great Vibes","Dancing Script","Pacifico","Lobster","Roboto","Lato","Oswald","Merriweather","Raleway","Caveat","Cinzel","Sacramento"];
const $=s=>document.querySelector(s);
let tplImg=null,sigImg=null,names=[],sel=null,uid=3,previewName="Participant Name";
let layers=[
 {id:1,type:"name",label:"Name",x:.5,y:.49,font:"Great Vibes",size:90,color:"#1d2330",bold:false},
 {id:2,type:"sig",label:"Signature",x:.82,y:.82,w:.14}
];
sel=1;
const cv=document.createElement("canvas"),ctx=cv.getContext("2d");
function fontStr(l){return `${l.bold?"700 ":"400 "}${l.size}px "${l.font}"`}
function draw(c,x,name,ui){
  const k=c.canvas||c;k.width=tplImg.width;k.height=tplImg.height;
  x.drawImage(tplImg,0,0);const W=tplImg.width,H=tplImg.height;
  layers.forEach(l=>{
    if(l.type==="sig"){if(!sigImg)return;const w=l.w*W,h=w*sigImg.height/sigImg.width;x.drawImage(sigImg,l.x*W-w/2,l.y*H-h/2,w,h);}
    else{const t=l.type==="name"?name:l.text;if(!t)return;x.font=fontStr(l);x.fillStyle=l.color;x.textAlign="center";x.textBaseline="middle";x.fillText(t,l.x*W,l.y*H);}
  });
  if(ui){const b=box(sel);if(b){x.strokeStyle="#2563eb";x.lineWidth=Math.max(2,W/500);x.setLineDash([10,8]);x.strokeRect(b.x,b.y,b.w,b.h);x.setLineDash([]);}}
}
function box(id){
  const l=layers.find(a=>a.id===id);if(!l||!tplImg)return null;const W=tplImg.width,H=tplImg.height;
  if(l.type==="sig"){if(!sigImg)return null;const w=l.w*W,h=w*sigImg.height/sigImg.width;return{x:l.x*W-w/2,y:l.y*H-h/2,w,h};}
  ctx.font=fontStr(l);const t=l.type==="name"?previewName:(l.text||"");const w=Math.max(ctx.measureText(t).width,40);return{x:l.x*W-w/2,y:l.y*H-l.size/1.6,w,h:l.size*1.25};
}
function render(){if(!tplImg)return;draw(ctx,ctx,previewName,true);}
function mountStage(){const s=$("#stage");s.innerHTML="";s.appendChild(cv);render();}
async function loadFonts(){await Promise.all(FONTS.flatMap(f=>[document.fonts.load(`400 40px "${f}"`),document.fonts.load(`700 40px "${f}"`)]).map(p=>p.catch(()=>0)));render();}
function readImg(file){return new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.src=URL.createObjectURL(file);});}
$("#tpl").onchange=async e=>{if(!e.target.files[0])return;tplImg=await readImg(e.target.files[0]);mountStage();props();};
$("#sigf").onchange=async e=>{if(!e.target.files[0])return;sigImg=await readImg(e.target.files[0]);sel=2;render();props();};
function tabs(){const L=$("#layers");L.innerHTML="";layers.forEach(l=>{const b=document.createElement("button");b.textContent=l.label;if(l.id===sel)b.className="on";b.onclick=()=>{sel=l.id;tabs();props();render();};L.appendChild(b);});}
function props(){
  tabs();const l=layers.find(a=>a.id===sel),P=$("#props");P.innerHTML="";if(!l)return;
  if(l.type==="sig"){P.innerHTML=`<label>Signature size</label><input type="range" min="0.04" max="0.5" step="0.005" value="${l.w}" id="pw">${sigImg?"":'<p class="hint">Signature not uploaded yet.</p>'}`;
    $("#pw").oninput=e=>{l.w=+e.target.value;render();};return;}
  const opts=FONTS.map(f=>`<option ${f===l.font?"selected":""} style="font-family:'${f}'">${f}</option>`).join("");
  P.innerHTML=(l.type==="text"?`<label>Text</label><input type="text" id="pt" value="${(l.text||"").replace(/"/g,"&quot;")}">`:"")+
  `<label>Font</label><select id="pf">${opts}</select>
   <label>Size</label><input type="range" id="ps" min="12" max="300" value="${l.size}">
   <div class="row"><div><label>Color</label><input type="color" id="pc" value="${l.color}"></div><div><label>Bold</label><select id="pb"><option value="0">Normal</option><option value="1" ${l.bold?"selected":""}>Bold</option></select></div></div>`;
  if($("#pt"))$("#pt").oninput=e=>{l.text=e.target.value;l.label=l.text.slice(0,14)||"Text";tabs();render();};
  $("#pf").onchange=async e=>{l.font=e.target.value;await document.fonts.load(fontStr(l));render();};
  $("#ps").oninput=e=>{l.size=+e.target.value;render();};
  $("#pc").oninput=e=>{l.color=e.target.value;render();};
  $("#pb").onchange=e=>{l.bold=e.target.value==="1";render();};
}
$("#addT").onclick=()=>{const l={id:++uid,type:"text",label:"Date",text:"Date",x:.5,y:.7,font:"Poppins",size:40,color:"#1d2330",bold:false};layers.push(l);sel=l.id;props();render();};
$("#delL").onclick=()=>{if(sel===1){alert("The Name layer can’t be removed.");return;}layers=layers.filter(l=>l.id!==sel);sel=1;props();render();};
// drag
let drag=null;
function pt(e){const r=cv.getBoundingClientRect();return{x:(e.clientX-r.left)*cv.width/r.width,y:(e.clientY-r.top)*cv.height/r.height};}
cv.addEventListener("pointerdown",e=>{const p=pt(e);for(let i=layers.length-1;i>=0;i--){const b=box(layers[i].id);if(b&&p.x>=b.x-10&&p.x<=b.x+b.w+10&&p.y>=b.y-10&&p.y<=b.y+b.h+10){sel=layers[i].id;drag={dx:layers[i].x*cv.width-p.x,dy:layers[i].y*cv.height-p.y};cv.setPointerCapture(e.pointerId);tabs();props();render();return;}}});
cv.addEventListener("pointermove",e=>{if(!drag)return;const p=pt(e),l=layers.find(a=>a.id===sel);l.x=Math.min(1,Math.max(0,(p.x+drag.dx)/cv.width));l.y=Math.min(1,Math.max(0,(p.y+drag.dy)/cv.height));render();});
cv.addEventListener("pointerup",()=>{drag=null;});
// participants
function setNames(a){names=a.map(s=>String(s||"").trim()).filter(Boolean);$("#cnt").textContent=names.length+" participants";previewName=names[0]||"Participant Name";render();}
$("#names").oninput=e=>setNames(e.target.value.split("\n"));
$("#tM").onclick=()=>{$("#tM").className="on";$("#tE").className="";$("#pM").style.display="";$("#pE").style.display="none";setNames($("#names").value.split("\n"));};
$("#tE").onclick=()=>{$("#tE").className="on";$("#tM").className="";$("#pE").style.display="";$("#pM").style.display="none";};
$("#xl").onchange=async e=>{const f=e.target.files[0];if(!f)return;const wb=XLSX.read(await f.arrayBuffer());const rows=XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]],{header:1});let col=rows.map(r=>r[0]);if(col.length&&/^(name|naam|participant|names)/i.test(String(col[0]).trim()))col=col.slice(1);setNames(col);};
// download
const mime=()=>"image/"+$("#fmt").value,ext=()=>$("#fmt").value==="jpeg"?"jpg":"png";
const toBlob=c=>new Promise(r=>c.toBlob(r,mime(),.95));
function save(blob,name){const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);}
const safe=s=>s.replace(/[\\/:*?"<>|]/g,"").trim().slice(0,60)||"certificate";
$("#one").onclick=async()=>{if(!tplImg)return alert("Please upload a template first.");const c=document.createElement("canvas"),x=c.getContext("2d");draw(c,x,previewName,false);save(await toBlob(c),safe(previewName)+"."+ext());};
$("#all").onclick=async()=>{
  if(!tplImg)return alert("Please upload a template first.");if(!names.length)return alert("Please add names or upload an Excel file first.");
  const btn=$("#all"),pr=$("#prog"),bar=pr.firstElementChild;btn.disabled=true;pr.style.display="block";
  const zip=new JSZip(),c=document.createElement("canvas"),x=c.getContext("2d"),used={};
  for(let i=0;i<names.length;i++){draw(c,x,names[i],false);let n=safe(names[i]);used[n]=(used[n]||0)+1;if(used[n]>1)n+="_"+used[n];zip.file(n+"."+ext(),await toBlob(c));bar.style.width=((i+1)/names.length*90)+"%";await new Promise(r=>setTimeout(r));}
  const z=await zip.generateAsync({type:"blob"});bar.style.width="100%";save(z,"certificates.zip");btn.disabled=false;setTimeout(()=>{pr.style.display="none";bar.style.width="0";},1500);
};
let gtok=0,mi=0;const mc=$("#mcv"),mx=mc.getContext("2d");
function openM(i){mi=(i+names.length)%names.length;draw(mc,mx,names[mi],false);$("#mcap").textContent=(mi+1)+" / "+names.length+" — "+names[mi];$("#modal").style.display="flex";}
async function gallery(){
  if(!tplImg)return alert("Please upload a template first.");
  if(!names.length)return alert("Please add names or upload an Excel file first.");
  const G=$("#gal"),tok=++gtok;G.style.display="grid";G.innerHTML="";G.scrollIntoView({behavior:"smooth",block:"start"});
  const c=document.createElement("canvas"),x=c.getContext("2d"),tw=360,th=Math.round(tw*tplImg.height/tplImg.width);
  for(let i=0;i<names.length;i++){
    if(tok!==gtok)return;
    draw(c,x,names[i],false);
    const f=document.createElement("figure"),t=document.createElement("canvas"),cap=document.createElement("figcaption");
    t.width=tw;t.height=th;t.getContext("2d").drawImage(c,0,0,tw,th);
    cap.textContent=(i+1)+". "+names[i];f.append(t,cap);f.onclick=()=>openM(i);G.appendChild(f);
    if(i%4===3)await new Promise(r=>setTimeout(r));
  }
}
$("#pall").onclick=gallery;
$("#mprev").onclick=()=>openM(mi-1);$("#mnext").onclick=()=>openM(mi+1);
$("#mclose").onclick=()=>{$("#modal").style.display="none";};
$("#modal").onclick=e=>{if(e.target.id==="modal")$("#modal").style.display="none";};
document.addEventListener("keydown",e=>{if($("#modal").style.display!=="flex")return;if(e.key==="ArrowLeft")openM(mi-1);else if(e.key==="ArrowRight")openM(mi+1);else if(e.key==="Escape")$("#modal").style.display="none";});
props();loadFonts();
