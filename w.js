/* Виджеты дневника: диспетчер и шаблоны. Данные дневника в файле не хранятся.
   Контейнер: <div id="w" data-t="ТИП">запасной текст</div>; данные: var WD={...}; затем <script src=".../w.js">.
   Типы: m, a, d, p (день), wn, wa, ww, wz, wx (неделя; недельный дефицит — тип d), ping (проверка загрузки). */
(function(){
var T={};
function LC(f){if(window.Chart)return f();var q=window.__wq=window.__wq||[];q.push(f);if(window.__wl)return;window.__wl=1;var s=document.createElement("script");s.src="https://cdnjs.cloudflare.com/ajax/libs/Chart.js/4.4.1/chart.umd.js";s.onload=function(){q.splice(0).forEach(function(h){h()})};document.head.appendChild(s)}
T.ping=function(el){el.textContent="✓ w.js загружен и выполнен"};
T.m=function(el,d){
const M=d;
const A=M.stage==="A",B=M.stage==="B",dk=(document.documentElement.dataset.mode?document.documentElement.dataset.mode==="dark":matchMedia("(prefers-color-scheme: dark)").matches);
const cs=dk?["#338ced","#d28e05","#00a888"]:["#257de0","#f2a600","#00b894"],bd=dk?"#191919":"#ffffff",bc=dk?{ok:"#4cc38a",red:"#f06a6a",pill:"#6fa8f7",warn:"#e8b64a","":"#8a8a8a"}:{ok:"#2e9d62",red:"#d94444",pill:"#2f7fd8",warn:"#d28e05","":"#8a8a8a"};
const sk={ok:["var(--bg-success)","var(--text-success)"],red:["var(--bg-danger)","var(--text-danger)"],pill:["var(--bg-accent)","var(--text-accent)"],warn:["var(--bg-warning)","var(--text-warning)"],"":["var(--bg-neutral)","var(--text-secondary)"]};
const fm=(v,n)=>v.toFixed(n).replace(".",",");
const nn=M.n||[],mk=[["Белок",M.p,4,fm(M.p,1)+" г",[fm(M.gk,2)+" г/кг",nn[0]].filter(Boolean).join(" · ")],["Жиры",M.f,9,fm(M.f,1)+" г",nn[1]||""],["Углеводы",M.c,4,fm(M.c,1)+" г",nn[2]||""]];
const sm=mk.reduce((a,x)=>a+x[1]*x[2],0),pc=mk.map(x=>Math.round(x[1]*x[2]/sm*100));
const sb=o=>"font-size:13px;padding:4px 16px;border-radius:6px;border:none;cursor:pointer;color:var(--text-primary);background:"+(o?"var(--surface-2)":"transparent")+";font-weight:"+(o?500:400)+";box-shadow:"+(o?"0 0 0 1px #8a8a8a":"none");
const sq=i=>'<span style="display:block;width:10px;height:10px;border-radius:2px;background:'+cs[i]+';margin-top:5px"></span>';
const lg=mk.map((x,i)=>'<div style="display:grid;grid-template-columns:10px 58px auto;column-gap:6px;align-items:baseline;min-height:38px"><span style="align-self:start">'+sq(i)+'</span><span style="font-size:13px">'+x[0]+'</span><span style="font-size:16px;font-weight:500;white-space:nowrap">'+x[3]+'</span>'+(x[4]?'<span></span><span></span><span style="font-size:12px;color:var(--text-secondary);white-space:nowrap">'+x[4]+"</span>":"")+"</div>").join("");
const sy={"Кальций":"Ca","Калий":"K","Магний":"Mg","Железо":"Fe","Цинк":"Zn","Селен":"Se","Витамин K":"вит. K"};
const nm=s=>sy[s]||s.replace("Витамин ","");
const tl=M.rows.map(r=>{const n=nm(r[0]);return '<div style="background:'+sk[r[4]][0]+";color:"+sk[r[4]][1]+';border:1.5px solid '+bc[r[4]]+';border-radius:8px;padding:6px 4px;text-align:center;min-width:0"><div style="font-size:'+(n.length>8?10:11)+'px;line-height:1.2;min-height:26px;display:flex;align-items:center;justify-content:center;overflow-wrap:anywhere">'+n+'</div><div style="font-size:17px;font-weight:500">'+r[3]+"%</div>"+(r[7]?'<div style="font-size:10px;line-height:1.2;min-height:12px">'+r[7]+"</div>":"")+"</div>"}).join("");
const ic={ok:"✓ ",red:"● ",pill:"комплекс ",warn:"! ","":""};
const td=(s,x)=>'<td style="'+s+'">'+x+"</td>";
const tr=M.rows.map(r=>'<tr style="border-top:1px solid rgba(138,138,138,.6);vertical-align:top">'+td("padding:8px 10px 8px 0;font-weight:500",r[0])+td("text-align:center;white-space:nowrap;padding:8px 14px",r[1])+td("text-align:center;white-space:nowrap;padding:8px 14px;color:var(--text-secondary)",r[2])+td("text-align:center;white-space:nowrap;padding:8px 14px",'<span style="background:'+sk[r[4]][0]+";color:"+sk[r[4]][1]+';border-radius:6px;padding:2px 8px">'+ic[r[4]]+r[3]+"%</span>"+(r[7]?'<div style="font-size:11px;color:var(--text-secondary)">'+r[7]+"</div>":""))+td("padding:8px 0 8px 14px;color:var(--text-secondary)",r[5])+(B?"":td("padding:8px 0 8px 14px",r[6]))+"</tr>").join("");
const zc={g:"🟢",y:"🟡",r:"🔴"},zr=M.z?'<tr style="border-top:1px solid rgba(138,138,138,.6);vertical-align:top">'+td("padding:8px 10px 8px 0;font-weight:500",M.z[0])+td("text-align:center;white-space:nowrap;padding:8px 14px",M.z[1])+td("text-align:center;white-space:nowrap;padding:8px 14px;color:var(--text-secondary)",M.z[2])+td("text-align:center;white-space:nowrap;padding:8px 14px",'<span style="background:var(--bg-neutral);border:1px solid #8a8a8a;border-radius:6px;padding:2px 8px">'+zc[M.z[4]]+" "+M.z[3]+"</span>")+td("padding:8px 0 8px 14px;color:var(--text-secondary)",M.z[5])+(B?"":td("padding:8px 0 8px 14px;color:var(--text-secondary)","—"))+"</tr>":"";
const hd='<tr style="color:var(--text-muted);font-size:13px;text-align:left">'+td("padding:6px 10px 6px 0","Нутриент")+td("text-align:center;padding:6px 14px","Кол-во")+td("text-align:center;padding:6px 14px","Норма")+td("text-align:center;padding:6px 14px","%")+td("padding-left:14px","Набрано за счёт")+(B?"":td("padding-left:14px","Чем добрать"))+"</tr>";
const lw=B?"зелёный: норма набрана · красный: недобор по окну · жёлтый: близко к пределу · серый: без отметки":A?"зелёный: норма набрана · красный: недобор по окну · синий: закроет комплекс Mg+B2+B6 · жёлтый: близко к пределу · серый: без отметки":"зелёный: норма набрана · жёлтый: близко к пределу · серый: без отметки (день не закрыт)";

el.innerHTML='<div style="display:flex;justify-content:flex-end;margin-bottom:10px"><div style="display:flex;gap:2px;background:var(--bg-neutral);padding:2px;border-radius:8px;border:1px solid #8a8a8a"><button style="'+sb(1)+'">Сводка</button><button style="'+sb(0)+'">Таблица</button></div></div>'
+'<div class="s"><div style="display:flex;align-items:center;gap:12px;flex-wrap:nowrap"><div style="position:relative;width:170px;height:170px;flex:none"><canvas id="dn" role="img" aria-label="Доли калорий: белок '+pc[0]+'%, жиры '+pc[1]+'%, углеводы '+pc[2]+'%">Белок, жиры, углеводы</canvas><div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;pointer-events:none"><div style="font-size:24px;font-weight:500">'+M.kcal+'</div><div style="font-size:12px;line-height:1.2;text-align:center;max-width:104px;color:'+(M.sc==="red"?"var(--text-danger)":"var(--text-secondary)")+'">'+(M.sub||"ккал за день")+'</div></div></div><div style="display:flex;flex-direction:column;gap:8px;min-width:0">'+lg+'</div></div><div style="display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px;margin-top:16px">'+tl+'</div><div style="margin-top:8px;font-size:12px;color:var(--text-secondary)">'+lw+"</div></div>"
+'<div class="t" style="display:none;overflow-x:auto"><table style="width:100%;min-width:760px;font-size:14px;border-collapse:collapse">'+hd+tr+zr+"</table></div>";
const pl={id:"pc",afterDatasetsDraw(ch){const m=ch.getDatasetMeta(0),c=ch.ctx;m.data.forEach((a,i)=>{const p=a.getCenterPoint();c.save();c.fillStyle="#1a1a1a";c.font="500 13px sans-serif";c.textAlign="center";c.textBaseline="middle";c.fillText(pc[i]+"%",p.x,p.y);c.restore()})}};
LC(function(){new Chart(el.querySelector("#dn"),{type:"doughnut",data:{labels:mk.map(x=>x[0]),datasets:[{data:mk.map(x=>Math.round(x[1]*x[2])),backgroundColor:cs,borderWidth:2,borderColor:bd}]},options:{responsive:true,maintainAspectRatio:false,cutout:"64%",plugins:{legend:{display:false},tooltip:{enabled:false}}},plugins:[pl]})});
const bs=el.querySelectorAll("button");
bs.forEach((b,i)=>b.onclick=()=>{el.querySelector(".s").style.display=i?"none":"block";el.querySelector(".t").style.display=i?"block":"none";bs[0].style.cssText=sb(!i);bs[1].style.cssText=sb(i)});
};
T.a=function(el,d){
const M=d;
const dk=(document.documentElement.dataset.mode?document.documentElement.dataset.mode==="dark":matchMedia("(prefers-color-scheme: dark)").matches);
const cs=dk?["#338ced","#d28e05","#00a888","#c06ad9","#e0645c","#8a94e0"]:["#257de0","#f2a600","#00b894","#a84fc4","#e0524f","#6d78d8"];
const tot=M.rows.reduce((a,r)=>a+r[2],0),fat=Math.round(tot*1000/7700),pc=M.rows.map(r=>Math.round(r[2]/tot*100));
const R=70,C=2*Math.PI*R,g=M.rows.length>1?2:0;let off=0,seg="",lb="";
M.rows.forEach((r,i)=>{const l=r[2]/tot*C,a=(off+l/2)/C*2*Math.PI-Math.PI/2;
seg+='<circle cx="85" cy="85" r="'+R+'" fill="none" stroke="'+cs[i]+'" stroke-width="30" stroke-dasharray="'+Math.max(l-g,0.1)+" "+(C-Math.max(l-g,0.1))+'" stroke-dashoffset="'+(-off)+'" transform="rotate(-90 85 85)"/>';
if(pc[i]>=8)lb+='<text x="'+(85+R*Math.cos(a))+'" y="'+(85+R*Math.sin(a))+'" text-anchor="middle" dominant-baseline="central" style="font:500 13px sans-serif;fill:#1a1a1a">'+pc[i]+"%</text>";off+=l});
const dm="font-size:12px;line-height:1.35;color:var(--text-muted)";
const lg=M.rows.map((r,i)=>'<div style="display:grid;grid-template-columns:10px auto;column-gap:8px"><span style="display:block;width:10px;height:10px;border-radius:2px;background:'+cs[i]+';margin-top:5px"></span><div style="white-space:nowrap"><span style="font-size:13px">'+r[0]+'</span><div><span style="font-size:17px;font-weight:500">'+r[2]+' ккал</span> <span style="'+dm+'">· '+Math.round(r[2]*1000/7700)+' г жира</span></div></div><span></span><div style="'+dm+'">'+r[1]+(r[3]!=="—"?" · "+r[3]+" MET":"")+"</div></div>").join("");

el.innerHTML='<div style="display:flex;align-items:center;gap:16px;flex-wrap:nowrap"><div style="position:relative;width:170px;height:170px;flex:none"><svg viewBox="0 0 170 170" width="170" height="170" role="img" aria-label="Расход на нагрузку '+tot+' ккал, около '+fat+' г жира">'+seg+lb+'<text x="85" y="76" text-anchor="middle" style="font:500 24px sans-serif;fill:var(--text-primary)">'+tot+'</text><text x="85" y="91" text-anchor="middle" style="font:12px sans-serif;fill:var(--text-secondary)">ккал</text><text x="85" y="112" text-anchor="middle" style="font:500 15px sans-serif;fill:var(--text-primary)">≈ '+fat+' г жира</text></svg></div><div style="display:flex;flex-direction:column;gap:10px;min-width:0">'+lg+"</div></div>";
};
T.d=function(el,d){
const M=d;
const dk=(document.documentElement.dataset.mode?document.documentElement.dataset.mode==="dark":matchMedia("(prefers-color-scheme: dark)").matches);
const cs=dk?["#338ced","#d28e05"]:["#257de0","#f2a600"],bc="#8a8a8a";
const pr=M.d<=0,a=Math.max(M.diet,0),b=Math.max(M.sp,0),tot=a+b,pc=tot?[Math.round(a/tot*100),Math.round(b/tot*100)]:[0,0];
const R=70,C=2*Math.PI*R;let seg="",lb="";
if(pr||!tot)seg='<circle cx="85" cy="85" r="'+R+'" fill="none" stroke="'+bc+'" stroke-opacity="0.45" stroke-width="30"/>';
else{let off=0;[a,b].forEach((v,i)=>{if(!v)return;const l=v/tot*C,g=a&&b?2:0,m=Math.max(l-g,0.1),an=(off+l/2)/C*2*Math.PI-Math.PI/2;
seg+='<circle cx="85" cy="85" r="'+R+'" fill="none" stroke="'+cs[i]+'" stroke-width="30" stroke-dasharray="'+m+" "+(C-m)+'" stroke-dashoffset="'+(-off)+'" transform="rotate(-90 85 85)"/>';
if(pc[i]>=8)lb+='<text x="'+(85+R*Math.cos(an))+'" y="'+(85+R*Math.sin(an))+'" text-anchor="middle" dominant-baseline="central" style="font:500 13px sans-serif;fill:#1a1a1a">'+pc[i]+"%</text>";off+=l})}
const ct=pr?"+"+(-M.d):M.d,cl=pr?"профицит":"ккал",fz=pr?"":'<text x="85" y="112" text-anchor="middle" style="font:500 15px sans-serif;fill:var(--text-primary)">≈ '+M.fz+" г жира</text>",y1=pr?91:76,y2=pr?108:91;
const sq=i=>'<span style="align-self:start;display:block;width:10px;height:10px;border-radius:2px;background:'+cs[i]+';margin-top:5px"></span>';
const row=(i,n,v,g)=>'<div style="display:grid;grid-template-columns:10px auto;column-gap:6px;align-items:baseline;min-height:30px">'+sq(i)+'<span style="font-size:13px;white-space:nowrap">'+n+' <span style="font-size:16px;font-weight:500">'+v+'</span>'+(g?'<span style="display:block;font-size:12px;color:var(--text-secondary)">≈ '+g+" г жира</span>":"")+"</span></div>";
const lg=pr?'<div style="font-size:13px;color:var(--text-secondary)">день без дефицита</div>':(M.diet<0?'<div style="font-size:13px;color:var(--text-secondary);min-height:30px">еда выше базы на '+(-M.diet)+" ккал</div>":row(0,"Диета",M.diet+" ккал",Math.round(M.diet/7.7)))+row(1,"Спорт",M.sp+" ккал",Math.round(M.sp/7.7));
const gp=s=>String(s).replace(/\d{4,}/g,x=>x.replace(/\B(?=(\d{3})+(?!\d))/g,"\u00a0"));
const tl=M.t.map(t=>'<div style="background:var(--bg-neutral);border:1.5px solid '+bc+';border-radius:8px;padding:8px 10px;min-width:0"><div style="font-size:12px;color:var(--text-secondary)">'+t[0]+'</div><div style="font-size:17px;font-weight:500;margin-top:2px;overflow-wrap:anywhere">'+gp(t[1])+"</div>"+(t[3]?'<div style="font-size:13px;margin-top:1px">('+gp(t[3])+")</div>":"")+'<div style="font-size:12px;color:var(--text-secondary);margin-top:2px;overflow-wrap:anywhere">'+gp(t[2])+"</div></div>").join("");
const nt='<div style="margin-top:8px;font-size:12px;color:var(--text-secondary)">модельная оценка по данным дневника, не измерение</div>';

el.innerHTML='<div style="display:flex;align-items:center;gap:12px;flex-wrap:nowrap"><div style="position:relative;width:170px;height:170px;flex:none"><svg viewBox="0 0 170 170" width="170" height="170" role="img" aria-label="Дефицит дня '+M.d+' ккал">'+seg+lb+'<text x="85" y="'+y1+'" text-anchor="middle" style="font:500 24px sans-serif;fill:var(--text-primary)">'+ct+'</text><text x="85" y="'+y2+'" text-anchor="middle" style="font:12px sans-serif;fill:var(--text-secondary)">'+cl+"</text>"+fz+'</svg></div><div style="display:flex;flex-direction:column;gap:8px;min-width:0">'+lg+'</div></div><div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:16px">'+tl+"</div>"+nt;
};
T.p=function(el,d){
const P=d;
const CL={b:"#85B7EB",l:"#5DCAA5",d:"#FAC775",s:"#CECBF6"},LN={b:"Завтрак",l:"Обед",d:"Ужин",s:"Перекус"};
const fm=(v,n)=>v.toFixed(n).replace(".",","),sm=i=>P.meals.reduce((a,r)=>a+r[i],0);
const mt=[["Ккал",2,0,"ккал","max"],["Белок",3,1,"г","min"],["Клетчатка",6,4,"г","min"]];
if(P.meals.every(r=>r[7]!=null))mt.push(["НЖК",7,5,"г","max",1]);
const S=Math.max(1.3,...mt.map(m=>sm(m[1])/P.N[m[2]]+.05)),L=100/S;
const bar=m=>{const k=m[3]==="ккал",tot=sm(m[1]),ref=P.N[m[2]],p=tot/ref,d=Math.round((tot-ref)*10)/10,gd=m[4]==="min",f=v=>k?String(Math.round(v)):fm(v,1);
const st=d>0?["+"+f(d),gd?"var(--text-success)":"var(--text-danger)",gd?"var(--bg-success)":"var(--bg-danger)"]:["ост. "+f(-d),"var(--text-accent)","var(--bg-accent)"];
const sg=P.meals.map(r=>'<div class="sg" style="display:flex;align-items:center;justify-content:center;width:'+r[m[1]]/ref/S*100+'%;background:'+CL[r[1]]+';border-right:2px solid var(--surface-1);box-sizing:border-box;overflow:hidden"><span style="font-size:12px;color:#2c2c2a;white-space:nowrap">'+(m[5]?fm(r[m[1]],1):Math.round(r[m[1]]))+"</span></div>").join("");
const ov=p>1?'<div style="position:absolute;left:'+L+"%;width:"+(p-1)/S*100+'%;top:0;bottom:0;background:repeating-linear-gradient(135deg,rgba(0,0,0,.22) 0 2px,transparent 2px 6px)"></div>':"";
const bo='<div style="position:absolute;left:'+L+'%;right:0;top:0;bottom:0;border:1.5px solid #8a8a8a;border-left:none;border-radius:0 5px 5px 0;box-sizing:border-box"></div>',tk=m[5]?'<div style="position:absolute;left:'+L*0.7+'%;top:0;bottom:0;border-left:1px dotted var(--text-muted)"></div>':"",gh=p<1?'<div style="position:absolute;left:'+p/S*100+"%;width:"+(1-p)/S*100+'%;top:1px;bottom:1px;border:1.5px dashed var(--text-muted);border-left:none;border-radius:0 5px 5px 0;box-sizing:border-box"></div>':"";
return '<div style="margin:0 0 8px"><div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:4px"><span style="font-size:13px;font-weight:500">'+m[0]+'</span><span style="display:flex;align-items:baseline"><span style="color:var(--text-secondary);font-size:13px">'+f(tot)+" / "+f(ref)+" "+m[3]+'</span><span style="background:'+st[2]+";color:"+st[1]+';font-weight:550;font-size:14px;padding:2px 9px;border-radius:10px;margin-left:8px">'+st[0]+'</span></span></div><div style="position:relative;height:22px"><div style="position:relative;display:flex;height:100%;border-radius:5px;overflow:hidden;background:var(--bg-neutral)">'+sg+ov+bo+tk+"</div>"+gh+'<div style="position:absolute;left:'+L+'%;top:-3px;bottom:-3px;border-left:1.5px dashed var(--text-primary)"></div></div></div>'};
const ty=[...new Set(P.meals.map(r=>r[1]))];
const lg=ty.map(t=>'<span style="display:flex;align-items:center;gap:4px"><span style="width:10px;height:10px;border-radius:2px;background:'+CL[t]+'"></span>'+LN[t]+"</span>").join("")+'<span style="display:flex;align-items:center;gap:4px"><span style="height:11px;border-left:1.5px dashed var(--text-primary)"></span>норма дня</span>';
el.innerHTML='<div style="display:flex;flex-wrap:wrap;gap:6px 12px;font-size:12px;color:var(--text-secondary);margin:0 0 14px">'+lg+"</div>"+mt.map(bar).join("")+'<div style="margin-top:15px;font-size:14px;font-weight:500">'+(P.df<0?"🔺 Профицит":"🔻 Дефицит")+" на сейчас: "+Math.abs(P.df)+' ккал <span style="font-size:13px;font-weight:400;color:var(--text-secondary)">(предварительно)</span></div>';
el.querySelectorAll(".sg").forEach(s=>{const l=s.firstChild;if(l.scrollWidth>s.clientWidth-4)l.style.visibility="hidden"});
};
T.wn=function(el,d){
const dk=(document.documentElement.dataset.mode?document.documentElement.dataset.mode==="dark":matchMedia("(prefers-color-scheme: dark)").matches);
const cs=dk?["#338ced","#d28e05","#00a888"]:["#257de0","#f2a600","#00b894"];
const f=(v,n)=>v.toFixed(n).replace(".",",");
const {M,R,S}=d;
const sy={"Кальций":"Ca","Калий":"K","Магний":"Mg","Железо":"Fe","Цинк":"Zn","Селен":"Se","Витамин K":"вит. K","Омега-3 ALA":"ALA","Омега-3 EPA+DHA":"EPA+DHA"};
const nm=s=>sy[s]||s.replace("Витамин ","");
const tn={ok:["var(--bg-success)","var(--text-success)","#2e9d62"],red:["var(--bg-danger)","var(--text-danger)","#d94444"],"":["var(--bg-neutral)","var(--text-secondary)","#8a8a8a"]};
const sb=o=>"font-size:13px;padding:4px 16px;border-radius:6px;border:none;cursor:pointer;color:var(--text-primary);background:"+(o?"var(--surface-2)":"transparent")+";font-weight:"+(o?500:400)+";box-shadow:"+(o?"0 0 0 1px #8a8a8a":"none");
const mk=[["Белок",M.p,4,f(M.p,1)+" г",f(M.gk,2)+" г/кг"],["Жиры",M.f,9,f(M.f,1)+" г",""],["Углеводы",M.c,4,f(M.c,1)+" г",""]];
const sm=mk.reduce((a,x)=>a+x[1]*x[2],0),pc=mk.map(x=>Math.round(x[1]*x[2]/sm*100));
const Rr=70,C=2*Math.PI*Rr;let off=0,seg="",lb="";
mk.forEach((x,i)=>{const l=x[1]*x[2]/sm*C,a=(off+l/2)/C*2*Math.PI-Math.PI/2;
seg+='<circle cx="85" cy="85" r="'+Rr+'" fill="none" stroke="'+cs[i]+'" stroke-width="30" stroke-dasharray="'+(l-2)+" "+(C-l+2)+'" stroke-dashoffset="'+(-off)+'" transform="rotate(-90 85 85)"/>';
lb+='<text x="'+(85+Rr*Math.cos(a))+'" y="'+(85+Rr*Math.sin(a))+'" text-anchor="middle" dominant-baseline="central" style="font:500 13px sans-serif;fill:#1a1a1a">'+pc[i]+"%</text>";off+=l});
const lg=mk.map((x,i)=>'<div style="display:grid;grid-template-columns:10px auto;column-gap:6px;align-items:baseline;min-height:38px"><span style="align-self:start;display:block;width:10px;height:10px;border-radius:2px;background:'+cs[i]+';margin-top:5px"></span><span style="font-size:13px">'+x[0]+' <span style="font-size:16px;font-weight:500">'+x[3]+'</span></span>'+(x[4]?'<span></span><span style="font-size:12px;color:var(--text-secondary)">'+x[4]+"</span>":"")+"</div>").join("");
const tl=R.map(r=>{const t=tn[r[3]||""],n=nm(r[0]);return '<div style="background:'+t[0]+";color:"+t[1]+";border:1.5px solid "+t[2]+';border-radius:8px;padding:6px 4px;text-align:center;min-width:0"><div style="font-size:'+(n.length>8?10:11)+'px;line-height:1.2;min-height:26px;display:flex;align-items:center;justify-content:center;overflow-wrap:anywhere">'+n+'</div><div style="font-size:17px;font-weight:500">'+r[1]+'%</div><div style="font-size:10px;min-height:13px">'+(r[4]||"")+'</div><div style="font-size:10px;min-height:13px">'+(r[2]?"дней &lt;70%: "+r[2]:"")+"</div>"+(r[5]?'<div style="font-size:10px;line-height:1.2">'+r[5].replace("⚠️","!")+"</div>":"")+"</div>"}).join("");
const sup=S.map(s=>{const ok=s[1]>=6;const dots=Array.from({length:7},(_,i)=>'<span style="width:8px;height:8px;border-radius:2px;background:'+(i<s[1]?(ok?"#2e9d62":"#d28e05"):"rgba(138,138,138,.45)")+'"></span>').join("");return '<div style="background:var(--bg-neutral);border:1.5px solid #8a8a8a;border-radius:8px;padding:8px 10px;min-width:0"><div style="font-size:12px;color:var(--text-secondary)">'+s[0]+'</div><div style="font-size:16px;font-weight:500;margin-top:2px">'+s[1]+' из 7 дней</div><div style="display:flex;gap:3px;margin-top:6px">'+dots+"</div></div>"}).join("");
const td=(s,x)=>'<td style="'+s+'">'+x+"</td>";
const tr=R.map(r=>{const t=tn[r[3]||""];return '<tr style="border-top:1px solid rgba(138,138,138,.6)">'+td("padding:7px 10px 7px 0;font-weight:500",r[0])+td("text-align:center;padding:7px 14px",'<span style="background:'+t[0]+";color:"+t[1]+';border-radius:6px;padding:2px 8px">'+r[1]+"%</span>")+td("text-align:center;padding:7px 14px;color:var(--text-secondary)",r[4]||"")+td("text-align:center;padding:7px 14px;color:var(--text-secondary)",r[2])+"</tr>"}).join("");
el.innerHTML='<div style="display:flex;justify-content:flex-end;margin-bottom:10px"><div style="display:flex;gap:2px;background:var(--bg-neutral);padding:2px;border-radius:8px;border:1px solid #8a8a8a"><button style="'+sb(1)+'">Сводка</button><button style="'+sb(0)+'">Таблица</button></div></div>'
+'<div class="s"><div style="display:flex;align-items:center;gap:12px;flex-wrap:nowrap"><div style="position:relative;width:170px;height:170px;flex:none"><svg viewBox="0 0 170 170" width="170" height="170" role="img" aria-label="Средние за неделю: '+M.kcal+' ккал">'+seg+lb+'<text x="85" y="91" text-anchor="middle" style="font:500 24px sans-serif;fill:var(--text-primary)">'+M.kcal+'</text><text x="85" y="108" text-anchor="middle" style="font:12px sans-serif;fill:var(--text-secondary)">ккал в день</text></svg></div><div style="display:flex;flex-direction:column;gap:8px;min-width:0">'+lg+'</div></div>'
+'<div style="display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px;margin-top:16px">'+tl+'</div>'
+'<div style="margin-top:8px;font-size:12px;color:var(--text-secondary)">цвет по статусу окна: красный — недобор, зелёный — норма, серый — небольшой недобор или данных мало; крупно среднее за неделю</div>'
+'<div style="margin-top:16px;font-size:13px;color:var(--text-secondary)">Добавки за неделю</div><div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:6px">'+sup+'</div></div>'
+'<div class="t" style="display:none;overflow-x:auto"><table style="width:100%;font-size:14px;border-collapse:collapse"><tr style="color:var(--text-muted);font-size:13px">'+td("padding:6px 10px 6px 0","Нутриент")+td("text-align:center;padding:6px 14px","Средний %")+td("text-align:center;padding:6px 14px","Окно")+td("text-align:center;padding:6px 14px","Дней &lt;70%")+"</tr>"+tr+"</table></div>";
const bs=el.querySelectorAll("button");
bs.forEach((b,i)=>b.onclick=()=>{el.querySelector(".s").style.display=i?"none":"block";el.querySelector(".t").style.display=i?"block":"none";bs[0].style.cssText=sb(!i);bs[1].style.cssText=sb(i)});
};
T.wa=function(el,d){
const dk=(document.documentElement.dataset.mode?document.documentElement.dataset.mode==="dark":matchMedia("(prefers-color-scheme: dark)").matches);
const cs=dk?["#338ced","#d28e05","#00a888","#c06ad9","#e0645c","#8a94e0"]:["#257de0","#f2a600","#00b894","#a84fc4","#e0524f","#6d78d8"];
const {rows,D,AV}=d;
const tot=rows.reduce((a,r)=>a+r[3],0),pc=rows.map(r=>tot?Math.round(r[3]/tot*100):0);
const R=70,C=2*Math.PI*R;let off=0,seg="",lb="";
if(!tot)seg='<circle cx="85" cy="85" r="'+R+'" fill="none" stroke="#8a8a8a" stroke-opacity="0.45" stroke-width="30"/>';
rows.forEach((r,i)=>{if(!r[3])return;const l=r[3]/tot*C,a=(off+l/2)/C*2*Math.PI-Math.PI/2;
seg+='<circle cx="85" cy="85" r="'+R+'" fill="none" stroke="'+cs[i]+'" stroke-width="30" stroke-dasharray="'+Math.max(l-2,0.1)+" "+(C-Math.max(l-2,0.1))+'" stroke-dashoffset="'+(-off)+'" transform="rotate(-90 85 85)"/>';
if(pc[i]>=8)lb+='<text x="'+(85+R*Math.cos(a))+'" y="'+(85+R*Math.sin(a))+'" text-anchor="middle" dominant-baseline="central" style="font:500 13px sans-serif;fill:#1a1a1a">'+pc[i]+"%</text>";off+=l});
const dm="font-size:12px;line-height:1.35;color:var(--text-muted)";
const lg=rows.map((r,i)=>'<div style="display:grid;grid-template-columns:10px auto;column-gap:8px"><span style="display:block;width:10px;height:10px;border-radius:2px;background:'+cs[i]+';margin-top:5px"></span><div style="white-space:nowrap"><span style="font-size:13px">'+r[0]+'</span><div><span style="font-size:17px;font-weight:500">'+r[3]+' ккал</span> <span style="'+dm+'">· '+Math.round(r[3]*1000/7700)+' г жира</span></div></div><span></span><div style="'+dm+'">'+r[1]+"<br>"+r[2]+"</div></div>").join("");
const dot=(v,t)=>{if(v===null)return "—";if(!v)return "0";const c=t==="s"?(v>=5000?"#2e9d62":v>=2500?"#d28e05":"#d94444"):(v>180?"#2e9d62":v>=60?"#d28e05":"#d94444");return '<span style="color:'+c+'">●</span> '+v};
const td=(s,x)=>'<td style="'+s+'">'+x+"</td>";
const tr=D.map(d=>'<tr style="border-top:1px solid rgba(138,138,138,.6)">'+td("padding:7px 10px 7px 0;font-weight:500",d[0])+td("text-align:right;padding:7px 14px",dot(d[1],"s"))+td("text-align:right;padding:7px 14px",dot(d[2],"p"))+td("padding:7px 0 7px 14px;color:var(--text-secondary)",d[3])+"</tr>").join("");
const sep='<tr><td colspan="4" style="border-top:2px solid #8a8a8a;padding:0"></td></tr>';
const av=AV.map(a=>'<tr>'+td("padding:7px 10px 7px 0;font-weight:500",a[0])+td("text-align:right;padding:7px 14px",dot(a[1],"s"))+td("text-align:right;padding:7px 14px",dot(a[2],"p"))+td("","")+"</tr>").join("");
const sb=o=>"font-size:13px;padding:4px 16px;border-radius:6px;border:none;cursor:pointer;color:var(--text-primary);background:"+(o?"var(--surface-2)":"transparent")+";font-weight:"+(o?500:400)+";box-shadow:"+(o?"0 0 0 1px #8a8a8a":"none");

el.innerHTML='<div style="display:flex;justify-content:flex-end;margin-bottom:10px"><div style="display:flex;gap:2px;background:var(--bg-neutral);padding:2px;border-radius:8px;border:1px solid #8a8a8a"><button style="'+sb(1)+'">Сводка</button><button style="'+sb(0)+'">Нагрузка за 7 дней</button></div></div>'
+'<div class="s"><div style="display:flex;align-items:center;gap:12px;flex-wrap:nowrap"><div style="position:relative;width:170px;height:170px;flex:none"><svg viewBox="0 0 170 170" width="170" height="170" role="img" aria-label="Расход на нагрузку за неделю '+tot+' ккал">'+seg+lb+'<text x="85" y="76" text-anchor="middle" style="font:500 24px sans-serif;fill:var(--text-primary)">'+tot+'</text><text x="85" y="91" text-anchor="middle" style="font:12px sans-serif;fill:var(--text-secondary)">ккал</text><text x="85" y="112" text-anchor="middle" style="font:500 15px sans-serif;fill:var(--text-primary)">≈ '+Math.round(tot*1000/7700)+' г жира</text></svg></div><div style="display:flex;flex-direction:column;gap:10px;min-width:0">'+lg+'</div></div></div>'
+'<div class="t" style="display:none;overflow-x:auto"><table style="width:100%;font-size:14px;border-collapse:collapse"><tr style="color:var(--text-muted);font-size:13px">'+td("padding:6px 10px 6px 0","Дата")+td("text-align:right;padding:6px 14px","Шаги")+td("text-align:right;padding:6px 14px","Планка, с")+td("padding:6px 0 6px 14px","Силовая")+"</tr>"+tr+sep+av+"</table></div>";
const bs=el.querySelectorAll("button");
bs.forEach((b,i)=>b.onclick=()=>{el.querySelector(".s").style.display=i?"none":"block";el.querySelector(".t").style.display=i?"block":"none";bs[0].style.cssText=sb(!i);bs[1].style.cssText=sb(i)});
};
T.ww=function(el,d){
const dk=(document.documentElement.dataset.mode?document.documentElement.dataset.mode==="dark":matchMedia("(prefers-color-scheme: dark)").matches);
const c1=dk?"#338ced":"#257de0",c2=dk?"#9c9c9c":"#878787",gr=dk?"#555555":"#d0d0d0",tx=dk?"#9c9c9c":"#666666";
const {W,Q,B,T}=d;
const sb=o=>"font-size:13px;padding:4px 16px;border-radius:6px;border:none;cursor:pointer;color:var(--text-primary);background:"+(o?"var(--surface-2)":"transparent")+";font-weight:"+(o?500:400)+";box-shadow:"+(o?"0 0 0 1px #8a8a8a":"none");
const td=(s,x)=>'<td style="'+s+'">'+x+"</td>";
const pill=x=>{const v=parseFloat(String(x).replace("−","-").replace(",","."));const c=isNaN(v)||v===0?["var(--bg-accent)","var(--text-accent)"]:v<0?["var(--bg-success)","var(--text-success)"]:["var(--bg-danger)","var(--text-danger)"];return '<span style="display:inline-block;font-size:17px;font-weight:500;padding:3px 12px;border-radius:8px;background:'+c[0]+";color:"+c[1]+'">'+x+"</span>"};
const tr=T.map((r,i)=>'<tr data-i="'+i+'" style="border-top:1px solid rgba(138,138,138,.6)">'+td("padding:8px 10px 8px 0;font-weight:500",r[0])+td("text-align:right;padding:8px 12px",r[1])+td("text-align:right;padding:8px 12px;color:var(--text-secondary)",r[2])+td("text-align:right;padding:8px 12px",i===0?pill(r[3]):r[3])+td("text-align:right;padding:8px 0 8px 12px;color:var(--text-secondary)",r[4])+"</tr>").join("");
const bn=B.data.length<2;
el.innerHTML='<div style="display:flex;justify-content:flex-end;margin-bottom:10px"><div style="display:flex;gap:2px;background:var(--bg-neutral);padding:2px;border-radius:8px;border:1px solid #8a8a8a"><button style="'+sb(1)+'">Вес</button><button style="'+sb(0)+'">Талия</button><button style="'+sb(0)+'">Бицепс</button></div></div>'
+'<div id="lg" style="display:flex;gap:16px;font-size:12px;color:var(--text-secondary);margin-bottom:6px"></div><div id="cw" style="position:relative;width:100%;height:240px"><canvas id="ch" role="img" aria-label="График выбранного показателя">Вес за две недели, талия и бицепс по замерам.</canvas></div><div id="bi" style="display:none;height:240px;align-items:center;justify-content:center;flex-direction:column;background:var(--bg-neutral);border:1.5px solid #8a8a8a;border-radius:12px"><div style="font-size:32px;font-weight:500">'+B.data[B.data.length-1]+' см</div><div style="font-size:13px;color:var(--text-secondary);margin-top:4px">'+(B.note||"")+'</div></div>'
+'<div style="overflow-x:auto;margin-top:12px"><table style="width:100%;font-size:14px;border-collapse:collapse"><tr style="color:var(--text-muted);font-size:13px">'+td("padding:6px 10px 6px 0","")+td("text-align:right;padding:6px 12px","Эта неделя")+td("text-align:right;padding:6px 12px","Прошлая / прошлый замер")+td("text-align:right;padding:6px 12px","Изменение")+td("text-align:right;padding:6px 0 6px 12px","С начала")+"</tr>"+tr+"</table></div>";
const sq=(c,t,d)=>'<span style="display:flex;align-items:center;gap:4px"><span style="width:10px;height:10px;border-radius:2px;background:'+c+(d?";opacity:.6":"")+'"></span>'+t+"</span>";
const days=["Пн","Вт","Ср","Чт","Пт","Сб","Вс"];
const rg=(a,p)=>{const v=a.filter(x=>x!==null);return [Math.floor(Math.min(...v)-p),Math.ceil(Math.max(...v)+p)]};
const wr=rg(W.cur.concat(W.prev),0.5),qr=rg(Q.data,2),br=rg(B.data,2);
const S={0:{labels:days,sets:[{label:"Эта неделя",data:W.cur,borderColor:c1,backgroundColor:c1,borderWidth:2,pointRadius:4,tension:0.25},{label:"Прошлая неделя",data:W.prev,borderColor:c2,backgroundColor:c2,borderWidth:2,borderDash:[5,4],pointRadius:3,tension:0.25}],min:wr[0],max:wr[1],lg:sq(c1,"Эта неделя")+sq(c2,"Прошлая неделя",1)},
1:{labels:Q.labels,sets:[{label:"Талия, см",data:Q.data,borderColor:c1,backgroundColor:c1,borderWidth:2,pointRadius:5,tension:0}],min:qr[0],max:qr[1],lg:sq(c1,"Талия, см, по замерам")},
2:{labels:B.labels,sets:[{label:"Бицепс, см",data:B.data,borderColor:c1,backgroundColor:c1,borderWidth:2,pointRadius:5,tension:0}],min:br[0],max:br[1],lg:sq(c1,"Бицепс, см, по замерам")}};
let ch=null;
function draw(k){LC(function(){if(ch)ch.destroy();const s=S[k];el.querySelector("#lg").innerHTML=s.lg;ch=new Chart(el.querySelector("#ch"),{type:"line",data:{labels:s.labels,datasets:s.sets},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},scales:{y:{min:s.min,max:s.max,grid:{color:gr},ticks:{color:tx}},x:{grid:{display:false},ticks:{color:tx}}}}})})}
draw(0);
const hl=i=>el.querySelectorAll("tr[data-i]").forEach(r=>{const n=+r.dataset.i;const hit=i===0?n<2:i===1?n===2:n===3;r.style.background=hit?"var(--bg-neutral)":"transparent"});
hl(0);
const bs=el.querySelectorAll("button");
bs.forEach((b,i)=>b.onclick=()=>{bs.forEach((x,j)=>x.style.cssText=sb(i===j));const tile=i===2&&bn;el.querySelector("#cw").style.display=tile?"none":"block";el.querySelector("#bi").style.display=tile?"flex":"none";el.querySelector("#lg").style.display=tile?"none":"flex";if(!tile)draw(i);hl(i)});
};
T.wx=function(el,d){
const dk=(document.documentElement.dataset.mode?document.documentElement.dataset.mode==="dark":matchMedia("(prefers-color-scheme: dark)").matches);
const c1=dk?"#338ced":"#257de0",c2=dk?"#9c9c9c":"#878787";
const M=d;
const pts=M.win.slice().reverse().map((w,i)=>[i,w[1]]).filter(p=>p[1]!==null);
const vs=pts.map(p=>p[1]).concat([M.base]),mn=Math.min(...vs)-50,mx=Math.max(...vs)+50;
const y=v=>54-(v-mn)/(mx-mn)*48,x=i=>10+i*140/Math.max(M.win.length-1,1);
const sp=pts.length>1?'<polyline fill="none" stroke="'+c1+'" stroke-width="2" points="'+pts.map(p=>x(p[0])+","+y(p[1])).join(" ")+'"/>':"";
const dots=pts.map(p=>'<circle cx="'+x(p[0])+'" cy="'+y(p[1])+'" r="4" fill="'+c1+'"/>').join("");
const td=(s,t)=>'<td style="'+s+'">'+t+"</td>";
const tr=M.win.map(w=>'<tr style="border-top:1px solid rgba(138,138,138,.6)">'+td("padding:7px 10px 7px 0;font-weight:500",w[0])+td("text-align:right;padding:7px 12px",w[1]===null?"—":w[1]+" ккал")+td("text-align:right;padding:7px 0 7px 12px",w[2]||"—")+"</tr>").join("");
el.innerHTML='<div style="display:flex;align-items:center;gap:16px;background:var(--bg-neutral);border:1.5px solid #8a8a8a;border-radius:12px;padding:12px 16px"><svg viewBox="0 0 160 60" width="160" height="60" role="img" aria-label="TDEE без нагрузки по окнам 28 дней"><title>TDEE по окнам</title><line x1="6" y1="'+y(M.base)+'" x2="154" y2="'+y(M.base)+'" stroke="'+c2+'" stroke-width="1.5" stroke-dasharray="4 3"/>'+sp+dots+'</svg><div style="min-width:0"><div style="font-size:13px;color:var(--text-secondary)">TDEE без нагрузки, окна 28 дней</div><div style="font-size:20px;font-weight:500;margin-top:2px">'+M.head[0]+' <span style="font-size:13px;font-weight:400;color:var(--text-secondary)">'+M.head[1]+'</span></div><div style="font-size:12px;color:var(--text-secondary);margin-top:2px">'+M.verdict+'</div></div></div>'
+'<details style="margin-top:10px"><summary style="cursor:pointer;font-size:13px;color:var(--text-secondary)">Показать таблицу окон и недельный TDEE</summary><table style="width:100%;font-size:14px;border-collapse:collapse;margin-top:8px"><tr style="color:var(--text-muted);font-size:13px">'+td("padding:6px 10px 6px 0","Окно (по воскресенью)")+td("text-align:right;padding:6px 12px","Без нагрузки")+td("text-align:right;padding:6px 0 6px 12px","Расхождение с "+M.base)+"</tr>"+tr+'<tr><td colspan="3" style="border-top:2px solid #8a8a8a;padding:0"></td></tr><tr>'+td("padding:7px 10px 7px 0;font-weight:500","Неделя "+M.week[0])+td("text-align:right;padding:7px 12px",M.week[1])+td("text-align:right;padding:7px 0 7px 12px",M.week[2])+'</tr></table><div style="margin-top:6px;font-size:12px;color:var(--text-secondary)">Неделя: с нагрузкой '+M.week[3]+'; одна неделя шумная, погрешность ±25–35%, в вывод не входит.</div></details>';
};
T.wz=function(el,d){
const gc={g:"#639922",y:"#EF9F27",r:"#E24B4A"},zc=v=>v>d.u?gc.r:(v>d.b?gc.y:gc.g),fm=(v,n)=>v.toFixed(n).replace(".",","),V=d.V,L=d.L,n=V.length;
const W=640,H=210,Lm=6,Rm=6,Tm=10,Bm=24,lo=Math.min(6,Math.floor(Math.min(...V,d.b))-1),hi=Math.max(15,Math.ceil(Math.max(...V,d.u))+1);
const y=v=>Tm+(H-Tm-Bm)*(1-(v-lo)/(hi-lo)),x=i=>Lm+(W-Lm-Rm)*(n>1?i/(n-1):0.5),tx="font-size:11px;fill:var(--text-secondary)";
let s='<svg width="100%" viewBox="0 0 '+W+" "+H+'" role="img" aria-label="Доля НЖК в ккал по дням">';
for(let t=Math.ceil(lo/2)*2;t<=hi;t+=2)if(t!==d.u&&Math.abs(t-d.b)>0.9)s+='<line x1="0" x2="'+W+'" y1="'+y(t)+'" y2="'+y(t)+'" stroke="#8a8a8a" stroke-opacity=".45" stroke-width="1"/><text x="2" y="'+(y(t)-3)+'" text-anchor="start" style="'+tx+'">'+t+"</text>";
[[d.u,gc.r],[d.b,gc.y]].forEach(a=>{s+='<line x1="0" x2="'+W+'" y1="'+y(a[0])+'" y2="'+y(a[0])+'" stroke="'+a[1]+'" stroke-width="1.5" stroke-dasharray="5 4"/><text x="'+(W-2)+'" y="'+(y(a[0])-4)+'" text-anchor="end" style="'+tx+'">'+a[0]+"%</text>"});
const st=Math.ceil(n/10);
L.forEach((l,i)=>{if(i%st===0||i===n-1)s+='<text x="'+x(i)+'" y="'+(H-6)+'" text-anchor="'+(i===0?"start":i===n-1?"end":"middle")+'" style="'+tx+'">'+l+"</text>"});
if(n>1)s+='<polyline fill="none" stroke="var(--text-muted)" stroke-width="1.5" points="'+V.map((v,i)=>x(i)+","+y(v)).join(" ")+'"/>';
V.forEach((v,i)=>{s+='<circle cx="'+x(i)+'" cy="'+y(v)+'" r="4.5" fill="'+zc(v)+'"/>'});
s+="</svg>";
const dot=c=>'<span style="display:inline-block;width:10px;height:10px;border-radius:50%;flex:none;background:'+c+'"></span>',tile="background:var(--bg-neutral);border:1.5px solid #8a8a8a;border-radius:8px;padding:8px 10px;min-width:0",tl="font-size:12px;color:var(--text-secondary)";
const sq=d.F.map(f=>'<span style="flex:1;height:8px;border-radius:2px;background:'+(f?gc.g:gc.r)+'"></span>').join("");
el.innerHTML='<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:0 0 12px"><div style="'+tile+'"><div style="'+tl+'">Среднее за 7 дней</div><div style="font-size:20px;font-weight:500;margin-top:2px;display:flex;align-items:center;gap:8px">'+dot(gc[d.l])+fm(d.g,1)+' г</div><div style="'+tl+';margin-top:2px">'+fm(d.p,1)+"% ккал в день</div></div>"+'<div style="'+tile+'"><div style="'+tl+'">В лимите (до '+d.u+'% ккал)</div><div style="font-size:20px;font-weight:500;margin-top:2px">'+d.n+" из "+d.m+'</div><div style="display:flex;gap:4px;margin-top:8px">'+sq+"</div></div></div>"+s;
};
function run(n){var d=window.WD,w=0;document.querySelectorAll("[data-t]").forEach(function(el){if(el.dataset.r)return;var t=el.dataset.t,f=T[t];if(!f)return;if(!d&&t!=="ping"){w=1;return}el.dataset.r="1";var fb=el.innerHTML;el.style.paddingBottom=t==="p"?"":"16px";try{f(el,d)}catch(e){el.innerHTML=fb}});if(w&&n<30)setTimeout(function(){run(n+1)},100)}
run(0);
document.addEventListener("DOMContentLoaded",function(){run(0)});
})();
