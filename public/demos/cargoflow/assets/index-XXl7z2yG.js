(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))n(a);new MutationObserver(a=>{for(const s of a)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(a){const s={};return a.integrity&&(s.integrity=a.integrity),a.referrerPolicy&&(s.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?s.credentials="include":a.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(a){if(a.ep)return;a.ep=!0;const s=e(a);fetch(a.href,s)}})();const Ff=i=>{const t=new Date;return t.setDate(t.getDate()+i),t.toISOString().slice(0,10)},qr=[["AU001","GALPÃO AURORA"],["DL002","CENTRO LOGÍSTICO DELTA"],["HZ003","MERCADO HORIZONTE"]],zf=(i,t)=>t.flatMap(([e,n,a,s,o,r,c],l)=>Array.from({length:c},(d,f)=>({NomePeca:`${e}-${String(f+1).padStart(3,"0")}`,CodigoControle:String(i+l*20+f),Peso:o,Area:0,Volume:r,Quantidade:1,Comprimento:n,Largura:a,Altura:s}))),kf=()=>[0,1,2].map(i=>({codProgCargas:9e3+i,siglaObra:qr[i][0],nomeObra:qr[i][1],numCarga:i+1,Motorista:`Motorista Exemplo ${i+1}`,Placa:["DEM-0B01","DEM-0B02","DEM-0B03"][i],transportadora:"Transportes Exemplo",StatusCarga:"Programado",DataProgramacao:Ff(i),pecas:zf(7e5+i*100,[["PI",6.2,.4,.4,2400,.99,3+i],["VP",9.8,.4,.8,5200,2.1,2],["PH",5,.18,2.4,3200,1.3,2]])})),na=i=>new Response(JSON.stringify(i),{status:200,headers:{"Content-Type":"application/json"}}),Bf=window.fetch.bind(window);window.fetch=async(i,t={})=>{const e=new URL(typeof i=="string"?i:i.url??i.href,location.href),n=e.pathname;if(n.includes("/replica-banco/")){if(String(t.method).toUpperCase()!=="POST")return na([]);const a=new Date().toISOString();return na([].concat(JSON.parse(t.body||"[]")).map(s=>({id:s.id,key:s.key,updated_at:a})))}return n.includes("/plannix-api/")?n.endsWith("/obras")?na(qr.map(([a,s])=>({siglaObra:a,nomeObra:s,status:"EM ANDAMENTO"}))):n.endsWith("/cargasProgramadas")?na(kf()):na([]):n.startsWith("/api/")?na({ok:!1,motivo:"indisponivel"}):e.origin!==location.origin?new Response("{}",{status:403}):Bf(i,t)};function Wu(i){fetch("/api/track-usage",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({event:"visit",path:i})}).catch(()=>{})}Wu(location.pathname+location.hash);window.addEventListener("hashchange",()=>Wu(location.pathname+location.hash));const Ro=["#3b82f6","#10b981","#8b5cf6","#14b8a6","#6366f1","#06b6d4","#84cc16","#d946ef","#0ea5e9","#64748b","#a16207","#22a06b"],zc=[{nome:"PI pilar 6,2 m",l:620,w:40,h:40,peso:2400,shape:"box",rot:"flat"},{nome:"VP viga protendida 9,8 m",l:980,w:40,h:80,peso:5200,shape:"I",rot:"flat"},{nome:"VC viga calha 7,5 m",l:750,w:35,h:60,peso:3100,shape:"U",rot:"flat"},{nome:"TR terça 6 m",l:600,w:20,h:30,peso:780,shape:"box",rot:"flat"},{nome:"PH painel 5 × 2,4 m",l:500,w:18,h:240,peso:3200,shape:"box",rot:"any"},{nome:"SP005 sapata 1,8 × 1,5 m",l:180,w:150,h:110,peso:3530,shape:"sapata",rot:"any"},{nome:"LA laje alveolar 12 m",l:1200,w:125,h:20,peso:4500,shape:"box",rot:"flat"},{nome:"ES escada 3 m",l:300,w:120,h:40,peso:1900,shape:"box",rot:"flat"}],xo={I:{label:"Viga I",profile:[[0,0],[1,0],[1,.2],[.65,.2],[.65,.8],[1,.8],[1,1],[0,1],[0,.8],[.35,.8],[.35,.2],[0,.2]]},L:{label:"Viga L",profile:[[0,0],[1,0],[1,.25],[.25,.25],[.25,1],[0,1]]},T:{label:"Viga T",profile:[[.35,0],[.65,0],[.65,.75],[1,.75],[1,1],[0,1],[0,.75],[.35,.75]]},U:{label:"Viga U",profile:[[0,0],[1,0],[1,1],[.8,1],[.8,.2],[.2,.2],[.2,1],[0,1]]},trap:{label:"Trapézio",profile:[[0,0],[1,0],[.8,1],[.2,1]]},tri:{label:"Triangular",profile:[[0,0],[1,0],[.5,1]]},custom:{label:"Personalizada",profile:[[0,0],[1,0],[1,.7],[.5,1],[0,.7]]}},Xu=[["box","Retangular (caixa)"],["cylinder","Cilíndrica"],["sapata","Sapata com cálice"],...Object.entries(xo).map(([i,t])=>[i,t.label])],Hf=i=>i.map(([t,e])=>[t,e]),jr=()=>({kind:"box"}),$f={l:180,w:150,h:110,base:30,ped:[80,80],furo:[50,50]},ia=(i,t,e)=>Math.min(e,Math.max(t,i));function tc(i){const t=ia(+i.tb||.3,.05,.9),e=ia(+i.pl||.5,.1,1),n=ia(+i.pw||.5,.1,1),a=ia(+i.fl||0,0,e*.9),s=ia(+i.fw||0,0,n*.9),o=a>0&&s>0?ia(+i.fd||0,0,1-t):0;return{kind:"sapata",tb:+t.toFixed(4),pl:+e.toFixed(4),pw:+n.toFixed(4),fl:+a.toFixed(4),fw:+s.toFixed(4),fd:+o.toFixed(4)}}function qu(i,t,e,n={}){const a=$f,s=Math.min(n.base??a.base*e/a.h,e*.45),[o,r]=n.ped||[a.ped[0]*i/a.l,a.ped[1]*t/a.w],c=Math.min(o,i*.85),l=Math.min(r,t*.85),[d,f]=n.furo||[a.furo[0]*i/a.l,a.furo[1]*t/a.w],u=Math.min(d,c*.7),h=Math.min(f,l*.7);return tc({tb:s/e,pl:c/i,pw:l/t,fl:u/i,fw:h/t,fd:n.prof!=null?n.prof/e:1-s/e})}function Vf(i,t,e,n){const a=i.tb*n;return{base:a,ped:n-a,pedL:i.pl*t,pedW:i.pw*e,furoL:i.fl*t,furoW:i.fw*e,furoProf:i.fd*n}}function Gf(i){if(i==="box"||!i)return jr();if(i==="cylinder")return{kind:"cylinder"};if(i==="sapata")return qu(180,150,110);const t=xo[i]||xo.custom;return{kind:"prism",preset:xo[i]?i:"custom",profile:Hf(t.profile)}}function ec(i,t,e,n){return i==="sapata"&&t>0&&e>0&&n>0?qu(t,e,n):Gf(i)}function nc(i){return!i||i.kind==="box"?"box":i.kind==="cylinder"?"cylinder":i.kind==="sapata"?"sapata":i.preset||"custom"}function Wf(i){var e;const t=nc(i);return((e=Xu.find(([n])=>n===t))==null?void 0:e[1])||"Retangular (caixa)"}function ju(i){let t=0;for(let e=0;e<i.length;e++){const[n,a]=i[e],[s,o]=i[(e+1)%i.length];t+=n*o-s*a}return t/2}function Xf(i,t,e,n){const a=(l,d,f)=>(d[0]-l[0])*(f[1]-l[1])-(d[1]-l[1])*(f[0]-l[0]),s=a(i,t,e),o=a(i,t,n),r=a(e,n,i),c=a(e,n,t);return s*o<-1e-12&&r*c<-1e-12}function qf(i){const t=i.length;if(t<3||Math.abs(ju(i))<1e-4)return!1;for(let e=0;e<t;e++)for(let n=e+1;n<t;n++)if(!(Math.abs(e-n)===1||e===0&&n===t-1)&&Xf(i[e],i[(e+1)%t],i[n],i[(n+1)%t]))return!1;return!0}function ic(i){if((i==null?void 0:i.kind)==="sapata")return tc(i);if(!i||i.kind!=="prism"||!Array.isArray(i.profile))return(i==null?void 0:i.kind)==="cylinder"?{kind:"cylinder"}:jr();let t=i.profile.map(([c,l])=>[Math.min(1,Math.max(0,+c||0)),Math.min(1,Math.max(0,+l||0))]);ju(t)<0&&(t=t.reverse());const e=t.map(c=>c[0]),n=t.map(c=>c[1]),[a,s,o,r]=[Math.min(...e),Math.max(...e),Math.min(...n),Math.max(...n)];return s-a<1e-6||r-o<1e-6?jr():(t=t.map(([c,l])=>[+((c-a)/(s-a)).toFixed(4),+((l-o)/(r-o)).toFixed(4)]),{kind:"prism",preset:i.preset||"custom",profile:t})}const jf=new Map,wa=i=>!i||i.kind==="box"?"box":i.kind==="cylinder"?"cyl":i.kind==="sapata"?`s${i.tb},${i.pl},${i.pw},${i.fl},${i.fw},${i.fd}`:`p${i.profile.map(([t,e])=>`${+t.toFixed(3)},${+e.toFixed(3)}`).join(";")}`,Yf="cargoflow3d:plannix",Yu="/plannix-api",Zf=2500,Zu={programadas:"cargasProgramadas"},Kf=[{key:"codigo",label:"Código de controle",aliases:["codigocontrole","codcontrole","codigopeca","codpeca","idpeca","codigo"]},{key:"obra",label:"Obra",aliases:["nomeobra","obra","siglaobra"]},{key:"peca",label:"Peça",aliases:["nomepeca","peca","descricaopeca","descricao","nome"]},{key:"produto",label:"Produto / família",aliases:["produto","familia","secao","tipopeca","tipo"]},{key:"l",label:"Comprimento",aliases:["comprimento","compr","comp","length","comprimentototal"]},{key:"w",label:"Largura",aliases:["largura","larg","width"]},{key:"h",label:"Altura",aliases:["altura","alt","height","espessura"]},{key:"peso",label:"Peso da peça",aliases:["pesototal","pesopeca","pesoconcreto","pesoteorico","peso","weight"]},{key:"aco",label:"Peso do aço (opcional)",aliases:["pesoacofrouxo","pesoaco","aco"]},{key:"volume",label:"Volume (m³)",aliases:["volumereal","volumeteorico","volumelancfinal","volumepeca","volume","vol"]},{key:"qtd",label:"Quantidade",aliases:["quantidade","qtde","qtd"]},{key:"status",label:"Status logística",aliases:["statuslogistica","statuscarga","status"]}],Ku={m:100,cm:1,mm:.1},Jf={SP:{tipo:"Sapata",rot:"any",shape:"sapata"},PI:{tipo:"Pilar"},PL:{tipo:"Pilar"},PP:{tipo:"Pilar"},VP:{tipo:"Viga protendida",shape:"I"},VG:{tipo:"Viga"},VR:{tipo:"Viga"},VC:{tipo:"Viga calha",shape:"U"},LP:{tipo:"Laje"},LA:{tipo:"Laje"},PA:{tipo:"Painel"},PH:{tipo:"Painel"},TR:{tipo:"Terça"},ES:{tipo:"Escada"}};function ac(i,t){const e=Jf[String(i||"").trim().slice(0,2).toUpperCase()]||{},n=`${t||""} ${i||""}`.toLowerCase();let a=e.shape||"box";return a==="box"&&(/viga\s*i\b|protendid/.test(n)?a="I":/viga\s*l\b/.test(n)?a="L":/viga\s*t\b/.test(n)?a="T":/calha|viga\s*u\b/.test(n)?a="U":/estaca|tubo|cilindr|circular/.test(n)?a="cylinder":/sapata/.test(n)&&(a="sapata")),{shape:a,rot:e.rot||"flat",tipo:e.tipo||null}}function Qf(){const i={base:Yu,mapping:{},dimUnit:"auto",pesoUnit:"kg",linhaTotal:!1,dimMemory:{},shapeByProduto:{},shapeByCodigo:{},vEndpoint:"veiculos",vMapping:{},vDimUnit:"auto",vCapUnit:"auto",vehicles:[]};try{return{...i,...JSON.parse(localStorage.getItem(Yf))||{}}}catch{return i}}const Pa=i=>String(i??"").normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/[^a-z0-9]/g,""),Ln=i=>Pa(i);function cn(i,t=null){if(i==null||i==="")return t;if(typeof i=="number")return Number.isFinite(i)?i:t;const e=String(i).trim().replace(/\s+/g,"").replace(/[^0-9,.-]/g,"");if(!e)return t;const n=Number(e.includes(",")&&e.includes(".")?e.lastIndexOf(",")>e.lastIndexOf(".")?e.replace(/\./g,"").replace(",","."):e.replace(/,/g,""):e.includes(",")?e.replace(/\./g,"").replace(",","."):e);return Number.isFinite(n)?n:t}const tp=i=>{const[t,e,n]=String(i).split("-");return n?`${n}/${e}/${t}`:i};class Ju extends Error{constructor(t,e,n,a){const s=String(n).replace(/^.*?\/(?:plannix-api|api\/bi)\//,"/");super(`O Plannix respondeu ${t} ${e||""} em ${s}`.replace(/\s+/g," ")+(a?` — ${a}`:"")+(t===404?" (pode ser período sem dados ou endereço/caminho da API incorreto — confira os ajustes da sincronização)":"")+(t>=500?" (erro interno no servidor do Plannix, não no CargoFlow — tente de novo mais tarde ou importe um romaneio)":"")),this.status=t}}async function ep(i){const t=new AbortController,e=setTimeout(()=>t.abort(),6e4);try{const n=await fetch(i,{signal:t.signal,headers:{Accept:"application/json"}}),a=await n.text();if(!n.ok)throw new Ju(n.status,n.statusText,i,a.replace(/<[^>]+>/g," ").replace(/\s+/g," ").trim().slice(0,160));if(/^\s*<(!doctype|html)/i.test(a))throw new Error('O endereço da API devolveu uma página HTML: o proxy /plannix-api não está ativo. Reinicie com "npm run dev" (o Vite só lê vite.config.js na partida).');try{return JSON.parse(a)}catch{throw new Error("Resposta do Plannix não é JSON válido.")}}catch(n){throw n.name==="AbortError"?new Error("Tempo esgotado ao consultar o Plannix (60 s)."):n instanceof TypeError?new Error("Não foi possível alcançar o Plannix (rede/CORS). Use o proxy do Vite ou importe um arquivo JSON."):n}finally{clearTimeout(e)}}let Yo=0;async function np(i,t,e,n,a=""){const s=[r=>tp(r),r=>r];let o;for(let r=0;r<s.length;r++){const c=s[(Yo+r)%s.length];try{const l=await ep(`${i}/${t}?dataInicial=${encodeURIComponent(c(e))}&dataFinal=${encodeURIComponent(c(n))}${a}`);return Yo=(Yo+r)%s.length,l}catch(l){if(o=l,!(l instanceof Ju))throw l}}throw o}async function Qu(i,t,e,n=Zu.programadas,a=""){const s=await np(i,n,t,e,a?`&sigla=${encodeURIComponent(a)}`:"");if(!Array.isArray(s))throw new Error(`Resposta de ${n} não é uma lista.`);return s}const ip=i=>String((i==null?void 0:i.codProgCargas)??(i==null?void 0:i.codigo)??`${i==null?void 0:i.Placa}-${(i==null?void 0:i.DataProgramacao)??(i==null?void 0:i.Data)}`),kc=i=>Array.isArray(i==null?void 0:i.pecas)?i.pecas:[],ap=i=>String((i==null?void 0:i.DataProgramacao)??(i==null?void 0:i.Data)??"").slice(0,10);function sp(i){const t=new Set;for(const e of i.slice(0,50))for(const n of Object.keys(e||{}))(typeof e[n]!="object"||e[n]===null)&&t.add(n);return[...t].sort((e,n)=>e.localeCompare(n))}function op(i){const t=sp(i),e=new Map(t.map(a=>[Pa(a),a])),n={};for(const a of Kf){let s=a.aliases.map(o=>e.get(o)).find(Boolean);s||(s=t.find(o=>a.aliases.some(r=>r.length>=5&&Pa(o).includes(r)&&!(a.key==="peso"&&/aco/.test(Pa(o)))))),n[a.key]=s||""}return n}function th(i){const t=i.map(n=>n._rawL).filter(n=>n>0).sort((n,a)=>n-a);if(!t.length)return"m";const e=t[Math.floor(t.length/2)];return e>=2500?"mm":e>=40?"cm":"m"}let rp=1;function Bc(i,t,e,n={}){var G;const{dimUnit:a,pesoUnit:s,cfg:o,lookup:r}=e,c=U=>t[U]?i[t[U]]:void 0,l=U=>{const $=c(U);return($==null?"":String($).trim())||null},d=Ku[a]??1,f=cn(c("l")),u=cn(c("w")),h=cn(c("h")),p=l("peca"),v=l("produto"),g=l("codigo"),m=U=>U!=null&&U>0?+(U*d).toFixed(1):null;let x=m(f),_=m(u),b=m(h),A=x&&_&&b?"api":"",T="";const C=Math.max(1,Math.round(cn(c("qtd"),1)||1)),I=e.linhaTotal&&C>1?C:1,M=cn(c("volume")),y=M!=null?M/I:null;let R=cn(c("peso")),F=!1;if(R!=null&&(s==="t"&&(R*=1e3),R/=I,T="api"),r&&(!(x&&_&&b)||R==null)){const U=g&&r.byCodigo.get(g)||r.byNome.get(Pa(p||""));if(U){if(!(x&&_&&b)){const X=[x,_,b].filter(Boolean).length;x=x??U.l,_=_??U.w,b=b??U.h,[x,_,b].filter(Boolean).length>X&&(A=U.src)}R==null&&U.peso!=null&&(R=U.peso,T=U.src)}}const O=(G=o==null?void 0:o.dimMemory)==null?void 0:G[Pa(p||v||"")];if(O&&!(x&&_&&b)&&(x=x??O.l,_=_??O.w,b=b??O.h,x&&_&&b&&(A="memória")),x&&(!_||!b)&&y>0){const U=+(Math.sqrt(y/(x/100))*100).toFixed(1);_=_??U,b=b??U,A="estimada"}R==null&&y!=null&&y>0&&(R=Math.round(y*Zf+(cn(c("aco"),0)||0)/I),F=!0,T="estimado");const z=ac(p,v);return{uid:rp++,sel:!0,codigo:g,obra:l("obra")||n.obra||null,peca:p||`Peça ${g||""}`.trim(),produto:v||z.tipo,l:x,w:_,h:b,peso:R!=null?+Number(R).toFixed(1):null,pesoEstimado:F,pesoOrigem:T,origem:A,volume:y,qtd:C,status:l("status"),rot:z.rot,guess:z.shape,ctx:n,_rawL:f}}function lp(i){let t=0;for(const e of String(i||""))t=t*31+e.charCodeAt(0)>>>0;return Ro[t%Ro.length]}function cp(){const i=[];let t=18538e3;const e=(n,a,s,o,r,c,l)=>{for(let d=0;d<l;d++)i.push({NomePeca:`${n}${l>1?"-"+String(d+1).padStart(3,"0"):""}`,CodigoControle:String(++t),Peso:r,Area:0,Volume:c,Quantidade:1,Comprimento:a,Largura:s,Altura:o})};return e("SP",3.5,1.4,2.5,10914.3,4.26,3),e("PI",6.2,.4,.4,2400,.99,4),e("VP",9.8,.4,.8,5200,2.1,3),e("VC",7.5,.35,.6,3100,1.25,3),e("TR",6,.2,.3,780,.32,6),e("PH",5,.18,2.4,3200,1.3,4),{codProgCargas:0,siglaObra:"DEMO",nomeObra:"DEMONSTRAÇÃO",numCarga:1,Motorista:"—",Placa:"DEMO-0000",transportadora:"—",DataProgramacao:new Date().toISOString().slice(0,10)+"T00:00:00",StatusCarga:"Programado",pecas:i}}const dp=[{key:"id",label:"Código do veículo",aliases:["idveiculo","codveiculo","codigoveiculo","codveic","id","codigo"]},{key:"placa",label:"Placa",aliases:["placa","placaprincipal","placa1","plate"]},{key:"nome",label:"Descrição / tipo",aliases:["descricao","descricaoveiculo","nomeveiculo","nome","modelo","tipoveiculo","tipo","veiculo","identificacao"]},{key:"l",label:"Comprimento da carroceria",aliases:["comprimentocarroceria","comprimentobau","comprimentointerno","comprimentoutil","comprimento","compr","comp","length"]},{key:"w",label:"Largura da carroceria",aliases:["larguracarroceria","largurabau","larguraInterna","larguraUtil","largura","larg","width"].map(i=>i.toLowerCase())},{key:"h",label:"Altura da carroceria",aliases:["alturacarroceria","alturabau","alturainterna","alturautil","altura","alt","height"]},{key:"cap",label:"Peso suportado",aliases:["pesosuportado","capacidadecarga","capacidadepeso","capacidadekg","capacidade","pesomaximo","cargamaxima","cargaliquida","lotacao","capacidadetotal"]}];function up(i){const t=new Set;for(const e of i.slice(0,50))for(const n of Object.keys(e||{}))t.add(n);return[...t].sort((e,n)=>e.localeCompare(n))}function hp(i){const t=up(i),e=new Map;for(const a of t)e.set(Ln(a),a),e.set(Ln(a.split(".").pop()),e.get(Ln(a.split(".").pop()))||a);const n={};for(const a of dp){let s=a.aliases.map(o=>e.get(o)).find(Boolean);if(!s){const o=a.aliases.filter(r=>r.length>=5);s=t.find(r=>o.some(c=>Ln(r.split(".").pop()).startsWith(c)))}n[a.key]=s||""}return n}function fp(i){const t=i.filter(e=>e>0);return t.length&&t.every(e=>e<=120)?"t":"kg"}function Hc(i,t,{dimUnit:e,capUnit:n}){const a=f=>t[f]?i[t[f]]:void 0,s=Ku[e]??1,o=f=>{const u=cn(a(f));return u!=null&&u>0?+(u*s).toFixed(1):null};let r=cn(a("cap"));r!=null&&n==="t"&&(r*=1e3);const c=f=>{const u=a(f);return(u==null?"":String(u).trim())||null},l=c("placa"),d=c("nome");return{id:c("id")||l||d||`v${Math.random().toString(36).slice(2,8)}`,placa:l,nome:d||l||"Veículo",l:o("l"),w:o("w"),h:o("h"),cap:r!=null&&r>0?Math.round(r):null,_rawL:cn(a("l")),_rawCap:cn(a("cap")),sel:!0}}function pp(i,t,e){let n=e.vDimUnit;const a=i.map(o=>Hc(o,t,{dimUnit:"cm",capUnit:"kg"}));n==="auto"&&(n=th(a));let s=e.vCapUnit;return s==="auto"&&(s=fp(a.map(o=>o._rawCap))),{rows:i.map(o=>Hc(o,t,{dimUnit:n,capUnit:s})),dimUnit:n,capUnit:s}}const li=i=>String(i||"").toUpperCase().replace(/[^A-Z0-9]/g,""),bo={"6x2":48500,"6x4":53500},mp=Object.keys(bo);function eh(i,t){if(!i||!t||!(i.tara>0)||!(t.tara>0)||!(i.pbt>0)||!(t.pbt>0))return null;const e=bo[i.eixos]||bo["6x2"],n=i.pbt+t.pbt,a=Math.min(e,n),s=i.tara+t.tara;return{eixos:bo[i.eixos]?i.eixos:"6x2",lei:e,somaPbt:n,pbtc:a,tara:s,util:Math.max(0,a-s)}}const gp=/^[A-Za-z]{3}-?\d[A-Za-z0-9]\d{2}$/,vp=/^(true|false|sim|n[aã]o|nao|x|verdadeiro|falso)$/i,$c=i=>/^(true|sim|x|1|verdadeiro)$/i.test(String(i).trim()),_p=i=>/^\d+(?:[.,]\d+)?$/.test(String(i).trim()),xp=260,bp=300;function Vc({nome:i,placa:t,cap:e,comp:n,w:a,h:s,ativo:o,tipo:r="carreta"}){const c=e>0&&e<=120?e*1e3:e,l=n>0&&n<=60?n*100:n;if(!(l>0)||r!=="cavalo"&&!(c>0))return null;const d=(f,u)=>f>0?f<=10?f*100:f:u;return{nome:String(i||"").replace(new RegExp(`^${String(t).replace(/[-/\\^$*+?.()|[\]{}]/g,"\\$&")}\\s*-\\s*`,"i"),"").trim()||t||"Veículo",placa:String(t||"").toUpperCase(),tipo:r,maxWeight:Math.round(c)||0,W:Math.round(d(a,0))||null,H:Math.round(d(s,0))||null,ativo:o!==!1,...r==="carreta"&&/extensiv/i.test(i||"")?{extensiva:!0,L:Math.min(Math.round(l),1360),Lmax:Math.round(l)}:{L:Math.round(l)}}}function yp(i,{tipo:t="carreta"}={}){const e=i.map(r=>(r.length===1?String(r[0]).split(/\s{2,}|\t/):r).map(c=>String(c??"").trim())).filter(r=>r.some(Boolean));if(!e.length)return[];const n=[],a=new Set,s=r=>{if(!r)return;const c=li(r.placa)||Ln(r.nome);a.has(c)||(a.add(c),n.push(r))},o=e.findIndex(r=>r.filter(c=>/placa|capacidade|peso suportado|comprimento|equipamento|ve[ií]culo/i.test(c)).length>=2);if(o>=0){const r=e[o],c=e.slice(o+1).map(u=>Object.fromEntries(r.map((h,p)=>[h||`col${p}`,u[p]??""]))),l=hp(c),{rows:d}=pp(c,l,{vDimUnit:"auto",vCapUnit:"auto"}),f=r.find(u=>/^ativo/i.test(u));return d.forEach((u,h)=>s(Vc({nome:u.nome,placa:u.placa,cap:u.cap,comp:u.l?u.l/100:0,w:u.w?u.w/100:0,h:u.h?u.h/100:0,ativo:f?$c(c[h][f]):!0,tipo:t}))),n}for(const r of e){const c=r.findIndex(v=>gp.test(v.replace(/\s/g,"")));let l="",d="";if(c>=0)l=r[c].replace(/\s/g,""),d=r.slice(0,c).filter(Boolean).join(" ");else{const v=r.join(" ").match(/([A-Za-z]{3}-?\d[A-Za-z0-9]\d{2})/);if(!v)continue;l=v[1]}const f=c>=0?r.slice(c+1):r.slice(1),u=f.filter(_p).map(v=>cn(v)),h=[...f].reverse().find(v=>vp.test(v)),p=t==="cavalo"&&u.length===1;s(Vc({nome:d,placa:l,cap:p?0:u[0],comp:p?u[0]:u[1],ativo:h===void 0?!0:$c(h),tipo:t}))}return n}const sc=`${location.origin}/replica-banco`,Mp="chave-de-demonstracao",zo=`${sc}/rest/v1/cargoflow_cargas`;async function Qi(i,{headers:t,...e}={}){const n=await fetch(i,{...e,headers:{apikey:Mp,"Content-Type":"application/json",...t},signal:AbortSignal.timeout(3e4)});if(!n.ok){let a="";try{a=(await n.json()).message||""}catch{}throw new Error(`Banco de dados: ${a||`erro ${n.status}`}`)}return n}const ko=(i,t)=>Array.from({length:Math.ceil(i.length/t)},(e,n)=>i.slice(n*t,n*t+t)),oc=i=>encodeURIComponent(`in.(${i.map(t=>`"${String(t).replace(/"/g,'\\"')}"`).join(",")})`);function Sp(i){return{id:i.id,obra_key:i.obraKey,obra_sigla:i.obraSigla||null,obra_nome:i.obraNome||null,origem:i.origem||null,num_carga:String(i.numCarga??""),placa:i.placa||null,motorista:i.motorista||null,transportadora:i.transportadora||null,data:/^\d{4}-\d{2}-\d{2}$/.test(i.data||"")?i.data:null,status:i.status||null,total_pecas:i.pecas.filter(t=>!t.apoio).length,peso_total:i.pecas.reduce((t,e)=>t+(e.apoio?0:e.peso||0),0),doc:i}}async function Ep(){const i=[];for(let t=0;;t+=1e3){const n=await(await Qi(`${zo}?select=id,updated_at&order=id`,{headers:{Range:`${t}-${t+999}`}})).json();if(i.push(...n),n.length<1e3)return i}}async function wp(i){const t=[];for(const e of ko(i,20)){const n=await Qi(`${zo}?select=id,doc,updated_at&id=${oc(e)}`);t.push(...await n.json())}return t}async function Tp(i){const t=ko(i.map(Sp),20).map(n=>JSON.stringify(n)),e=new Map;for(const n of t){const a=await Qi(`${zo}?on_conflict=id&select=id,updated_at`,{method:"POST",headers:{Prefer:"resolution=merge-duplicates,return=representation"},body:n});for(const s of await a.json())e.set(s.id,s.updated_at)}return e}const nh=`${sc}/rest/v1/cargoflow_config`;async function Ap(){return(await Qi(`${nh}?select=key,value,updated_at`)).json()}async function Cp(i){const t=Object.entries(i).map(([n,a])=>({key:n,value:a})),e=await Qi(`${nh}?on_conflict=key&select=key,updated_at`,{method:"POST",headers:{Prefer:"resolution=merge-duplicates,return=representation"},body:JSON.stringify(t)});return new Map((await e.json()).map(n=>[n.key,n.updated_at]))}const Rp=`${sc}/rest/v1/cargoflow_geometrias`;async function Pp(i){const t=[];for(const e of ko(i,25)){const n=await Qi(`${Rp}?select=chave,doc&chave=${oc(e)}`);t.push(...await n.json())}return t}async function Lp(i){for(const t of ko(i,40))await Qi(`${zo}?id=${oc(t)}`,{method:"DELETE"})}const ih="cargoflow3d:v2",Dp=["DEM0B05","1234567","DEM-0X00","DEM-0X00","DEM0B04","DEM-0X00"],Ip=()=>[],Up=[{tipo:"cavalo",nome:"Scania R440",placa:"DEM-0A01",eixos:"6x4",pbt:28e3,tara:9700,L:600,W:260,H:340},{tipo:"cavalo",nome:"M.Benz Axor",placa:"DEM-0A02",eixos:"6x2",pbt:23e3,tara:9300,L:600,W:260,H:340},{tipo:"cavalo",nome:"Scania R440",placa:"DEM-0A03",eixos:"6x2",pbt:23e3,tara:9100,L:600,W:260,H:340},{tipo:"carreta",nome:"Randon SR",placa:"DEM-0B01",pbt:25500,tara:8300,L:1360,W:260,H:300},{tipo:"carreta",nome:"Guerra AG",placa:"DEM-0B02",pbt:25500,tara:8100,L:1360,W:260,H:300},{tipo:"carreta",nome:"Randon Prancha",placa:"DEM-0B03",pbt:45e3,tara:8e3,L:1360,W:260,H:300}];function Np(i){for(const t of Up){const e=li(t.placa);let n=i.find(a=>li(a.placa)===e);if(!(n!=null&&n.frota)){if(!n){i.push({id:`v-${e}`,ativo:!0,...t,frota:1,maxWeight:t.tipo==="cavalo"?0:t.pbt-t.tara});continue}n.tara=t.tara,n.pbt=t.pbt,t.eixos&&(n.eixos=t.eixos),n.frota=1}}return i}function Bo(i){const t=new Set(Object.values((Ut==null?void 0:Ut.cargas)||{}).flatMap(e=>[e.vehicleId,e.cavaloId,e.carretaId]));for(let e=i.length-1;e>=0;e--)!i[e].frota&&Dp.includes(li(i[e].placa))&&!t.has(i[e].id)&&i.splice(e,1);Np(i);for(const e of i)e.tipo=e.tipo==="cavalo"?"cavalo":"carreta",e.tipo!=="cavalo"&&(e.extensiva===void 0&&(e.extensiva=/extensiv/i.test(e.nome||"")),e.extensiva&&!(e.Lmax>0)&&(e.Lmax=e.L,e.L=Math.min(e.L,1360)));return i}const ah=()=>[{id:"ap-calco",nome:"Calço de madeira",l:100,w:10,h:10,peso:6,color:"#a16207",shape:{kind:"box"},ativo:!0},{id:"ap-caibro",nome:"Caibro de madeira",l:300,w:8,h:8,peso:12,color:"#a16207",shape:{kind:"box"},ativo:!0}],Zo={nome:"Carreta 13,6 m",L:1360,W:260,H:300,maxWeight:25e3};function Ko(){const i=Qf(),t=a=>a.toISOString().slice(0,10),e=new Date;e.setDate(e.getDate()-15);const n=new Date;return n.setDate(n.getDate()+90),{v:2,cargas:{},obras:{},ocultas:[],cloud:{synced:{}},vehicles:Ip(),apoios:ah(),settings:{base:i.base||Yu,from:t(e),to:t(n),lastSync:null}}}let Ut=(()=>{try{const i=JSON.parse(localStorage.getItem(ih));if(i&&i.v===2&&i.cargas)return{...Ko(),...i,settings:{...Ko().settings,...i.settings}}}catch{}return Ko()})();Bo(Ut.vehicles);Array.isArray(Ut.apoios)||(Ut.apoios=ah());Ut.cloud={synced:{},cfg:{},...Ut.cloud};var Gu;(Gu=Ut.cloud).cfg||(Gu.cfg={});let Yr=null,Zr=null;function he(){clearTimeout(Yr),Yr=setTimeout(ms,300)}function ms(){clearTimeout(Yr);try{localStorage.setItem(ih,JSON.stringify(Ut)),Zr=null}catch(i){Zr=i}Vp()}const Op=()=>Zr;window.addEventListener("beforeunload",ms);const dn={status:"carregando",msg:"",pulled:!1,chain:Promise.resolve(),timer:null,listeners:new Set},Dn=i=>JSON.stringify(i),Fp=i=>i.origem!=="demo",zp=()=>({status:dn.status,msg:dn.msg});function kp(i){return dn.listeners.add(i),()=>dn.listeners.delete(i)}function Jo(i,t="",e=!1){dn.status=i,dn.msg=t,dn.listeners.forEach(n=>n(zp(),e))}const sh={vehicles:{get:()=>Ut.vehicles,set:i=>{Ut.vehicles=Bo(i)},valid:Array.isArray},ocultas:{get:()=>Ut.ocultas,set:i=>{Ut.ocultas=i},valid:Array.isArray},apoios:{get:()=>Ut.apoios,set:i=>{Ut.apoios=i},valid:Array.isArray}};async function Bp(){const i=new Map((await Ap()).map(e=>[e.key,e]));let t=!1;for(const[e,n]of Object.entries(sh)){const a=i.get(e),s=Ut.cloud.cfg[e];if(!a||!n.valid(a.value)||s&&s.u===a.updated_at||s&&Dn(n.get())!==s.h)continue;Dn(n.get())===Dn(a.value)||(n.set(a.value),t=!0),Ut.cloud.cfg[e]={h:Dn(n.get()),u:a.updated_at}}return t&&he(),t}async function Hp(){const i={};for(const[e,n]of Object.entries(sh)){const a=Ut.cloud.cfg[e];(a?Dn(n.get())!==a.h:e!=="ocultas"||n.get().length)&&(i[e]=n.get())}if(!Object.keys(i).length)return;const t=Object.fromEntries(Object.entries(i).map(([e,n])=>[e,Dn(n)]));for(const[e,n]of await Cp(i))Ut.cloud.cfg[e]={h:t[e],u:n};he()}async function $p(){var s;const i=await Bp(),t=Ut.cloud.synced,e=new Map((await Ep()).map(o=>[o.id,o])),n=[];for(const[o,r]of e){const c=Ut.cargas[o],l=t[o];if(!c){l||n.push(o);continue}if(!l){Object.keys(((s=c.plan)==null?void 0:s.placements)||{}).length||n.push(o);continue}l.u!==r.updated_at&&Dn(c)===l.h&&n.push(o)}let a=i;for(const o of await wp(n))Ut.cargas[o.id]=o.doc,t[o.id]={h:Dn(o.doc),u:o.updated_at},a=!0;for(const o of Object.keys(t)){if(e.has(o))continue;const r=Ut.cargas[o];r&&Dn(r)===t[o].h&&(delete Ut.cargas[o],a=!0),delete t[o]}return mh()&&(a=!0),uc()&&(a=!0),vh()&&(a=!0),a&&he(),a}async function oh(){await Hp();const i=Ut.cloud.synced,t=_n().filter(n=>Fp(n)&&(!i[n.id]||Dn(n)!==i[n.id].h)),e=Object.keys(i).filter(n=>!Ut.cargas[n]);if(t.length){const n=new Map(t.map(s=>[s.id,Dn(s)])),a=await Tp(t);for(const[s,o]of a)i[s]={h:n.get(s),u:o}}if(e.length){await Lp(e);for(const n of e)delete i[n]}(t.length||e.length)&&he()}function rh(i,t){return dn.chain=dn.chain.then(async()=>{Jo("sincronizando");try{const e=await i();Jo("ok",t,!!e)}catch(e){Jo("erro",e.message||"Sem conexão com o banco de dados")}}),dn.chain}const rc=()=>rh(async()=>{const i=await $p();return dn.pulled=!0,await oh(),i});function Vp(){dn.pulled&&(clearTimeout(dn.timer),dn.timer=setTimeout(()=>rh(oh),2e3))}const lh=()=>Ut.settings,Kr=()=>Ut.vehicles,_n=()=>Object.values(Ut.cargas),Gp=i=>Ut.cargas[i]||null,qi=i=>Ut.ocultas.includes(i);function Wp(i){Ut.ocultas=[...new Set(i)],he()}const Rn=i=>i.pecas.filter(t=>!t.apoio),Gc=()=>_n().filter(i=>!qi(i.obraKey)),Ai=i=>Ln(i)||"sem-obra";function Ms({todas:i=!1}={}){const t=new Map;for(const e of Object.values(Ut.obras))t.set(e.key,{key:e.key,sigla:e.sigla,nome:e.nome,status:e.status,ativa:e.status!=="FINALIZADA",cargas:[]});for(const e of _n()){let n=t.get(e.obraKey);n||(n={key:e.obraKey,sigla:e.obraSigla,nome:e.obraNome,ativa:!0,cargas:[]},t.set(e.obraKey,n)),!n.sigla&&e.obraSigla&&(n.sigla=e.obraSigla),!Ut.obras[e.obraKey]&&e.obraSigla&&e.obraNome&&e.obraNome!==e.obraSigla&&(n.nome=e.obraNome),n.cargas.push(e)}return[...t.values()].filter(e=>i||!qi(e.key)).map(e=>{const n=e.cargas.reduce((c,l)=>c+Rn(l).length,0),a=e.cargas.reduce((c,l)=>c+Rn(l).reduce((d,f)=>d+(f.peso||0),0),0),s=e.cargas.reduce((c,l)=>c+lc(l),0),o=e.cargas.map(c=>c.data).filter(Boolean).sort(),r=new Date().toISOString().slice(0,10);return{...e,pecas:n,peso:a,carregadas:s,oculta:qi(e.key),novas:e.cargas.filter(c=>c.isNew).length,proxima:o.find(c=>c>=r)||o[o.length-1]||null}}).sort((e,n)=>n.novas-e.novas||+(n.cargas.length>0)-+(e.cargas.length>0)||String(e.sigla||e.nome).localeCompare(String(n.sigla||n.nome),"pt-BR",{numeric:!0}))}function ch(i){return Ms({todas:!0}).find(t=>t.key===i)||null}function Qo(i){return _n().filter(t=>t.obraKey===i).sort((t,e)=>+!!e.isNew-+!!t.isNew||String(t.data||"9999").localeCompare(String(e.data||"9999"))||String(t.numCarga).localeCompare(String(e.numCarga),"pt-BR",{numeric:!0}))}function lc(i){if(!i.plan)return 0;const t=ni(i);return Rn(i).filter(e=>{const n=i.plan.placements[e.id];return n&&n.p[0]>=0&&n.p[0]<=t.L&&n.p[2]>=0&&n.p[2]<=t.W}).length}function dh(i){const t=li(i);return t&&Ut.vehicles.find(e=>li(e.placa)===t)||null}const ji=i=>Ut.vehicles.filter(t=>(t.tipo||"carreta")===i),gs=i=>i&&Ut.vehicles.find(t=>t.id===i)||null,Xp=i=>/pilar/i.test(i.produto||"")||/^(pp|pi|pl)[-\s]?\d/i.test(i.nome||"");function qp(i,t){if(!(t!=null&&t.extensiva)||!(t.Lmax>t.L))return null;const e=i.pecas.some(Xp),n=i.pecas.some(s=>s.l>t.L),a=i.abertura==="aberta"||i.abertura==="fechada"?i.abertura:"auto";return{modo:a,aberta:a==="auto"?e||n:a==="aberta",motivo:e?"pilar":n?"comprimento":null,fechada:t.L,aberto:t.Lmax}}function ni(i){var n;let t=gs(i.carretaId),e=gs(i.cavaloId);if(!t&&i.vehicleId&&i.vehicleId!=="custom"&&(t=gs(i.vehicleId)),(t==null?void 0:t.tipo)==="cavalo"&&(e||(e=t),t=null),!t&&!e&&!i.vehicleId&&!i.space&&i.placa){const a=dh(i.placa);(a==null?void 0:a.tipo)==="cavalo"?e=a:t=a}if(t){const a=[t.maxWeight,e==null?void 0:e.maxWeight].filter(r=>r>0),s=qp(i,t),o=eh(e,t);return{peso:o,vehicleId:t.id,carretaId:t.id,cavaloId:(e==null?void 0:e.id)||null,nome:e?`${e.nome} + ${t.nome}`:t.nome,placa:t.placa,placas:[e==null?void 0:e.placa,t.placa].filter(Boolean),placaCard:(e==null?void 0:e.placa)||t.placa,L:s!=null&&s.aberta?t.Lmax:t.L,W:t.W,H:t.H,maxWeight:o?o.util:a.length?Math.min(...a):Zo.maxWeight,cab:e?{L:e.L,W:e.W,H:e.H}:null,ext:s}}return i.vehicleId==="custom"||i.space?{...Zo,...i.space||{},vehicleId:"custom",placaCard:((n=i.space)==null?void 0:n.placaCard)||i.placa||""}:{...Zo,nome:"Veículo a definir",semVeiculo:!0,vehicleId:"",placaCard:(e==null?void 0:e.placa)||i.placa||""}}function uh(i,t,e){const n=t.extensiva?i.pecas.some(s=>!s.apoio&&s.l>t.L)?"aberta":"fechada":null,a={...i,carretaId:t.id,cavaloId:(e==null?void 0:e.id)||null,vehicleId:null,space:null,abertura:n};return{carretaId:t.id,cavaloId:(e==null?void 0:e.id)||null,abertura:n,space:ni(a)}}function hh(i){var n;let t=null,e=-1;for(const a of ji("cavalo").filter(s=>s.ativo!==!1)){const s=((n=eh(a,i))==null?void 0:n.util)??Math.min(...[i.maxWeight,a.maxWeight].filter(o=>o>0),1/0);s>e&&(e=s,t=a)}return t}function fh(i){return ji("carreta").filter(t=>t.ativo!==!1).map(t=>uh(i,t,hh(t)))}function jp(i,t,e){const n=gs(t);return n?uh(i,n,gs(e)||hh(n)):null}function Yp(i){const t=new Map(fh(i).map(e=>[e.carretaId,e.space.maxWeight]));return{carretas:ji("carreta").filter(e=>e.ativo!==!1).slice(0,40).map(e=>({id:e.id,nome:e.nome,comprimentoCm:e.L,comprimentoAbertaCm:e.extensiva?e.Lmax:null,larguraCm:e.W,alturaMaximaCm:e.H,taraKg:e.tara||null,cargaUtilKg:t.get(e.id)||e.maxWeight})),cavalos:ji("cavalo").filter(e=>e.ativo!==!1).slice(0,30).map(e=>({id:e.id,nome:e.nome,eixos:e.eixos||null,taraKg:e.tara||null,pbtKg:e.pbt||null}))}}function Zp(i){Ut.vehicles=Bo(i),he()}const Kp={codigo:"CodigoControle",peca:"NomePeca",l:"Comprimento",w:"Largura",h:"Altura",peso:"Peso",volume:"Volume",qtd:"Quantidade",obra:"",produto:"",aco:"",status:""};function Jp(i,t,e){if(!i.length)return[];const n=i.some(l=>"NomePeca"in l||"CodigoControle"in l)?Kp:op(i),a={pesoUnit:"kg",linhaTotal:!1,cfg:null,lookup:null},s=i.map(l=>Bc(l,n,{...a,dimUnit:"cm"})),o=th(s),r=[],c=new Map;return i.forEach(l=>{const d=Bc(l,n,{...a,dimUnit:o}),f=!(d.l>0&&d.w>0&&d.h>0)||d.peso==null;for(let u=0;u<d.qtd;u++){const h=d.codigo||Ln(d.peca)||"peca",p=(c.get(h)||0)+1;c.set(h,p),r.push({id:`${t}|${h}#${p}`,codigo:d.codigo,nome:d.peca,produto:d.produto,l:d.l||300,w:d.w||40,h:d.h||40,peso:d.peso??1e3,color:lp(d.produto||d.peca),shape:ec(d.guess||"box",d.l||300,d.w||40,d.h||40),rot:d.rot,...f?{estimada:!0}:{},...d.pesoEstimado?{pesoEstimado:!0}:{}})}}),r}function cc(i,t,e){return{id:i,obraKey:Ai(t.sigla||t.nome),obraSigla:t.sigla||null,obraNome:t.nome||t.sigla||"Sem obra",origem:e.origem,numCarga:e.numCarga??"",placa:e.placa||"",motorista:e.motorista||"",transportadora:e.transportadora||"",data:e.data||"",status:e.status||"",isNew:!0,pecas:[],plan:null,vehicleId:null,space:null,criada:Date.now()}}function ph(i,t,e){Object.assign(i,{numCarga:t.numCarga??i.numCarga,placa:t.placa||i.placa,motorista:t.motorista||i.motorista,transportadora:t.transportadora||i.transportadora,data:t.data||i.data,status:t.status||i.status});const n=new Map(i.pecas.map(c=>[c.id,c])),a=new Set(e.map(c=>c.id));let s=0;const o=[],r=new Set(i.pecasExcluidas||[]);for(const c of e){if(r.has(c.id))continue;const l=n.get(c.id);if(!l){o.push(c),s++;continue}!l.travada&&["l","w","h","peso"].some(d=>l[d]!==c[d])&&(Object.assign(l,{l:c.l,w:c.w,h:c.h,peso:c.peso,estimada:c.estimada,pesoEstimado:c.pesoEstimado}),s++),o.push(l)}for(const c of i.pecas)c.manual||c.apoio?o.push(c):a.has(c.id)||(s++,i.plan&&delete i.plan.placements[c.id]);return i.pecas=o,s&&(i.atualizada=Date.now()),s}const Po=i=>Ln(String(i??""));function Qp(i,t){const e=Po(t);return e&&_n().find(n=>(n.origem==="plannix"||n.origem==="romaneio")&&n.obraKey===i&&Po(n.numCarga)===e)||null}function mh(){const i=new Map;for(const e of _n()){if(e.origem!=="plannix"&&e.origem!=="romaneio"||!Po(e.numCarga))continue;const n=`${e.obraKey}|${Po(e.numCarga)}`;i.has(n)||i.set(n,[]),i.get(n).push(e)}let t=0;for(const e of i.values()){if(e.length<2)continue;const n=o=>{var r;return[lc(o),Object.keys(((r=o.plan)==null?void 0:r.placements)||{}).length>0?1:0,o.origem==="plannix"?1:0]},a=[...e].sort((o,r)=>{const c=n(o),l=n(r);return l[0]-c[0]||l[1]-c[1]||l[2]-c[2]})[0],s=e.find(o=>o.origem==="plannix")||[...e].sort((o,r)=>(r.atualizada||r.criada||0)-(o.atualizada||o.criada||0))[0];if(s!==a){const o=s.pecas.map(r=>({...r,id:r.id.startsWith(`${s.id}|`)?`${a.id}|${r.id.slice(s.id.length+1)}`:r.id}));ph(a,{numCarga:s.numCarga,data:s.data,status:s.status},o),a.origem=s.origem}for(const o of e)o!==a&&(delete Ut.cargas[o.id],t++)}return t&&he(),t}function dc(i,t){var a,s,o;const e=[],n=[];for(const r of i){const c=((a=r.obra)==null?void 0:a.nome)||((s=r.obra)==null?void 0:s.sigla)||"Sem obra",l=Ai(((o=r.obra)==null?void 0:o.sigla)||c),d=_n().find(v=>v.obraKey===l);d&&r.obra&&!r.obra.sigla&&(r.obra={sigla:d.obraSigla,nome:d.obraNome});const f=Ut.cargas[r.id]||Qp(l,r.meta.numCarga),u=(f==null?void 0:f.id)||r.id,h=Jp(r.recs,u),p={numCarga:r.meta.numCarga,data:r.meta.data,status:r.meta.status};if(f)t==="plannix"?f.origem="plannix":f.origem||(f.origem=t),ph(f,p,h)&&n.push(u);else{const v=cc(u,r.obra||{},{...p,origem:t});v.obraKey=l,v.pecas=h,Ut.cargas[u]=v,e.push(u)}}return uc(),he(),{novas:e,atualizadas:n}}async function tm(){const i=await Qu(Ut.settings.base,"2000-01-01","2100-01-01","obras","");let t=0;for(const e of i){const n=String(e.siglaObra??"").trim(),a=String(e.nomeObra??"").trim();if(!n&&!a)continue;const s=Ai(n||a);Ut.obras[s]||t++,Ut.obras[s]={key:s,sigla:n||null,nome:a||n,status:String(e.status||"").toUpperCase()}}return he(),{total:i.length,novas:t}}async function em(){const i=await tm();let t=null,e=null;try{t=await nm()}catch(n){e=n.message||String(n)}return Ut.settings.lastSync=Date.now(),he(),{obras:i,cargas:t,cargasErro:e}}async function nm(){const i=Ut.settings,t=await Qu(i.base,i.from,i.to,Zu.programadas,""),e=t.filter(a=>kc(a).length).map(a=>({id:`px:${ip(a)}`,obra:{sigla:a.siglaObra||null,nome:a.nomeObra||a.siglaObra},meta:{numCarga:a.numCarga,placa:a.Placa,motorista:a.Motorista,transportadora:a.transportadora,data:ap(a),status:a.StatusCarga},recs:kc(a)})),n=dc(e,"plannix");return i.lastSync=Date.now(),he(),{...n,total:t.length,semPecas:t.length-e.length}}function im(i){return{...dc(i,"romaneio"),obras:[...new Set(i.map(e=>{var n,a;return Ai(((n=e.obra)==null?void 0:n.sigla)||((a=e.obra)==null?void 0:a.nome))}))]}}function gh(){const i=(n,a,s)=>{const o=cp(),r={},c=o.pecas.filter(l=>{const d=l.NomePeca.slice(0,2);return r[d]=(r[d]||0)+1,r[d]<=(s[d]||0)});return{id:`demo:${n}`,obra:{sigla:"DEMO",nome:"Obra de demonstração"},meta:{numCarga:n,placa:a,motorista:o.Motorista,transportadora:"Transportes Demo",data:o.DataProgramacao.slice(0,10),status:"Programado"},recs:c}},t=dc([i(1,"DEM-0A02",{PI:4,VC:3,TR:6}),i(2,"DEM-0B04",{PI:2,TR:3}),i(3,"DEM-0B05",{SP:2,PH:2})],"demo");for(const[n,a]of[["demo:2","v-DEM0B04"],["demo:3","v-DEM0B05"]])Ut.cargas[n]&&!Ut.cargas[n].vehicleId&&(Ut.cargas[n].vehicleId=a);const e=Ut.cargas["demo:1"];return e&&!e.vehicleId&&!e.carretaId&&(e.cavaloId="v-DEM0A02",e.carretaId="v-DEM0B01"),he(),t}function am(i,{numCarga:t="",vehicleId:e=null,cavaloId:n=null,carretaId:a=null}={}){const s=Ut.obras[i]?{obraSigla:Ut.obras[i].sigla,obraNome:Ut.obras[i].nome}:_n().find(l=>l.obraKey===i),o=t||`T${_n().filter(l=>l.obraKey===i&&l.origem==="manual").length+1}`,r=`man:${Date.now().toString(36)}`,c=cc(r,{sigla:s==null?void 0:s.obraSigla,nome:s==null?void 0:s.obraNome},{origem:"manual",numCarga:o,data:new Date().toISOString().slice(0,10),status:""});return c.obraKey=i,c.isNew=!1,c.vehicleId=e,c.cavaloId=n,c.carretaId=a,Ut.cargas[r]=c,he(),c}function uc(){let i=!1;for(const t of _n())for(const e of t.pecas){if(e.apoio||e.formaEditada||ac(e.nome,e.produto).shape!=="sapata")continue;const n=ec("sapata",e.l,e.w,e.h);wa(e.shape)!==wa(n)&&(e.shape=n,i=!0)}return i&&he(),i}function hc(i){delete Ut.cargas[i],he()}function sm(i){i.isNew&&(i.isNew=!1,he())}function om(i){return i.plan||(i.plan={placements:{}}),i.plan}const Jr=()=>Ut.apoios;function rm(i){Ut.apoios=i,he()}const lm=i=>({nome:i.nome,l:i.l,w:i.w,h:i.h,peso:i.peso,color:i.color,shape:ic(i.shape)}),cm=(i,t,e)=>{var a;const n=(a=i.plan)==null?void 0:a.placements[t.id];return!!n&&n.p[0]>=0&&n.p[0]<=e.L&&n.p[2]>=0&&n.p[2]<=e.W};function Wc(i,t){const e=i.pecas.filter(n=>n.apoio&&n.apoioId===t.id).length+1;return{id:`${i.id}|ap:${t.id}#${Date.now().toString(36)}${e}`,codigo:null,produto:"Apoio",rot:"any",apoio:!0,usada:!0,apoioId:t.id,...lm(t)}}function vh(){let i=!1;for(const t of _n()){if(t.apoioRem&&(delete t.apoioRem,i=!0),!t.pecas.some(a=>a.apoio&&!a.usada))continue;const e=ni(t),n=t.pecas.filter(a=>a.apoio&&!a.usada&&!cm(t,a,e));for(const a of n)t.plan&&delete t.plan.placements[a.id];n.length&&(t.pecas=t.pecas.filter(a=>!n.includes(a)),i=!0)}return i&&he(),i}function dm(i){let t=0,e=0;for(const n of i){const a=li(n.placa),s=a?Ut.vehicles.findIndex(d=>li(d.placa)===a):-1,o=s>=0?Ut.vehicles[s]:null,r=n.tipo||(o==null?void 0:o.tipo)||"carreta",c=(o==null?void 0:o.extensiva)&&n.extensiva===void 0,l={...o?{eixos:o.eixos,pbt:o.pbt,tara:o.tara,frota:o.frota}:{},id:(o==null?void 0:o.id)||(a?`v-${a}`:`v-${Date.now().toString(36)}${t}`),tipo:r,nome:n.nome||(o==null?void 0:o.nome)||n.placa,placa:n.placa,maxWeight:n.maxWeight||0,L:c?o.L:n.L,...r==="carreta"?{extensiva:!!(n.extensiva??(o==null?void 0:o.extensiva)),Lmax:c?o.Lmax:n.Lmax||(o==null?void 0:o.Lmax)||0}:{},W:n.W||(o==null?void 0:o.W)||xp,H:n.H||(o==null?void 0:o.H)||(r==="cavalo"?340:bp),ativo:n.ativo!==!1};o?(Ut.vehicles[s]=l,e++):(Ut.vehicles.push(l),t++)}return Bo(Ut.vehicles),Ut.vehicles.sort((n,a)=>String(n.nome).localeCompare(String(a.nome),"pt-BR")),he(),{novos:t,atualizados:e}}function um(i){var e;const t=ni(i);return{cargoflow:"carga",v:1,carga:{id:i.id,obraSigla:i.obraSigla,obraNome:i.obraNome,numCarga:i.numCarga,placa:i.placa,motorista:i.motorista,transportadora:i.transportadora,data:i.data,status:i.status,space:{nome:t.nome,placa:t.placaCard||i.placa,L:t.L,W:t.W,H:t.H,maxWeight:t.maxWeight,cab:t.cab||null},pecas:i.pecas,placements:((e=i.plan)==null?void 0:e.placements)||{}}}}function _h(i){const t=i==null?void 0:i.carga;if((i==null?void 0:i.cargoflow)!=="carga"||!t||!Array.isArray(t.pecas)||!t.space)throw new Error("Este link ou arquivo não é uma carga do CargoFlow.");const e=t.space;if(![e.L,e.W,e.H,e.maxWeight].every(n=>Number.isFinite(+n)&&+n>0))throw new Error("A carga compartilhada tem medidas de veículo inválidas.");return t}function xh(i){const t=_h(i),e=`sh:${t.id}`,n=t.obraNome||t.obraSigla||"Sem obra",a=cc(e,{sigla:t.obraSigla,nome:n},{origem:"compartilhada",numCarga:t.numCarga,placa:t.placa,motorista:t.motorista,transportadora:t.transportadora,data:t.data,status:t.status});a.obraKey=Ai(t.obraSigla||n),a.pecas=t.pecas.filter(r=>r&&r.id&&r.l>0&&r.w>0&&r.h>0),a.vehicleId="custom",a.space={nome:t.space.nome,L:+t.space.L,W:+t.space.W,H:+t.space.H,maxWeight:+t.space.maxWeight,cab:t.space.cab||null,placaCard:t.space.placa||""};const s=dh(t.space.placa||t.placa);s&&s.L===a.space.L&&s.W===a.space.W&&s.H===a.space.H&&s.maxWeight===a.space.maxWeight&&(a.vehicleId=s.id);const o=new Set(a.pecas.map(r=>r.id));return a.plan={placements:Object.fromEntries(Object.entries(t.placements||{}).filter(([r,c])=>o.has(r)&&Array.isArray(c==null?void 0:c.p)&&Array.isArray(c==null?void 0:c.q)))},Ut.cargas[e]=a,he(),a}const hm=i=>{var t;return!!Ut.cargas[`sh:${(t=i==null?void 0:i.carga)==null?void 0:t.id}`]};mh();uc();vh();const q=(i,t=document)=>t.querySelector(i),Cn=(i,t=document)=>[...t.querySelectorAll(i)],rt=i=>String(i??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),Ft=(i,t=0)=>Number(i||0).toLocaleString("pt-BR",{minimumFractionDigits:t,maximumFractionDigits:t}),Yi=i=>`${Ft(i/1e3,i>=1e5?0:1)} t`;function In(i){const t=String(i||"").match(/^(\d{4})-(\d{2})-(\d{2})/);return t?`${t[3]}/${t[2]}/${t[1]}`:"—"}function ee(i,t=""){const e=document.createElement("div");e.className=`toast ${t}`,e.textContent=i,q("#toasts").appendChild(e),requestAnimationFrame(()=>e.classList.add("in")),setTimeout(()=>{e.classList.remove("in"),setTimeout(()=>e.remove(),300)},t==="err"?5200:3200)}function Lo(i,t=!1){const e=String(i||"").trim();return e?`<span class="plate ${t?"sm":""}"><i>BRASIL</i><b>${rt(e.toUpperCase())}</b></span>`:`<span class="plate empty ${t?"sm":""}"><i>BRASIL</i><b>SEM PLACA</b></span>`}function Mn({title:i,body:t,footer:e="",wide:n=!1,onMount:a}){const s=document.createElement("dialog");n&&(s.className="wide"),s.innerHTML=`<header><h3>${rt(i)}</h3><button type="button" class="x" data-close aria-label="Fechar">✕</button></header>
    <div class="body">${t}</div>${e?`<footer>${e}</footer>`:""}`,document.body.appendChild(s);const o=()=>{s.open&&s.close()};return s.addEventListener("close",()=>s.remove()),s.addEventListener("click",r=>{r.target.closest("[data-close]")&&o()}),a==null||a(s,o),s.showModal(),{el:s,close:o}}function za({title:i,text:t,ok:e="Confirmar",danger:n=!1}){return new Promise(a=>{let s=!1;const{el:o}=Mn({title:i,body:`<p style="margin:0">${t}</p>`,footer:`<button class="b" data-close>Cancelar</button><button class="b ${n?"dark":"primary"}" data-ok>${rt(e)}</button>`,onMount(r,c){r.querySelector("[data-ok]").addEventListener("click",()=>{s=!0,c()})}});o.addEventListener("close",()=>a(s))})}const bh=()=>{var i;return(i=window.matchMedia)==null?void 0:i.call(window,"(prefers-reduced-motion: reduce)").matches};function fc(i){const t=[...i.querySelectorAll("[data-count]")],e=(n,a)=>n.toLocaleString("pt-BR",{minimumFractionDigits:a,maximumFractionDigits:a});for(const n of t){const a=parseFloat(n.dataset.count)||0,s=+n.dataset.dec||0;if(bh()||a===0){n.textContent=e(a,s);continue}const o=performance.now(),r=900+Math.min(700,a),c=l=>{const d=Math.min(1,(l-o)/r);n.textContent=e(a*(1-Math.pow(1-d,4)),s),d<1&&n.isConnected&&requestAnimationFrame(c)};requestAnimationFrame(c)}}function pc(i){i.addEventListener("pointermove",t=>{var a,s;const e=(s=(a=t.target).closest)==null?void 0:s.call(a,".spot");if(!e)return;const n=e.getBoundingClientRect();e.style.setProperty("--mx",`${t.clientX-n.left}px`),e.style.setProperty("--my",`${t.clientY-n.top}px`)},{passive:!0})}function mc(i,t){try{return{...t,...JSON.parse(localStorage.getItem(`cargoflow3d:f:${i}`))||{}}}catch{return{...t}}}function ke(i,t){try{localStorage.setItem(`cargoflow3d:f:${i}`,JSON.stringify(t))}catch{}}const ii={search:'<svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><circle cx="8.5" cy="8.5" r="5.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M13 13l4 4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',grid:'<svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><rect x="3" y="3" width="6" height="6" rx="1.5" fill="currentColor"/><rect x="11" y="3" width="6" height="6" rx="1.5" fill="currentColor"/><rect x="3" y="11" width="6" height="6" rx="1.5" fill="currentColor"/><rect x="11" y="11" width="6" height="6" rx="1.5" fill="currentColor"/></svg>',list:'<svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><path d="M3 5h14M3 10h14M3 15h14" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>',truck:'<svg viewBox="0 0 74 30" aria-hidden="true"><rect x="0" y="4" width="48" height="17" rx="2" fill="#ff6a00"/><path d="M50 9h12l8 7v5H50z" fill="#e9eef7"/><path d="M54 11h7l5 5h-12z" fill="#2748d8" opacity=".7"/><circle cx="12" cy="24" r="4.5" fill="#0a1120" stroke="#e9eef7" stroke-width="2"/><circle cx="36" cy="24" r="4.5" fill="#0a1120" stroke="#e9eef7" stroke-width="2"/><circle cx="62" cy="24" r="4.5" fill="#0a1120" stroke="#e9eef7" stroke-width="2"/></svg>'},Xc=[["ativas","Ativas"],["cargas","Com cargas"],["novas","Cargas novas"],["finalizadas","Finalizadas"],["todas","Todas"]],qc=[["","Qualquer montagem"],["nenhuma","Nada montado"],["parcial","Em montagem"],["completa","Tudo no caminhão"]],jc=[["padrao","Novas primeiro"],["az","Nome A–Z"],["cargas","Mais cargas"],["peso","Maior peso"],["proxima","Próxima carga"]],Za={q:"",status:"ativas",montagem:"",sort:"padrao",view:"grid",de:"",ate:"",adv:!1},fm=i=>i.pecas?i.carregadas===0?"nenhuma":i.carregadas>=i.pecas?"completa":"parcial":null,Mi=i=>String(i.sigla||i.nome||"");function Yc(i){const t=Ms({todas:!0}).sort((a,s)=>Mi(a).localeCompare(Mi(s),"pt-BR",{numeric:!0})),e=new Set(t.filter(a=>!a.oculta).map(a=>a.key));let n="";Mn({title:"Obras visíveis",wide:!0,body:`<p class="hint" style="margin:0">Marque as obras da <b>sua empresa</b>. As desmarcadas (por exemplo, de outra empresa do grupo) somem de <b>Obras</b> e de <b>Cargas diárias</b>, mesmo que venham em um romaneio ou na sincronização com o Plannix.</p>
      <div class="f-row">
        <div class="search-wrap">${ii.search}<input id="oq" type="search" placeholder="Buscar obra por sigla ou nome" aria-label="Buscar obra" autocomplete="off" /></div>
        <button class="b sm" id="oAll">Marcar todas</button><button class="b sm" id="oNone">Desmarcar todas</button><button class="b sm" id="oAtivas">Só ativas</button>
      </div>
      <div class="scroll" style="max-height:46vh"><div class="obra-pick" id="olist"></div></div>
      <div class="result-line" id="ocount"></div>`,footer:'<button class="b" data-close>Cancelar</button><button class="b primary" id="oOk">Salvar</button>',onMount(a,s){const o=()=>{const c=n.trim().toLowerCase(),l=t.filter(d=>!c||`${d.sigla||""} ${d.nome||""}`.toLowerCase().includes(c));q("#olist",a).innerHTML=l.map(d=>`<label class="opick ${e.has(d.key)?"":"off"}">
            <input type="checkbox" data-k="${rt(d.key)}" ${e.has(d.key)?"checked":""} />
            <b>${rt(d.sigla||d.nome)}</b><span>${d.sigla&&d.nome&&d.nome!==d.sigla?rt(d.nome):""}</span>
            <small>${d.cargas.length?`${d.cargas.length} carga${d.cargas.length===1?"":"s"}`:d.ativa?"ativa":"finalizada"}</small></label>`).join("")||'<p class="muted" style="margin:10px">Nenhuma obra encontrada.</p>',q("#ocount",a).textContent=`${e.size} de ${t.length} obras visíveis`};o(),q("#olist",a).addEventListener("change",c=>{const l=c.target.dataset.k;l!==void 0&&(c.target.checked?e.add(l):e.delete(l),o())}),q("#oq",a).addEventListener("input",c=>{n=c.target.value,o()});const r=c=>{for(const l of t)c(l)?e.add(l.key):e.delete(l.key);o()};q("#oAll",a).addEventListener("click",()=>r(()=>!0)),q("#oNone",a).addEventListener("click",()=>r(()=>!1)),q("#oAtivas",a).addEventListener("click",()=>r(c=>c.ativa||c.cargas.length)),q("#oOk",a).addEventListener("click",()=>{Wp(t.filter(c=>!e.has(c.key)).map(c=>c.key)),s(),ee(`${e.size} de ${t.length} obras visíveis`,"ok"),i()})}})}function pm(i,{actions:t,go:e}){const n=mc("home",Za);let a=!0;const s=()=>Ms(),o=(h,p)=>p==="cargas"?h.cargas.length>0:p==="novas"?h.novas>0:p==="finalizadas"?!h.ativa:p==="todas"?!0:h.ativa||h.cargas.length>0;function r(h){const p=n.q.trim().toLowerCase();let v=h.filter(m=>o(m,n.status));p&&(v=v.filter(m=>`${m.sigla||""} ${m.nome||""}`.toLowerCase().includes(p))),n.montagem&&(v=v.filter(m=>fm(m)===n.montagem)),n.de&&(v=v.filter(m=>m.proxima&&m.proxima>=n.de)),n.ate&&(v=v.filter(m=>m.proxima&&m.proxima<=n.ate));const g={padrao:()=>0,az:(m,x)=>Mi(m).localeCompare(Mi(x),"pt-BR",{numeric:!0}),cargas:(m,x)=>x.cargas.length-m.cargas.length||Mi(m).localeCompare(Mi(x),"pt-BR"),peso:(m,x)=>x.peso-m.peso,proxima:(m,x)=>(m.proxima||"9999").localeCompare(x.proxima||"9999")||Mi(m).localeCompare(Mi(x),"pt-BR")}[n.sort];return[...v].sort(g)}const c=(h,p,v)=>{const g=h.pecas?Math.round(h.carregadas/h.pecas*100):0,m=!h.cargas.length;return`<a class="obra spot ${m?"vazia":""} ${v?"rise":""}" style="--i:${Math.min(p,14)}" href="#/obra/${encodeURIComponent(h.key)}">
      ${h.novas?`<div class="flag"><span>${h.novas===1?"Nova carga adicionada":`${h.novas} novas cargas adicionadas`}</span></div>`:""}
      <div class="body">
        <div class="sigla">${rt(h.sigla||h.nome)}</div>
        <div class="nome">${h.sigla&&h.nome&&h.nome!==h.sigla?rt(h.nome):"&nbsp;"}</div>
        ${m?`<div class="nums"><div><b>0</b><span>cargas</span></div></div>
          <div class="foot"><span>${h.ativa?"Crie uma carga do zero":"Obra finalizada"}</span><span class="go">Abrir →</span></div>`:`
        <div class="nums">
          <div><b>${h.cargas.length}</b><span>carga${h.cargas.length===1?"":"s"}</span></div>
          <div><b>${Ft(h.pecas)}</b><span>peças</span></div>
          <div><b>${Yi(h.peso)}</b><span>no total</span></div>
        </div>
        <div class="progress" title="${h.carregadas} de ${h.pecas} peças já no caminhão"><i style="width:${g}%"></i></div>
        <div class="foot"><span>${h.carregadas}/${h.pecas} no caminhão</span><span>${h.proxima?`Próxima: ${In(h.proxima)}`:""}</span></div>`}
      </div></a>`},l=(h,p,v)=>{const g=h.pecas?Math.round(h.carregadas/h.pecas*100):0;return`<a class="orow spot ${h.novas?"novo":""} ${v?"rise":""}" style="--i:${Math.min(p,14)}" href="#/obra/${encodeURIComponent(h.key)}">
      <div class="sg">${rt(h.sigla||h.nome)}</div>
      <div class="nm">${h.sigla&&h.nome&&h.nome!==h.sigla?rt(h.nome):""}${h.novas?` <span class="tag new">${h.novas} nova${h.novas===1?"":"s"}</span>`:""}</div>
      <div class="nb">${h.cargas.length}<small>cargas</small></div>
      <div class="nb">${Ft(h.pecas)}<small>peças</small></div>
      <div class="nb">${Yi(h.peso)}<small>peso</small></div>
      <div class="bar">${h.pecas?`<div class="progress"><i style="width:${g}%"></i></div><small class="muted">${h.carregadas}/${h.pecas} no caminhão</small>`:'<small class="muted">sem cargas</small>'}</div>
      <div class="when">${h.proxima?In(h.proxima):h.ativa?"ativa":"finalizada"}</div>
      <div class="arrow">→</div></a>`};function d(){const h=s(),p=Ms({todas:!0}).length-h.length;if(!h.length&&p)return i.innerHTML=`<div class="page"><div class="empty-state">
          <div class="big" aria-hidden="true">🙈</div>
          <h2>Todas as obras estão ocultas</h2>
          <p>${p} obra${p===1?"":"s"} desmarcada${p===1?"":"s"} no seletor. Escolha quais mostrar.</p>
          <div class="row"><button class="b primary" data-act="obras">Escolher obras</button></div></div></div>`,!1;if(!h.length)return i.innerHTML=`<div class="page"><div class="empty-state">
          <div class="big" aria-hidden="true">🚚</div>
          <h2>Nenhuma obra ainda</h2>
          <p>Sincronize para trazer as obras do Plannix (e as cargas programadas, quando disponíveis) ou importe um romaneio em PDF, Excel ou CSV. Em qualquer obra você pode montar uma carga do zero.</p>
          <div class="row">
            <button class="b primary" data-act="sync">Sincronizar com Plannix</button>
            <button class="b" data-act="import">Importar romaneio</button>
            <button class="b" data-act="demo">Ver com dados de demonstração</button>
          </div></div></div>`,!1;const v=h.filter(b=>b.ativa||b.cargas.length).length,g=h.reduce((b,A)=>b+A.cargas.length,0),m=h.reduce((b,A)=>b+A.pecas,0),x=h.reduce((b,A)=>b+A.peso,0),_=h.reduce((b,A)=>b+A.novas,0);return i.innerHTML=`
      <section class="hero">
        <div class="grid-bg"></div><div class="road"></div><div class="truck">${ii.truck}</div>
        <div class="wrap">
          <div class="hero-title">
            <div><h1>Pátio de <em>obras</em></h1><div class="sub">Escolha uma obra, abra uma carga e monte no caminhão em 3D.</div></div>
          </div>
          <div class="kpis">
            <div class="kpi"><b data-count="${v}">0</b><span>obras ativas</span></div>
            <div class="kpi"><b data-count="${g}">0</b><span>cargas</span></div>
            <div class="kpi"><b data-count="${m}">0</b><span>peças</span></div>
            <div class="kpi"><b data-count="${x/1e3}" data-dec="${x>=1e5?0:1}">0</b><span>toneladas</span></div>
            ${_?`<div class="kpi hot"><b data-count="${_}">0</b><span>cargas novas</span></div>`:""}
          </div>
        </div>
      </section>
      <div class="page">
        <div class="filters">
          <div class="f-row">
            <div class="search-wrap">${ii.search}<input id="q" type="search" placeholder="Buscar obra por sigla ou nome" aria-label="Buscar obra" value="${rt(n.q)}" autocomplete="off" /></div>
            <div class="chipset" id="statusSet" role="tablist" aria-label="Situação da obra"></div>
          </div>
          <div class="f-row">
            <label class="f-select">Ordenar<select id="sort">${jc.map(([b,A])=>`<option value="${b}">${A}</option>`).join("")}</select></label>
            <button class="fchip" id="obrasBtn" title="Escolher quais obras aparecem em Obras e em Cargas diárias">Obras visíveis<span class="n">${h.length}/${h.length+p}</span></button>
            <button class="fchip" id="advBtn" aria-expanded="false">Mais filtros</button>
            <span class="result-line" id="count"></span>
            <div class="viewtog" style="margin-left:auto" role="group" aria-label="Visualização">
              <button data-view="grid" aria-label="Grade" title="Grade">${ii.grid}</button><button data-view="list" aria-label="Lista" title="Lista">${ii.list}</button>
            </div>
          </div>
          <div class="adv" id="adv"><div>
            <div class="f-row">
              <label class="f-select">Montagem<select id="montagem">${qc.map(([b,A])=>`<option value="${b}">${A}</option>`).join("")}</select></label>
              <label>Próxima carga de <input type="date" id="de" /></label>
              <label>até <input type="date" id="ate" /></label>
              <button class="b sm" id="clear">Limpar filtros</button>
            </div>
          </div></div>
          <div class="active-row" id="active"></div>
        </div>
        <div id="results"></div>
      </div>`,fc(i),!0}function f({animate:h=!1}={}){const p=s();q("#statusSet",i).innerHTML=Xc.map(([b,A])=>{const T=p.filter(C=>o(C,b)).length;return`<button class="fchip ${b==="novas"?"hot":""} ${n.status===b?"on":""}" role="tab" data-status="${b}" aria-selected="${n.status===b}">${A}<span class="n">${T}</span></button>`}).join(""),q("#sort",i).value=n.sort,q("#montagem",i).value=n.montagem,q("#de",i).value=n.de,q("#ate",i).value=n.ate,Cn("[data-view]",i).forEach(b=>b.classList.toggle("on",b.dataset.view===n.view)),q("#adv",i).classList.toggle("open",!!n.adv),q("#advBtn",i).classList.toggle("on",!!n.adv),q("#advBtn",i).setAttribute("aria-expanded",String(!!n.adv));const g=[];n.q.trim()&&g.push(["q",`Busca: “${n.q.trim()}”`]),n.status!==Za.status&&g.push(["status",Xc.find(([b])=>b===n.status)[1]]),n.montagem&&g.push(["montagem",qc.find(([b])=>b===n.montagem)[1]]),n.de&&g.push(["de",`Próxima carga desde ${In(n.de)}`]),n.ate&&g.push(["ate",`Próxima carga até ${In(n.ate)}`]),n.sort!==Za.sort&&g.push(["sort",`Ordem: ${jc.find(([b])=>b===n.sort)[1]}`]),q("#active",i).innerHTML=g.map(([b,A])=>`<span class="pill">${rt(A)}<button data-drop="${b}" aria-label="Remover filtro">✕</button></span>`).join("");const m=r(p),x=q("#results",i),_=h||a;a=!1,q("#count",i).textContent=`${m.length} de ${p.length} obra${p.length===1?"":"s"}`,m.length?n.view==="list"?x.innerHTML=`<div class="rows"><div class="orow head"><div>Obra</div><div class="nm">Nome</div><div class="nb">Cargas</div><div class="nb">Peças</div><div class="nb">Peso</div><div class="bar">Montagem</div><div class="when">Próxima</div><div></div></div>${m.map((b,A)=>l(b,A,_)).join("")}</div>`:x.innerHTML=`<div class="grid">${m.map((b,A)=>c(b,A,_)).join("")}</div>`:x.innerHTML='<div class="empty-state"><h2>Nenhuma obra com esses filtros</h2><p>Tente outra busca ou limpe os filtros.</p><div class="row"><button class="b primary" id="clear2">Limpar filtros</button></div></div>'}const u=()=>{Object.assign(n,{...Za,view:n.view,adv:n.adv}),ke("home",n),f({animate:!0}),q("#q",i).value=""};return i.addEventListener("click",h=>{var x;const p=h.target.closest("[data-act]");if((p==null?void 0:p.dataset.act)==="obras"){Yc(()=>e(location.hash));return}if(p){(x=t[p.dataset.act])==null||x.call(t);return}if(h.target.closest("#obrasBtn")){Yc(()=>e(location.hash));return}const v=h.target.closest("[data-status]");if(v){n.status=v.dataset.status,ke("home",n),f({animate:!0});return}const g=h.target.closest("[data-view]");if(g){n.view=g.dataset.view,ke("home",n),f({animate:!0});return}if(h.target.closest("#advBtn")){n.adv=!n.adv,ke("home",n),f();return}if(h.target.closest("#clear")||h.target.closest("#clear2")){u();return}const m=h.target.closest("[data-drop]");if(m){const _=m.dataset.drop;n[_]=Za[_],_==="q"&&(q("#q",i).value=""),ke("home",n),f({animate:!0})}}),i.addEventListener("input",h=>{h.target.id==="q"&&(n.q=h.target.value,ke("home",n),f())}),i.addEventListener("change",h=>{const p=h.target.id;["sort","montagem","de","ate"].includes(p)&&(n[p]=h.target.value,ke("home",n),f({animate:!0}))}),pc(i),d()&&f(),()=>{}}const mm={cavalo:i=>`${i.nome} · ${i.placa}${i.eixos?` — ${i.eixos}`:""}${i.tara?`, tara ${Ft(i.tara/1e3,1)} t`:""}${i.maxWeight?` — tração ${Ft(i.maxWeight/1e3)} t`:""}`,carreta:i=>`${i.nome} · ${i.placa} — ${i.extensiva?`extensiva ${Ft(i.L/100,1)} a ${Ft(i.Lmax/100,1)} m`:`${Ft(i.L/100,1)} × ${Ft(i.W/100,2)} m`}, ${i.tara?`tara ${Ft(i.tara/1e3,1)} t, PBT ${Ft(i.pbt/1e3,1)} t`:`${Ft(i.maxWeight/1e3)} t`}`},Zc=(i,t)=>`<option value="">— escolher depois —</option>${ji(i).filter(n=>n.ativo!==!1||n.id===t).map(n=>`<option value="${rt(n.id)}">${rt(mm[i](n))}</option>`).join("")}`,yh=i=>i.carretaId||(i.vehicleId&&i.vehicleId!=="custom"?i.vehicleId:null);function Mh(i={}){return`<div class="vpick">
    <label>Cavalo<select data-vsel="cavalo">${Zc("cavalo",i.cavaloId)}</select></label>
    <label>Carreta<select data-vsel="carreta">${Zc("carreta",yh(i))}</select></label>
  </div>`}function Sh(i,t){const e=q(".vpick",i);if(!e)return;const n=(a,s)=>{const o=q(`[data-vsel=${a}]`,e);o&&(o.value=[...o.options].some(r=>r.value===(s||""))&&s||"")};n("cavalo",t.cavaloId),n("carreta",yh(t))}function Eh(i,t,e){const n=q(".vpick",i);Sh(i,t),n.addEventListener("change",a=>{if(!a.target.dataset.vsel)return;const s=o=>q(`[data-vsel=${o}]`,n).value||null;t.vehicleId=null,t.cavaloId=s("cavalo"),t.carretaId=s("carreta"),e==null||e(t)})}const gm={plannix:["Plannix","px"],romaneio:["Romaneio","px"],manual:["Teste","man"],demo:["Demonstração","man"],compartilhada:["Compartilhada","ok"]};function Qr(i){const t=ni(i),e=Rn(i).reduce((s,o)=>s+(o.peso||0),0),n=lc(i),a=Rn(i).length;return{c:i,sp:t,peso:e,noCam:n,total:a,cap:t.maxWeight?e/t.maxWeight*100:0,mont:a?n===0?"nenhuma":n>=a?"completa":"parcial":null}}function tl({c:i,sp:t,peso:e,noCam:n,cap:a,total:s},o,r,c=""){const[l,d]=gm[i.origem]||["",""];return`<a class="carga spot ${i.isNew?"novo":""} ${r?"rise":""}" style="--i:${Math.min(o+1,14)}" href="#/carga/${encodeURIComponent(i.id)}">
    <div class="top">
      <div class="num"><small>${c?rt(c):"Carga"}</small>${rt(i.numCarga||"—")}</div>
      ${Lo(t.placaCard,!0)}
    </div>
    <div style="display:flex;gap:6px;flex-wrap:wrap">
      ${i.isNew?'<span class="tag new">NOVA</span>':""}
      ${l?`<span class="tag ${d}">${l}</span>`:""}
      ${i.status?`<span class="tag">${rt(i.status)}</span>`:""}
      ${i.atualizada&&!i.isNew?'<span class="tag">atualizada</span>':""}
    </div>
    <div class="meta">
      <div><span>Data</span>${In(i.data)}</div>
      <div><span>Veículo</span>${t.semVeiculo?'<i class="muted">a definir</i>':rt(t.nome)}</div>
      <div><span>Peças</span>${s}</div>
      <div><span>Origem</span>${l||"—"}</div>
    </div>
    <div class="load">
      <div class="row"><span>${s} peça${s===1?"":"s"} · ${Yi(e)}</span><b>${Ft(a)}% da capacidade</b></div>
      <div class="progress"><i class="w ${a>100?"over":""}" style="width:${Math.min(100,a)}%"></i></div>
      <div class="row"><span>No caminhão</span><b>${n}/${s}</b></div>
    </div>
    <button class="del" data-del="${rt(i.id)}" title="Excluir esta carga do CargoFlow" aria-label="Excluir carga ${rt(i.numCarga)}">Excluir</button>
  </a>`}const Kc=[["","Todas"],["plannix","Plannix"],["romaneio","Romaneio"],["compartilhada","Compartilhadas"],["manual","Testes"]],Jc=[["","Qualquer montagem"],["nenhuma","Nada montado"],["parcial","Em montagem"],["completa","Tudo no caminhão"]],Qc=[["data","Data (mais próxima)"],["data-desc","Data (mais distante)"],["num","Número da carga"],["peso","Maior peso"],["cap","Maior uso da capacidade"],["montagem","Mais montada"]],Ls={q:"",peca:"",origem:"",montagem:"",novas:!1,sort:"data",de:"",ate:"",adv:!1};function vm(i,{key:t,go:e}){const n=mc("obra",Ls);let a=!0;function s(l){const d=n.q.trim().toLowerCase();let f=l;d&&(f=f.filter(({c:p,sp:v})=>`${p.numCarga} ${p.placa||""} ${(v.placas||[]).join(" ")} ${p.status} ${v.nome} ${p.pecas.filter(g=>!g.apoio).map(g=>`${g.nome} ${g.codigo||""}`).join(" ")}`.toLowerCase().includes(d)));const u=n.peca.trim().toLowerCase();u&&(f=f.filter(({c:p})=>p.pecas.some(v=>!v.apoio&&`${v.nome} ${v.codigo||""}`.toLowerCase().includes(u)))),n.origem&&(f=f.filter(({c:p})=>n.origem==="manual"?["manual","demo"].includes(p.origem):p.origem===n.origem)),n.montagem&&(f=f.filter(p=>p.mont===n.montagem)),n.novas&&(f=f.filter(({c:p})=>p.isNew)),n.de&&(f=f.filter(({c:p})=>p.data&&p.data>=n.de)),n.ate&&(f=f.filter(({c:p})=>p.data&&p.data<=n.ate));const h={data:(p,v)=>(p.c.data||"9999").localeCompare(v.c.data||"9999"),"data-desc":(p,v)=>(v.c.data||"").localeCompare(p.c.data||""),num:(p,v)=>String(p.c.numCarga).localeCompare(String(v.c.numCarga),"pt-BR",{numeric:!0}),peso:(p,v)=>v.peso-p.peso,cap:(p,v)=>v.cap-p.cap,montagem:(p,v)=>v.noCam/(v.total||1)-p.noCam/(p.total||1)}[n.sort];return[...f].sort((p,v)=>+!!v.c.isNew-+!!p.c.isNew||h(p,v))}function o(){const l=ch(t);if(!l)return i.innerHTML='<div class="page"><div class="empty-state"><div class="big" aria-hidden="true">🔎</div><h2>Obra não encontrada</h2><p>Ela não tem mais cargas cadastradas.</p><a class="b primary" href="#/">Voltar às obras</a></div></div>',!1;const d=Qo(t).map(Qr),f=d.reduce((p,v)=>p+v.noCam,0),u=d.filter(p=>p.c.isNew).length,h=[...new Set(d.flatMap(p=>p.c.pecas.filter(v=>!v.apoio).map(v=>v.nome)))].sort((p,v)=>String(p).localeCompare(String(v),"pt-BR",{numeric:!0}));return i.innerHTML=`
      <section class="hero">
        <div class="grid-bg"></div><div class="road"></div><div class="truck">${ii.truck}</div>
        <div class="wrap">
          <div class="crumbs"><a href="#/">Obras</a><span>/</span><span>${rt(l.sigla||l.nome)}</span></div>
          <div class="hero-title">
            <div><h1>${rt(l.sigla||l.nome)}</h1><div class="sub">${l.sigla&&l.nome&&l.nome!==l.sigla?rt(l.nome):"Cargas desta obra"}${l.status?` · ${rt(l.status.toLowerCase())}`:""}</div></div>
            <div class="hero-side"><button class="b primary" data-new>+ Nova carga em branco</button></div>
          </div>
          <div class="kpis">
            <div class="kpi"><b data-count="${d.length}">0</b><span>cargas</span></div>
            <div class="kpi"><b data-count="${l.pecas}">0</b><span>peças</span></div>
            <div class="kpi"><b data-count="${l.peso/1e3}" data-dec="${l.peso>=1e5?0:1}">0</b><span>toneladas</span></div>
            <div class="kpi"><b data-count="${f}">0</b><span>peças no caminhão</span></div>
            ${u?`<div class="kpi hot"><b data-count="${u}">0</b><span>cargas novas</span></div>`:""}
          </div>
        </div>
      </section>
      <div class="page">
        <div class="filters">
          <div class="f-row">
            <div class="search-wrap">${ii.search}<input id="q" type="search" placeholder="Buscar por nº da carga, veículo, peça ou código" aria-label="Buscar carga" value="${rt(n.q)}" autocomplete="off" /></div>
            <div class="chipset" id="origemSet"></div>
          </div>
          <div class="f-row">
            <label class="f-select">Ordenar<select id="sort">${Qc.map(([p,v])=>`<option value="${p}">${v}</option>`).join("")}</select></label>
            <button class="fchip hot" id="novasBtn"><span>Só cargas novas</span><span class="n" id="novasN">0</span></button>
            <button class="fchip" id="advBtn" aria-expanded="false">Mais filtros</button>
            <span class="result-line" id="count"></span>
          </div>
          <div class="adv" id="adv"><div>
            <div class="f-row">
              <label>Peça <input id="peca" type="search" list="pecas-dl" placeholder="ex.: PP-036" value="${rt(n.peca)}" autocomplete="off" /></label>
              <datalist id="pecas-dl">${h.map(p=>`<option value="${rt(p)}"></option>`).join("")}</datalist>
              <label class="f-select">Montagem<select id="montagem">${Jc.map(([p,v])=>`<option value="${p}">${v}</option>`).join("")}</select></label>
              <label>Data de <input type="date" id="de" /></label>
              <label>até <input type="date" id="ate" /></label>
              <button class="b sm" id="clear">Limpar filtros</button>
            </div>
          </div></div>
          <div class="active-row" id="active"></div>
        </div>
        <div id="results"></div>
      </div>`,fc(i),!0}function r({animate:l=!1}={}){const d=Qo(t).map(Qr);q("#origemSet",i).innerHTML=Kc.map(([p,v])=>{const g=d.filter(({c:m})=>p===""?!0:p==="manual"?["manual","demo"].includes(m.origem):m.origem===p).length;return`<button class="fchip ${n.origem===p?"on":""}" data-origem="${p}">${v}<span class="n">${g}</span></button>`}).join(""),q("#sort",i).value=n.sort,q("#montagem",i).value=n.montagem,q("#peca",i).value=n.peca,q("#de",i).value=n.de,q("#ate",i).value=n.ate,q("#novasBtn",i).classList.toggle("on",n.novas),q("#novasN",i).textContent=d.filter(({c:p})=>p.isNew).length,q("#adv",i).classList.toggle("open",!!n.adv),q("#advBtn",i).classList.toggle("on",!!n.adv),q("#advBtn",i).setAttribute("aria-expanded",String(!!n.adv));const f=[];n.q.trim()&&f.push(["q",`Busca: “${n.q.trim()}”`]),n.origem&&f.push(["origem",Kc.find(([p])=>p===n.origem)[1]]),n.peca.trim()&&f.push(["peca",`Peça: ${n.peca.trim()}`]),n.montagem&&f.push(["montagem",Jc.find(([p])=>p===n.montagem)[1]]),n.novas&&f.push(["novas","Só cargas novas"]),n.de&&f.push(["de",`Desde ${In(n.de)}`]),n.ate&&f.push(["ate",`Até ${In(n.ate)}`]),n.sort!==Ls.sort&&f.push(["sort",`Ordem: ${Qc.find(([p])=>p===n.sort)[1]}`]),q("#active",i).innerHTML=f.map(([p,v])=>`<span class="pill">${rt(v)}<button data-drop="${p}" aria-label="Remover filtro">✕</button></span>`).join("");const u=s(d),h=l||a;a=!1,q("#count",i).textContent=`${u.length} de ${d.length} carga${d.length===1?"":"s"}`,q("#results",i).innerHTML=`<div class="grid">
      <div class="carga blank spot ${h?"rise":""}" role="button" tabindex="0" data-new>
        <span class="plus" aria-hidden="true">+</span>
        <b>Nova carga em branco</b>
        <span class="muted">Escolha o veículo e monte à mão<br>para testar a distribuição.</span>
      </div>
      ${u.map((p,v)=>tl(p,v,h)).join("")}
    </div>${!u.length&&d.length?'<p class="muted" style="margin-top:18px">Nenhuma carga com esses filtros. <button class="link" id="clear2">Limpar filtros</button></p>':""}
    ${d.length?"":'<p class="muted" style="margin-top:18px">Esta obra ainda não tem cargas. Crie uma do zero ou importe um romaneio.</p>'}`}function c(){const l={};Mn({title:"Nova carga em branco",body:`<p class="hint" style="margin:0">O veículo pode ser escolhido agora ou depois, dentro da carga.</p>
        ${Mh(l)}
        <label>Número ou nome da carga <input id="nn" placeholder="ex.: T1" maxlength="20" /></label>
        <p class="hint" style="margin:0">A carga nasce sem peças: adicione peças pelo editor (modelos prontos ou medidas livres) e arraste para o caminhão.</p>`,footer:'<button class="b" data-close>Cancelar</button><button class="b primary" id="nok">Criar e abrir</button>',onMount(d,f){Eh(d,l),q("#nok",d).addEventListener("click",()=>{const u=am(t,{numCarga:q("#nn",d).value.trim(),vehicleId:l.vehicleId||null,cavaloId:l.cavaloId||null,carretaId:l.carretaId||null});f(),e(`#/carga/${encodeURIComponent(u.id)}`)})}})}return i.addEventListener("click",async l=>{const d=l.target.closest("[data-del]");if(d){l.preventDefault(),l.stopPropagation();const h=Qo(t).find(v=>v.id===d.dataset.del);await za({title:"Excluir carga?",danger:!0,ok:"Excluir",text:`A carga <b>${rt((h==null?void 0:h.numCarga)||"")}</b> e a posição das peças no caminhão saem do CargoFlow.${(h==null?void 0:h.origem)==="plannix"?" Ela volta na próxima sincronização, sem as posições.":""}`})&&(hc(d.dataset.del),ee("Carga excluída"),o()&&r({animate:!0}));return}if(l.target.closest("[data-new]")){c();return}const f=l.target.closest("[data-origem]");if(f){n.origem=f.dataset.origem,ke("obra",n),r({animate:!0});return}if(l.target.closest("#novasBtn")){n.novas=!n.novas,ke("obra",n),r({animate:!0});return}if(l.target.closest("#advBtn")){n.adv=!n.adv,ke("obra",n),r();return}if(l.target.closest("#clear")||l.target.closest("#clear2")){Object.assign(n,{...Ls,adv:n.adv}),ke("obra",n),q("#q",i).value="",r({animate:!0});return}const u=l.target.closest("[data-drop]");u&&(n[u.dataset.drop]=Ls[u.dataset.drop],u.dataset.drop==="q"&&(q("#q",i).value=""),u.dataset.drop==="peca"&&(q("#peca",i).value=""),ke("obra",n),r({animate:!0}))}),i.addEventListener("input",l=>{(l.target.id==="q"||l.target.id==="peca")&&(n[l.target.id]=l.target.value,ke("obra",n),r())}),i.addEventListener("change",l=>{["sort","montagem","de","ate"].includes(l.target.id)&&(n[l.target.id]=l.target.value,ke("obra",n),r({animate:!0}))}),i.addEventListener("keydown",l=>{(l.key==="Enter"||l.key===" ")&&l.target.matches("[data-new]")&&(l.preventDefault(),c())}),pc(i),o()&&r(),()=>{}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const gc="170",La={ROTATE:0,DOLLY:1,PAN:2},Ta={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},_m=0,td=1,xm=2,wh=1,bm=2,Qn=3,ci=0,un=1,gn=2,Ei=0,Da=1,ed=2,nd=3,id=4,ym=5,Hi=100,Mm=101,Sm=102,Em=103,wm=104,Tm=200,Am=201,Cm=202,Rm=203,el=204,nl=205,Pm=206,Lm=207,Dm=208,Im=209,Um=210,Nm=211,Om=212,Fm=213,zm=214,il=0,al=1,sl=2,ka=3,ol=4,rl=5,ll=6,cl=7,Ho=0,km=1,Bm=2,wi=0,Hm=1,$m=2,Vm=3,Gm=4,Wm=5,Xm=6,qm=7,Th=300,Ba=301,Ha=302,dl=303,ul=304,$o=306,hl=1e3,Gi=1001,fl=1002,Fn=1003,jm=1004,Ds=1005,Vn=1006,tr=1007,Wi=1008,di=1009,Ah=1010,Ch=1011,Ss=1012,vc=1013,Zi=1014,ai=1015,Cs=1016,_c=1017,xc=1018,$a=1020,Rh=35902,Ph=1021,Lh=1022,Un=1023,Dh=1024,Ih=1025,Ia=1026,Va=1027,Uh=1028,bc=1029,Nh=1030,yc=1031,Mc=1033,yo=33776,Mo=33777,So=33778,Eo=33779,pl=35840,ml=35841,gl=35842,vl=35843,_l=36196,xl=37492,bl=37496,yl=37808,Ml=37809,Sl=37810,El=37811,wl=37812,Tl=37813,Al=37814,Cl=37815,Rl=37816,Pl=37817,Ll=37818,Dl=37819,Il=37820,Ul=37821,wo=36492,Nl=36494,Ol=36495,Oh=36283,Fl=36284,zl=36285,kl=36286,Ym=3200,Zm=3201,Vo=0,Km=1,Si="",en="srgb",Xa="srgb-linear",Go="linear",ye="srgb",aa=7680,ad=519,Jm=512,Qm=513,tg=514,Fh=515,eg=516,ng=517,ig=518,ag=519,Bl=35044,sd="300 es",si=2e3,Do=2001;class ta{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const a=this._listeners[t];if(a!==void 0){const s=a.indexOf(e);s!==-1&&a.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const a=n.slice(0);for(let s=0,o=a.length;s<o;s++)a[s].call(this,t);t.target=null}}}const qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let od=1234567;const Ua=Math.PI/180,Es=180/Math.PI;function Gn(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(qe[i&255]+qe[i>>8&255]+qe[i>>16&255]+qe[i>>24&255]+"-"+qe[t&255]+qe[t>>8&255]+"-"+qe[t>>16&15|64]+qe[t>>24&255]+"-"+qe[e&63|128]+qe[e>>8&255]+"-"+qe[e>>16&255]+qe[e>>24&255]+qe[n&255]+qe[n>>8&255]+qe[n>>16&255]+qe[n>>24&255]).toLowerCase()}function We(i,t,e){return Math.max(t,Math.min(e,i))}function Sc(i,t){return(i%t+t)%t}function sg(i,t,e,n,a){return n+(i-t)*(a-n)/(e-t)}function og(i,t,e){return i!==t?(e-i)/(t-i):0}function vs(i,t,e){return(1-e)*i+e*t}function rg(i,t,e,n){return vs(i,t,1-Math.exp(-e*n))}function lg(i,t=1){return t-Math.abs(Sc(i,t*2)-t)}function cg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function dg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function ug(i,t){return i+Math.floor(Math.random()*(t-i+1))}function hg(i,t){return i+Math.random()*(t-i)}function fg(i){return i*(.5-Math.random())}function pg(i){i!==void 0&&(od=i);let t=od+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function mg(i){return i*Ua}function gg(i){return i*Es}function vg(i){return(i&i-1)===0&&i!==0}function _g(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function xg(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function bg(i,t,e,n,a){const s=Math.cos,o=Math.sin,r=s(e/2),c=o(e/2),l=s((t+n)/2),d=o((t+n)/2),f=s((t-n)/2),u=o((t-n)/2),h=s((n-t)/2),p=o((n-t)/2);switch(a){case"XYX":i.set(r*d,c*f,c*u,r*l);break;case"YZY":i.set(c*u,r*d,c*f,r*l);break;case"ZXZ":i.set(c*f,c*u,r*d,r*l);break;case"XZX":i.set(r*d,c*p,c*h,r*l);break;case"YXY":i.set(c*h,r*d,c*p,r*l);break;case"ZYZ":i.set(c*p,c*h,r*d,r*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function Pn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ve(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Na={DEG2RAD:Ua,RAD2DEG:Es,generateUUID:Gn,clamp:We,euclideanModulo:Sc,mapLinear:sg,inverseLerp:og,lerp:vs,damp:rg,pingpong:lg,smoothstep:cg,smootherstep:dg,randInt:ug,randFloat:hg,randFloatSpread:fg,seededRandom:pg,degToRad:mg,radToDeg:gg,isPowerOfTwo:vg,ceilPowerOfTwo:_g,floorPowerOfTwo:xg,setQuaternionFromProperEuler:bg,normalize:ve,denormalize:Pn};class dt{constructor(t=0,e=0){dt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,a=t.elements;return this.x=a[0]*e+a[3]*n+a[6],this.y=a[1]*e+a[4]*n+a[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(We(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),a=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*a+t.x,this.y=s*a+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ie{constructor(t,e,n,a,s,o,r,c,l){ie.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,a,s,o,r,c,l)}set(t,e,n,a,s,o,r,c,l){const d=this.elements;return d[0]=t,d[1]=a,d[2]=r,d[3]=e,d[4]=s,d[5]=c,d[6]=n,d[7]=o,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,a=e.elements,s=this.elements,o=n[0],r=n[3],c=n[6],l=n[1],d=n[4],f=n[7],u=n[2],h=n[5],p=n[8],v=a[0],g=a[3],m=a[6],x=a[1],_=a[4],b=a[7],A=a[2],T=a[5],C=a[8];return s[0]=o*v+r*x+c*A,s[3]=o*g+r*_+c*T,s[6]=o*m+r*b+c*C,s[1]=l*v+d*x+f*A,s[4]=l*g+d*_+f*T,s[7]=l*m+d*b+f*C,s[2]=u*v+h*x+p*A,s[5]=u*g+h*_+p*T,s[8]=u*m+h*b+p*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],a=t[2],s=t[3],o=t[4],r=t[5],c=t[6],l=t[7],d=t[8];return e*o*d-e*r*l-n*s*d+n*r*c+a*s*l-a*o*c}invert(){const t=this.elements,e=t[0],n=t[1],a=t[2],s=t[3],o=t[4],r=t[5],c=t[6],l=t[7],d=t[8],f=d*o-r*l,u=r*c-d*s,h=l*s-o*c,p=e*f+n*u+a*h;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return t[0]=f*v,t[1]=(a*l-d*n)*v,t[2]=(r*n-a*o)*v,t[3]=u*v,t[4]=(d*e-a*c)*v,t[5]=(a*s-r*e)*v,t[6]=h*v,t[7]=(n*c-l*e)*v,t[8]=(o*e-n*s)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,a,s,o,r){const c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*r)+o+t,-a*l,a*c,-a*(-l*o+c*r)+r+e,0,0,1),this}scale(t,e){return this.premultiply(er.makeScale(t,e)),this}rotate(t){return this.premultiply(er.makeRotation(-t)),this}translate(t,e){return this.premultiply(er.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let a=0;a<9;a++)if(e[a]!==n[a])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const er=new ie;function zh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Io(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function yg(){const i=Io("canvas");return i.style.display="block",i}const rd={};function cs(i){i in rd||(rd[i]=!0,console.warn(i))}function Mg(i,t,e){return new Promise(function(n,a){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:a();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function Sg(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Eg(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const ce={enabled:!0,workingColorSpace:Xa,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ye&&(i.r=ri(i.r),i.g=ri(i.g),i.b=ri(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ye&&(i.r=Oa(i.r),i.g=Oa(i.g),i.b=Oa(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Si?Go:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function ri(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Oa(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const ld=[.64,.33,.3,.6,.15,.06],cd=[.2126,.7152,.0722],dd=[.3127,.329],ud=new ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hd=new ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ce.define({[Xa]:{primaries:ld,whitePoint:dd,transfer:Go,toXYZ:ud,fromXYZ:hd,luminanceCoefficients:cd,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:ld,whitePoint:dd,transfer:ye,toXYZ:ud,fromXYZ:hd,luminanceCoefficients:cd,outputColorSpaceConfig:{drawingBufferColorSpace:en}}});let sa;class wg{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{sa===void 0&&(sa=Io("canvas")),sa.width=t.width,sa.height=t.height;const n=sa.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=sa}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Io("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const a=n.getImageData(0,0,t.width,t.height),s=a.data;for(let o=0;o<s.length;o++)s[o]=ri(s[o]/255)*255;return n.putImageData(a,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ri(e[n]/255)*255):e[n]=ri(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Tg=0;class kh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Tg++}),this.uuid=Gn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},a=this.data;if(a!==null){let s;if(Array.isArray(a)){s=[];for(let o=0,r=a.length;o<r;o++)a[o].isDataTexture?s.push(nr(a[o].image)):s.push(nr(a[o]))}else s=nr(a);n.url=s}return e||(t.images[this.uuid]=n),n}}function nr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?wg.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Ag=0;class nn extends ta{constructor(t=nn.DEFAULT_IMAGE,e=nn.DEFAULT_MAPPING,n=Gi,a=Gi,s=Vn,o=Wi,r=Un,c=di,l=nn.DEFAULT_ANISOTROPY,d=Si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ag++}),this.uuid=Gn(),this.name="",this.source=new kh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=a,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=r,this.internalFormat=null,this.type=c,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Th)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case hl:t.x=t.x-Math.floor(t.x);break;case Gi:t.x=t.x<0?0:1;break;case fl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case hl:t.y=t.y-Math.floor(t.y);break;case Gi:t.y=t.y<0?0:1;break;case fl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=Th;nn.DEFAULT_ANISOTROPY=1;class Ne{constructor(t=0,e=0,n=0,a=1){Ne.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=a}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,a){return this.x=t,this.y=e,this.z=n,this.w=a,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,a=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*a+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*a+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*a+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*a+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,a,s;const c=t.elements,l=c[0],d=c[4],f=c[8],u=c[1],h=c[5],p=c[9],v=c[2],g=c[6],m=c[10];if(Math.abs(d-u)<.01&&Math.abs(f-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(d+u)<.1&&Math.abs(f+v)<.1&&Math.abs(p+g)<.1&&Math.abs(l+h+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const _=(l+1)/2,b=(h+1)/2,A=(m+1)/2,T=(d+u)/4,C=(f+v)/4,I=(p+g)/4;return _>b&&_>A?_<.01?(n=0,a=.707106781,s=.707106781):(n=Math.sqrt(_),a=T/n,s=C/n):b>A?b<.01?(n=.707106781,a=0,s=.707106781):(a=Math.sqrt(b),n=T/a,s=I/a):A<.01?(n=.707106781,a=.707106781,s=0):(s=Math.sqrt(A),n=C/s,a=I/s),this.set(n,a,s,e),this}let x=Math.sqrt((g-p)*(g-p)+(f-v)*(f-v)+(u-d)*(u-d));return Math.abs(x)<.001&&(x=1),this.x=(g-p)/x,this.y=(f-v)/x,this.z=(u-d)/x,this.w=Math.acos((l+h+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Cg extends ta{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ne(0,0,t,e),this.scissorTest=!1,this.viewport=new Ne(0,0,t,e);const a={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new nn(a,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let r=0;r<o;r++)this.textures[r]=s.clone(),this.textures[r].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let a=0,s=this.textures.length;a<s;a++)this.textures[a].image.width=t,this.textures[a].image.height=e,this.textures[a].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,a=t.textures.length;n<a;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new kh(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ki extends Cg{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Bh extends nn{constructor(t=null,e=1,n=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:a},this.magFilter=Fn,this.minFilter=Fn,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Rg extends nn{constructor(t=null,e=1,n=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:a},this.magFilter=Fn,this.minFilter=Fn,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Te{constructor(t=0,e=0,n=0,a=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=a}static slerpFlat(t,e,n,a,s,o,r){let c=n[a+0],l=n[a+1],d=n[a+2],f=n[a+3];const u=s[o+0],h=s[o+1],p=s[o+2],v=s[o+3];if(r===0){t[e+0]=c,t[e+1]=l,t[e+2]=d,t[e+3]=f;return}if(r===1){t[e+0]=u,t[e+1]=h,t[e+2]=p,t[e+3]=v;return}if(f!==v||c!==u||l!==h||d!==p){let g=1-r;const m=c*u+l*h+d*p+f*v,x=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){const A=Math.sqrt(_),T=Math.atan2(A,m*x);g=Math.sin(g*T)/A,r=Math.sin(r*T)/A}const b=r*x;if(c=c*g+u*b,l=l*g+h*b,d=d*g+p*b,f=f*g+v*b,g===1-r){const A=1/Math.sqrt(c*c+l*l+d*d+f*f);c*=A,l*=A,d*=A,f*=A}}t[e]=c,t[e+1]=l,t[e+2]=d,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,a,s,o){const r=n[a],c=n[a+1],l=n[a+2],d=n[a+3],f=s[o],u=s[o+1],h=s[o+2],p=s[o+3];return t[e]=r*p+d*f+c*h-l*u,t[e+1]=c*p+d*u+l*f-r*h,t[e+2]=l*p+d*h+r*u-c*f,t[e+3]=d*p-r*f-c*u-l*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,a){return this._x=t,this._y=e,this._z=n,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,a=t._y,s=t._z,o=t._order,r=Math.cos,c=Math.sin,l=r(n/2),d=r(a/2),f=r(s/2),u=c(n/2),h=c(a/2),p=c(s/2);switch(o){case"XYZ":this._x=u*d*f+l*h*p,this._y=l*h*f-u*d*p,this._z=l*d*p+u*h*f,this._w=l*d*f-u*h*p;break;case"YXZ":this._x=u*d*f+l*h*p,this._y=l*h*f-u*d*p,this._z=l*d*p-u*h*f,this._w=l*d*f+u*h*p;break;case"ZXY":this._x=u*d*f-l*h*p,this._y=l*h*f+u*d*p,this._z=l*d*p+u*h*f,this._w=l*d*f-u*h*p;break;case"ZYX":this._x=u*d*f-l*h*p,this._y=l*h*f+u*d*p,this._z=l*d*p-u*h*f,this._w=l*d*f+u*h*p;break;case"YZX":this._x=u*d*f+l*h*p,this._y=l*h*f+u*d*p,this._z=l*d*p-u*h*f,this._w=l*d*f-u*h*p;break;case"XZY":this._x=u*d*f-l*h*p,this._y=l*h*f-u*d*p,this._z=l*d*p+u*h*f,this._w=l*d*f+u*h*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,a=Math.sin(n);return this._x=t.x*a,this._y=t.y*a,this._z=t.z*a,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],a=e[4],s=e[8],o=e[1],r=e[5],c=e[9],l=e[2],d=e[6],f=e[10],u=n+r+f;if(u>0){const h=.5/Math.sqrt(u+1);this._w=.25/h,this._x=(d-c)*h,this._y=(s-l)*h,this._z=(o-a)*h}else if(n>r&&n>f){const h=2*Math.sqrt(1+n-r-f);this._w=(d-c)/h,this._x=.25*h,this._y=(a+o)/h,this._z=(s+l)/h}else if(r>f){const h=2*Math.sqrt(1+r-n-f);this._w=(s-l)/h,this._x=(a+o)/h,this._y=.25*h,this._z=(c+d)/h}else{const h=2*Math.sqrt(1+f-n-r);this._w=(o-a)/h,this._x=(s+l)/h,this._y=(c+d)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(We(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const a=Math.min(1,e/n);return this.slerp(t,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,a=t._y,s=t._z,o=t._w,r=e._x,c=e._y,l=e._z,d=e._w;return this._x=n*d+o*r+a*l-s*c,this._y=a*d+o*c+s*r-n*l,this._z=s*d+o*l+n*c-a*r,this._w=o*d-n*r-a*c-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,a=this._y,s=this._z,o=this._w;let r=o*t._w+n*t._x+a*t._y+s*t._z;if(r<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,r=-r):this.copy(t),r>=1)return this._w=o,this._x=n,this._y=a,this._z=s,this;const c=1-r*r;if(c<=Number.EPSILON){const h=1-e;return this._w=h*o+e*this._w,this._x=h*n+e*this._x,this._y=h*a+e*this._y,this._z=h*s+e*this._z,this.normalize(),this}const l=Math.sqrt(c),d=Math.atan2(l,r),f=Math.sin((1-e)*d)/l,u=Math.sin(e*d)/l;return this._w=o*f+this._w*u,this._x=n*f+this._x*u,this._y=a*f+this._y*u,this._z=s*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),a=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(a*Math.sin(t),a*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class N{constructor(t=0,e=0,n=0){N.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(fd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(fd.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,a=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*a,this.y=s[1]*e+s[4]*n+s[7]*a,this.z=s[2]*e+s[5]*n+s[8]*a,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,a=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*a+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*a+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*a+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*a+s[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,a=this.z,s=t.x,o=t.y,r=t.z,c=t.w,l=2*(o*a-r*n),d=2*(r*e-s*a),f=2*(s*n-o*e);return this.x=e+c*l+o*f-r*d,this.y=n+c*d+r*l-s*f,this.z=a+c*f+s*d-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,a=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*a,this.y=s[1]*e+s[5]*n+s[9]*a,this.z=s[2]*e+s[6]*n+s[10]*a,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,a=t.y,s=t.z,o=e.x,r=e.y,c=e.z;return this.x=a*c-s*r,this.y=s*o-n*c,this.z=n*r-a*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ir.copy(this).projectOnVector(t),this.sub(ir)}reflect(t){return this.sub(ir.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(We(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,a=this.z-t.z;return e*e+n*n+a*a}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const a=Math.sin(e)*t;return this.x=a*Math.sin(n),this.y=Math.cos(e)*t,this.z=a*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),a=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=a,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ir=new N,fd=new Te;class Rs{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(En.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(En.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=En.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,r=s.count;o<r;o++)t.isMesh===!0?t.getVertexPosition(o,En):En.fromBufferAttribute(s,o),En.applyMatrix4(t.matrixWorld),this.expandByPoint(En);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Is.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Is.copy(n.boundingBox)),Is.applyMatrix4(t.matrixWorld),this.union(Is)}const a=t.children;for(let s=0,o=a.length;s<o;s++)this.expandByObject(a[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,En),En.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ka),Us.subVectors(this.max,Ka),oa.subVectors(t.a,Ka),ra.subVectors(t.b,Ka),la.subVectors(t.c,Ka),pi.subVectors(ra,oa),mi.subVectors(la,ra),Li.subVectors(oa,la);let e=[0,-pi.z,pi.y,0,-mi.z,mi.y,0,-Li.z,Li.y,pi.z,0,-pi.x,mi.z,0,-mi.x,Li.z,0,-Li.x,-pi.y,pi.x,0,-mi.y,mi.x,0,-Li.y,Li.x,0];return!ar(e,oa,ra,la,Us)||(e=[1,0,0,0,1,0,0,0,1],!ar(e,oa,ra,la,Us))?!1:(Ns.crossVectors(pi,mi),e=[Ns.x,Ns.y,Ns.z],ar(e,oa,ra,la,Us))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,En).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(En).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(qn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const qn=[new N,new N,new N,new N,new N,new N,new N,new N],En=new N,Is=new Rs,oa=new N,ra=new N,la=new N,pi=new N,mi=new N,Li=new N,Ka=new N,Us=new N,Ns=new N,Di=new N;function ar(i,t,e,n,a){for(let s=0,o=i.length-3;s<=o;s+=3){Di.fromArray(i,s);const r=a.x*Math.abs(Di.x)+a.y*Math.abs(Di.y)+a.z*Math.abs(Di.z),c=t.dot(Di),l=e.dot(Di),d=n.dot(Di);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>r)return!1}return!0}const Pg=new Rs,Ja=new N,sr=new N;class Wo{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Pg.setFromPoints(t).getCenter(n);let a=0;for(let s=0,o=t.length;s<o;s++)a=Math.max(a,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(a),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ja.subVectors(t,this.center);const e=Ja.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),a=(n-this.radius)*.5;this.center.addScaledVector(Ja,a/n),this.radius+=a}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(sr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ja.copy(t.center).add(sr)),this.expandByPoint(Ja.copy(t.center).sub(sr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const jn=new N,or=new N,Os=new N,gi=new N,rr=new N,Fs=new N,lr=new N;class Xo{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,jn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=jn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(jn.copy(this.origin).addScaledVector(this.direction,e),jn.distanceToSquared(t))}distanceSqToSegment(t,e,n,a){or.copy(t).add(e).multiplyScalar(.5),Os.copy(e).sub(t).normalize(),gi.copy(this.origin).sub(or);const s=t.distanceTo(e)*.5,o=-this.direction.dot(Os),r=gi.dot(this.direction),c=-gi.dot(Os),l=gi.lengthSq(),d=Math.abs(1-o*o);let f,u,h,p;if(d>0)if(f=o*c-r,u=o*r-c,p=s*d,f>=0)if(u>=-p)if(u<=p){const v=1/d;f*=v,u*=v,h=f*(f+o*u+2*r)+u*(o*f+u+2*c)+l}else u=s,f=Math.max(0,-(o*u+r)),h=-f*f+u*(u+2*c)+l;else u=-s,f=Math.max(0,-(o*u+r)),h=-f*f+u*(u+2*c)+l;else u<=-p?(f=Math.max(0,-(-o*s+r)),u=f>0?-s:Math.min(Math.max(-s,-c),s),h=-f*f+u*(u+2*c)+l):u<=p?(f=0,u=Math.min(Math.max(-s,-c),s),h=u*(u+2*c)+l):(f=Math.max(0,-(o*s+r)),u=f>0?s:Math.min(Math.max(-s,-c),s),h=-f*f+u*(u+2*c)+l);else u=o>0?-s:s,f=Math.max(0,-(o*u+r)),h=-f*f+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),a&&a.copy(or).addScaledVector(Os,u),h}intersectSphere(t,e){jn.subVectors(t.center,this.origin);const n=jn.dot(this.direction),a=jn.dot(jn)-n*n,s=t.radius*t.radius;if(a>s)return null;const o=Math.sqrt(s-a),r=n-o,c=n+o;return c<0?null:r<0?this.at(c,e):this.at(r,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,a,s,o,r,c;const l=1/this.direction.x,d=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,a=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,a=(t.min.x-u.x)*l),d>=0?(s=(t.min.y-u.y)*d,o=(t.max.y-u.y)*d):(s=(t.max.y-u.y)*d,o=(t.min.y-u.y)*d),n>o||s>a||((s>n||isNaN(n))&&(n=s),(o<a||isNaN(a))&&(a=o),f>=0?(r=(t.min.z-u.z)*f,c=(t.max.z-u.z)*f):(r=(t.max.z-u.z)*f,c=(t.min.z-u.z)*f),n>c||r>a)||((r>n||n!==n)&&(n=r),(c<a||a!==a)&&(a=c),a<0)?null:this.at(n>=0?n:a,e)}intersectsBox(t){return this.intersectBox(t,jn)!==null}intersectTriangle(t,e,n,a,s){rr.subVectors(e,t),Fs.subVectors(n,t),lr.crossVectors(rr,Fs);let o=this.direction.dot(lr),r;if(o>0){if(a)return null;r=1}else if(o<0)r=-1,o=-o;else return null;gi.subVectors(this.origin,t);const c=r*this.direction.dot(Fs.crossVectors(gi,Fs));if(c<0)return null;const l=r*this.direction.dot(rr.cross(gi));if(l<0||c+l>o)return null;const d=-r*gi.dot(lr);return d<0?null:this.at(d/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class _e{constructor(t,e,n,a,s,o,r,c,l,d,f,u,h,p,v,g){_e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,a,s,o,r,c,l,d,f,u,h,p,v,g)}set(t,e,n,a,s,o,r,c,l,d,f,u,h,p,v,g){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=a,m[1]=s,m[5]=o,m[9]=r,m[13]=c,m[2]=l,m[6]=d,m[10]=f,m[14]=u,m[3]=h,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new _e().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,a=1/ca.setFromMatrixColumn(t,0).length(),s=1/ca.setFromMatrixColumn(t,1).length(),o=1/ca.setFromMatrixColumn(t,2).length();return e[0]=n[0]*a,e[1]=n[1]*a,e[2]=n[2]*a,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,a=t.y,s=t.z,o=Math.cos(n),r=Math.sin(n),c=Math.cos(a),l=Math.sin(a),d=Math.cos(s),f=Math.sin(s);if(t.order==="XYZ"){const u=o*d,h=o*f,p=r*d,v=r*f;e[0]=c*d,e[4]=-c*f,e[8]=l,e[1]=h+p*l,e[5]=u-v*l,e[9]=-r*c,e[2]=v-u*l,e[6]=p+h*l,e[10]=o*c}else if(t.order==="YXZ"){const u=c*d,h=c*f,p=l*d,v=l*f;e[0]=u+v*r,e[4]=p*r-h,e[8]=o*l,e[1]=o*f,e[5]=o*d,e[9]=-r,e[2]=h*r-p,e[6]=v+u*r,e[10]=o*c}else if(t.order==="ZXY"){const u=c*d,h=c*f,p=l*d,v=l*f;e[0]=u-v*r,e[4]=-o*f,e[8]=p+h*r,e[1]=h+p*r,e[5]=o*d,e[9]=v-u*r,e[2]=-o*l,e[6]=r,e[10]=o*c}else if(t.order==="ZYX"){const u=o*d,h=o*f,p=r*d,v=r*f;e[0]=c*d,e[4]=p*l-h,e[8]=u*l+v,e[1]=c*f,e[5]=v*l+u,e[9]=h*l-p,e[2]=-l,e[6]=r*c,e[10]=o*c}else if(t.order==="YZX"){const u=o*c,h=o*l,p=r*c,v=r*l;e[0]=c*d,e[4]=v-u*f,e[8]=p*f+h,e[1]=f,e[5]=o*d,e[9]=-r*d,e[2]=-l*d,e[6]=h*f+p,e[10]=u-v*f}else if(t.order==="XZY"){const u=o*c,h=o*l,p=r*c,v=r*l;e[0]=c*d,e[4]=-f,e[8]=l*d,e[1]=u*f+v,e[5]=o*d,e[9]=h*f-p,e[2]=p*f-h,e[6]=r*d,e[10]=v*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Lg,t,Dg)}lookAt(t,e,n){const a=this.elements;return pn.subVectors(t,e),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),vi.crossVectors(n,pn),vi.lengthSq()===0&&(Math.abs(n.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),vi.crossVectors(n,pn)),vi.normalize(),zs.crossVectors(pn,vi),a[0]=vi.x,a[4]=zs.x,a[8]=pn.x,a[1]=vi.y,a[5]=zs.y,a[9]=pn.y,a[2]=vi.z,a[6]=zs.z,a[10]=pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,a=e.elements,s=this.elements,o=n[0],r=n[4],c=n[8],l=n[12],d=n[1],f=n[5],u=n[9],h=n[13],p=n[2],v=n[6],g=n[10],m=n[14],x=n[3],_=n[7],b=n[11],A=n[15],T=a[0],C=a[4],I=a[8],M=a[12],y=a[1],R=a[5],F=a[9],O=a[13],z=a[2],G=a[6],U=a[10],$=a[14],X=a[3],Z=a[7],at=a[11],pt=a[15];return s[0]=o*T+r*y+c*z+l*X,s[4]=o*C+r*R+c*G+l*Z,s[8]=o*I+r*F+c*U+l*at,s[12]=o*M+r*O+c*$+l*pt,s[1]=d*T+f*y+u*z+h*X,s[5]=d*C+f*R+u*G+h*Z,s[9]=d*I+f*F+u*U+h*at,s[13]=d*M+f*O+u*$+h*pt,s[2]=p*T+v*y+g*z+m*X,s[6]=p*C+v*R+g*G+m*Z,s[10]=p*I+v*F+g*U+m*at,s[14]=p*M+v*O+g*$+m*pt,s[3]=x*T+_*y+b*z+A*X,s[7]=x*C+_*R+b*G+A*Z,s[11]=x*I+_*F+b*U+A*at,s[15]=x*M+_*O+b*$+A*pt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],a=t[8],s=t[12],o=t[1],r=t[5],c=t[9],l=t[13],d=t[2],f=t[6],u=t[10],h=t[14],p=t[3],v=t[7],g=t[11],m=t[15];return p*(+s*c*f-a*l*f-s*r*u+n*l*u+a*r*h-n*c*h)+v*(+e*c*h-e*l*u+s*o*u-a*o*h+a*l*d-s*c*d)+g*(+e*l*f-e*r*h-s*o*f+n*o*h+s*r*d-n*l*d)+m*(-a*r*d-e*c*f+e*r*u+a*o*f-n*o*u+n*c*d)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const a=this.elements;return t.isVector3?(a[12]=t.x,a[13]=t.y,a[14]=t.z):(a[12]=t,a[13]=e,a[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],a=t[2],s=t[3],o=t[4],r=t[5],c=t[6],l=t[7],d=t[8],f=t[9],u=t[10],h=t[11],p=t[12],v=t[13],g=t[14],m=t[15],x=f*g*l-v*u*l+v*c*h-r*g*h-f*c*m+r*u*m,_=p*u*l-d*g*l-p*c*h+o*g*h+d*c*m-o*u*m,b=d*v*l-p*f*l+p*r*h-o*v*h-d*r*m+o*f*m,A=p*f*c-d*v*c-p*r*u+o*v*u+d*r*g-o*f*g,T=e*x+n*_+a*b+s*A;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/T;return t[0]=x*C,t[1]=(v*u*s-f*g*s-v*a*h+n*g*h+f*a*m-n*u*m)*C,t[2]=(r*g*s-v*c*s+v*a*l-n*g*l-r*a*m+n*c*m)*C,t[3]=(f*c*s-r*u*s-f*a*l+n*u*l+r*a*h-n*c*h)*C,t[4]=_*C,t[5]=(d*g*s-p*u*s+p*a*h-e*g*h-d*a*m+e*u*m)*C,t[6]=(p*c*s-o*g*s-p*a*l+e*g*l+o*a*m-e*c*m)*C,t[7]=(o*u*s-d*c*s+d*a*l-e*u*l-o*a*h+e*c*h)*C,t[8]=b*C,t[9]=(p*f*s-d*v*s-p*n*h+e*v*h+d*n*m-e*f*m)*C,t[10]=(o*v*s-p*r*s+p*n*l-e*v*l-o*n*m+e*r*m)*C,t[11]=(d*r*s-o*f*s-d*n*l+e*f*l+o*n*h-e*r*h)*C,t[12]=A*C,t[13]=(d*v*a-p*f*a+p*n*u-e*v*u-d*n*g+e*f*g)*C,t[14]=(p*r*a-o*v*a-p*n*c+e*v*c+o*n*g-e*r*g)*C,t[15]=(o*f*a-d*r*a+d*n*c-e*f*c-o*n*u+e*r*u)*C,this}scale(t){const e=this.elements,n=t.x,a=t.y,s=t.z;return e[0]*=n,e[4]*=a,e[8]*=s,e[1]*=n,e[5]*=a,e[9]*=s,e[2]*=n,e[6]*=a,e[10]*=s,e[3]*=n,e[7]*=a,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],a=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,a))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),a=Math.sin(e),s=1-n,o=t.x,r=t.y,c=t.z,l=s*o,d=s*r;return this.set(l*o+n,l*r-a*c,l*c+a*r,0,l*r+a*c,d*r+n,d*c-a*o,0,l*c-a*r,d*c+a*o,s*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,a,s,o){return this.set(1,n,s,0,t,1,o,0,e,a,1,0,0,0,0,1),this}compose(t,e,n){const a=this.elements,s=e._x,o=e._y,r=e._z,c=e._w,l=s+s,d=o+o,f=r+r,u=s*l,h=s*d,p=s*f,v=o*d,g=o*f,m=r*f,x=c*l,_=c*d,b=c*f,A=n.x,T=n.y,C=n.z;return a[0]=(1-(v+m))*A,a[1]=(h+b)*A,a[2]=(p-_)*A,a[3]=0,a[4]=(h-b)*T,a[5]=(1-(u+m))*T,a[6]=(g+x)*T,a[7]=0,a[8]=(p+_)*C,a[9]=(g-x)*C,a[10]=(1-(u+v))*C,a[11]=0,a[12]=t.x,a[13]=t.y,a[14]=t.z,a[15]=1,this}decompose(t,e,n){const a=this.elements;let s=ca.set(a[0],a[1],a[2]).length();const o=ca.set(a[4],a[5],a[6]).length(),r=ca.set(a[8],a[9],a[10]).length();this.determinant()<0&&(s=-s),t.x=a[12],t.y=a[13],t.z=a[14],wn.copy(this);const l=1/s,d=1/o,f=1/r;return wn.elements[0]*=l,wn.elements[1]*=l,wn.elements[2]*=l,wn.elements[4]*=d,wn.elements[5]*=d,wn.elements[6]*=d,wn.elements[8]*=f,wn.elements[9]*=f,wn.elements[10]*=f,e.setFromRotationMatrix(wn),n.x=s,n.y=o,n.z=r,this}makePerspective(t,e,n,a,s,o,r=si){const c=this.elements,l=2*s/(e-t),d=2*s/(n-a),f=(e+t)/(e-t),u=(n+a)/(n-a);let h,p;if(r===si)h=-(o+s)/(o-s),p=-2*o*s/(o-s);else if(r===Do)h=-o/(o-s),p=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=h,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,a,s,o,r=si){const c=this.elements,l=1/(e-t),d=1/(n-a),f=1/(o-s),u=(e+t)*l,h=(n+a)*d;let p,v;if(r===si)p=(o+s)*f,v=-2*f;else if(r===Do)p=s*f,v=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*d,c[9]=0,c[13]=-h,c[2]=0,c[6]=0,c[10]=v,c[14]=-p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let a=0;a<16;a++)if(e[a]!==n[a])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ca=new N,wn=new _e,Lg=new N(0,0,0),Dg=new N(1,1,1),vi=new N,zs=new N,pn=new N,pd=new _e,md=new Te;class an{constructor(t=0,e=0,n=0,a=an.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=a}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,a=this._order){return this._x=t,this._y=e,this._z=n,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const a=t.elements,s=a[0],o=a[4],r=a[8],c=a[1],l=a[5],d=a[9],f=a[2],u=a[6],h=a[10];switch(e){case"XYZ":this._y=Math.asin(We(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-d,h),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-We(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(r,h),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(We(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-We(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,h),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(We(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(r,h));break;case"XZY":this._z=Math.asin(-We(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(r,s)):(this._x=Math.atan2(-d,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return pd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(pd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return md.setFromEuler(this),this.setFromQuaternion(md,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}an.DEFAULT_ORDER="XYZ";class Ec{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Ig=0;const gd=new N,da=new Te,Yn=new _e,ks=new N,Qa=new N,Ug=new N,Ng=new Te,vd=new N(1,0,0),_d=new N(0,1,0),xd=new N(0,0,1),bd={type:"added"},Og={type:"removed"},ua={type:"childadded",child:null},cr={type:"childremoved",child:null};class Oe extends ta{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ig++}),this.uuid=Gn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Oe.DEFAULT_UP.clone();const t=new N,e=new an,n=new Te,a=new N(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new _e},normalMatrix:{value:new ie}}),this.matrix=new _e,this.matrixWorld=new _e,this.matrixAutoUpdate=Oe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Oe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ec,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return da.setFromAxisAngle(t,e),this.quaternion.multiply(da),this}rotateOnWorldAxis(t,e){return da.setFromAxisAngle(t,e),this.quaternion.premultiply(da),this}rotateX(t){return this.rotateOnAxis(vd,t)}rotateY(t){return this.rotateOnAxis(_d,t)}rotateZ(t){return this.rotateOnAxis(xd,t)}translateOnAxis(t,e){return gd.copy(t).applyQuaternion(this.quaternion),this.position.add(gd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(vd,t)}translateY(t){return this.translateOnAxis(_d,t)}translateZ(t){return this.translateOnAxis(xd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Yn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ks.copy(t):ks.set(t,e,n);const a=this.parent;this.updateWorldMatrix(!0,!1),Qa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yn.lookAt(Qa,ks,this.up):Yn.lookAt(ks,Qa,this.up),this.quaternion.setFromRotationMatrix(Yn),a&&(Yn.extractRotation(a.matrixWorld),da.setFromRotationMatrix(Yn),this.quaternion.premultiply(da.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(bd),ua.child=t,this.dispatchEvent(ua),ua.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Og),cr.child=t,this.dispatchEvent(cr),cr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Yn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Yn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Yn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(bd),ua.child=t,this.dispatchEvent(ua),ua.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,a=this.children.length;n<a;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const a=this.children;for(let s=0,o=a.length;s<o;s++)a[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qa,t,Ug),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qa,Ng,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,a=e.length;n<a;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,a=e.length;n<a;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,a=e.length;n<a;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const a=this.children;for(let s=0,o=a.length;s<o;s++)a[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.visibility=this._visibility,a.active=this._active,a.bounds=this._bounds.map(r=>({boxInitialized:r.boxInitialized,boxMin:r.box.min.toArray(),boxMax:r.box.max.toArray(),sphereInitialized:r.sphereInitialized,sphereRadius:r.sphere.radius,sphereCenter:r.sphere.center.toArray()})),a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.geometryCount=this._geometryCount,a.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(a.boundingSphere={center:a.boundingSphere.center.toArray(),radius:a.boundingSphere.radius}),this.boundingBox!==null&&(a.boundingBox={min:a.boundingBox.min.toArray(),max:a.boundingBox.max.toArray()}));function s(r,c){return r[c.uuid]===void 0&&(r[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=s(t.geometries,this.geometry);const r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){const c=r.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){const f=c[l];s(t.shapes,f)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const r=[];for(let c=0,l=this.material.length;c<l;c++)r.push(s(t.materials,this.material[c]));a.material=r}else a.material=s(t.materials,this.material);if(this.children.length>0){a.children=[];for(let r=0;r<this.children.length;r++)a.children.push(this.children[r].toJSON(t).object)}if(this.animations.length>0){a.animations=[];for(let r=0;r<this.animations.length;r++){const c=this.animations[r];a.animations.push(s(t.animations,c))}}if(e){const r=o(t.geometries),c=o(t.materials),l=o(t.textures),d=o(t.images),f=o(t.shapes),u=o(t.skeletons),h=o(t.animations),p=o(t.nodes);r.length>0&&(n.geometries=r),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),d.length>0&&(n.images=d),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),h.length>0&&(n.animations=h),p.length>0&&(n.nodes=p)}return n.object=a,n;function o(r){const c=[];for(const l in r){const d=r[l];delete d.metadata,c.push(d)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const a=t.children[n];this.add(a.clone())}return this}}Oe.DEFAULT_UP=new N(0,1,0);Oe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Oe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Tn=new N,Zn=new N,dr=new N,Kn=new N,ha=new N,fa=new N,yd=new N,ur=new N,hr=new N,fr=new N,pr=new Ne,mr=new Ne,gr=new Ne;class vn{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,a){a.subVectors(n,e),Tn.subVectors(t,e),a.cross(Tn);const s=a.lengthSq();return s>0?a.multiplyScalar(1/Math.sqrt(s)):a.set(0,0,0)}static getBarycoord(t,e,n,a,s){Tn.subVectors(a,e),Zn.subVectors(n,e),dr.subVectors(t,e);const o=Tn.dot(Tn),r=Tn.dot(Zn),c=Tn.dot(dr),l=Zn.dot(Zn),d=Zn.dot(dr),f=o*l-r*r;if(f===0)return s.set(0,0,0),null;const u=1/f,h=(l*c-r*d)*u,p=(o*d-r*c)*u;return s.set(1-h-p,p,h)}static containsPoint(t,e,n,a){return this.getBarycoord(t,e,n,a,Kn)===null?!1:Kn.x>=0&&Kn.y>=0&&Kn.x+Kn.y<=1}static getInterpolation(t,e,n,a,s,o,r,c){return this.getBarycoord(t,e,n,a,Kn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Kn.x),c.addScaledVector(o,Kn.y),c.addScaledVector(r,Kn.z),c)}static getInterpolatedAttribute(t,e,n,a,s,o){return pr.setScalar(0),mr.setScalar(0),gr.setScalar(0),pr.fromBufferAttribute(t,e),mr.fromBufferAttribute(t,n),gr.fromBufferAttribute(t,a),o.setScalar(0),o.addScaledVector(pr,s.x),o.addScaledVector(mr,s.y),o.addScaledVector(gr,s.z),o}static isFrontFacing(t,e,n,a){return Tn.subVectors(n,e),Zn.subVectors(t,e),Tn.cross(Zn).dot(a)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,a){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[a]),this}setFromAttributeAndIndices(t,e,n,a){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,a),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Tn.subVectors(this.c,this.b),Zn.subVectors(this.a,this.b),Tn.cross(Zn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return vn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return vn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,a,s){return vn.getInterpolation(t,this.a,this.b,this.c,e,n,a,s)}containsPoint(t){return vn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return vn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,a=this.b,s=this.c;let o,r;ha.subVectors(a,n),fa.subVectors(s,n),ur.subVectors(t,n);const c=ha.dot(ur),l=fa.dot(ur);if(c<=0&&l<=0)return e.copy(n);hr.subVectors(t,a);const d=ha.dot(hr),f=fa.dot(hr);if(d>=0&&f<=d)return e.copy(a);const u=c*f-d*l;if(u<=0&&c>=0&&d<=0)return o=c/(c-d),e.copy(n).addScaledVector(ha,o);fr.subVectors(t,s);const h=ha.dot(fr),p=fa.dot(fr);if(p>=0&&h<=p)return e.copy(s);const v=h*l-c*p;if(v<=0&&l>=0&&p<=0)return r=l/(l-p),e.copy(n).addScaledVector(fa,r);const g=d*p-h*f;if(g<=0&&f-d>=0&&h-p>=0)return yd.subVectors(s,a),r=(f-d)/(f-d+(h-p)),e.copy(a).addScaledVector(yd,r);const m=1/(g+v+u);return o=v*m,r=u*m,e.copy(n).addScaledVector(ha,o).addScaledVector(fa,r)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Hh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_i={h:0,s:0,l:0},Bs={h:0,s:0,l:0};function vr(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class ae{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const a=t;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=en){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.toWorkingColorSpace(this,e),this}setRGB(t,e,n,a=ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,ce.toWorkingColorSpace(this,a),this}setHSL(t,e,n,a=ce.workingColorSpace){if(t=Sc(t,1),e=We(e,0,1),n=We(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=vr(o,s,t+1/3),this.g=vr(o,s,t),this.b=vr(o,s,t-1/3)}return ce.toWorkingColorSpace(this,a),this}setStyle(t,e=en){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=a[1],r=a[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=a[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=en){const n=Hh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ri(t.r),this.g=ri(t.g),this.b=ri(t.b),this}copyLinearToSRGB(t){return this.r=Oa(t.r),this.g=Oa(t.g),this.b=Oa(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=en){return ce.fromWorkingColorSpace(je.copy(this),t),Math.round(We(je.r*255,0,255))*65536+Math.round(We(je.g*255,0,255))*256+Math.round(We(je.b*255,0,255))}getHexString(t=en){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.fromWorkingColorSpace(je.copy(this),e);const n=je.r,a=je.g,s=je.b,o=Math.max(n,a,s),r=Math.min(n,a,s);let c,l;const d=(r+o)/2;if(r===o)c=0,l=0;else{const f=o-r;switch(l=d<=.5?f/(o+r):f/(2-o-r),o){case n:c=(a-s)/f+(a<s?6:0);break;case a:c=(s-n)/f+2;break;case s:c=(n-a)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=d,t}getRGB(t,e=ce.workingColorSpace){return ce.fromWorkingColorSpace(je.copy(this),e),t.r=je.r,t.g=je.g,t.b=je.b,t}getStyle(t=en){ce.fromWorkingColorSpace(je.copy(this),t);const e=je.r,n=je.g,a=je.b;return t!==en?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(a*255)})`}offsetHSL(t,e,n){return this.getHSL(_i),this.setHSL(_i.h+t,_i.s+e,_i.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(_i),t.getHSL(Bs);const n=vs(_i.h,Bs.h,e),a=vs(_i.s,Bs.s,e),s=vs(_i.l,Bs.l,e);return this.setHSL(n,a,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,a=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*a,this.g=s[1]*e+s[4]*n+s[7]*a,this.b=s[2]*e+s[5]*n+s[8]*a,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const je=new ae;ae.NAMES=Hh;let Fg=0;class ui extends ta{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fg++}),this.uuid=Gn(),this.name="",this.blending=Da,this.side=ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=el,this.blendDst=nl,this.blendEquation=Hi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ae(0,0,0),this.blendAlpha=0,this.depthFunc=ka,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ad,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=aa,this.stencilZFail=aa,this.stencilZPass=aa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const a=this[e];if(a===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(n):a&&a.isVector3&&n&&n.isVector3?a.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Da&&(n.blending=this.blending),this.side!==ci&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==el&&(n.blendSrc=this.blendSrc),this.blendDst!==nl&&(n.blendDst=this.blendDst),this.blendEquation!==Hi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ka&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ad&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==aa&&(n.stencilFail=this.stencilFail),this.stencilZFail!==aa&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==aa&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function a(s){const o=[];for(const r in s){const c=s[r];delete c.metadata,o.push(c)}return o}if(e){const s=a(t.textures),o=a(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const a=e.length;n=new Array(a);for(let s=0;s!==a;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Nn extends ui{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.combine=Ho,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ze=new N,Hs=new dt;class hn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Bl,this.updateRanges=[],this.gpuType=ai,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let a=0,s=this.itemSize;a<s;a++)this.array[t+a]=e.array[n+a];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Hs.fromBufferAttribute(this,e),Hs.applyMatrix3(t),this.setXY(e,Hs.x,Hs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix3(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix4(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyNormalMatrix(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.transformDirection(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Pn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ve(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Pn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Pn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Pn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Pn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,a){return t*=this.itemSize,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array),a=ve(a,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=a,this}setXYZW(t,e,n,a,s){return t*=this.itemSize,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array),a=ve(a,this.array),s=ve(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=a,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Bl&&(t.usage=this.usage),t}}class $h extends hn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Vh extends hn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class fe extends hn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let zg=0;const bn=new _e,_r=new Oe,pa=new N,mn=new Rs,ts=new Rs,Ge=new N;class Ue extends ta{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zg++}),this.uuid=Gn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(zh(t)?Vh:$h)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new ie().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(t),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return bn.makeRotationFromQuaternion(t),this.applyMatrix4(bn),this}rotateX(t){return bn.makeRotationX(t),this.applyMatrix4(bn),this}rotateY(t){return bn.makeRotationY(t),this.applyMatrix4(bn),this}rotateZ(t){return bn.makeRotationZ(t),this.applyMatrix4(bn),this}translate(t,e,n){return bn.makeTranslation(t,e,n),this.applyMatrix4(bn),this}scale(t,e,n){return bn.makeScale(t,e,n),this.applyMatrix4(bn),this}lookAt(t){return _r.lookAt(t),_r.updateMatrix(),this.applyMatrix4(_r.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(pa).negate(),this.translate(pa.x,pa.y,pa.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let a=0,s=t.length;a<s;a++){const o=t[a];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new fe(n,3))}else{for(let n=0,a=e.count;n<a;n++){const s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,a=e.length;n<a;n++){const s=e[n];mn.setFromBufferAttribute(s),this.morphTargetsRelative?(Ge.addVectors(this.boundingBox.min,mn.min),this.boundingBox.expandByPoint(Ge),Ge.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(Ge)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wo);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){const n=this.boundingSphere.center;if(mn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const r=e[s];ts.setFromBufferAttribute(r),this.morphTargetsRelative?(Ge.addVectors(mn.min,ts.min),mn.expandByPoint(Ge),Ge.addVectors(mn.max,ts.max),mn.expandByPoint(Ge)):(mn.expandByPoint(ts.min),mn.expandByPoint(ts.max))}mn.getCenter(n);let a=0;for(let s=0,o=t.count;s<o;s++)Ge.fromBufferAttribute(t,s),a=Math.max(a,n.distanceToSquared(Ge));if(e)for(let s=0,o=e.length;s<o;s++){const r=e[s],c=this.morphTargetsRelative;for(let l=0,d=r.count;l<d;l++)Ge.fromBufferAttribute(r,l),c&&(pa.fromBufferAttribute(t,l),Ge.add(pa)),a=Math.max(a,n.distanceToSquared(Ge))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,a=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new hn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),r=[],c=[];for(let I=0;I<n.count;I++)r[I]=new N,c[I]=new N;const l=new N,d=new N,f=new N,u=new dt,h=new dt,p=new dt,v=new N,g=new N;function m(I,M,y){l.fromBufferAttribute(n,I),d.fromBufferAttribute(n,M),f.fromBufferAttribute(n,y),u.fromBufferAttribute(s,I),h.fromBufferAttribute(s,M),p.fromBufferAttribute(s,y),d.sub(l),f.sub(l),h.sub(u),p.sub(u);const R=1/(h.x*p.y-p.x*h.y);isFinite(R)&&(v.copy(d).multiplyScalar(p.y).addScaledVector(f,-h.y).multiplyScalar(R),g.copy(f).multiplyScalar(h.x).addScaledVector(d,-p.x).multiplyScalar(R),r[I].add(v),r[M].add(v),r[y].add(v),c[I].add(g),c[M].add(g),c[y].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let I=0,M=x.length;I<M;++I){const y=x[I],R=y.start,F=y.count;for(let O=R,z=R+F;O<z;O+=3)m(t.getX(O+0),t.getX(O+1),t.getX(O+2))}const _=new N,b=new N,A=new N,T=new N;function C(I){A.fromBufferAttribute(a,I),T.copy(A);const M=r[I];_.copy(M),_.sub(A.multiplyScalar(A.dot(M))).normalize(),b.crossVectors(T,M);const R=b.dot(c[I])<0?-1:1;o.setXYZW(I,_.x,_.y,_.z,R)}for(let I=0,M=x.length;I<M;++I){const y=x[I],R=y.start,F=y.count;for(let O=R,z=R+F;O<z;O+=3)C(t.getX(O+0)),C(t.getX(O+1)),C(t.getX(O+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new hn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,h=n.count;u<h;u++)n.setXYZ(u,0,0,0);const a=new N,s=new N,o=new N,r=new N,c=new N,l=new N,d=new N,f=new N;if(t)for(let u=0,h=t.count;u<h;u+=3){const p=t.getX(u+0),v=t.getX(u+1),g=t.getX(u+2);a.fromBufferAttribute(e,p),s.fromBufferAttribute(e,v),o.fromBufferAttribute(e,g),d.subVectors(o,s),f.subVectors(a,s),d.cross(f),r.fromBufferAttribute(n,p),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,g),r.add(d),c.add(d),l.add(d),n.setXYZ(p,r.x,r.y,r.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,h=e.count;u<h;u+=3)a.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),d.subVectors(o,s),f.subVectors(a,s),d.cross(f),n.setXYZ(u+0,d.x,d.y,d.z),n.setXYZ(u+1,d.x,d.y,d.z),n.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ge.fromBufferAttribute(t,e),Ge.normalize(),t.setXYZ(e,Ge.x,Ge.y,Ge.z)}toNonIndexed(){function t(r,c){const l=r.array,d=r.itemSize,f=r.normalized,u=new l.constructor(c.length*d);let h=0,p=0;for(let v=0,g=c.length;v<g;v++){r.isInterleavedBufferAttribute?h=c[v]*r.data.stride+r.offset:h=c[v]*d;for(let m=0;m<d;m++)u[p++]=l[h++]}return new hn(u,d,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ue,n=this.index.array,a=this.attributes;for(const r in a){const c=a[r],l=t(c,n);e.setAttribute(r,l)}const s=this.morphAttributes;for(const r in s){const c=[],l=s[r];for(let d=0,f=l.length;d<f;d++){const u=l[d],h=t(u,n);c.push(h)}e.morphAttributes[r]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let r=0,c=o.length;r<c;r++){const l=o[r];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const a={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],d=[];for(let f=0,u=l.length;f<u;f++){const h=l[f];d.push(h.toJSON(t.data))}d.length>0&&(a[c]=d,s=!0)}s&&(t.data.morphAttributes=a,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const r=this.boundingSphere;return r!==null&&(t.data.boundingSphere={center:r.center.toArray(),radius:r.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const a=t.attributes;for(const l in a){const d=a[l];this.setAttribute(l,d.clone(e))}const s=t.morphAttributes;for(const l in s){const d=[],f=s[l];for(let u=0,h=f.length;u<h;u++)d.push(f[u].clone(e));this.morphAttributes[l]=d}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,d=o.length;l<d;l++){const f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}const r=t.boundingBox;r!==null&&(this.boundingBox=r.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Md=new _e,Ii=new Xo,$s=new Wo,Sd=new N,Vs=new N,Gs=new N,Ws=new N,xr=new N,Xs=new N,Ed=new N,qs=new N;class Mt extends Oe{constructor(t=new Ue,e=new Nn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const a=e[n[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=a.length;s<o;s++){const r=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}getVertexPosition(t,e){const n=this.geometry,a=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(a,t);const r=this.morphTargetInfluences;if(s&&r){Xs.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const d=r[c],f=s[c];d!==0&&(xr.fromBufferAttribute(f,t),o?Xs.addScaledVector(xr,d):Xs.addScaledVector(xr.sub(e),d))}e.add(Xs)}return e}raycast(t,e){const n=this.geometry,a=this.material,s=this.matrixWorld;a!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$s.copy(n.boundingSphere),$s.applyMatrix4(s),Ii.copy(t.ray).recast(t.near),!($s.containsPoint(Ii.origin)===!1&&(Ii.intersectSphere($s,Sd)===null||Ii.origin.distanceToSquared(Sd)>(t.far-t.near)**2))&&(Md.copy(s).invert(),Ii.copy(t.ray).applyMatrix4(Md),!(n.boundingBox!==null&&Ii.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ii)))}_computeIntersections(t,e,n){let a;const s=this.geometry,o=this.material,r=s.index,c=s.attributes.position,l=s.attributes.uv,d=s.attributes.uv1,f=s.attributes.normal,u=s.groups,h=s.drawRange;if(r!==null)if(Array.isArray(o))for(let p=0,v=u.length;p<v;p++){const g=u[p],m=o[g.materialIndex],x=Math.max(g.start,h.start),_=Math.min(r.count,Math.min(g.start+g.count,h.start+h.count));for(let b=x,A=_;b<A;b+=3){const T=r.getX(b),C=r.getX(b+1),I=r.getX(b+2);a=js(this,m,t,n,l,d,f,T,C,I),a&&(a.faceIndex=Math.floor(b/3),a.face.materialIndex=g.materialIndex,e.push(a))}}else{const p=Math.max(0,h.start),v=Math.min(r.count,h.start+h.count);for(let g=p,m=v;g<m;g+=3){const x=r.getX(g),_=r.getX(g+1),b=r.getX(g+2);a=js(this,o,t,n,l,d,f,x,_,b),a&&(a.faceIndex=Math.floor(g/3),e.push(a))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,v=u.length;p<v;p++){const g=u[p],m=o[g.materialIndex],x=Math.max(g.start,h.start),_=Math.min(c.count,Math.min(g.start+g.count,h.start+h.count));for(let b=x,A=_;b<A;b+=3){const T=b,C=b+1,I=b+2;a=js(this,m,t,n,l,d,f,T,C,I),a&&(a.faceIndex=Math.floor(b/3),a.face.materialIndex=g.materialIndex,e.push(a))}}else{const p=Math.max(0,h.start),v=Math.min(c.count,h.start+h.count);for(let g=p,m=v;g<m;g+=3){const x=g,_=g+1,b=g+2;a=js(this,o,t,n,l,d,f,x,_,b),a&&(a.faceIndex=Math.floor(g/3),e.push(a))}}}}function kg(i,t,e,n,a,s,o,r){let c;if(t.side===un?c=n.intersectTriangle(o,s,a,!0,r):c=n.intersectTriangle(a,s,o,t.side===ci,r),c===null)return null;qs.copy(r),qs.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(qs);return l<e.near||l>e.far?null:{distance:l,point:qs.clone(),object:i}}function js(i,t,e,n,a,s,o,r,c,l){i.getVertexPosition(r,Vs),i.getVertexPosition(c,Gs),i.getVertexPosition(l,Ws);const d=kg(i,t,e,n,Vs,Gs,Ws,Ed);if(d){const f=new N;vn.getBarycoord(Ed,Vs,Gs,Ws,f),a&&(d.uv=vn.getInterpolatedAttribute(a,r,c,l,f,new dt)),s&&(d.uv1=vn.getInterpolatedAttribute(s,r,c,l,f,new dt)),o&&(d.normal=vn.getInterpolatedAttribute(o,r,c,l,f,new N),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const u={a:r,b:c,c:l,normal:new N,materialIndex:0};vn.getNormal(Vs,Gs,Ws,u.normal),d.face=u,d.barycoord=f}return d}class Yt extends Ue{constructor(t=1,e=1,n=1,a=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:a,heightSegments:s,depthSegments:o};const r=this;a=Math.floor(a),s=Math.floor(s),o=Math.floor(o);const c=[],l=[],d=[],f=[];let u=0,h=0;p("z","y","x",-1,-1,n,e,t,o,s,0),p("z","y","x",1,-1,n,e,-t,o,s,1),p("x","z","y",1,1,t,n,e,a,o,2),p("x","z","y",1,-1,t,n,-e,a,o,3),p("x","y","z",1,-1,t,e,n,a,s,4),p("x","y","z",-1,-1,t,e,-n,a,s,5),this.setIndex(c),this.setAttribute("position",new fe(l,3)),this.setAttribute("normal",new fe(d,3)),this.setAttribute("uv",new fe(f,2));function p(v,g,m,x,_,b,A,T,C,I,M){const y=b/C,R=A/I,F=b/2,O=A/2,z=T/2,G=C+1,U=I+1;let $=0,X=0;const Z=new N;for(let at=0;at<U;at++){const pt=at*R-O;for(let It=0;It<G;It++){const Xt=It*y-F;Z[v]=Xt*x,Z[g]=pt*_,Z[m]=z,l.push(Z.x,Z.y,Z.z),Z[v]=0,Z[g]=0,Z[m]=T>0?1:-1,d.push(Z.x,Z.y,Z.z),f.push(It/C),f.push(1-at/I),$+=1}}for(let at=0;at<I;at++)for(let pt=0;pt<C;pt++){const It=u+pt+G*at,Xt=u+pt+G*(at+1),Q=u+(pt+1)+G*(at+1),et=u+(pt+1)+G*at;c.push(It,Xt,et),c.push(Xt,Q,et),X+=6}r.addGroup(h,X,M),h+=X,u+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Yt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ga(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const a=i[e][n];a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)?a.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=a.clone():Array.isArray(a)?t[e][n]=a.slice():t[e][n]=a}}return t}function Je(i){const t={};for(let e=0;e<i.length;e++){const n=Ga(i[e]);for(const a in n)t[a]=n[a]}return t}function Bg(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Gh(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}const Hg={clone:Ga,merge:Je};var $g=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ci extends ui{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$g,this.fragmentShader=Vg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ga(t.uniforms),this.uniformsGroups=Bg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const a in this.uniforms){const o=this.uniforms[a].value;o&&o.isTexture?e.uniforms[a]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[a]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[a]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[a]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[a]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[a]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[a]={type:"m4",value:o.toArray()}:e.uniforms[a]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const a in this.extensions)this.extensions[a]===!0&&(n[a]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Wh extends Oe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _e,this.projectionMatrix=new _e,this.projectionMatrixInverse=new _e,this.coordinateSystem=si}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const xi=new N,wd=new dt,Td=new dt;class yn extends Wh{constructor(t=50,e=1,n=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=a,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Es*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ua*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Es*2*Math.atan(Math.tan(Ua*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(xi.x,xi.y).multiplyScalar(-t/xi.z),xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xi.x,xi.y).multiplyScalar(-t/xi.z)}getViewSize(t,e){return this.getViewBounds(t,wd,Td),e.subVectors(Td,wd)}setViewOffset(t,e,n,a,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=a,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ua*.5*this.fov)/this.zoom,n=2*e,a=this.aspect*n,s=-.5*a;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*a/c,e-=o.offsetY*n/l,a*=o.width/c,n*=o.height/l}const r=this.filmOffset;r!==0&&(s+=t*r/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+a,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ma=-90,ga=1;class Gg extends Oe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const a=new yn(ma,ga,t,e);a.layers=this.layers,this.add(a);const s=new yn(ma,ga,t,e);s.layers=this.layers,this.add(s);const o=new yn(ma,ga,t,e);o.layers=this.layers,this.add(o);const r=new yn(ma,ga,t,e);r.layers=this.layers,this.add(r);const c=new yn(ma,ga,t,e);c.layers=this.layers,this.add(c);const l=new yn(ma,ga,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,a,s,o,r,c]=e;for(const l of e)this.remove(l);if(t===si)n.up.set(0,1,0),n.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Do)n.up.set(0,-1,0),n.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:a}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,r,c,l,d]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),h=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,a),t.render(e,s),t.setRenderTarget(n,1,a),t.render(e,o),t.setRenderTarget(n,2,a),t.render(e,r),t.setRenderTarget(n,3,a),t.render(e,c),t.setRenderTarget(n,4,a),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,a),t.render(e,d),t.setRenderTarget(f,u,h),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Xh extends nn{constructor(t,e,n,a,s,o,r,c,l,d){t=t!==void 0?t:[],e=e!==void 0?e:Ba,super(t,e,n,a,s,o,r,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Wg extends Ki{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},a=[n,n,n,n,n,n];this.texture=new Xh(a,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Vn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},a=new Yt(5,5,5),s=new Ci({name:"CubemapFromEquirect",uniforms:Ga(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:un,blending:Ei});s.uniforms.tEquirect.value=e;const o=new Mt(a,s),r=e.minFilter;return e.minFilter===Wi&&(e.minFilter=Vn),new Gg(1,10,this).update(t,o),e.minFilter=r,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,a){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,a);t.setRenderTarget(s)}}const br=new N,Xg=new N,qg=new ie;class Hn{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,a){return this.normal.set(t,e,n),this.constant=a,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const a=br.subVectors(n,e).cross(Xg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(a,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(br),a=this.normal.dot(n);if(a===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/a;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||qg.getNormalMatrix(t),a=this.coplanarPoint(br).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-a.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ui=new Wo,Ys=new N;class wc{constructor(t=new Hn,e=new Hn,n=new Hn,a=new Hn,s=new Hn,o=new Hn){this.planes=[t,e,n,a,s,o]}set(t,e,n,a,s,o){const r=this.planes;return r[0].copy(t),r[1].copy(e),r[2].copy(n),r[3].copy(a),r[4].copy(s),r[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=si){const n=this.planes,a=t.elements,s=a[0],o=a[1],r=a[2],c=a[3],l=a[4],d=a[5],f=a[6],u=a[7],h=a[8],p=a[9],v=a[10],g=a[11],m=a[12],x=a[13],_=a[14],b=a[15];if(n[0].setComponents(c-s,u-l,g-h,b-m).normalize(),n[1].setComponents(c+s,u+l,g+h,b+m).normalize(),n[2].setComponents(c+o,u+d,g+p,b+x).normalize(),n[3].setComponents(c-o,u-d,g-p,b-x).normalize(),n[4].setComponents(c-r,u-f,g-v,b-_).normalize(),e===si)n[5].setComponents(c+r,u+f,g+v,b+_).normalize();else if(e===Do)n[5].setComponents(r,f,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ui.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ui.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ui)}intersectsSprite(t){return Ui.center.set(0,0,0),Ui.radius=.7071067811865476,Ui.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ui)}intersectsSphere(t){const e=this.planes,n=t.center,a=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<a)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const a=e[n];if(Ys.x=a.normal.x>0?t.max.x:t.min.x,Ys.y=a.normal.y>0?t.max.y:t.min.y,Ys.z=a.normal.z>0?t.max.z:t.min.z,a.distanceToPoint(Ys)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function qh(){let i=null,t=!1,e=null,n=null;function a(s,o){e(s,o),n=i.requestAnimationFrame(a)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(a),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function jg(i){const t=new WeakMap;function e(r,c){const l=r.array,d=r.usage,f=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,d),r.onUploadCallback();let h;if(l instanceof Float32Array)h=i.FLOAT;else if(l instanceof Uint16Array)r.isFloat16BufferAttribute?h=i.HALF_FLOAT:h=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)h=i.SHORT;else if(l instanceof Uint32Array)h=i.UNSIGNED_INT;else if(l instanceof Int32Array)h=i.INT;else if(l instanceof Int8Array)h=i.BYTE;else if(l instanceof Uint8Array)h=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)h=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:h,bytesPerElement:l.BYTES_PER_ELEMENT,version:r.version,size:f}}function n(r,c,l){const d=c.array,f=c.updateRanges;if(i.bindBuffer(l,r),f.length===0)i.bufferSubData(l,0,d);else{f.sort((h,p)=>h.start-p.start);let u=0;for(let h=1;h<f.length;h++){const p=f[u],v=f[h];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++u,f[u]=v)}f.length=u+1;for(let h=0,p=f.length;h<p;h++){const v=f[h];i.bufferSubData(l,v.start*d.BYTES_PER_ELEMENT,d,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function a(r){return r.isInterleavedBufferAttribute&&(r=r.data),t.get(r)}function s(r){r.isInterleavedBufferAttribute&&(r=r.data);const c=t.get(r);c&&(i.deleteBuffer(c.buffer),t.delete(r))}function o(r,c){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){const d=t.get(r);(!d||d.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}const l=t.get(r);if(l===void 0)t.set(r,e(r,c));else if(l.version<r.version){if(l.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,r,c),l.version=r.version}}return{get:a,remove:s,update:o}}class oi extends Ue{constructor(t=1,e=1,n=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:a};const s=t/2,o=e/2,r=Math.floor(n),c=Math.floor(a),l=r+1,d=c+1,f=t/r,u=e/c,h=[],p=[],v=[],g=[];for(let m=0;m<d;m++){const x=m*u-o;for(let _=0;_<l;_++){const b=_*f-s;p.push(b,-x,0),v.push(0,0,1),g.push(_/r),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let x=0;x<r;x++){const _=x+l*m,b=x+l*(m+1),A=x+1+l*(m+1),T=x+1+l*m;h.push(_,b,T),h.push(b,A,T)}this.setIndex(h),this.setAttribute("position",new fe(p,3)),this.setAttribute("normal",new fe(v,3)),this.setAttribute("uv",new fe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new oi(t.width,t.height,t.widthSegments,t.heightSegments)}}var Yg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Zg=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Kg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,t0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,e0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,n0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,i0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,a0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,s0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,o0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,r0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,l0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,c0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,d0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,u0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,h0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,f0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,p0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,m0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,g0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,v0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,_0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,x0=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,b0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,y0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,M0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,S0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,E0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,w0="gl_FragColor = linearToOutputTexel( gl_FragColor );",T0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,A0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,C0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,R0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,P0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,L0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,D0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,I0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,U0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,N0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,O0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,F0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,z0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,k0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,B0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,H0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,$0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,V0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,G0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,W0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,X0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,q0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,j0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Y0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Z0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,K0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,J0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Q0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tv=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ev=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,nv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,iv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,av=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ov=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,lv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,cv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dv=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,uv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,fv=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,pv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,vv=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,_v=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,xv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Mv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Sv=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Ev=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Tv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Av=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Cv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Rv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Pv=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Lv=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Dv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Iv=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Uv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Nv=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Ov=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Fv=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,zv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,kv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Bv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Hv=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,$v=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Vv=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Gv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Wv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Xv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,qv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const jv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Yv=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kv=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,e_=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,n_=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,i_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,a_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,s_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o_=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,r_=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,l_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,c_=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,d_=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,u_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,h_=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,f_=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,p_=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,m_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,g_=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,v_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,__=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,x_=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,b_=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,y_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,M_=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,S_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,E_=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,w_=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,T_=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,A_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,se={alphahash_fragment:Yg,alphahash_pars_fragment:Zg,alphamap_fragment:Kg,alphamap_pars_fragment:Jg,alphatest_fragment:Qg,alphatest_pars_fragment:t0,aomap_fragment:e0,aomap_pars_fragment:n0,batching_pars_vertex:i0,batching_vertex:a0,begin_vertex:s0,beginnormal_vertex:o0,bsdfs:r0,iridescence_fragment:l0,bumpmap_pars_fragment:c0,clipping_planes_fragment:d0,clipping_planes_pars_fragment:u0,clipping_planes_pars_vertex:h0,clipping_planes_vertex:f0,color_fragment:p0,color_pars_fragment:m0,color_pars_vertex:g0,color_vertex:v0,common:_0,cube_uv_reflection_fragment:x0,defaultnormal_vertex:b0,displacementmap_pars_vertex:y0,displacementmap_vertex:M0,emissivemap_fragment:S0,emissivemap_pars_fragment:E0,colorspace_fragment:w0,colorspace_pars_fragment:T0,envmap_fragment:A0,envmap_common_pars_fragment:C0,envmap_pars_fragment:R0,envmap_pars_vertex:P0,envmap_physical_pars_fragment:H0,envmap_vertex:L0,fog_vertex:D0,fog_pars_vertex:I0,fog_fragment:U0,fog_pars_fragment:N0,gradientmap_pars_fragment:O0,lightmap_pars_fragment:F0,lights_lambert_fragment:z0,lights_lambert_pars_fragment:k0,lights_pars_begin:B0,lights_toon_fragment:$0,lights_toon_pars_fragment:V0,lights_phong_fragment:G0,lights_phong_pars_fragment:W0,lights_physical_fragment:X0,lights_physical_pars_fragment:q0,lights_fragment_begin:j0,lights_fragment_maps:Y0,lights_fragment_end:Z0,logdepthbuf_fragment:K0,logdepthbuf_pars_fragment:J0,logdepthbuf_pars_vertex:Q0,logdepthbuf_vertex:tv,map_fragment:ev,map_pars_fragment:nv,map_particle_fragment:iv,map_particle_pars_fragment:av,metalnessmap_fragment:sv,metalnessmap_pars_fragment:ov,morphinstance_vertex:rv,morphcolor_vertex:lv,morphnormal_vertex:cv,morphtarget_pars_vertex:dv,morphtarget_vertex:uv,normal_fragment_begin:hv,normal_fragment_maps:fv,normal_pars_fragment:pv,normal_pars_vertex:mv,normal_vertex:gv,normalmap_pars_fragment:vv,clearcoat_normal_fragment_begin:_v,clearcoat_normal_fragment_maps:xv,clearcoat_pars_fragment:bv,iridescence_pars_fragment:yv,opaque_fragment:Mv,packing:Sv,premultiplied_alpha_fragment:Ev,project_vertex:wv,dithering_fragment:Tv,dithering_pars_fragment:Av,roughnessmap_fragment:Cv,roughnessmap_pars_fragment:Rv,shadowmap_pars_fragment:Pv,shadowmap_pars_vertex:Lv,shadowmap_vertex:Dv,shadowmask_pars_fragment:Iv,skinbase_vertex:Uv,skinning_pars_vertex:Nv,skinning_vertex:Ov,skinnormal_vertex:Fv,specularmap_fragment:zv,specularmap_pars_fragment:kv,tonemapping_fragment:Bv,tonemapping_pars_fragment:Hv,transmission_fragment:$v,transmission_pars_fragment:Vv,uv_pars_fragment:Gv,uv_pars_vertex:Wv,uv_vertex:Xv,worldpos_vertex:qv,background_vert:jv,background_frag:Yv,backgroundCube_vert:Zv,backgroundCube_frag:Kv,cube_vert:Jv,cube_frag:Qv,depth_vert:t_,depth_frag:e_,distanceRGBA_vert:n_,distanceRGBA_frag:i_,equirect_vert:a_,equirect_frag:s_,linedashed_vert:o_,linedashed_frag:r_,meshbasic_vert:l_,meshbasic_frag:c_,meshlambert_vert:d_,meshlambert_frag:u_,meshmatcap_vert:h_,meshmatcap_frag:f_,meshnormal_vert:p_,meshnormal_frag:m_,meshphong_vert:g_,meshphong_frag:v_,meshphysical_vert:__,meshphysical_frag:x_,meshtoon_vert:b_,meshtoon_frag:y_,points_vert:M_,points_frag:S_,shadow_vert:E_,shadow_frag:w_,sprite_vert:T_,sprite_frag:A_},At={common:{diffuse:{value:new ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ae(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new ae(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},$n={basic:{uniforms:Je([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:Je([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new ae(0)}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:Je([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new ae(0)},specular:{value:new ae(1118481)},shininess:{value:30}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:Je([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:Je([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new ae(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:Je([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:Je([At.points,At.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:Je([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:Je([At.common,At.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:Je([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:Je([At.sprite,At.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distanceRGBA:{uniforms:Je([At.common,At.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distanceRGBA_vert,fragmentShader:se.distanceRGBA_frag},shadow:{uniforms:Je([At.lights,At.fog,{color:{value:new ae(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};$n.physical={uniforms:Je([$n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new ae(0)},specularColor:{value:new ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};const Zs={r:0,b:0,g:0},Ni=new an,C_=new _e;function R_(i,t,e,n,a,s,o){const r=new ae(0);let c=s===!0?0:1,l,d,f=null,u=0,h=null;function p(x){let _=x.isScene===!0?x.background:null;return _&&_.isTexture&&(_=(x.backgroundBlurriness>0?e:t).get(_)),_}function v(x){let _=!1;const b=p(x);b===null?m(r,c):b&&b.isColor&&(m(b,1),_=!0);const A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(x,_){const b=p(_);b&&(b.isCubeTexture||b.mapping===$o)?(d===void 0&&(d=new Mt(new Yt(1,1,1),new Ci({name:"BackgroundCubeMaterial",uniforms:Ga($n.backgroundCube.uniforms),vertexShader:$n.backgroundCube.vertexShader,fragmentShader:$n.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(A,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(d)),Ni.copy(_.backgroundRotation),Ni.x*=-1,Ni.y*=-1,Ni.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Ni.y*=-1,Ni.z*=-1),d.material.uniforms.envMap.value=b,d.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(C_.makeRotationFromEuler(Ni)),d.material.toneMapped=ce.getTransfer(b.colorSpace)!==ye,(f!==b||u!==b.version||h!==i.toneMapping)&&(d.material.needsUpdate=!0,f=b,u=b.version,h=i.toneMapping),d.layers.enableAll(),x.unshift(d,d.geometry,d.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new Mt(new oi(2,2),new Ci({name:"BackgroundMaterial",uniforms:Ga($n.background.uniforms),vertexShader:$n.background.vertexShader,fragmentShader:$n.background.fragmentShader,side:ci,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=ce.getTransfer(b.colorSpace)!==ye,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(f!==b||u!==b.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,f=b,u=b.version,h=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function m(x,_){x.getRGB(Zs,Gh(i)),n.buffers.color.setClear(Zs.r,Zs.g,Zs.b,_,o)}return{getClearColor:function(){return r},setClearColor:function(x,_=1){r.set(x),c=_,m(r,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,m(r,c)},render:v,addToRenderList:g}}function P_(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},a=u(null);let s=a,o=!1;function r(y,R,F,O,z){let G=!1;const U=f(O,F,R);s!==U&&(s=U,l(s.object)),G=h(y,O,F,z),G&&p(y,O,F,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,b(y,R,F,O),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function c(){return i.createVertexArray()}function l(y){return i.bindVertexArray(y)}function d(y){return i.deleteVertexArray(y)}function f(y,R,F){const O=F.wireframe===!0;let z=n[y.id];z===void 0&&(z={},n[y.id]=z);let G=z[R.id];G===void 0&&(G={},z[R.id]=G);let U=G[O];return U===void 0&&(U=u(c()),G[O]=U),U}function u(y){const R=[],F=[],O=[];for(let z=0;z<e;z++)R[z]=0,F[z]=0,O[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:F,attributeDivisors:O,object:y,attributes:{},index:null}}function h(y,R,F,O){const z=s.attributes,G=R.attributes;let U=0;const $=F.getAttributes();for(const X in $)if($[X].location>=0){const at=z[X];let pt=G[X];if(pt===void 0&&(X==="instanceMatrix"&&y.instanceMatrix&&(pt=y.instanceMatrix),X==="instanceColor"&&y.instanceColor&&(pt=y.instanceColor)),at===void 0||at.attribute!==pt||pt&&at.data!==pt.data)return!0;U++}return s.attributesNum!==U||s.index!==O}function p(y,R,F,O){const z={},G=R.attributes;let U=0;const $=F.getAttributes();for(const X in $)if($[X].location>=0){let at=G[X];at===void 0&&(X==="instanceMatrix"&&y.instanceMatrix&&(at=y.instanceMatrix),X==="instanceColor"&&y.instanceColor&&(at=y.instanceColor));const pt={};pt.attribute=at,at&&at.data&&(pt.data=at.data),z[X]=pt,U++}s.attributes=z,s.attributesNum=U,s.index=O}function v(){const y=s.newAttributes;for(let R=0,F=y.length;R<F;R++)y[R]=0}function g(y){m(y,0)}function m(y,R){const F=s.newAttributes,O=s.enabledAttributes,z=s.attributeDivisors;F[y]=1,O[y]===0&&(i.enableVertexAttribArray(y),O[y]=1),z[y]!==R&&(i.vertexAttribDivisor(y,R),z[y]=R)}function x(){const y=s.newAttributes,R=s.enabledAttributes;for(let F=0,O=R.length;F<O;F++)R[F]!==y[F]&&(i.disableVertexAttribArray(F),R[F]=0)}function _(y,R,F,O,z,G,U){U===!0?i.vertexAttribIPointer(y,R,F,z,G):i.vertexAttribPointer(y,R,F,O,z,G)}function b(y,R,F,O){v();const z=O.attributes,G=F.getAttributes(),U=R.defaultAttributeValues;for(const $ in G){const X=G[$];if(X.location>=0){let Z=z[$];if(Z===void 0&&($==="instanceMatrix"&&y.instanceMatrix&&(Z=y.instanceMatrix),$==="instanceColor"&&y.instanceColor&&(Z=y.instanceColor)),Z!==void 0){const at=Z.normalized,pt=Z.itemSize,It=t.get(Z);if(It===void 0)continue;const Xt=It.buffer,Q=It.type,et=It.bytesPerElement,yt=Q===i.INT||Q===i.UNSIGNED_INT||Z.gpuType===vc;if(Z.isInterleavedBufferAttribute){const gt=Z.data,$t=gt.stride,jt=Z.offset;if(gt.isInstancedInterleavedBuffer){for(let Gt=0;Gt<X.locationSize;Gt++)m(X.location+Gt,gt.meshPerAttribute);y.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let Gt=0;Gt<X.locationSize;Gt++)g(X.location+Gt);i.bindBuffer(i.ARRAY_BUFFER,Xt);for(let Gt=0;Gt<X.locationSize;Gt++)_(X.location+Gt,pt/X.locationSize,Q,at,$t*et,(jt+pt/X.locationSize*Gt)*et,yt)}else{if(Z.isInstancedBufferAttribute){for(let gt=0;gt<X.locationSize;gt++)m(X.location+gt,Z.meshPerAttribute);y.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let gt=0;gt<X.locationSize;gt++)g(X.location+gt);i.bindBuffer(i.ARRAY_BUFFER,Xt);for(let gt=0;gt<X.locationSize;gt++)_(X.location+gt,pt/X.locationSize,Q,at,pt*et,pt/X.locationSize*gt*et,yt)}}else if(U!==void 0){const at=U[$];if(at!==void 0)switch(at.length){case 2:i.vertexAttrib2fv(X.location,at);break;case 3:i.vertexAttrib3fv(X.location,at);break;case 4:i.vertexAttrib4fv(X.location,at);break;default:i.vertexAttrib1fv(X.location,at)}}}}x()}function A(){I();for(const y in n){const R=n[y];for(const F in R){const O=R[F];for(const z in O)d(O[z].object),delete O[z];delete R[F]}delete n[y]}}function T(y){if(n[y.id]===void 0)return;const R=n[y.id];for(const F in R){const O=R[F];for(const z in O)d(O[z].object),delete O[z];delete R[F]}delete n[y.id]}function C(y){for(const R in n){const F=n[R];if(F[y.id]===void 0)continue;const O=F[y.id];for(const z in O)d(O[z].object),delete O[z];delete F[y.id]}}function I(){M(),o=!0,s!==a&&(s=a,l(s.object))}function M(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:r,reset:I,resetDefaultState:M,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:g,disableUnusedAttributes:x}}function L_(i,t,e){let n;function a(l){n=l}function s(l,d){i.drawArrays(n,l,d),e.update(d,n,1)}function o(l,d,f){f!==0&&(i.drawArraysInstanced(n,l,d,f),e.update(d,n,f))}function r(l,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,d,0,f);let h=0;for(let p=0;p<f;p++)h+=d[p];e.update(h,n,1)}function c(l,d,f,u){if(f===0)return;const h=t.get("WEBGL_multi_draw");if(h===null)for(let p=0;p<l.length;p++)o(l[p],d[p],u[p]);else{h.multiDrawArraysInstancedWEBGL(n,l,0,d,0,u,0,f);let p=0;for(let v=0;v<f;v++)p+=d[v]*u[v];e.update(p,n,1)}}this.setMode=a,this.render=s,this.renderInstances=o,this.renderMultiDraw=r,this.renderMultiDrawInstances=c}function D_(i,t,e,n){let a;function s(){if(a!==void 0)return a;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");a=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function o(C){return!(C!==Un&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function r(C){const I=C===Cs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==di&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==ai&&!I)}function c(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const d=c(l);d!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);const f=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=p>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:r,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:h,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:x,maxVaryings:_,maxFragmentUniforms:b,vertexTextures:A,maxSamples:T}}function I_(i){const t=this;let e=null,n=0,a=!1,s=!1;const o=new Hn,r=new ie,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){const h=f.length!==0||u||n!==0||a;return a=u,n=f.length,h},this.beginShadows=function(){s=!0,d(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,u){e=d(f,u,0)},this.setState=function(f,u,h){const p=f.clippingPlanes,v=f.clipIntersection,g=f.clipShadows,m=i.get(f);if(!a||p===null||p.length===0||s&&!g)s?d(null):l();else{const x=s?0:n,_=x*4;let b=m.clippingState||null;c.value=b,b=d(p,u,_,h);for(let A=0;A!==_;++A)b[A]=e[A];m.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(f,u,h,p){const v=f!==null?f.length:0;let g=null;if(v!==0){if(g=c.value,p!==!0||g===null){const m=h+v*4,x=u.matrixWorldInverse;r.getNormalMatrix(x),(g===null||g.length<m)&&(g=new Float32Array(m));for(let _=0,b=h;_!==v;++_,b+=4)o.copy(f[_]).applyMatrix4(x,r),o.normal.toArray(g,b),g[b+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function U_(i){let t=new WeakMap;function e(o,r){return r===dl?o.mapping=Ba:r===ul&&(o.mapping=Ha),o}function n(o){if(o&&o.isTexture){const r=o.mapping;if(r===dl||r===ul)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Wg(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",a),e(l.texture,o.mapping)}else return null}}return o}function a(o){const r=o.target;r.removeEventListener("dispose",a);const c=t.get(r);c!==void 0&&(t.delete(r),c.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}class jh extends Wh{constructor(t=-1,e=1,n=1,a=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=a,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,a,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=a,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,a=(this.top+this.bottom)/2;let s=n-t,o=n+t,r=a+e,c=a-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,r-=d*this.view.offsetY,c=r-d*this.view.height}this.projectionMatrix.makeOrthographic(s,o,r,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Aa=4,Ad=[.125,.215,.35,.446,.526,.582],$i=20,yr=new jh,Cd=new ae;let Mr=null,Sr=0,Er=0,wr=!1;const ki=(1+Math.sqrt(5))/2,va=1/ki,Rd=[new N(-ki,va,0),new N(ki,va,0),new N(-va,0,ki),new N(va,0,ki),new N(0,ki,-va),new N(0,ki,va),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)];class Pd{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,a=100){Mr=this._renderer.getRenderTarget(),Sr=this._renderer.getActiveCubeFace(),Er=this._renderer.getActiveMipmapLevel(),wr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,n,a,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Id(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Dd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Mr,Sr,Er),this._renderer.xr.enabled=wr,t.scissorTest=!1,Ks(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ba||t.mapping===Ha?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Mr=this._renderer.getRenderTarget(),Sr=this._renderer.getActiveCubeFace(),Er=this._renderer.getActiveMipmapLevel(),wr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Vn,minFilter:Vn,generateMipmaps:!1,type:Cs,format:Un,colorSpace:Xa,depthBuffer:!1},a=Ld(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ld(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=N_(s)),this._blurMaterial=O_(s,t,e)}return a}_compileMaterial(t){const e=new Mt(this._lodPlanes[0],t);this._renderer.compile(e,yr)}_sceneToCubeUV(t,e,n,a){const r=new yn(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,u=d.toneMapping;d.getClearColor(Cd),d.toneMapping=wi,d.autoClear=!1;const h=new Nn({name:"PMREM.Background",side:un,depthWrite:!1,depthTest:!1}),p=new Mt(new Yt,h);let v=!1;const g=t.background;g?g.isColor&&(h.color.copy(g),t.background=null,v=!0):(h.color.copy(Cd),v=!0);for(let m=0;m<6;m++){const x=m%3;x===0?(r.up.set(0,c[m],0),r.lookAt(l[m],0,0)):x===1?(r.up.set(0,0,c[m]),r.lookAt(0,l[m],0)):(r.up.set(0,c[m],0),r.lookAt(0,0,l[m]));const _=this._cubeSize;Ks(a,x*_,m>2?_:0,_,_),d.setRenderTarget(a),v&&d.render(p,r),d.render(t,r)}p.geometry.dispose(),p.material.dispose(),d.toneMapping=u,d.autoClear=f,t.background=g}_textureToCubeUV(t,e){const n=this._renderer,a=t.mapping===Ba||t.mapping===Ha;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=Id()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Dd());const s=a?this._cubemapMaterial:this._equirectMaterial,o=new Mt(this._lodPlanes[0],s),r=s.uniforms;r.envMap.value=t;const c=this._cubeSize;Ks(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,yr)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const a=this._lodPlanes.length;for(let s=1;s<a;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),r=Rd[(a-s-1)%Rd.length];this._blur(t,s-1,s,o,r)}e.autoClear=n}_blur(t,e,n,a,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,a,"latitudinal",s),this._halfBlur(o,t,n,n,a,"longitudinal",s)}_halfBlur(t,e,n,a,s,o,r){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,f=new Mt(this._lodPlanes[a],l),u=l.uniforms,h=this._sizeLods[n]-1,p=isFinite(s)?Math.PI/(2*h):2*Math.PI/(2*$i-1),v=s/p,g=isFinite(s)?1+Math.floor(d*v):$i;g>$i&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${$i}`);const m=[];let x=0;for(let C=0;C<$i;++C){const I=C/v,M=Math.exp(-I*I/2);m.push(M),C===0?x+=M:C<g&&(x+=2*M)}for(let C=0;C<m.length;C++)m[C]=m[C]/x;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=m,u.latitudinal.value=o==="latitudinal",r&&(u.poleAxis.value=r);const{_lodMax:_}=this;u.dTheta.value=p,u.mipInt.value=_-n;const b=this._sizeLods[a],A=3*b*(a>_-Aa?a-_+Aa:0),T=4*(this._cubeSize-b);Ks(e,A,T,3*b,2*b),c.setRenderTarget(e),c.render(f,yr)}}function N_(i){const t=[],e=[],n=[];let a=i;const s=i-Aa+1+Ad.length;for(let o=0;o<s;o++){const r=Math.pow(2,a);e.push(r);let c=1/r;o>i-Aa?c=Ad[o-i+Aa-1]:o===0&&(c=0),n.push(c);const l=1/(r-2),d=-l,f=1+l,u=[d,d,f,d,f,f,d,d,f,f,d,f],h=6,p=6,v=3,g=2,m=1,x=new Float32Array(v*p*h),_=new Float32Array(g*p*h),b=new Float32Array(m*p*h);for(let T=0;T<h;T++){const C=T%3*2/3-1,I=T>2?0:-1,M=[C,I,0,C+2/3,I,0,C+2/3,I+1,0,C,I,0,C+2/3,I+1,0,C,I+1,0];x.set(M,v*p*T),_.set(u,g*p*T);const y=[T,T,T,T,T,T];b.set(y,m*p*T)}const A=new Ue;A.setAttribute("position",new hn(x,v)),A.setAttribute("uv",new hn(_,g)),A.setAttribute("faceIndex",new hn(b,m)),t.push(A),a>Aa&&a--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Ld(i,t,e){const n=new Ki(i,t,e);return n.texture.mapping=$o,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ks(i,t,e,n,a){i.viewport.set(t,e,n,a),i.scissor.set(t,e,n,a)}function O_(i,t,e){const n=new Float32Array($i),a=new N(0,1,0);return new Ci({name:"SphericalGaussianBlur",defines:{n:$i,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:Tc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function Dd(){return new Ci({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Tc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function Id(){return new Ci({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Tc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function Tc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function F_(i){let t=new WeakMap,e=null;function n(r){if(r&&r.isTexture){const c=r.mapping,l=c===dl||c===ul,d=c===Ba||c===Ha;if(l||d){let f=t.get(r);const u=f!==void 0?f.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==u)return e===null&&(e=new Pd(i)),f=l?e.fromEquirectangular(r,f):e.fromCubemap(r,f),f.texture.pmremVersion=r.pmremVersion,t.set(r,f),f.texture;if(f!==void 0)return f.texture;{const h=r.image;return l&&h&&h.height>0||d&&h&&a(h)?(e===null&&(e=new Pd(i)),f=l?e.fromEquirectangular(r):e.fromCubemap(r),f.texture.pmremVersion=r.pmremVersion,t.set(r,f),r.addEventListener("dispose",s),f.texture):null}}}return r}function a(r){let c=0;const l=6;for(let d=0;d<l;d++)r[d]!==void 0&&c++;return c===l}function s(r){const c=r.target;c.removeEventListener("dispose",s);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function z_(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let a;switch(n){case"WEBGL_depth_texture":a=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=i.getExtension(n)}return t[n]=a,a}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const a=e(n);return a===null&&cs("THREE.WebGLRenderer: "+n+" extension not supported."),a}}}function k_(i,t,e,n){const a={},s=new WeakMap;function o(f){const u=f.target;u.index!==null&&t.remove(u.index);for(const p in u.attributes)t.remove(u.attributes[p]);for(const p in u.morphAttributes){const v=u.morphAttributes[p];for(let g=0,m=v.length;g<m;g++)t.remove(v[g])}u.removeEventListener("dispose",o),delete a[u.id];const h=s.get(u);h&&(t.remove(h),s.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function r(f,u){return a[u.id]===!0||(u.addEventListener("dispose",o),a[u.id]=!0,e.memory.geometries++),u}function c(f){const u=f.attributes;for(const p in u)t.update(u[p],i.ARRAY_BUFFER);const h=f.morphAttributes;for(const p in h){const v=h[p];for(let g=0,m=v.length;g<m;g++)t.update(v[g],i.ARRAY_BUFFER)}}function l(f){const u=[],h=f.index,p=f.attributes.position;let v=0;if(h!==null){const x=h.array;v=h.version;for(let _=0,b=x.length;_<b;_+=3){const A=x[_+0],T=x[_+1],C=x[_+2];u.push(A,T,T,C,C,A)}}else if(p!==void 0){const x=p.array;v=p.version;for(let _=0,b=x.length/3-1;_<b;_+=3){const A=_+0,T=_+1,C=_+2;u.push(A,T,T,C,C,A)}}else return;const g=new(zh(u)?Vh:$h)(u,1);g.version=v;const m=s.get(f);m&&t.remove(m),s.set(f,g)}function d(f){const u=s.get(f);if(u){const h=f.index;h!==null&&u.version<h.version&&l(f)}else l(f);return s.get(f)}return{get:r,update:c,getWireframeAttribute:d}}function B_(i,t,e){let n;function a(u){n=u}let s,o;function r(u){s=u.type,o=u.bytesPerElement}function c(u,h){i.drawElements(n,h,s,u*o),e.update(h,n,1)}function l(u,h,p){p!==0&&(i.drawElementsInstanced(n,h,s,u*o,p),e.update(h,n,p))}function d(u,h,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,s,u,0,p);let g=0;for(let m=0;m<p;m++)g+=h[m];e.update(g,n,1)}function f(u,h,p,v){if(p===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<u.length;m++)l(u[m]/o,h[m],v[m]);else{g.multiDrawElementsInstancedWEBGL(n,h,0,s,u,0,v,0,p);let m=0;for(let x=0;x<p;x++)m+=h[x]*v[x];e.update(m,n,1)}}this.setMode=a,this.setIndex=r,this.render=c,this.renderInstances=l,this.renderMultiDraw=d,this.renderMultiDrawInstances=f}function H_(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,r){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=r*(s/3);break;case i.LINES:e.lines+=r*(s/2);break;case i.LINE_STRIP:e.lines+=r*(s-1);break;case i.LINE_LOOP:e.lines+=r*s;break;case i.POINTS:e.points+=r*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function a(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:a,update:n}}function $_(i,t,e){const n=new WeakMap,a=new Ne;function s(o,r,c){const l=o.morphTargetInfluences,d=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,f=d!==void 0?d.length:0;let u=n.get(r);if(u===void 0||u.count!==f){let M=function(){C.dispose(),n.delete(r),r.removeEventListener("dispose",M)};u!==void 0&&u.texture.dispose();const h=r.morphAttributes.position!==void 0,p=r.morphAttributes.normal!==void 0,v=r.morphAttributes.color!==void 0,g=r.morphAttributes.position||[],m=r.morphAttributes.normal||[],x=r.morphAttributes.color||[];let _=0;h===!0&&(_=1),p===!0&&(_=2),v===!0&&(_=3);let b=r.attributes.position.count*_,A=1;b>t.maxTextureSize&&(A=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);const T=new Float32Array(b*A*4*f),C=new Bh(T,b,A,f);C.type=ai,C.needsUpdate=!0;const I=_*4;for(let y=0;y<f;y++){const R=g[y],F=m[y],O=x[y],z=b*A*4*y;for(let G=0;G<R.count;G++){const U=G*I;h===!0&&(a.fromBufferAttribute(R,G),T[z+U+0]=a.x,T[z+U+1]=a.y,T[z+U+2]=a.z,T[z+U+3]=0),p===!0&&(a.fromBufferAttribute(F,G),T[z+U+4]=a.x,T[z+U+5]=a.y,T[z+U+6]=a.z,T[z+U+7]=0),v===!0&&(a.fromBufferAttribute(O,G),T[z+U+8]=a.x,T[z+U+9]=a.y,T[z+U+10]=a.z,T[z+U+11]=O.itemSize===4?a.w:1)}}u={count:f,texture:C,size:new dt(b,A)},n.set(r,u),r.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let h=0;for(let v=0;v<l.length;v++)h+=l[v];const p=r.morphTargetsRelative?1:1-h;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:s}}function V_(i,t,e,n){let a=new WeakMap;function s(c){const l=n.render.frame,d=c.geometry,f=t.get(c,d);if(a.get(f)!==l&&(t.update(f),a.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",r)===!1&&c.addEventListener("dispose",r),a.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),a.set(c,l))),c.isSkinnedMesh){const u=c.skeleton;a.get(u)!==l&&(u.update(),a.set(u,l))}return f}function o(){a=new WeakMap}function r(c){const l=c.target;l.removeEventListener("dispose",r),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:s,dispose:o}}class Yh extends nn{constructor(t,e,n,a,s,o,r,c,l,d=Ia){if(d!==Ia&&d!==Va)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&d===Ia&&(n=Zi),n===void 0&&d===Va&&(n=$a),super(null,a,s,o,r,c,d,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=r!==void 0?r:Fn,this.minFilter=c!==void 0?c:Fn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Zh=new nn,Ud=new Yh(1,1),Kh=new Bh,Jh=new Rg,Qh=new Xh,Nd=[],Od=[],Fd=new Float32Array(16),zd=new Float32Array(9),kd=new Float32Array(4);function qa(i,t,e){const n=i[0];if(n<=0||n>0)return i;const a=t*e;let s=Nd[a];if(s===void 0&&(s=new Float32Array(a),Nd[a]=s),t!==0){n.toArray(s,0);for(let o=1,r=0;o!==t;++o)r+=e,i[o].toArray(s,r)}return s}function $e(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ve(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function qo(i,t){let e=Od[t];e===void 0&&(e=new Int32Array(t),Od[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function G_(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function W_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;i.uniform2fv(this.addr,t),Ve(e,t)}}function X_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if($e(e,t))return;i.uniform3fv(this.addr,t),Ve(e,t)}}function q_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;i.uniform4fv(this.addr,t),Ve(e,t)}}function j_(i,t){const e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ve(e,t)}else{if($e(e,n))return;kd.set(n),i.uniformMatrix2fv(this.addr,!1,kd),Ve(e,n)}}function Y_(i,t){const e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ve(e,t)}else{if($e(e,n))return;zd.set(n),i.uniformMatrix3fv(this.addr,!1,zd),Ve(e,n)}}function Z_(i,t){const e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ve(e,t)}else{if($e(e,n))return;Fd.set(n),i.uniformMatrix4fv(this.addr,!1,Fd),Ve(e,n)}}function K_(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function J_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;i.uniform2iv(this.addr,t),Ve(e,t)}}function Q_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;i.uniform3iv(this.addr,t),Ve(e,t)}}function tx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;i.uniform4iv(this.addr,t),Ve(e,t)}}function ex(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function nx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;i.uniform2uiv(this.addr,t),Ve(e,t)}}function ix(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;i.uniform3uiv(this.addr,t),Ve(e,t)}}function ax(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;i.uniform4uiv(this.addr,t),Ve(e,t)}}function sx(i,t,e){const n=this.cache,a=e.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a);let s;this.type===i.SAMPLER_2D_SHADOW?(Ud.compareFunction=Fh,s=Ud):s=Zh,e.setTexture2D(t||s,a)}function ox(i,t,e){const n=this.cache,a=e.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a),e.setTexture3D(t||Jh,a)}function rx(i,t,e){const n=this.cache,a=e.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a),e.setTextureCube(t||Qh,a)}function lx(i,t,e){const n=this.cache,a=e.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a),e.setTexture2DArray(t||Kh,a)}function cx(i){switch(i){case 5126:return G_;case 35664:return W_;case 35665:return X_;case 35666:return q_;case 35674:return j_;case 35675:return Y_;case 35676:return Z_;case 5124:case 35670:return K_;case 35667:case 35671:return J_;case 35668:case 35672:return Q_;case 35669:case 35673:return tx;case 5125:return ex;case 36294:return nx;case 36295:return ix;case 36296:return ax;case 35678:case 36198:case 36298:case 36306:case 35682:return sx;case 35679:case 36299:case 36307:return ox;case 35680:case 36300:case 36308:case 36293:return rx;case 36289:case 36303:case 36311:case 36292:return lx}}function dx(i,t){i.uniform1fv(this.addr,t)}function ux(i,t){const e=qa(t,this.size,2);i.uniform2fv(this.addr,e)}function hx(i,t){const e=qa(t,this.size,3);i.uniform3fv(this.addr,e)}function fx(i,t){const e=qa(t,this.size,4);i.uniform4fv(this.addr,e)}function px(i,t){const e=qa(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function mx(i,t){const e=qa(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function gx(i,t){const e=qa(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function vx(i,t){i.uniform1iv(this.addr,t)}function _x(i,t){i.uniform2iv(this.addr,t)}function xx(i,t){i.uniform3iv(this.addr,t)}function bx(i,t){i.uniform4iv(this.addr,t)}function yx(i,t){i.uniform1uiv(this.addr,t)}function Mx(i,t){i.uniform2uiv(this.addr,t)}function Sx(i,t){i.uniform3uiv(this.addr,t)}function Ex(i,t){i.uniform4uiv(this.addr,t)}function wx(i,t,e){const n=this.cache,a=t.length,s=qo(e,a);$e(n,s)||(i.uniform1iv(this.addr,s),Ve(n,s));for(let o=0;o!==a;++o)e.setTexture2D(t[o]||Zh,s[o])}function Tx(i,t,e){const n=this.cache,a=t.length,s=qo(e,a);$e(n,s)||(i.uniform1iv(this.addr,s),Ve(n,s));for(let o=0;o!==a;++o)e.setTexture3D(t[o]||Jh,s[o])}function Ax(i,t,e){const n=this.cache,a=t.length,s=qo(e,a);$e(n,s)||(i.uniform1iv(this.addr,s),Ve(n,s));for(let o=0;o!==a;++o)e.setTextureCube(t[o]||Qh,s[o])}function Cx(i,t,e){const n=this.cache,a=t.length,s=qo(e,a);$e(n,s)||(i.uniform1iv(this.addr,s),Ve(n,s));for(let o=0;o!==a;++o)e.setTexture2DArray(t[o]||Kh,s[o])}function Rx(i){switch(i){case 5126:return dx;case 35664:return ux;case 35665:return hx;case 35666:return fx;case 35674:return px;case 35675:return mx;case 35676:return gx;case 5124:case 35670:return vx;case 35667:case 35671:return _x;case 35668:case 35672:return xx;case 35669:case 35673:return bx;case 5125:return yx;case 36294:return Mx;case 36295:return Sx;case 36296:return Ex;case 35678:case 36198:case 36298:case 36306:case 35682:return wx;case 35679:case 36299:case 36307:return Tx;case 35680:case 36300:case 36308:case 36293:return Ax;case 36289:case 36303:case 36311:case 36292:return Cx}}class Px{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=cx(e.type)}}class Lx{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Rx(e.type)}}class Dx{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const a=this.seq;for(let s=0,o=a.length;s!==o;++s){const r=a[s];r.setValue(t,e[r.id],n)}}}const Tr=/(\w+)(\])?(\[|\.)?/g;function Bd(i,t){i.seq.push(t),i.map[t.id]=t}function Ix(i,t,e){const n=i.name,a=n.length;for(Tr.lastIndex=0;;){const s=Tr.exec(n),o=Tr.lastIndex;let r=s[1];const c=s[2]==="]",l=s[3];if(c&&(r=r|0),l===void 0||l==="["&&o+2===a){Bd(e,l===void 0?new Px(r,i,t):new Lx(r,i,t));break}else{let f=e.map[r];f===void 0&&(f=new Dx(r),Bd(e,f)),e=f}}}class To{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const s=t.getActiveUniform(e,a),o=t.getUniformLocation(e,s.name);Ix(s,o,this)}}setValue(t,e,n,a){const s=this.map[e];s!==void 0&&s.setValue(t,n,a)}setOptional(t,e,n){const a=e[n];a!==void 0&&this.setValue(t,n,a)}static upload(t,e,n,a){for(let s=0,o=e.length;s!==o;++s){const r=e[s],c=n[r.id];c.needsUpdate!==!1&&r.setValue(t,c.value,a)}}static seqWithValue(t,e){const n=[];for(let a=0,s=t.length;a!==s;++a){const o=t[a];o.id in e&&n.push(o)}return n}}function Hd(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Ux=37297;let Nx=0;function Ox(i,t){const e=i.split(`
`),n=[],a=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=a;o<s;o++){const r=o+1;n.push(`${r===t?">":" "} ${r}: ${e[o]}`)}return n.join(`
`)}const $d=new ie;function Fx(i){ce._getMatrix($d,ce.workingColorSpace,i);const t=`mat3( ${$d.elements.map(e=>e.toFixed(4))} )`;switch(ce.getTransfer(i)){case Go:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Vd(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),a=i.getShaderInfoLog(t).trim();if(n&&a==="")return"";const s=/ERROR: 0:(\d+)/.exec(a);if(s){const o=parseInt(s[1]);return e.toUpperCase()+`

`+a+`

`+Ox(i.getShaderSource(t),o)}else return a}function zx(i,t){const e=Fx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function kx(i,t){let e;switch(t){case Hm:e="Linear";break;case $m:e="Reinhard";break;case Vm:e="Cineon";break;case Gm:e="ACESFilmic";break;case Xm:e="AgX";break;case qm:e="Neutral";break;case Wm:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Js=new N;function Bx(){ce.getLuminanceCoefficients(Js);const i=Js.x.toFixed(4),t=Js.y.toFixed(4),e=Js.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Hx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ds).join(`
`)}function $x(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Vx(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let a=0;a<n;a++){const s=i.getActiveAttrib(t,a),o=s.name;let r=1;s.type===i.FLOAT_MAT2&&(r=2),s.type===i.FLOAT_MAT3&&(r=3),s.type===i.FLOAT_MAT4&&(r=4),e[o]={type:s.type,location:i.getAttribLocation(t,o),locationSize:r}}return e}function ds(i){return i!==""}function Gd(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Wd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Gx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hl(i){return i.replace(Gx,Xx)}const Wx=new Map;function Xx(i,t){let e=se[t];if(e===void 0){const n=Wx.get(t);if(n!==void 0)e=se[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Hl(e)}const qx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xd(i){return i.replace(qx,jx)}function jx(i,t,e,n){let a="";for(let s=parseInt(t);s<parseInt(e);s++)a+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return a}function qd(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Yx(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===wh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===bm?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Qn&&(t="SHADOWMAP_TYPE_VSM"),t}function Zx(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ba:case Ha:t="ENVMAP_TYPE_CUBE";break;case $o:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Kx(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ha:t="ENVMAP_MODE_REFRACTION";break}return t}function Jx(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ho:t="ENVMAP_BLENDING_MULTIPLY";break;case km:t="ENVMAP_BLENDING_MIX";break;case Bm:t="ENVMAP_BLENDING_ADD";break}return t}function Qx(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function tb(i,t,e,n){const a=i.getContext(),s=e.defines;let o=e.vertexShader,r=e.fragmentShader;const c=Yx(e),l=Zx(e),d=Kx(e),f=Jx(e),u=Qx(e),h=Hx(e),p=$x(s),v=a.createProgram();let g,m,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ds).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ds).join(`
`),m.length>0&&(m+=`
`)):(g=[qd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ds).join(`
`),m=[qd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+d:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==wi?"#define TONE_MAPPING":"",e.toneMapping!==wi?se.tonemapping_pars_fragment:"",e.toneMapping!==wi?kx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,zx("linearToOutputTexel",e.outputColorSpace),Bx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ds).join(`
`)),o=Hl(o),o=Gd(o,e),o=Wd(o,e),r=Hl(r),r=Gd(r,e),r=Wd(r,e),o=Xd(o),r=Xd(r),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===sd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===sd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const _=x+g+o,b=x+m+r,A=Hd(a,a.VERTEX_SHADER,_),T=Hd(a,a.FRAGMENT_SHADER,b);a.attachShader(v,A),a.attachShader(v,T),e.index0AttributeName!==void 0?a.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&a.bindAttribLocation(v,0,"position"),a.linkProgram(v);function C(R){if(i.debug.checkShaderErrors){const F=a.getProgramInfoLog(v).trim(),O=a.getShaderInfoLog(A).trim(),z=a.getShaderInfoLog(T).trim();let G=!0,U=!0;if(a.getProgramParameter(v,a.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(a,v,A,T);else{const $=Vd(a,A,"vertex"),X=Vd(a,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(v,a.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+F+`
`+$+`
`+X)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(O===""||z==="")&&(U=!1);U&&(R.diagnostics={runnable:G,programLog:F,vertexShader:{log:O,prefix:g},fragmentShader:{log:z,prefix:m}})}a.deleteShader(A),a.deleteShader(T),I=new To(a,v),M=Vx(a,v)}let I;this.getUniforms=function(){return I===void 0&&C(this),I};let M;this.getAttributes=function(){return M===void 0&&C(this),M};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=a.getProgramParameter(v,Ux)),y},this.destroy=function(){n.releaseStatesOfProgram(this),a.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Nx++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=A,this.fragmentShader=T,this}let eb=0;class nb{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,a=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(a)===!1&&(o.add(a),a.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new ib(t),e.set(t,n)),n}}class ib{constructor(t){this.id=eb++,this.code=t,this.usedTimes=0}}function ab(i,t,e,n,a,s,o){const r=new Ec,c=new nb,l=new Set,d=[],f=a.logarithmicDepthBuffer,u=a.vertexTextures;let h=a.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return l.add(M),M===0?"uv":`uv${M}`}function g(M,y,R,F,O){const z=F.fog,G=O.geometry,U=M.isMeshStandardMaterial?F.environment:null,$=(M.isMeshStandardMaterial?e:t).get(M.envMap||U),X=$&&$.mapping===$o?$.image.height:null,Z=p[M.type];M.precision!==null&&(h=a.getMaxPrecision(M.precision),h!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",h,"instead."));const at=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,pt=at!==void 0?at.length:0;let It=0;G.morphAttributes.position!==void 0&&(It=1),G.morphAttributes.normal!==void 0&&(It=2),G.morphAttributes.color!==void 0&&(It=3);let Xt,Q,et,yt;if(Z){const E=$n[Z];Xt=E.vertexShader,Q=E.fragmentShader}else Xt=M.vertexShader,Q=M.fragmentShader,c.update(M),et=c.getVertexShaderID(M),yt=c.getFragmentShaderID(M);const gt=i.getRenderTarget(),$t=i.state.buffers.depth.getReversed(),jt=O.isInstancedMesh===!0,Gt=O.isBatchedMesh===!0,re=!!M.map,it=!!M.matcap,ut=!!$,P=!!M.aoMap,mt=!!M.lightMap,ot=!!M.bumpMap,bt=!!M.normalMap,vt=!!M.displacementMap,zt=!!M.emissiveMap,wt=!!M.metalnessMap,D=!!M.roughnessMap,S=M.anisotropy>0,j=M.clearcoat>0,tt=M.dispersion>0,lt=M.iridescence>0,nt=M.sheen>0,Ot=M.transmission>0,Tt=S&&!!M.anisotropyMap,Dt=j&&!!M.clearcoatMap,oe=j&&!!M.clearcoatNormalMap,ft=j&&!!M.clearcoatRoughnessMap,Lt=lt&&!!M.iridescenceMap,Wt=lt&&!!M.iridescenceThicknessMap,Zt=nt&&!!M.sheenColorMap,Nt=nt&&!!M.sheenRoughnessMap,le=!!M.specularMap,te=!!M.specularColorMap,xe=!!M.specularIntensityMap,V=Ot&&!!M.transmissionMap,Et=Ot&&!!M.thicknessMap,J=!!M.gradientMap,st=!!M.alphaMap,Ct=M.alphaTest>0,Rt=!!M.alphaHash,Jt=!!M.extensions;let Se=wi;M.toneMapped&&(gt===null||gt.isXRRenderTarget===!0)&&(Se=i.toneMapping);const Be={shaderID:Z,shaderType:M.type,shaderName:M.name,vertexShader:Xt,fragmentShader:Q,defines:M.defines,customVertexShaderID:et,customFragmentShaderID:yt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:h,batching:Gt,batchingColor:Gt&&O._colorsTexture!==null,instancing:jt,instancingColor:jt&&O.instanceColor!==null,instancingMorph:jt&&O.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:gt===null?i.outputColorSpace:gt.isXRRenderTarget===!0?gt.texture.colorSpace:Xa,alphaToCoverage:!!M.alphaToCoverage,map:re,matcap:it,envMap:ut,envMapMode:ut&&$.mapping,envMapCubeUVHeight:X,aoMap:P,lightMap:mt,bumpMap:ot,normalMap:bt,displacementMap:u&&vt,emissiveMap:zt,normalMapObjectSpace:bt&&M.normalMapType===Km,normalMapTangentSpace:bt&&M.normalMapType===Vo,metalnessMap:wt,roughnessMap:D,anisotropy:S,anisotropyMap:Tt,clearcoat:j,clearcoatMap:Dt,clearcoatNormalMap:oe,clearcoatRoughnessMap:ft,dispersion:tt,iridescence:lt,iridescenceMap:Lt,iridescenceThicknessMap:Wt,sheen:nt,sheenColorMap:Zt,sheenRoughnessMap:Nt,specularMap:le,specularColorMap:te,specularIntensityMap:xe,transmission:Ot,transmissionMap:V,thicknessMap:Et,gradientMap:J,opaque:M.transparent===!1&&M.blending===Da&&M.alphaToCoverage===!1,alphaMap:st,alphaTest:Ct,alphaHash:Rt,combine:M.combine,mapUv:re&&v(M.map.channel),aoMapUv:P&&v(M.aoMap.channel),lightMapUv:mt&&v(M.lightMap.channel),bumpMapUv:ot&&v(M.bumpMap.channel),normalMapUv:bt&&v(M.normalMap.channel),displacementMapUv:vt&&v(M.displacementMap.channel),emissiveMapUv:zt&&v(M.emissiveMap.channel),metalnessMapUv:wt&&v(M.metalnessMap.channel),roughnessMapUv:D&&v(M.roughnessMap.channel),anisotropyMapUv:Tt&&v(M.anisotropyMap.channel),clearcoatMapUv:Dt&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:oe&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ft&&v(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Lt&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:Wt&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:Zt&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:Nt&&v(M.sheenRoughnessMap.channel),specularMapUv:le&&v(M.specularMap.channel),specularColorMapUv:te&&v(M.specularColorMap.channel),specularIntensityMapUv:xe&&v(M.specularIntensityMap.channel),transmissionMapUv:V&&v(M.transmissionMap.channel),thicknessMapUv:Et&&v(M.thicknessMap.channel),alphaMapUv:st&&v(M.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(bt||S),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!G.attributes.uv&&(re||st),fog:!!z,useFog:M.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:$t,skinning:O.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:pt,morphTextureStride:It,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Se,decodeVideoTexture:re&&M.map.isVideoTexture===!0&&ce.getTransfer(M.map.colorSpace)===ye,decodeVideoTextureEmissive:zt&&M.emissiveMap.isVideoTexture===!0&&ce.getTransfer(M.emissiveMap.colorSpace)===ye,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===gn,flipSided:M.side===un,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Jt&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Jt&&M.extensions.multiDraw===!0||Gt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Be.vertexUv1s=l.has(1),Be.vertexUv2s=l.has(2),Be.vertexUv3s=l.has(3),l.clear(),Be}function m(M){const y=[];if(M.shaderID?y.push(M.shaderID):(y.push(M.customVertexShaderID),y.push(M.customFragmentShaderID)),M.defines!==void 0)for(const R in M.defines)y.push(R),y.push(M.defines[R]);return M.isRawShaderMaterial===!1&&(x(y,M),_(y,M),y.push(i.outputColorSpace)),y.push(M.customProgramCacheKey),y.join()}function x(M,y){M.push(y.precision),M.push(y.outputColorSpace),M.push(y.envMapMode),M.push(y.envMapCubeUVHeight),M.push(y.mapUv),M.push(y.alphaMapUv),M.push(y.lightMapUv),M.push(y.aoMapUv),M.push(y.bumpMapUv),M.push(y.normalMapUv),M.push(y.displacementMapUv),M.push(y.emissiveMapUv),M.push(y.metalnessMapUv),M.push(y.roughnessMapUv),M.push(y.anisotropyMapUv),M.push(y.clearcoatMapUv),M.push(y.clearcoatNormalMapUv),M.push(y.clearcoatRoughnessMapUv),M.push(y.iridescenceMapUv),M.push(y.iridescenceThicknessMapUv),M.push(y.sheenColorMapUv),M.push(y.sheenRoughnessMapUv),M.push(y.specularMapUv),M.push(y.specularColorMapUv),M.push(y.specularIntensityMapUv),M.push(y.transmissionMapUv),M.push(y.thicknessMapUv),M.push(y.combine),M.push(y.fogExp2),M.push(y.sizeAttenuation),M.push(y.morphTargetsCount),M.push(y.morphAttributeCount),M.push(y.numDirLights),M.push(y.numPointLights),M.push(y.numSpotLights),M.push(y.numSpotLightMaps),M.push(y.numHemiLights),M.push(y.numRectAreaLights),M.push(y.numDirLightShadows),M.push(y.numPointLightShadows),M.push(y.numSpotLightShadows),M.push(y.numSpotLightShadowsWithMaps),M.push(y.numLightProbes),M.push(y.shadowMapType),M.push(y.toneMapping),M.push(y.numClippingPlanes),M.push(y.numClipIntersection),M.push(y.depthPacking)}function _(M,y){r.disableAll(),y.supportsVertexTextures&&r.enable(0),y.instancing&&r.enable(1),y.instancingColor&&r.enable(2),y.instancingMorph&&r.enable(3),y.matcap&&r.enable(4),y.envMap&&r.enable(5),y.normalMapObjectSpace&&r.enable(6),y.normalMapTangentSpace&&r.enable(7),y.clearcoat&&r.enable(8),y.iridescence&&r.enable(9),y.alphaTest&&r.enable(10),y.vertexColors&&r.enable(11),y.vertexAlphas&&r.enable(12),y.vertexUv1s&&r.enable(13),y.vertexUv2s&&r.enable(14),y.vertexUv3s&&r.enable(15),y.vertexTangents&&r.enable(16),y.anisotropy&&r.enable(17),y.alphaHash&&r.enable(18),y.batching&&r.enable(19),y.dispersion&&r.enable(20),y.batchingColor&&r.enable(21),M.push(r.mask),r.disableAll(),y.fog&&r.enable(0),y.useFog&&r.enable(1),y.flatShading&&r.enable(2),y.logarithmicDepthBuffer&&r.enable(3),y.reverseDepthBuffer&&r.enable(4),y.skinning&&r.enable(5),y.morphTargets&&r.enable(6),y.morphNormals&&r.enable(7),y.morphColors&&r.enable(8),y.premultipliedAlpha&&r.enable(9),y.shadowMapEnabled&&r.enable(10),y.doubleSided&&r.enable(11),y.flipSided&&r.enable(12),y.useDepthPacking&&r.enable(13),y.dithering&&r.enable(14),y.transmission&&r.enable(15),y.sheen&&r.enable(16),y.opaque&&r.enable(17),y.pointsUvs&&r.enable(18),y.decodeVideoTexture&&r.enable(19),y.decodeVideoTextureEmissive&&r.enable(20),y.alphaToCoverage&&r.enable(21),M.push(r.mask)}function b(M){const y=p[M.type];let R;if(y){const F=$n[y];R=Hg.clone(F.uniforms)}else R=M.uniforms;return R}function A(M,y){let R;for(let F=0,O=d.length;F<O;F++){const z=d[F];if(z.cacheKey===y){R=z,++R.usedTimes;break}}return R===void 0&&(R=new tb(i,y,M,s),d.push(R)),R}function T(M){if(--M.usedTimes===0){const y=d.indexOf(M);d[y]=d[d.length-1],d.pop(),M.destroy()}}function C(M){c.remove(M)}function I(){c.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:b,acquireProgram:A,releaseProgram:T,releaseShaderCache:C,programs:d,dispose:I}}function sb(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let r=i.get(o);return r===void 0&&(r={},i.set(o,r)),r}function n(o){i.delete(o)}function a(o,r,c){i.get(o)[r]=c}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:a,dispose:s}}function ob(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function jd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Yd(){const i=[];let t=0;const e=[],n=[],a=[];function s(){t=0,e.length=0,n.length=0,a.length=0}function o(f,u,h,p,v,g){let m=i[t];return m===void 0?(m={id:f.id,object:f,geometry:u,material:h,groupOrder:p,renderOrder:f.renderOrder,z:v,group:g},i[t]=m):(m.id=f.id,m.object=f,m.geometry=u,m.material=h,m.groupOrder=p,m.renderOrder=f.renderOrder,m.z=v,m.group=g),t++,m}function r(f,u,h,p,v,g){const m=o(f,u,h,p,v,g);h.transmission>0?n.push(m):h.transparent===!0?a.push(m):e.push(m)}function c(f,u,h,p,v,g){const m=o(f,u,h,p,v,g);h.transmission>0?n.unshift(m):h.transparent===!0?a.unshift(m):e.unshift(m)}function l(f,u){e.length>1&&e.sort(f||ob),n.length>1&&n.sort(u||jd),a.length>1&&a.sort(u||jd)}function d(){for(let f=t,u=i.length;f<u;f++){const h=i[f];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:e,transmissive:n,transparent:a,init:s,push:r,unshift:c,finish:d,sort:l}}function rb(){let i=new WeakMap;function t(n,a){const s=i.get(n);let o;return s===void 0?(o=new Yd,i.set(n,[o])):a>=s.length?(o=new Yd,s.push(o)):o=s[a],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function lb(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new ae};break;case"SpotLight":e={position:new N,direction:new N,color:new ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new ae,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new ae,groundColor:new ae};break;case"RectAreaLight":e={color:new ae,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function cb(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let db=0;function ub(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function hb(i){const t=new lb,e=cb(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new N);const a=new N,s=new _e,o=new _e;function r(l){let d=0,f=0,u=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let h=0,p=0,v=0,g=0,m=0,x=0,_=0,b=0,A=0,T=0,C=0;l.sort(ub);for(let M=0,y=l.length;M<y;M++){const R=l[M],F=R.color,O=R.intensity,z=R.distance,G=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)d+=F.r*O,f+=F.g*O,u+=F.b*O;else if(R.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(R.sh.coefficients[U],O);C++}else if(R.isDirectionalLight){const U=t.get(R);if(U.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const $=R.shadow,X=e.get(R);X.shadowIntensity=$.intensity,X.shadowBias=$.bias,X.shadowNormalBias=$.normalBias,X.shadowRadius=$.radius,X.shadowMapSize=$.mapSize,n.directionalShadow[h]=X,n.directionalShadowMap[h]=G,n.directionalShadowMatrix[h]=R.shadow.matrix,x++}n.directional[h]=U,h++}else if(R.isSpotLight){const U=t.get(R);U.position.setFromMatrixPosition(R.matrixWorld),U.color.copy(F).multiplyScalar(O),U.distance=z,U.coneCos=Math.cos(R.angle),U.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),U.decay=R.decay,n.spot[v]=U;const $=R.shadow;if(R.map&&(n.spotLightMap[A]=R.map,A++,$.updateMatrices(R),R.castShadow&&T++),n.spotLightMatrix[v]=$.matrix,R.castShadow){const X=e.get(R);X.shadowIntensity=$.intensity,X.shadowBias=$.bias,X.shadowNormalBias=$.normalBias,X.shadowRadius=$.radius,X.shadowMapSize=$.mapSize,n.spotShadow[v]=X,n.spotShadowMap[v]=G,b++}v++}else if(R.isRectAreaLight){const U=t.get(R);U.color.copy(F).multiplyScalar(O),U.halfWidth.set(R.width*.5,0,0),U.halfHeight.set(0,R.height*.5,0),n.rectArea[g]=U,g++}else if(R.isPointLight){const U=t.get(R);if(U.color.copy(R.color).multiplyScalar(R.intensity),U.distance=R.distance,U.decay=R.decay,R.castShadow){const $=R.shadow,X=e.get(R);X.shadowIntensity=$.intensity,X.shadowBias=$.bias,X.shadowNormalBias=$.normalBias,X.shadowRadius=$.radius,X.shadowMapSize=$.mapSize,X.shadowCameraNear=$.camera.near,X.shadowCameraFar=$.camera.far,n.pointShadow[p]=X,n.pointShadowMap[p]=G,n.pointShadowMatrix[p]=R.shadow.matrix,_++}n.point[p]=U,p++}else if(R.isHemisphereLight){const U=t.get(R);U.skyColor.copy(R.color).multiplyScalar(O),U.groundColor.copy(R.groundColor).multiplyScalar(O),n.hemi[m]=U,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=At.LTC_FLOAT_1,n.rectAreaLTC2=At.LTC_FLOAT_2):(n.rectAreaLTC1=At.LTC_HALF_1,n.rectAreaLTC2=At.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=f,n.ambient[2]=u;const I=n.hash;(I.directionalLength!==h||I.pointLength!==p||I.spotLength!==v||I.rectAreaLength!==g||I.hemiLength!==m||I.numDirectionalShadows!==x||I.numPointShadows!==_||I.numSpotShadows!==b||I.numSpotMaps!==A||I.numLightProbes!==C)&&(n.directional.length=h,n.spot.length=v,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=b+A-T,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=C,I.directionalLength=h,I.pointLength=p,I.spotLength=v,I.rectAreaLength=g,I.hemiLength=m,I.numDirectionalShadows=x,I.numPointShadows=_,I.numSpotShadows=b,I.numSpotMaps=A,I.numLightProbes=C,n.version=db++)}function c(l,d){let f=0,u=0,h=0,p=0,v=0;const g=d.matrixWorldInverse;for(let m=0,x=l.length;m<x;m++){const _=l[m];if(_.isDirectionalLight){const b=n.directional[f];b.direction.setFromMatrixPosition(_.matrixWorld),a.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(a),b.direction.transformDirection(g),f++}else if(_.isSpotLight){const b=n.spot[h];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(_.matrixWorld),a.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(a),b.direction.transformDirection(g),h++}else if(_.isRectAreaLight){const b=n.rectArea[p];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(g),o.identity(),s.copy(_.matrixWorld),s.premultiply(g),o.extractRotation(s),b.halfWidth.set(_.width*.5,0,0),b.halfHeight.set(0,_.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),p++}else if(_.isPointLight){const b=n.point[u];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(g),u++}else if(_.isHemisphereLight){const b=n.hemi[v];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(g),v++}}}return{setup:r,setupView:c,state:n}}function Zd(i){const t=new hb(i),e=[],n=[];function a(d){l.camera=d,e.length=0,n.length=0}function s(d){e.push(d)}function o(d){n.push(d)}function r(){t.setup(e)}function c(d){t.setupView(e,d)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:a,state:l,setupLights:r,setupLightsView:c,pushLight:s,pushShadow:o}}function fb(i){let t=new WeakMap;function e(a,s=0){const o=t.get(a);let r;return o===void 0?(r=new Zd(i),t.set(a,[r])):s>=o.length?(r=new Zd(i),o.push(r)):r=o[s],r}function n(){t=new WeakMap}return{get:e,dispose:n}}class pb extends ui{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Ym,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class mb extends ui{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const gb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vb=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function _b(i,t,e){let n=new wc;const a=new dt,s=new dt,o=new Ne,r=new pb({depthPacking:Zm}),c=new mb,l={},d=e.maxTextureSize,f={[ci]:un,[un]:ci,[gn]:gn},u=new Ci({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:gb,fragmentShader:vb}),h=u.clone();h.defines.HORIZONTAL_PASS=1;const p=new Ue;p.setAttribute("position",new hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Mt(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wh;let m=this.type;this.render=function(T,C,I){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;const M=i.getRenderTarget(),y=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),F=i.state;F.setBlending(Ei),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const O=m!==Qn&&this.type===Qn,z=m===Qn&&this.type!==Qn;for(let G=0,U=T.length;G<U;G++){const $=T[G],X=$.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;a.copy(X.mapSize);const Z=X.getFrameExtents();if(a.multiply(Z),s.copy(X.mapSize),(a.x>d||a.y>d)&&(a.x>d&&(s.x=Math.floor(d/Z.x),a.x=s.x*Z.x,X.mapSize.x=s.x),a.y>d&&(s.y=Math.floor(d/Z.y),a.y=s.y*Z.y,X.mapSize.y=s.y)),X.map===null||O===!0||z===!0){const pt=this.type!==Qn?{minFilter:Fn,magFilter:Fn}:{};X.map!==null&&X.map.dispose(),X.map=new Ki(a.x,a.y,pt),X.map.texture.name=$.name+".shadowMap",X.camera.updateProjectionMatrix()}i.setRenderTarget(X.map),i.clear();const at=X.getViewportCount();for(let pt=0;pt<at;pt++){const It=X.getViewport(pt);o.set(s.x*It.x,s.y*It.y,s.x*It.z,s.y*It.w),F.viewport(o),X.updateMatrices($,pt),n=X.getFrustum(),b(C,I,X.camera,$,this.type)}X.isPointLightShadow!==!0&&this.type===Qn&&x(X,I),X.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(M,y,R)};function x(T,C){const I=t.update(v);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,h.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,h.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Ki(a.x,a.y)),u.uniforms.shadow_pass.value=T.map.texture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(C,null,I,u,v,null),h.uniforms.shadow_pass.value=T.mapPass.texture,h.uniforms.resolution.value=T.mapSize,h.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(C,null,I,h,v,null)}function _(T,C,I,M){let y=null;const R=I.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(R!==void 0)y=R;else if(y=I.isPointLight===!0?c:r,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const F=y.uuid,O=C.uuid;let z=l[F];z===void 0&&(z={},l[F]=z);let G=z[O];G===void 0&&(G=y.clone(),z[O]=G,C.addEventListener("dispose",A)),y=G}if(y.visible=C.visible,y.wireframe=C.wireframe,M===Qn?y.side=C.shadowSide!==null?C.shadowSide:C.side:y.side=C.shadowSide!==null?C.shadowSide:f[C.side],y.alphaMap=C.alphaMap,y.alphaTest=C.alphaTest,y.map=C.map,y.clipShadows=C.clipShadows,y.clippingPlanes=C.clippingPlanes,y.clipIntersection=C.clipIntersection,y.displacementMap=C.displacementMap,y.displacementScale=C.displacementScale,y.displacementBias=C.displacementBias,y.wireframeLinewidth=C.wireframeLinewidth,y.linewidth=C.linewidth,I.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const F=i.properties.get(y);F.light=I}return y}function b(T,C,I,M,y){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&y===Qn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,T.matrixWorld);const O=t.update(T),z=T.material;if(Array.isArray(z)){const G=O.groups;for(let U=0,$=G.length;U<$;U++){const X=G[U],Z=z[X.materialIndex];if(Z&&Z.visible){const at=_(T,Z,M,y);T.onBeforeShadow(i,T,C,I,O,at,X),i.renderBufferDirect(I,null,O,at,T,X),T.onAfterShadow(i,T,C,I,O,at,X)}}}else if(z.visible){const G=_(T,z,M,y);T.onBeforeShadow(i,T,C,I,O,G,null),i.renderBufferDirect(I,null,O,G,T,null),T.onAfterShadow(i,T,C,I,O,G,null)}}const F=T.children;for(let O=0,z=F.length;O<z;O++)b(F[O],C,I,M,y)}function A(T){T.target.removeEventListener("dispose",A);for(const I in l){const M=l[I],y=T.target.uuid;y in M&&(M[y].dispose(),delete M[y])}}}const xb={[il]:al,[sl]:ll,[ol]:cl,[ka]:rl,[al]:il,[ll]:sl,[cl]:ol,[rl]:ka};function bb(i,t){function e(){let V=!1;const Et=new Ne;let J=null;const st=new Ne(0,0,0,0);return{setMask:function(Ct){J!==Ct&&!V&&(i.colorMask(Ct,Ct,Ct,Ct),J=Ct)},setLocked:function(Ct){V=Ct},setClear:function(Ct,Rt,Jt,Se,Be){Be===!0&&(Ct*=Se,Rt*=Se,Jt*=Se),Et.set(Ct,Rt,Jt,Se),st.equals(Et)===!1&&(i.clearColor(Ct,Rt,Jt,Se),st.copy(Et))},reset:function(){V=!1,J=null,st.set(-1,0,0,0)}}}function n(){let V=!1,Et=!1,J=null,st=null,Ct=null;return{setReversed:function(Rt){if(Et!==Rt){const Jt=t.get("EXT_clip_control");Et?Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.ZERO_TO_ONE_EXT):Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.NEGATIVE_ONE_TO_ONE_EXT);const Se=Ct;Ct=null,this.setClear(Se)}Et=Rt},getReversed:function(){return Et},setTest:function(Rt){Rt?gt(i.DEPTH_TEST):$t(i.DEPTH_TEST)},setMask:function(Rt){J!==Rt&&!V&&(i.depthMask(Rt),J=Rt)},setFunc:function(Rt){if(Et&&(Rt=xb[Rt]),st!==Rt){switch(Rt){case il:i.depthFunc(i.NEVER);break;case al:i.depthFunc(i.ALWAYS);break;case sl:i.depthFunc(i.LESS);break;case ka:i.depthFunc(i.LEQUAL);break;case ol:i.depthFunc(i.EQUAL);break;case rl:i.depthFunc(i.GEQUAL);break;case ll:i.depthFunc(i.GREATER);break;case cl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}st=Rt}},setLocked:function(Rt){V=Rt},setClear:function(Rt){Ct!==Rt&&(Et&&(Rt=1-Rt),i.clearDepth(Rt),Ct=Rt)},reset:function(){V=!1,J=null,st=null,Ct=null,Et=!1}}}function a(){let V=!1,Et=null,J=null,st=null,Ct=null,Rt=null,Jt=null,Se=null,Be=null;return{setTest:function(E){V||(E?gt(i.STENCIL_TEST):$t(i.STENCIL_TEST))},setMask:function(E){Et!==E&&!V&&(i.stencilMask(E),Et=E)},setFunc:function(E,L,k){(J!==E||st!==L||Ct!==k)&&(i.stencilFunc(E,L,k),J=E,st=L,Ct=k)},setOp:function(E,L,k){(Rt!==E||Jt!==L||Se!==k)&&(i.stencilOp(E,L,k),Rt=E,Jt=L,Se=k)},setLocked:function(E){V=E},setClear:function(E){Be!==E&&(i.clearStencil(E),Be=E)},reset:function(){V=!1,Et=null,J=null,st=null,Ct=null,Rt=null,Jt=null,Se=null,Be=null}}}const s=new e,o=new n,r=new a,c=new WeakMap,l=new WeakMap;let d={},f={},u=new WeakMap,h=[],p=null,v=!1,g=null,m=null,x=null,_=null,b=null,A=null,T=null,C=new ae(0,0,0),I=0,M=!1,y=null,R=null,F=null,O=null,z=null;const G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let U=!1,$=0;const X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(X)[1]),U=$>=1):X.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),U=$>=2);let Z=null,at={};const pt=i.getParameter(i.SCISSOR_BOX),It=i.getParameter(i.VIEWPORT),Xt=new Ne().fromArray(pt),Q=new Ne().fromArray(It);function et(V,Et,J,st){const Ct=new Uint8Array(4),Rt=i.createTexture();i.bindTexture(V,Rt),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Jt=0;Jt<J;Jt++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(Et,0,i.RGBA,1,1,st,0,i.RGBA,i.UNSIGNED_BYTE,Ct):i.texImage2D(Et+Jt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ct);return Rt}const yt={};yt[i.TEXTURE_2D]=et(i.TEXTURE_2D,i.TEXTURE_2D,1),yt[i.TEXTURE_CUBE_MAP]=et(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),yt[i.TEXTURE_2D_ARRAY]=et(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),yt[i.TEXTURE_3D]=et(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),r.setClear(0),gt(i.DEPTH_TEST),o.setFunc(ka),ot(!1),bt(td),gt(i.CULL_FACE),P(Ei);function gt(V){d[V]!==!0&&(i.enable(V),d[V]=!0)}function $t(V){d[V]!==!1&&(i.disable(V),d[V]=!1)}function jt(V,Et){return f[V]!==Et?(i.bindFramebuffer(V,Et),f[V]=Et,V===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=Et),V===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=Et),!0):!1}function Gt(V,Et){let J=h,st=!1;if(V){J=u.get(Et),J===void 0&&(J=[],u.set(Et,J));const Ct=V.textures;if(J.length!==Ct.length||J[0]!==i.COLOR_ATTACHMENT0){for(let Rt=0,Jt=Ct.length;Rt<Jt;Rt++)J[Rt]=i.COLOR_ATTACHMENT0+Rt;J.length=Ct.length,st=!0}}else J[0]!==i.BACK&&(J[0]=i.BACK,st=!0);st&&i.drawBuffers(J)}function re(V){return p!==V?(i.useProgram(V),p=V,!0):!1}const it={[Hi]:i.FUNC_ADD,[Mm]:i.FUNC_SUBTRACT,[Sm]:i.FUNC_REVERSE_SUBTRACT};it[Em]=i.MIN,it[wm]=i.MAX;const ut={[Tm]:i.ZERO,[Am]:i.ONE,[Cm]:i.SRC_COLOR,[el]:i.SRC_ALPHA,[Um]:i.SRC_ALPHA_SATURATE,[Dm]:i.DST_COLOR,[Pm]:i.DST_ALPHA,[Rm]:i.ONE_MINUS_SRC_COLOR,[nl]:i.ONE_MINUS_SRC_ALPHA,[Im]:i.ONE_MINUS_DST_COLOR,[Lm]:i.ONE_MINUS_DST_ALPHA,[Nm]:i.CONSTANT_COLOR,[Om]:i.ONE_MINUS_CONSTANT_COLOR,[Fm]:i.CONSTANT_ALPHA,[zm]:i.ONE_MINUS_CONSTANT_ALPHA};function P(V,Et,J,st,Ct,Rt,Jt,Se,Be,E){if(V===Ei){v===!0&&($t(i.BLEND),v=!1);return}if(v===!1&&(gt(i.BLEND),v=!0),V!==ym){if(V!==g||E!==M){if((m!==Hi||b!==Hi)&&(i.blendEquation(i.FUNC_ADD),m=Hi,b=Hi),E)switch(V){case Da:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ed:i.blendFunc(i.ONE,i.ONE);break;case nd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case id:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case Da:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ed:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case nd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case id:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}x=null,_=null,A=null,T=null,C.set(0,0,0),I=0,g=V,M=E}return}Ct=Ct||Et,Rt=Rt||J,Jt=Jt||st,(Et!==m||Ct!==b)&&(i.blendEquationSeparate(it[Et],it[Ct]),m=Et,b=Ct),(J!==x||st!==_||Rt!==A||Jt!==T)&&(i.blendFuncSeparate(ut[J],ut[st],ut[Rt],ut[Jt]),x=J,_=st,A=Rt,T=Jt),(Se.equals(C)===!1||Be!==I)&&(i.blendColor(Se.r,Se.g,Se.b,Be),C.copy(Se),I=Be),g=V,M=!1}function mt(V,Et){V.side===gn?$t(i.CULL_FACE):gt(i.CULL_FACE);let J=V.side===un;Et&&(J=!J),ot(J),V.blending===Da&&V.transparent===!1?P(Ei):P(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),s.setMask(V.colorWrite);const st=V.stencilWrite;r.setTest(st),st&&(r.setMask(V.stencilWriteMask),r.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),r.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),zt(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?gt(i.SAMPLE_ALPHA_TO_COVERAGE):$t(i.SAMPLE_ALPHA_TO_COVERAGE)}function ot(V){y!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),y=V)}function bt(V){V!==_m?(gt(i.CULL_FACE),V!==R&&(V===td?i.cullFace(i.BACK):V===xm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):$t(i.CULL_FACE),R=V}function vt(V){V!==F&&(U&&i.lineWidth(V),F=V)}function zt(V,Et,J){V?(gt(i.POLYGON_OFFSET_FILL),(O!==Et||z!==J)&&(i.polygonOffset(Et,J),O=Et,z=J)):$t(i.POLYGON_OFFSET_FILL)}function wt(V){V?gt(i.SCISSOR_TEST):$t(i.SCISSOR_TEST)}function D(V){V===void 0&&(V=i.TEXTURE0+G-1),Z!==V&&(i.activeTexture(V),Z=V)}function S(V,Et,J){J===void 0&&(Z===null?J=i.TEXTURE0+G-1:J=Z);let st=at[J];st===void 0&&(st={type:void 0,texture:void 0},at[J]=st),(st.type!==V||st.texture!==Et)&&(Z!==J&&(i.activeTexture(J),Z=J),i.bindTexture(V,Et||yt[V]),st.type=V,st.texture=Et)}function j(){const V=at[Z];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function tt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function lt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function nt(){try{i.texSubImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ot(){try{i.texSubImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Tt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Dt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function oe(){try{i.texStorage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ft(){try{i.texStorage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Lt(){try{i.texImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Wt(){try{i.texImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Zt(V){Xt.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),Xt.copy(V))}function Nt(V){Q.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),Q.copy(V))}function le(V,Et){let J=l.get(Et);J===void 0&&(J=new WeakMap,l.set(Et,J));let st=J.get(V);st===void 0&&(st=i.getUniformBlockIndex(Et,V.name),J.set(V,st))}function te(V,Et){const st=l.get(Et).get(V);c.get(Et)!==st&&(i.uniformBlockBinding(Et,st,V.__bindingPointIndex),c.set(Et,st))}function xe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},Z=null,at={},f={},u=new WeakMap,h=[],p=null,v=!1,g=null,m=null,x=null,_=null,b=null,A=null,T=null,C=new ae(0,0,0),I=0,M=!1,y=null,R=null,F=null,O=null,z=null,Xt.set(0,0,i.canvas.width,i.canvas.height),Q.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),r.reset()}return{buffers:{color:s,depth:o,stencil:r},enable:gt,disable:$t,bindFramebuffer:jt,drawBuffers:Gt,useProgram:re,setBlending:P,setMaterial:mt,setFlipSided:ot,setCullFace:bt,setLineWidth:vt,setPolygonOffset:zt,setScissorTest:wt,activeTexture:D,bindTexture:S,unbindTexture:j,compressedTexImage2D:tt,compressedTexImage3D:lt,texImage2D:Lt,texImage3D:Wt,updateUBOMapping:le,uniformBlockBinding:te,texStorage2D:oe,texStorage3D:ft,texSubImage2D:nt,texSubImage3D:Ot,compressedTexSubImage2D:Tt,compressedTexSubImage3D:Dt,scissor:Zt,viewport:Nt,reset:xe}}function Kd(i,t,e,n){const a=yb(n);switch(e){case Ph:return i*t;case Dh:return i*t;case Ih:return i*t*2;case Uh:return i*t/a.components*a.byteLength;case bc:return i*t/a.components*a.byteLength;case Nh:return i*t*2/a.components*a.byteLength;case yc:return i*t*2/a.components*a.byteLength;case Lh:return i*t*3/a.components*a.byteLength;case Un:return i*t*4/a.components*a.byteLength;case Mc:return i*t*4/a.components*a.byteLength;case yo:case Mo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case So:case Eo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ml:case vl:return Math.max(i,16)*Math.max(t,8)/4;case pl:case gl:return Math.max(i,8)*Math.max(t,8)/2;case _l:case xl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case bl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case yl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ml:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Sl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case El:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case wl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Tl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Al:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Cl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Rl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Pl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ll:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Dl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Il:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ul:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case wo:case Nl:case Ol:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Oh:case Fl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case zl:case kl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function yb(i){switch(i){case di:case Ah:return{byteLength:1,components:1};case Ss:case Ch:case Cs:return{byteLength:2,components:1};case _c:case xc:return{byteLength:2,components:4};case Zi:case vc:case ai:return{byteLength:4,components:1};case Rh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Mb(i,t,e,n,a,s,o){const r=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new dt,d=new WeakMap;let f;const u=new WeakMap;let h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(D,S){return h?new OffscreenCanvas(D,S):Io("canvas")}function v(D,S,j){let tt=1;const lt=wt(D);if((lt.width>j||lt.height>j)&&(tt=j/Math.max(lt.width,lt.height)),tt<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const nt=Math.floor(tt*lt.width),Ot=Math.floor(tt*lt.height);f===void 0&&(f=p(nt,Ot));const Tt=S?p(nt,Ot):f;return Tt.width=nt,Tt.height=Ot,Tt.getContext("2d").drawImage(D,0,0,nt,Ot),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+nt+"x"+Ot+")."),Tt}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),D;return D}function g(D){return D.generateMipmaps}function m(D){i.generateMipmap(D)}function x(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(D,S,j,tt,lt=!1){if(D!==null){if(i[D]!==void 0)return i[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let nt=S;if(S===i.RED&&(j===i.FLOAT&&(nt=i.R32F),j===i.HALF_FLOAT&&(nt=i.R16F),j===i.UNSIGNED_BYTE&&(nt=i.R8)),S===i.RED_INTEGER&&(j===i.UNSIGNED_BYTE&&(nt=i.R8UI),j===i.UNSIGNED_SHORT&&(nt=i.R16UI),j===i.UNSIGNED_INT&&(nt=i.R32UI),j===i.BYTE&&(nt=i.R8I),j===i.SHORT&&(nt=i.R16I),j===i.INT&&(nt=i.R32I)),S===i.RG&&(j===i.FLOAT&&(nt=i.RG32F),j===i.HALF_FLOAT&&(nt=i.RG16F),j===i.UNSIGNED_BYTE&&(nt=i.RG8)),S===i.RG_INTEGER&&(j===i.UNSIGNED_BYTE&&(nt=i.RG8UI),j===i.UNSIGNED_SHORT&&(nt=i.RG16UI),j===i.UNSIGNED_INT&&(nt=i.RG32UI),j===i.BYTE&&(nt=i.RG8I),j===i.SHORT&&(nt=i.RG16I),j===i.INT&&(nt=i.RG32I)),S===i.RGB_INTEGER&&(j===i.UNSIGNED_BYTE&&(nt=i.RGB8UI),j===i.UNSIGNED_SHORT&&(nt=i.RGB16UI),j===i.UNSIGNED_INT&&(nt=i.RGB32UI),j===i.BYTE&&(nt=i.RGB8I),j===i.SHORT&&(nt=i.RGB16I),j===i.INT&&(nt=i.RGB32I)),S===i.RGBA_INTEGER&&(j===i.UNSIGNED_BYTE&&(nt=i.RGBA8UI),j===i.UNSIGNED_SHORT&&(nt=i.RGBA16UI),j===i.UNSIGNED_INT&&(nt=i.RGBA32UI),j===i.BYTE&&(nt=i.RGBA8I),j===i.SHORT&&(nt=i.RGBA16I),j===i.INT&&(nt=i.RGBA32I)),S===i.RGB&&j===i.UNSIGNED_INT_5_9_9_9_REV&&(nt=i.RGB9_E5),S===i.RGBA){const Ot=lt?Go:ce.getTransfer(tt);j===i.FLOAT&&(nt=i.RGBA32F),j===i.HALF_FLOAT&&(nt=i.RGBA16F),j===i.UNSIGNED_BYTE&&(nt=Ot===ye?i.SRGB8_ALPHA8:i.RGBA8),j===i.UNSIGNED_SHORT_4_4_4_4&&(nt=i.RGBA4),j===i.UNSIGNED_SHORT_5_5_5_1&&(nt=i.RGB5_A1)}return(nt===i.R16F||nt===i.R32F||nt===i.RG16F||nt===i.RG32F||nt===i.RGBA16F||nt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function b(D,S){let j;return D?S===null||S===Zi||S===$a?j=i.DEPTH24_STENCIL8:S===ai?j=i.DEPTH32F_STENCIL8:S===Ss&&(j=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Zi||S===$a?j=i.DEPTH_COMPONENT24:S===ai?j=i.DEPTH_COMPONENT32F:S===Ss&&(j=i.DEPTH_COMPONENT16),j}function A(D,S){return g(D)===!0||D.isFramebufferTexture&&D.minFilter!==Fn&&D.minFilter!==Vn?Math.log2(Math.max(S.width,S.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?S.mipmaps.length:1}function T(D){const S=D.target;S.removeEventListener("dispose",T),I(S),S.isVideoTexture&&d.delete(S)}function C(D){const S=D.target;S.removeEventListener("dispose",C),y(S)}function I(D){const S=n.get(D);if(S.__webglInit===void 0)return;const j=D.source,tt=u.get(j);if(tt){const lt=tt[S.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&M(D),Object.keys(tt).length===0&&u.delete(j)}n.remove(D)}function M(D){const S=n.get(D);i.deleteTexture(S.__webglTexture);const j=D.source,tt=u.get(j);delete tt[S.__cacheKey],o.memory.textures--}function y(D){const S=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(S.__webglFramebuffer[tt]))for(let lt=0;lt<S.__webglFramebuffer[tt].length;lt++)i.deleteFramebuffer(S.__webglFramebuffer[tt][lt]);else i.deleteFramebuffer(S.__webglFramebuffer[tt]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[tt])}else{if(Array.isArray(S.__webglFramebuffer))for(let tt=0;tt<S.__webglFramebuffer.length;tt++)i.deleteFramebuffer(S.__webglFramebuffer[tt]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let tt=0;tt<S.__webglColorRenderbuffer.length;tt++)S.__webglColorRenderbuffer[tt]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[tt]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const j=D.textures;for(let tt=0,lt=j.length;tt<lt;tt++){const nt=n.get(j[tt]);nt.__webglTexture&&(i.deleteTexture(nt.__webglTexture),o.memory.textures--),n.remove(j[tt])}n.remove(D)}let R=0;function F(){R=0}function O(){const D=R;return D>=a.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+a.maxTextures),R+=1,D}function z(D){const S=[];return S.push(D.wrapS),S.push(D.wrapT),S.push(D.wrapR||0),S.push(D.magFilter),S.push(D.minFilter),S.push(D.anisotropy),S.push(D.internalFormat),S.push(D.format),S.push(D.type),S.push(D.generateMipmaps),S.push(D.premultiplyAlpha),S.push(D.flipY),S.push(D.unpackAlignment),S.push(D.colorSpace),S.join()}function G(D,S){const j=n.get(D);if(D.isVideoTexture&&vt(D),D.isRenderTargetTexture===!1&&D.version>0&&j.__version!==D.version){const tt=D.image;if(tt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(j,D,S);return}}e.bindTexture(i.TEXTURE_2D,j.__webglTexture,i.TEXTURE0+S)}function U(D,S){const j=n.get(D);if(D.version>0&&j.__version!==D.version){Q(j,D,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,j.__webglTexture,i.TEXTURE0+S)}function $(D,S){const j=n.get(D);if(D.version>0&&j.__version!==D.version){Q(j,D,S);return}e.bindTexture(i.TEXTURE_3D,j.__webglTexture,i.TEXTURE0+S)}function X(D,S){const j=n.get(D);if(D.version>0&&j.__version!==D.version){et(j,D,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture,i.TEXTURE0+S)}const Z={[hl]:i.REPEAT,[Gi]:i.CLAMP_TO_EDGE,[fl]:i.MIRRORED_REPEAT},at={[Fn]:i.NEAREST,[jm]:i.NEAREST_MIPMAP_NEAREST,[Ds]:i.NEAREST_MIPMAP_LINEAR,[Vn]:i.LINEAR,[tr]:i.LINEAR_MIPMAP_NEAREST,[Wi]:i.LINEAR_MIPMAP_LINEAR},pt={[Jm]:i.NEVER,[ag]:i.ALWAYS,[Qm]:i.LESS,[Fh]:i.LEQUAL,[tg]:i.EQUAL,[ig]:i.GEQUAL,[eg]:i.GREATER,[ng]:i.NOTEQUAL};function It(D,S){if(S.type===ai&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Vn||S.magFilter===tr||S.magFilter===Ds||S.magFilter===Wi||S.minFilter===Vn||S.minFilter===tr||S.minFilter===Ds||S.minFilter===Wi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,Z[S.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,Z[S.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,Z[S.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,at[S.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,at[S.minFilter]),S.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,pt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Fn||S.minFilter!==Ds&&S.minFilter!==Wi||S.type===ai&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const j=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,a.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Xt(D,S){let j=!1;D.__webglInit===void 0&&(D.__webglInit=!0,S.addEventListener("dispose",T));const tt=S.source;let lt=u.get(tt);lt===void 0&&(lt={},u.set(tt,lt));const nt=z(S);if(nt!==D.__cacheKey){lt[nt]===void 0&&(lt[nt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,j=!0),lt[nt].usedTimes++;const Ot=lt[D.__cacheKey];Ot!==void 0&&(lt[D.__cacheKey].usedTimes--,Ot.usedTimes===0&&M(S)),D.__cacheKey=nt,D.__webglTexture=lt[nt].texture}return j}function Q(D,S,j){let tt=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(tt=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(tt=i.TEXTURE_3D);const lt=Xt(D,S),nt=S.source;e.bindTexture(tt,D.__webglTexture,i.TEXTURE0+j);const Ot=n.get(nt);if(nt.version!==Ot.__version||lt===!0){e.activeTexture(i.TEXTURE0+j);const Tt=ce.getPrimaries(ce.workingColorSpace),Dt=S.colorSpace===Si?null:ce.getPrimaries(S.colorSpace),oe=S.colorSpace===Si||Tt===Dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let ft=v(S.image,!1,a.maxTextureSize);ft=zt(S,ft);const Lt=s.convert(S.format,S.colorSpace),Wt=s.convert(S.type);let Zt=_(S.internalFormat,Lt,Wt,S.colorSpace,S.isVideoTexture);It(tt,S);let Nt;const le=S.mipmaps,te=S.isVideoTexture!==!0,xe=Ot.__version===void 0||lt===!0,V=nt.dataReady,Et=A(S,ft);if(S.isDepthTexture)Zt=b(S.format===Va,S.type),xe&&(te?e.texStorage2D(i.TEXTURE_2D,1,Zt,ft.width,ft.height):e.texImage2D(i.TEXTURE_2D,0,Zt,ft.width,ft.height,0,Lt,Wt,null));else if(S.isDataTexture)if(le.length>0){te&&xe&&e.texStorage2D(i.TEXTURE_2D,Et,Zt,le[0].width,le[0].height);for(let J=0,st=le.length;J<st;J++)Nt=le[J],te?V&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,Nt.width,Nt.height,Lt,Wt,Nt.data):e.texImage2D(i.TEXTURE_2D,J,Zt,Nt.width,Nt.height,0,Lt,Wt,Nt.data);S.generateMipmaps=!1}else te?(xe&&e.texStorage2D(i.TEXTURE_2D,Et,Zt,ft.width,ft.height),V&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ft.width,ft.height,Lt,Wt,ft.data)):e.texImage2D(i.TEXTURE_2D,0,Zt,ft.width,ft.height,0,Lt,Wt,ft.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){te&&xe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Et,Zt,le[0].width,le[0].height,ft.depth);for(let J=0,st=le.length;J<st;J++)if(Nt=le[J],S.format!==Un)if(Lt!==null)if(te){if(V)if(S.layerUpdates.size>0){const Ct=Kd(Nt.width,Nt.height,S.format,S.type);for(const Rt of S.layerUpdates){const Jt=Nt.data.subarray(Rt*Ct/Nt.data.BYTES_PER_ELEMENT,(Rt+1)*Ct/Nt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,Rt,Nt.width,Nt.height,1,Lt,Jt)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,Nt.width,Nt.height,ft.depth,Lt,Nt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,J,Zt,Nt.width,Nt.height,ft.depth,0,Nt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else te?V&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,Nt.width,Nt.height,ft.depth,Lt,Wt,Nt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,J,Zt,Nt.width,Nt.height,ft.depth,0,Lt,Wt,Nt.data)}else{te&&xe&&e.texStorage2D(i.TEXTURE_2D,Et,Zt,le[0].width,le[0].height);for(let J=0,st=le.length;J<st;J++)Nt=le[J],S.format!==Un?Lt!==null?te?V&&e.compressedTexSubImage2D(i.TEXTURE_2D,J,0,0,Nt.width,Nt.height,Lt,Nt.data):e.compressedTexImage2D(i.TEXTURE_2D,J,Zt,Nt.width,Nt.height,0,Nt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):te?V&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,Nt.width,Nt.height,Lt,Wt,Nt.data):e.texImage2D(i.TEXTURE_2D,J,Zt,Nt.width,Nt.height,0,Lt,Wt,Nt.data)}else if(S.isDataArrayTexture)if(te){if(xe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Et,Zt,ft.width,ft.height,ft.depth),V)if(S.layerUpdates.size>0){const J=Kd(ft.width,ft.height,S.format,S.type);for(const st of S.layerUpdates){const Ct=ft.data.subarray(st*J/ft.data.BYTES_PER_ELEMENT,(st+1)*J/ft.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,st,ft.width,ft.height,1,Lt,Wt,Ct)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ft.width,ft.height,ft.depth,Lt,Wt,ft.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Zt,ft.width,ft.height,ft.depth,0,Lt,Wt,ft.data);else if(S.isData3DTexture)te?(xe&&e.texStorage3D(i.TEXTURE_3D,Et,Zt,ft.width,ft.height,ft.depth),V&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ft.width,ft.height,ft.depth,Lt,Wt,ft.data)):e.texImage3D(i.TEXTURE_3D,0,Zt,ft.width,ft.height,ft.depth,0,Lt,Wt,ft.data);else if(S.isFramebufferTexture){if(xe)if(te)e.texStorage2D(i.TEXTURE_2D,Et,Zt,ft.width,ft.height);else{let J=ft.width,st=ft.height;for(let Ct=0;Ct<Et;Ct++)e.texImage2D(i.TEXTURE_2D,Ct,Zt,J,st,0,Lt,Wt,null),J>>=1,st>>=1}}else if(le.length>0){if(te&&xe){const J=wt(le[0]);e.texStorage2D(i.TEXTURE_2D,Et,Zt,J.width,J.height)}for(let J=0,st=le.length;J<st;J++)Nt=le[J],te?V&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,Lt,Wt,Nt):e.texImage2D(i.TEXTURE_2D,J,Zt,Lt,Wt,Nt);S.generateMipmaps=!1}else if(te){if(xe){const J=wt(ft);e.texStorage2D(i.TEXTURE_2D,Et,Zt,J.width,J.height)}V&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Lt,Wt,ft)}else e.texImage2D(i.TEXTURE_2D,0,Zt,Lt,Wt,ft);g(S)&&m(tt),Ot.__version=nt.version,S.onUpdate&&S.onUpdate(S)}D.__version=S.version}function et(D,S,j){if(S.image.length!==6)return;const tt=Xt(D,S),lt=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+j);const nt=n.get(lt);if(lt.version!==nt.__version||tt===!0){e.activeTexture(i.TEXTURE0+j);const Ot=ce.getPrimaries(ce.workingColorSpace),Tt=S.colorSpace===Si?null:ce.getPrimaries(S.colorSpace),Dt=S.colorSpace===Si||Ot===Tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt);const oe=S.isCompressedTexture||S.image[0].isCompressedTexture,ft=S.image[0]&&S.image[0].isDataTexture,Lt=[];for(let st=0;st<6;st++)!oe&&!ft?Lt[st]=v(S.image[st],!0,a.maxCubemapSize):Lt[st]=ft?S.image[st].image:S.image[st],Lt[st]=zt(S,Lt[st]);const Wt=Lt[0],Zt=s.convert(S.format,S.colorSpace),Nt=s.convert(S.type),le=_(S.internalFormat,Zt,Nt,S.colorSpace),te=S.isVideoTexture!==!0,xe=nt.__version===void 0||tt===!0,V=lt.dataReady;let Et=A(S,Wt);It(i.TEXTURE_CUBE_MAP,S);let J;if(oe){te&&xe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Et,le,Wt.width,Wt.height);for(let st=0;st<6;st++){J=Lt[st].mipmaps;for(let Ct=0;Ct<J.length;Ct++){const Rt=J[Ct];S.format!==Un?Zt!==null?te?V&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Ct,0,0,Rt.width,Rt.height,Zt,Rt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Ct,le,Rt.width,Rt.height,0,Rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):te?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Ct,0,0,Rt.width,Rt.height,Zt,Nt,Rt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Ct,le,Rt.width,Rt.height,0,Zt,Nt,Rt.data)}}}else{if(J=S.mipmaps,te&&xe){J.length>0&&Et++;const st=wt(Lt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Et,le,st.width,st.height)}for(let st=0;st<6;st++)if(ft){te?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,Lt[st].width,Lt[st].height,Zt,Nt,Lt[st].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,le,Lt[st].width,Lt[st].height,0,Zt,Nt,Lt[st].data);for(let Ct=0;Ct<J.length;Ct++){const Jt=J[Ct].image[st].image;te?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Ct+1,0,0,Jt.width,Jt.height,Zt,Nt,Jt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Ct+1,le,Jt.width,Jt.height,0,Zt,Nt,Jt.data)}}else{te?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,Zt,Nt,Lt[st]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,le,Zt,Nt,Lt[st]);for(let Ct=0;Ct<J.length;Ct++){const Rt=J[Ct];te?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Ct+1,0,0,Zt,Nt,Rt.image[st]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Ct+1,le,Zt,Nt,Rt.image[st])}}}g(S)&&m(i.TEXTURE_CUBE_MAP),nt.__version=lt.version,S.onUpdate&&S.onUpdate(S)}D.__version=S.version}function yt(D,S,j,tt,lt,nt){const Ot=s.convert(j.format,j.colorSpace),Tt=s.convert(j.type),Dt=_(j.internalFormat,Ot,Tt,j.colorSpace),oe=n.get(S),ft=n.get(j);if(ft.__renderTarget=S,!oe.__hasExternalTextures){const Lt=Math.max(1,S.width>>nt),Wt=Math.max(1,S.height>>nt);lt===i.TEXTURE_3D||lt===i.TEXTURE_2D_ARRAY?e.texImage3D(lt,nt,Dt,Lt,Wt,S.depth,0,Ot,Tt,null):e.texImage2D(lt,nt,Dt,Lt,Wt,0,Ot,Tt,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),bt(S)?r.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,tt,lt,ft.__webglTexture,0,ot(S)):(lt===i.TEXTURE_2D||lt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,tt,lt,ft.__webglTexture,nt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function gt(D,S,j){if(i.bindRenderbuffer(i.RENDERBUFFER,D),S.depthBuffer){const tt=S.depthTexture,lt=tt&&tt.isDepthTexture?tt.type:null,nt=b(S.stencilBuffer,lt),Ot=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=ot(S);bt(S)?r.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Tt,nt,S.width,S.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,Tt,nt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,nt,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ot,i.RENDERBUFFER,D)}else{const tt=S.textures;for(let lt=0;lt<tt.length;lt++){const nt=tt[lt],Ot=s.convert(nt.format,nt.colorSpace),Tt=s.convert(nt.type),Dt=_(nt.internalFormat,Ot,Tt,nt.colorSpace),oe=ot(S);j&&bt(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,Dt,S.width,S.height):bt(S)?r.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,oe,Dt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Dt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function $t(D,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const tt=n.get(S.depthTexture);tt.__renderTarget=S,(!tt.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),G(S.depthTexture,0);const lt=tt.__webglTexture,nt=ot(S);if(S.depthTexture.format===Ia)bt(S)?r.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,lt,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,lt,0);else if(S.depthTexture.format===Va)bt(S)?r.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,lt,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,lt,0);else throw new Error("Unknown depthTexture format")}function jt(D){const S=n.get(D),j=D.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==D.depthTexture){const tt=D.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),tt){const lt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,tt.removeEventListener("dispose",lt)};tt.addEventListener("dispose",lt),S.__depthDisposeCallback=lt}S.__boundDepthTexture=tt}if(D.depthTexture&&!S.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");$t(S.__webglFramebuffer,D)}else if(j){S.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[tt]),S.__webglDepthbuffer[tt]===void 0)S.__webglDepthbuffer[tt]=i.createRenderbuffer(),gt(S.__webglDepthbuffer[tt],D,!1);else{const lt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=S.__webglDepthbuffer[tt];i.bindRenderbuffer(i.RENDERBUFFER,nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,nt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),gt(S.__webglDepthbuffer,D,!1);else{const tt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,lt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Gt(D,S,j){const tt=n.get(D);S!==void 0&&yt(tt.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),j!==void 0&&jt(D)}function re(D){const S=D.texture,j=n.get(D),tt=n.get(S);D.addEventListener("dispose",C);const lt=D.textures,nt=D.isWebGLCubeRenderTarget===!0,Ot=lt.length>1;if(Ot||(tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture()),tt.__version=S.version,o.memory.textures++),nt){j.__webglFramebuffer=[];for(let Tt=0;Tt<6;Tt++)if(S.mipmaps&&S.mipmaps.length>0){j.__webglFramebuffer[Tt]=[];for(let Dt=0;Dt<S.mipmaps.length;Dt++)j.__webglFramebuffer[Tt][Dt]=i.createFramebuffer()}else j.__webglFramebuffer[Tt]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){j.__webglFramebuffer=[];for(let Tt=0;Tt<S.mipmaps.length;Tt++)j.__webglFramebuffer[Tt]=i.createFramebuffer()}else j.__webglFramebuffer=i.createFramebuffer();if(Ot)for(let Tt=0,Dt=lt.length;Tt<Dt;Tt++){const oe=n.get(lt[Tt]);oe.__webglTexture===void 0&&(oe.__webglTexture=i.createTexture(),o.memory.textures++)}if(D.samples>0&&bt(D)===!1){j.__webglMultisampledFramebuffer=i.createFramebuffer(),j.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let Tt=0;Tt<lt.length;Tt++){const Dt=lt[Tt];j.__webglColorRenderbuffer[Tt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,j.__webglColorRenderbuffer[Tt]);const oe=s.convert(Dt.format,Dt.colorSpace),ft=s.convert(Dt.type),Lt=_(Dt.internalFormat,oe,ft,Dt.colorSpace,D.isXRRenderTarget===!0),Wt=ot(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,Wt,Lt,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,j.__webglColorRenderbuffer[Tt])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(j.__webglDepthRenderbuffer=i.createRenderbuffer(),gt(j.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(nt){e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture),It(i.TEXTURE_CUBE_MAP,S);for(let Tt=0;Tt<6;Tt++)if(S.mipmaps&&S.mipmaps.length>0)for(let Dt=0;Dt<S.mipmaps.length;Dt++)yt(j.__webglFramebuffer[Tt][Dt],D,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Dt);else yt(j.__webglFramebuffer[Tt],D,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0);g(S)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ot){for(let Tt=0,Dt=lt.length;Tt<Dt;Tt++){const oe=lt[Tt],ft=n.get(oe);e.bindTexture(i.TEXTURE_2D,ft.__webglTexture),It(i.TEXTURE_2D,oe),yt(j.__webglFramebuffer,D,oe,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,0),g(oe)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let Tt=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Tt=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Tt,tt.__webglTexture),It(Tt,S),S.mipmaps&&S.mipmaps.length>0)for(let Dt=0;Dt<S.mipmaps.length;Dt++)yt(j.__webglFramebuffer[Dt],D,S,i.COLOR_ATTACHMENT0,Tt,Dt);else yt(j.__webglFramebuffer,D,S,i.COLOR_ATTACHMENT0,Tt,0);g(S)&&m(Tt),e.unbindTexture()}D.depthBuffer&&jt(D)}function it(D){const S=D.textures;for(let j=0,tt=S.length;j<tt;j++){const lt=S[j];if(g(lt)){const nt=x(D),Ot=n.get(lt).__webglTexture;e.bindTexture(nt,Ot),m(nt),e.unbindTexture()}}}const ut=[],P=[];function mt(D){if(D.samples>0){if(bt(D)===!1){const S=D.textures,j=D.width,tt=D.height;let lt=i.COLOR_BUFFER_BIT;const nt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ot=n.get(D),Tt=S.length>1;if(Tt)for(let Dt=0;Dt<S.length;Dt++)e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer);for(let Dt=0;Dt<S.length;Dt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(lt|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(lt|=i.STENCIL_BUFFER_BIT)),Tt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ot.__webglColorRenderbuffer[Dt]);const oe=n.get(S[Dt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,oe,0)}i.blitFramebuffer(0,0,j,tt,0,0,j,tt,lt,i.NEAREST),c===!0&&(ut.length=0,P.length=0,ut.push(i.COLOR_ATTACHMENT0+Dt),D.depthBuffer&&D.resolveDepthBuffer===!1&&(ut.push(nt),P.push(nt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,P)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ut))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Tt)for(let Dt=0;Dt<S.length;Dt++){e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.RENDERBUFFER,Ot.__webglColorRenderbuffer[Dt]);const oe=n.get(S[Dt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.TEXTURE_2D,oe,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&c){const S=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function ot(D){return Math.min(a.maxSamples,D.samples)}function bt(D){const S=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function vt(D){const S=o.render.frame;d.get(D)!==S&&(d.set(D,S),D.update())}function zt(D,S){const j=D.colorSpace,tt=D.format,lt=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||j!==Xa&&j!==Si&&(ce.getTransfer(j)===ye?(tt!==Un||lt!==di)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),S}function wt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(l.width=D.naturalWidth||D.width,l.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(l.width=D.displayWidth,l.height=D.displayHeight):(l.width=D.width,l.height=D.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=F,this.setTexture2D=G,this.setTexture2DArray=U,this.setTexture3D=$,this.setTextureCube=X,this.rebindTextures=Gt,this.setupRenderTarget=re,this.updateRenderTargetMipmap=it,this.updateMultisampleRenderTarget=mt,this.setupDepthRenderbuffer=jt,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=bt}function Sb(i,t){function e(n,a=Si){let s;const o=ce.getTransfer(a);if(n===di)return i.UNSIGNED_BYTE;if(n===_c)return i.UNSIGNED_SHORT_4_4_4_4;if(n===xc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Rh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ah)return i.BYTE;if(n===Ch)return i.SHORT;if(n===Ss)return i.UNSIGNED_SHORT;if(n===vc)return i.INT;if(n===Zi)return i.UNSIGNED_INT;if(n===ai)return i.FLOAT;if(n===Cs)return i.HALF_FLOAT;if(n===Ph)return i.ALPHA;if(n===Lh)return i.RGB;if(n===Un)return i.RGBA;if(n===Dh)return i.LUMINANCE;if(n===Ih)return i.LUMINANCE_ALPHA;if(n===Ia)return i.DEPTH_COMPONENT;if(n===Va)return i.DEPTH_STENCIL;if(n===Uh)return i.RED;if(n===bc)return i.RED_INTEGER;if(n===Nh)return i.RG;if(n===yc)return i.RG_INTEGER;if(n===Mc)return i.RGBA_INTEGER;if(n===yo||n===Mo||n===So||n===Eo)if(o===ye)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===yo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Mo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===So)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Eo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===yo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Mo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===So)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Eo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===pl||n===ml||n===gl||n===vl)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===pl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ml)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===gl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===vl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===_l||n===xl||n===bl)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===_l||n===xl)return o===ye?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===bl)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===yl||n===Ml||n===Sl||n===El||n===wl||n===Tl||n===Al||n===Cl||n===Rl||n===Pl||n===Ll||n===Dl||n===Il||n===Ul)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===yl)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ml)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Sl)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===El)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===wl)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Tl)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Al)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Cl)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Rl)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Pl)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ll)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Dl)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Il)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ul)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===wo||n===Nl||n===Ol)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===wo)return o===ye?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Nl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ol)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Oh||n===Fl||n===zl||n===kl)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===wo)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Fl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===zl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===kl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===$a?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class Eb extends yn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class On extends Oe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const wb={type:"move"};class Ar{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new On,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new On,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new On,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let a=null,s=null,o=null;const r=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const v of t.hand.values()){const g=e.getJointPose(v,n),m=this._getHandJoint(l,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const d=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=d.position.distanceTo(f.position),h=.02,p=.005;l.inputState.pinching&&u>h+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=h-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));r!==null&&(a=e.getPose(t.targetRaySpace,n),a===null&&s!==null&&(a=s),a!==null&&(r.matrix.fromArray(a.transform.matrix),r.matrix.decompose(r.position,r.rotation,r.scale),r.matrixWorldNeedsUpdate=!0,a.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(a.linearVelocity)):r.hasLinearVelocity=!1,a.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(a.angularVelocity)):r.hasAngularVelocity=!1,this.dispatchEvent(wb)))}return r!==null&&(r.visible=a!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new On;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Tb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ab=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class Cb{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const a=new nn,s=t.properties.get(a);s.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=a}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Ci({vertexShader:Tb,fragmentShader:Ab,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Mt(new oi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Rb extends ta{constructor(t,e){super();const n=this;let a=null,s=1,o=null,r="local-floor",c=1,l=null,d=null,f=null,u=null,h=null,p=null;const v=new Cb,g=e.getContextAttributes();let m=null,x=null;const _=[],b=[],A=new dt;let T=null;const C=new yn;C.viewport=new Ne;const I=new yn;I.viewport=new Ne;const M=[C,I],y=new Eb;let R=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let et=_[Q];return et===void 0&&(et=new Ar,_[Q]=et),et.getTargetRaySpace()},this.getControllerGrip=function(Q){let et=_[Q];return et===void 0&&(et=new Ar,_[Q]=et),et.getGripSpace()},this.getHand=function(Q){let et=_[Q];return et===void 0&&(et=new Ar,_[Q]=et),et.getHandSpace()};function O(Q){const et=b.indexOf(Q.inputSource);if(et===-1)return;const yt=_[et];yt!==void 0&&(yt.update(Q.inputSource,Q.frame,l||o),yt.dispatchEvent({type:Q.type,data:Q.inputSource}))}function z(){a.removeEventListener("select",O),a.removeEventListener("selectstart",O),a.removeEventListener("selectend",O),a.removeEventListener("squeeze",O),a.removeEventListener("squeezestart",O),a.removeEventListener("squeezeend",O),a.removeEventListener("end",z),a.removeEventListener("inputsourceschange",G);for(let Q=0;Q<_.length;Q++){const et=b[Q];et!==null&&(b[Q]=null,_[Q].disconnect(et))}R=null,F=null,v.reset(),t.setRenderTarget(m),h=null,u=null,f=null,a=null,x=null,Xt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){s=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){r=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Q){l=Q},this.getBaseLayer=function(){return u!==null?u:h},this.getBinding=function(){return f},this.getFrame=function(){return p},this.getSession=function(){return a},this.setSession=async function(Q){if(a=Q,a!==null){if(m=t.getRenderTarget(),a.addEventListener("select",O),a.addEventListener("selectstart",O),a.addEventListener("selectend",O),a.addEventListener("squeeze",O),a.addEventListener("squeezestart",O),a.addEventListener("squeezeend",O),a.addEventListener("end",z),a.addEventListener("inputsourceschange",G),g.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(A),a.renderState.layers===void 0){const et={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(a,e,et),a.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),x=new Ki(h.framebufferWidth,h.framebufferHeight,{format:Un,type:di,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let et=null,yt=null,gt=null;g.depth&&(gt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=g.stencil?Va:Ia,yt=g.stencil?$a:Zi);const $t={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:s};f=new XRWebGLBinding(a,e),u=f.createProjectionLayer($t),a.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),x=new Ki(u.textureWidth,u.textureHeight,{format:Un,type:di,depthTexture:new Yh(u.textureWidth,u.textureHeight,yt,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await a.requestReferenceSpace(r),Xt.setContext(a),Xt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function G(Q){for(let et=0;et<Q.removed.length;et++){const yt=Q.removed[et],gt=b.indexOf(yt);gt>=0&&(b[gt]=null,_[gt].disconnect(yt))}for(let et=0;et<Q.added.length;et++){const yt=Q.added[et];let gt=b.indexOf(yt);if(gt===-1){for(let jt=0;jt<_.length;jt++)if(jt>=b.length){b.push(yt),gt=jt;break}else if(b[jt]===null){b[jt]=yt,gt=jt;break}if(gt===-1)break}const $t=_[gt];$t&&$t.connect(yt)}}const U=new N,$=new N;function X(Q,et,yt){U.setFromMatrixPosition(et.matrixWorld),$.setFromMatrixPosition(yt.matrixWorld);const gt=U.distanceTo($),$t=et.projectionMatrix.elements,jt=yt.projectionMatrix.elements,Gt=$t[14]/($t[10]-1),re=$t[14]/($t[10]+1),it=($t[9]+1)/$t[5],ut=($t[9]-1)/$t[5],P=($t[8]-1)/$t[0],mt=(jt[8]+1)/jt[0],ot=Gt*P,bt=Gt*mt,vt=gt/(-P+mt),zt=vt*-P;if(et.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(zt),Q.translateZ(vt),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),$t[10]===-1)Q.projectionMatrix.copy(et.projectionMatrix),Q.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{const wt=Gt+vt,D=re+vt,S=ot-zt,j=bt+(gt-zt),tt=it*re/D*wt,lt=ut*re/D*wt;Q.projectionMatrix.makePerspective(S,j,tt,lt,wt,D),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function Z(Q,et){et===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(et.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(a===null)return;let et=Q.near,yt=Q.far;v.texture!==null&&(v.depthNear>0&&(et=v.depthNear),v.depthFar>0&&(yt=v.depthFar)),y.near=I.near=C.near=et,y.far=I.far=C.far=yt,(R!==y.near||F!==y.far)&&(a.updateRenderState({depthNear:y.near,depthFar:y.far}),R=y.near,F=y.far),C.layers.mask=Q.layers.mask|2,I.layers.mask=Q.layers.mask|4,y.layers.mask=C.layers.mask|I.layers.mask;const gt=Q.parent,$t=y.cameras;Z(y,gt);for(let jt=0;jt<$t.length;jt++)Z($t[jt],gt);$t.length===2?X(y,C,I):y.projectionMatrix.copy(C.projectionMatrix),at(Q,y,gt)};function at(Q,et,yt){yt===null?Q.matrix.copy(et.matrixWorld):(Q.matrix.copy(yt.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(et.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(et.projectionMatrix),Q.projectionMatrixInverse.copy(et.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Es*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(u===null&&h===null))return c},this.setFoveation=function(Q){c=Q,u!==null&&(u.fixedFoveation=Q),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=Q)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(y)};let pt=null;function It(Q,et){if(d=et.getViewerPose(l||o),p=et,d!==null){const yt=d.views;h!==null&&(t.setRenderTargetFramebuffer(x,h.framebuffer),t.setRenderTarget(x));let gt=!1;yt.length!==y.cameras.length&&(y.cameras.length=0,gt=!0);for(let jt=0;jt<yt.length;jt++){const Gt=yt[jt];let re=null;if(h!==null)re=h.getViewport(Gt);else{const ut=f.getViewSubImage(u,Gt);re=ut.viewport,jt===0&&(t.setRenderTargetTextures(x,ut.colorTexture,u.ignoreDepthValues?void 0:ut.depthStencilTexture),t.setRenderTarget(x))}let it=M[jt];it===void 0&&(it=new yn,it.layers.enable(jt),it.viewport=new Ne,M[jt]=it),it.matrix.fromArray(Gt.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(Gt.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(re.x,re.y,re.width,re.height),jt===0&&(y.matrix.copy(it.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),gt===!0&&y.cameras.push(it)}const $t=a.enabledFeatures;if($t&&$t.includes("depth-sensing")){const jt=f.getDepthInformation(yt[0]);jt&&jt.isValid&&jt.texture&&v.init(t,jt,a.renderState)}}for(let yt=0;yt<_.length;yt++){const gt=b[yt],$t=_[yt];gt!==null&&$t!==void 0&&$t.update(gt,et,l||o)}pt&&pt(Q,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),p=null}const Xt=new qh;Xt.setAnimationLoop(It),this.setAnimationLoop=function(Q){pt=Q},this.dispose=function(){}}}const Oi=new an,Pb=new _e;function Lb(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Gh(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function a(g,m,x,_,b){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(g,m):m.isMeshToonMaterial?(s(g,m),f(g,m)):m.isMeshPhongMaterial?(s(g,m),d(g,m)):m.isMeshStandardMaterial?(s(g,m),u(g,m),m.isMeshPhysicalMaterial&&h(g,m,b)):m.isMeshMatcapMaterial?(s(g,m),p(g,m)):m.isMeshDepthMaterial?s(g,m):m.isMeshDistanceMaterial?(s(g,m),v(g,m)):m.isMeshNormalMaterial?s(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&r(g,m)):m.isPointsMaterial?c(g,m,x,_):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===un&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===un&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const x=t.get(m),_=x.envMap,b=x.envMapRotation;_&&(g.envMap.value=_,Oi.copy(b),Oi.x*=-1,Oi.y*=-1,Oi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Oi.y*=-1,Oi.z*=-1),g.envMapRotation.value.setFromMatrix4(Pb.makeRotationFromEuler(Oi)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function r(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,x,_){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*x,g.scale.value=_*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function d(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function h(g,m,x){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===un&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){const x=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:a}}function Db(i,t,e,n){let a={},s={},o=[];const r=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,_){const b=_.program;n.uniformBlockBinding(x,b)}function l(x,_){let b=a[x.id];b===void 0&&(p(x),b=d(x),a[x.id]=b,x.addEventListener("dispose",g));const A=_.program;n.updateUBOMapping(x,A);const T=t.render.frame;s[x.id]!==T&&(u(x),s[x.id]=T)}function d(x){const _=f();x.__bindingPointIndex=_;const b=i.createBuffer(),A=x.__size,T=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,A,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,b),b}function f(){for(let x=0;x<r;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(x){const _=a[x.id],b=x.uniforms,A=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let T=0,C=b.length;T<C;T++){const I=Array.isArray(b[T])?b[T]:[b[T]];for(let M=0,y=I.length;M<y;M++){const R=I[M];if(h(R,T,M,A)===!0){const F=R.__offset,O=Array.isArray(R.value)?R.value:[R.value];let z=0;for(let G=0;G<O.length;G++){const U=O[G],$=v(U);typeof U=="number"||typeof U=="boolean"?(R.__data[0]=U,i.bufferSubData(i.UNIFORM_BUFFER,F+z,R.__data)):U.isMatrix3?(R.__data[0]=U.elements[0],R.__data[1]=U.elements[1],R.__data[2]=U.elements[2],R.__data[3]=0,R.__data[4]=U.elements[3],R.__data[5]=U.elements[4],R.__data[6]=U.elements[5],R.__data[7]=0,R.__data[8]=U.elements[6],R.__data[9]=U.elements[7],R.__data[10]=U.elements[8],R.__data[11]=0):(U.toArray(R.__data,z),z+=$.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(x,_,b,A){const T=x.value,C=_+"_"+b;if(A[C]===void 0)return typeof T=="number"||typeof T=="boolean"?A[C]=T:A[C]=T.clone(),!0;{const I=A[C];if(typeof T=="number"||typeof T=="boolean"){if(I!==T)return A[C]=T,!0}else if(I.equals(T)===!1)return I.copy(T),!0}return!1}function p(x){const _=x.uniforms;let b=0;const A=16;for(let C=0,I=_.length;C<I;C++){const M=Array.isArray(_[C])?_[C]:[_[C]];for(let y=0,R=M.length;y<R;y++){const F=M[y],O=Array.isArray(F.value)?F.value:[F.value];for(let z=0,G=O.length;z<G;z++){const U=O[z],$=v(U),X=b%A,Z=X%$.boundary,at=X+Z;b+=Z,at!==0&&A-at<$.storage&&(b+=A-at),F.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=b,b+=$.storage}}}const T=b%A;return T>0&&(b+=A-T),x.__size=b,x.__cache={},this}function v(x){const _={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=48,_.storage=48):x.isMatrix4?(_.boundary=64,_.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),_}function g(x){const _=x.target;_.removeEventListener("dispose",g);const b=o.indexOf(_.__bindingPointIndex);o.splice(b,1),i.deleteBuffer(a[_.id]),delete a[_.id],delete s[_.id]}function m(){for(const x in a)i.deleteBuffer(a[x]);o=[],a={},s={}}return{bind:c,update:l,dispose:m}}class Ib{constructor(t={}){const{canvas:e=yg(),context:n=null,depth:a=!0,stencil:s=!1,alpha:o=!1,antialias:r=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=n.getContextAttributes().alpha}else h=o;const p=new Uint32Array(4),v=new Int32Array(4);let g=null,m=null;const x=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=en,this.toneMapping=wi,this.toneMappingExposure=1;const b=this;let A=!1,T=0,C=0,I=null,M=-1,y=null;const R=new Ne,F=new Ne;let O=null;const z=new ae(0);let G=0,U=e.width,$=e.height,X=1,Z=null,at=null;const pt=new Ne(0,0,U,$),It=new Ne(0,0,U,$);let Xt=!1;const Q=new wc;let et=!1,yt=!1;const gt=new _e,$t=new _e,jt=new N,Gt=new Ne,re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let it=!1;function ut(){return I===null?X:1}let P=n;function mt(w,H){return e.getContext(w,H)}try{const w={alpha:!0,depth:a,stencil:s,antialias:r,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${gc}`),e.addEventListener("webglcontextlost",st,!1),e.addEventListener("webglcontextrestored",Ct,!1),e.addEventListener("webglcontextcreationerror",Rt,!1),P===null){const H="webgl2";if(P=mt(H,w),P===null)throw mt(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let ot,bt,vt,zt,wt,D,S,j,tt,lt,nt,Ot,Tt,Dt,oe,ft,Lt,Wt,Zt,Nt,le,te,xe,V;function Et(){ot=new z_(P),ot.init(),te=new Sb(P,ot),bt=new D_(P,ot,t,te),vt=new bb(P,ot),bt.reverseDepthBuffer&&u&&vt.buffers.depth.setReversed(!0),zt=new H_(P),wt=new sb,D=new Mb(P,ot,vt,wt,bt,te,zt),S=new U_(b),j=new F_(b),tt=new jg(P),xe=new P_(P,tt),lt=new k_(P,tt,zt,xe),nt=new V_(P,lt,tt,zt),Zt=new $_(P,bt,D),ft=new I_(wt),Ot=new ab(b,S,j,ot,bt,xe,ft),Tt=new Lb(b,wt),Dt=new rb,oe=new fb(ot),Wt=new R_(b,S,j,vt,nt,h,c),Lt=new _b(b,nt,bt),V=new Db(P,zt,bt,vt),Nt=new L_(P,ot,zt),le=new B_(P,ot,zt),zt.programs=Ot.programs,b.capabilities=bt,b.extensions=ot,b.properties=wt,b.renderLists=Dt,b.shadowMap=Lt,b.state=vt,b.info=zt}Et();const J=new Rb(b,P);this.xr=J,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const w=ot.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=ot.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(w){w!==void 0&&(X=w,this.setSize(U,$,!1))},this.getSize=function(w){return w.set(U,$)},this.setSize=function(w,H,Y=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=w,$=H,e.width=Math.floor(w*X),e.height=Math.floor(H*X),Y===!0&&(e.style.width=w+"px",e.style.height=H+"px"),this.setViewport(0,0,w,H)},this.getDrawingBufferSize=function(w){return w.set(U*X,$*X).floor()},this.setDrawingBufferSize=function(w,H,Y){U=w,$=H,X=Y,e.width=Math.floor(w*Y),e.height=Math.floor(H*Y),this.setViewport(0,0,w,H)},this.getCurrentViewport=function(w){return w.copy(R)},this.getViewport=function(w){return w.copy(pt)},this.setViewport=function(w,H,Y,K){w.isVector4?pt.set(w.x,w.y,w.z,w.w):pt.set(w,H,Y,K),vt.viewport(R.copy(pt).multiplyScalar(X).round())},this.getScissor=function(w){return w.copy(It)},this.setScissor=function(w,H,Y,K){w.isVector4?It.set(w.x,w.y,w.z,w.w):It.set(w,H,Y,K),vt.scissor(F.copy(It).multiplyScalar(X).round())},this.getScissorTest=function(){return Xt},this.setScissorTest=function(w){vt.setScissorTest(Xt=w)},this.setOpaqueSort=function(w){Z=w},this.setTransparentSort=function(w){at=w},this.getClearColor=function(w){return w.copy(Wt.getClearColor())},this.setClearColor=function(){Wt.setClearColor.apply(Wt,arguments)},this.getClearAlpha=function(){return Wt.getClearAlpha()},this.setClearAlpha=function(){Wt.setClearAlpha.apply(Wt,arguments)},this.clear=function(w=!0,H=!0,Y=!0){let K=0;if(w){let B=!1;if(I!==null){const xt=I.texture.format;B=xt===Mc||xt===yc||xt===bc}if(B){const xt=I.texture.type,Pt=xt===di||xt===Zi||xt===Ss||xt===$a||xt===_c||xt===xc,kt=Wt.getClearColor(),Bt=Wt.getClearAlpha(),Qt=kt.r,ne=kt.g,Ht=kt.b;Pt?(p[0]=Qt,p[1]=ne,p[2]=Ht,p[3]=Bt,P.clearBufferuiv(P.COLOR,0,p)):(v[0]=Qt,v[1]=ne,v[2]=Ht,v[3]=Bt,P.clearBufferiv(P.COLOR,0,v))}else K|=P.COLOR_BUFFER_BIT}H&&(K|=P.DEPTH_BUFFER_BIT),Y&&(K|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",st,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),Dt.dispose(),oe.dispose(),wt.dispose(),S.dispose(),j.dispose(),nt.dispose(),xe.dispose(),V.dispose(),Ot.dispose(),J.dispose(),J.removeEventListener("sessionstart",W),J.removeEventListener("sessionend",ht),ct.stop()};function st(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Ct(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const w=zt.autoReset,H=Lt.enabled,Y=Lt.autoUpdate,K=Lt.needsUpdate,B=Lt.type;Et(),zt.autoReset=w,Lt.enabled=H,Lt.autoUpdate=Y,Lt.needsUpdate=K,Lt.type=B}function Rt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Jt(w){const H=w.target;H.removeEventListener("dispose",Jt),Se(H)}function Se(w){Be(w),wt.remove(w)}function Be(w){const H=wt.get(w).programs;H!==void 0&&(H.forEach(function(Y){Ot.releaseProgram(Y)}),w.isShaderMaterial&&Ot.releaseShaderCache(w))}this.renderBufferDirect=function(w,H,Y,K,B,xt){H===null&&(H=re);const Pt=B.isMesh&&B.matrixWorld.determinant()<0,kt=on(w,H,Y,K,B);vt.setMaterial(K,Pt);let Bt=Y.index,Qt=1;if(K.wireframe===!0){if(Bt=lt.getWireframeAttribute(Y),Bt===void 0)return;Qt=2}const ne=Y.drawRange,Ht=Y.attributes.position;let de=ne.start*Qt,we=(ne.start+ne.count)*Qt;xt!==null&&(de=Math.max(de,xt.start*Qt),we=Math.min(we,(xt.start+xt.count)*Qt)),Bt!==null?(de=Math.max(de,0),we=Math.min(we,Bt.count)):Ht!=null&&(de=Math.max(de,0),we=Math.min(we,Ht.count));const Ae=we-de;if(Ae<0||Ae===1/0)return;xe.setup(B,K,kt,Y,Bt);let rn,pe=Nt;if(Bt!==null&&(rn=tt.get(Bt),pe=le,pe.setIndex(rn)),B.isMesh)K.wireframe===!0?(vt.setLineWidth(K.wireframeLinewidth*ut()),pe.setMode(P.LINES)):pe.setMode(P.TRIANGLES);else if(B.isLine){let Vt=K.linewidth;Vt===void 0&&(Vt=1),vt.setLineWidth(Vt*ut()),B.isLineSegments?pe.setMode(P.LINES):B.isLineLoop?pe.setMode(P.LINE_LOOP):pe.setMode(P.LINE_STRIP)}else B.isPoints?pe.setMode(P.POINTS):B.isSprite&&pe.setMode(P.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)pe.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(ot.get("WEBGL_multi_draw"))pe.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const Vt=B._multiDrawStarts,Xn=B._multiDrawCounts,me=B._multiDrawCount,Sn=Bt?tt.get(Bt).bytesPerElement:1,ea=wt.get(K).currentProgram.getUniforms();for(let fn=0;fn<me;fn++)ea.setValue(P,"_gl_DrawID",fn),pe.render(Vt[fn]/Sn,Xn[fn])}else if(B.isInstancedMesh)pe.renderInstances(de,Ae,B.count);else if(Y.isInstancedBufferGeometry){const Vt=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Xn=Math.min(Y.instanceCount,Vt);pe.renderInstances(de,Ae,Xn)}else pe.render(de,Ae)};function E(w,H,Y){w.transparent===!0&&w.side===gn&&w.forceSinglePass===!1?(w.side=un,w.needsUpdate=!0,Ze(w,H,Y),w.side=ci,w.needsUpdate=!0,Ze(w,H,Y),w.side=gn):Ze(w,H,Y)}this.compile=function(w,H,Y=null){Y===null&&(Y=w),m=oe.get(Y),m.init(H),_.push(m),Y.traverseVisible(function(B){B.isLight&&B.layers.test(H.layers)&&(m.pushLight(B),B.castShadow&&m.pushShadow(B))}),w!==Y&&w.traverseVisible(function(B){B.isLight&&B.layers.test(H.layers)&&(m.pushLight(B),B.castShadow&&m.pushShadow(B))}),m.setupLights();const K=new Set;return w.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const xt=B.material;if(xt)if(Array.isArray(xt))for(let Pt=0;Pt<xt.length;Pt++){const kt=xt[Pt];E(kt,Y,B),K.add(kt)}else E(xt,Y,B),K.add(xt)}),_.pop(),m=null,K},this.compileAsync=function(w,H,Y=null){const K=this.compile(w,H,Y);return new Promise(B=>{function xt(){if(K.forEach(function(Pt){wt.get(Pt).currentProgram.isReady()&&K.delete(Pt)}),K.size===0){B(w);return}setTimeout(xt,10)}ot.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let L=null;function k(w){L&&L(w)}function W(){ct.stop()}function ht(){ct.start()}const ct=new qh;ct.setAnimationLoop(k),typeof self<"u"&&ct.setContext(self),this.setAnimationLoop=function(w){L=w,J.setAnimationLoop(w),w===null?ct.stop():ct.start()},J.addEventListener("sessionstart",W),J.addEventListener("sessionend",ht),this.render=function(w,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(H),H=J.getCamera()),w.isScene===!0&&w.onBeforeRender(b,w,H,I),m=oe.get(w,_.length),m.init(H),_.push(m),$t.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),Q.setFromProjectionMatrix($t),yt=this.localClippingEnabled,et=ft.init(this.clippingPlanes,yt),g=Dt.get(w,x.length),g.init(),x.push(g),J.enabled===!0&&J.isPresenting===!0){const xt=b.xr.getDepthSensingMesh();xt!==null&&St(xt,H,-1/0,b.sortObjects)}St(w,H,0,b.sortObjects),g.finish(),b.sortObjects===!0&&g.sort(Z,at),it=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,it&&Wt.addToRenderList(g,w),this.info.render.frame++,et===!0&&ft.beginShadows();const Y=m.state.shadowsArray;Lt.render(Y,w,H),et===!0&&ft.endShadows(),this.info.autoReset===!0&&this.info.reset();const K=g.opaque,B=g.transmissive;if(m.setupLights(),H.isArrayCamera){const xt=H.cameras;if(B.length>0)for(let Pt=0,kt=xt.length;Pt<kt;Pt++){const Bt=xt[Pt];qt(K,B,w,Bt)}it&&Wt.render(w);for(let Pt=0,kt=xt.length;Pt<kt;Pt++){const Bt=xt[Pt];_t(g,w,Bt,Bt.viewport)}}else B.length>0&&qt(K,B,w,H),it&&Wt.render(w),_t(g,w,H);I!==null&&(D.updateMultisampleRenderTarget(I),D.updateRenderTargetMipmap(I)),w.isScene===!0&&w.onAfterRender(b,w,H),xe.resetDefaultState(),M=-1,y=null,_.pop(),_.length>0?(m=_[_.length-1],et===!0&&ft.setGlobalState(b.clippingPlanes,m.state.camera)):m=null,x.pop(),x.length>0?g=x[x.length-1]:g=null};function St(w,H,Y,K){if(w.visible===!1)return;if(w.layers.test(H.layers)){if(w.isGroup)Y=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(H);else if(w.isLight)m.pushLight(w),w.castShadow&&m.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||Q.intersectsSprite(w)){K&&Gt.setFromMatrixPosition(w.matrixWorld).applyMatrix4($t);const Pt=nt.update(w),kt=w.material;kt.visible&&g.push(w,Pt,kt,Y,Gt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||Q.intersectsObject(w))){const Pt=nt.update(w),kt=w.material;if(K&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Gt.copy(w.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),Gt.copy(Pt.boundingSphere.center)),Gt.applyMatrix4(w.matrixWorld).applyMatrix4($t)),Array.isArray(kt)){const Bt=Pt.groups;for(let Qt=0,ne=Bt.length;Qt<ne;Qt++){const Ht=Bt[Qt],de=kt[Ht.materialIndex];de&&de.visible&&g.push(w,Pt,de,Y,Gt.z,Ht)}}else kt.visible&&g.push(w,Pt,kt,Y,Gt.z,null)}}const xt=w.children;for(let Pt=0,kt=xt.length;Pt<kt;Pt++)St(xt[Pt],H,Y,K)}function _t(w,H,Y,K){const B=w.opaque,xt=w.transmissive,Pt=w.transparent;m.setupLightsView(Y),et===!0&&ft.setGlobalState(b.clippingPlanes,Y),K&&vt.viewport(R.copy(K)),B.length>0&&ue(B,H,Y),xt.length>0&&ue(xt,H,Y),Pt.length>0&&ue(Pt,H,Y),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function qt(w,H,Y,K){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[K.id]===void 0&&(m.state.transmissionRenderTarget[K.id]=new Ki(1,1,{generateMipmaps:!0,type:ot.has("EXT_color_buffer_half_float")||ot.has("EXT_color_buffer_float")?Cs:di,minFilter:Wi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ce.workingColorSpace}));const xt=m.state.transmissionRenderTarget[K.id],Pt=K.viewport||R;xt.setSize(Pt.z,Pt.w);const kt=b.getRenderTarget();b.setRenderTarget(xt),b.getClearColor(z),G=b.getClearAlpha(),G<1&&b.setClearColor(16777215,.5),b.clear(),it&&Wt.render(Y);const Bt=b.toneMapping;b.toneMapping=wi;const Qt=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),m.setupLightsView(K),et===!0&&ft.setGlobalState(b.clippingPlanes,K),ue(w,Y,K),D.updateMultisampleRenderTarget(xt),D.updateRenderTargetMipmap(xt),ot.has("WEBGL_multisampled_render_to_texture")===!1){let ne=!1;for(let Ht=0,de=H.length;Ht<de;Ht++){const we=H[Ht],Ae=we.object,rn=we.geometry,pe=we.material,Vt=we.group;if(pe.side===gn&&Ae.layers.test(K.layers)){const Xn=pe.side;pe.side=un,pe.needsUpdate=!0,ge(Ae,Y,K,rn,pe,Vt),pe.side=Xn,pe.needsUpdate=!0,ne=!0}}ne===!0&&(D.updateMultisampleRenderTarget(xt),D.updateRenderTargetMipmap(xt))}b.setRenderTarget(kt),b.setClearColor(z,G),Qt!==void 0&&(K.viewport=Qt),b.toneMapping=Bt}function ue(w,H,Y){const K=H.isScene===!0?H.overrideMaterial:null;for(let B=0,xt=w.length;B<xt;B++){const Pt=w[B],kt=Pt.object,Bt=Pt.geometry,Qt=K===null?Pt.material:K,ne=Pt.group;kt.layers.test(Y.layers)&&ge(kt,H,Y,Bt,Qt,ne)}}function ge(w,H,Y,K,B,xt){w.onBeforeRender(b,H,Y,K,B,xt),w.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),B.onBeforeRender(b,H,Y,K,w,xt),B.transparent===!0&&B.side===gn&&B.forceSinglePass===!1?(B.side=un,B.needsUpdate=!0,b.renderBufferDirect(Y,H,K,B,w,xt),B.side=ci,B.needsUpdate=!0,b.renderBufferDirect(Y,H,K,B,w,xt),B.side=gn):b.renderBufferDirect(Y,H,K,B,w,xt),w.onAfterRender(b,H,Y,K,B,xt)}function Ze(w,H,Y){H.isScene!==!0&&(H=re);const K=wt.get(w),B=m.state.lights,xt=m.state.shadowsArray,Pt=B.state.version,kt=Ot.getParameters(w,B.state,xt,H,Y),Bt=Ot.getProgramCacheKey(kt);let Qt=K.programs;K.environment=w.isMeshStandardMaterial?H.environment:null,K.fog=H.fog,K.envMap=(w.isMeshStandardMaterial?j:S).get(w.envMap||K.environment),K.envMapRotation=K.environment!==null&&w.envMap===null?H.environmentRotation:w.envMapRotation,Qt===void 0&&(w.addEventListener("dispose",Jt),Qt=new Map,K.programs=Qt);let ne=Qt.get(Bt);if(ne!==void 0){if(K.currentProgram===ne&&K.lightsStateVersion===Pt)return sn(w,kt),ne}else kt.uniforms=Ot.getUniforms(w),w.onBeforeCompile(kt,b),ne=Ot.acquireProgram(kt,Bt),Qt.set(Bt,ne),K.uniforms=kt.uniforms;const Ht=K.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ht.clippingPlanes=ft.uniform),sn(w,kt),K.needsLights=Xe(w),K.lightsStateVersion=Pt,K.needsLights&&(Ht.ambientLightColor.value=B.state.ambient,Ht.lightProbe.value=B.state.probe,Ht.directionalLights.value=B.state.directional,Ht.directionalLightShadows.value=B.state.directionalShadow,Ht.spotLights.value=B.state.spot,Ht.spotLightShadows.value=B.state.spotShadow,Ht.rectAreaLights.value=B.state.rectArea,Ht.ltc_1.value=B.state.rectAreaLTC1,Ht.ltc_2.value=B.state.rectAreaLTC2,Ht.pointLights.value=B.state.point,Ht.pointLightShadows.value=B.state.pointShadow,Ht.hemisphereLights.value=B.state.hemi,Ht.directionalShadowMap.value=B.state.directionalShadowMap,Ht.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Ht.spotShadowMap.value=B.state.spotShadowMap,Ht.spotLightMatrix.value=B.state.spotLightMatrix,Ht.spotLightMap.value=B.state.spotLightMap,Ht.pointShadowMap.value=B.state.pointShadowMap,Ht.pointShadowMatrix.value=B.state.pointShadowMatrix),K.currentProgram=ne,K.uniformsList=null,ne}function be(w){if(w.uniformsList===null){const H=w.currentProgram.getUniforms();w.uniformsList=To.seqWithValue(H.seq,w.uniforms)}return w.uniformsList}function sn(w,H){const Y=wt.get(w);Y.outputColorSpace=H.outputColorSpace,Y.batching=H.batching,Y.batchingColor=H.batchingColor,Y.instancing=H.instancing,Y.instancingColor=H.instancingColor,Y.instancingMorph=H.instancingMorph,Y.skinning=H.skinning,Y.morphTargets=H.morphTargets,Y.morphNormals=H.morphNormals,Y.morphColors=H.morphColors,Y.morphTargetsCount=H.morphTargetsCount,Y.numClippingPlanes=H.numClippingPlanes,Y.numIntersection=H.numClipIntersection,Y.vertexAlphas=H.vertexAlphas,Y.vertexTangents=H.vertexTangents,Y.toneMapping=H.toneMapping}function on(w,H,Y,K,B){H.isScene!==!0&&(H=re),D.resetTextureUnits();const xt=H.fog,Pt=K.isMeshStandardMaterial?H.environment:null,kt=I===null?b.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Xa,Bt=(K.isMeshStandardMaterial?j:S).get(K.envMap||Pt),Qt=K.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,ne=!!Y.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Ht=!!Y.morphAttributes.position,de=!!Y.morphAttributes.normal,we=!!Y.morphAttributes.color;let Ae=wi;K.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Ae=b.toneMapping);const rn=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,pe=rn!==void 0?rn.length:0,Vt=wt.get(K),Xn=m.state.lights;if(et===!0&&(yt===!0||w!==y)){const xn=w===y&&K.id===M;ft.setState(K,w,xn)}let me=!1;K.version===Vt.__version?(Vt.needsLights&&Vt.lightsStateVersion!==Xn.state.version||Vt.outputColorSpace!==kt||B.isBatchedMesh&&Vt.batching===!1||!B.isBatchedMesh&&Vt.batching===!0||B.isBatchedMesh&&Vt.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Vt.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Vt.instancing===!1||!B.isInstancedMesh&&Vt.instancing===!0||B.isSkinnedMesh&&Vt.skinning===!1||!B.isSkinnedMesh&&Vt.skinning===!0||B.isInstancedMesh&&Vt.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Vt.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Vt.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Vt.instancingMorph===!1&&B.morphTexture!==null||Vt.envMap!==Bt||K.fog===!0&&Vt.fog!==xt||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==ft.numPlanes||Vt.numIntersection!==ft.numIntersection)||Vt.vertexAlphas!==Qt||Vt.vertexTangents!==ne||Vt.morphTargets!==Ht||Vt.morphNormals!==de||Vt.morphColors!==we||Vt.toneMapping!==Ae||Vt.morphTargetsCount!==pe)&&(me=!0):(me=!0,Vt.__version=K.version);let Sn=Vt.currentProgram;me===!0&&(Sn=Ze(K,H,B));let ea=!1,fn=!1,ja=!1;const Ce=Sn.getUniforms(),zn=Vt.uniforms;if(vt.useProgram(Sn.program)&&(ea=!0,fn=!0,ja=!0),K.id!==M&&(M=K.id,fn=!0),ea||y!==w){vt.buffers.depth.getReversed()?(gt.copy(w.projectionMatrix),Sg(gt),Eg(gt),Ce.setValue(P,"projectionMatrix",gt)):Ce.setValue(P,"projectionMatrix",w.projectionMatrix),Ce.setValue(P,"viewMatrix",w.matrixWorldInverse);const hi=Ce.map.cameraPosition;hi!==void 0&&hi.setValue(P,jt.setFromMatrixPosition(w.matrixWorld)),bt.logarithmicDepthBuffer&&Ce.setValue(P,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Ce.setValue(P,"isOrthographic",w.isOrthographicCamera===!0),y!==w&&(y=w,fn=!0,ja=!0)}if(B.isSkinnedMesh){Ce.setOptional(P,B,"bindMatrix"),Ce.setOptional(P,B,"bindMatrixInverse");const xn=B.skeleton;xn&&(xn.boneTexture===null&&xn.computeBoneTexture(),Ce.setValue(P,"boneTexture",xn.boneTexture,D))}B.isBatchedMesh&&(Ce.setOptional(P,B,"batchingTexture"),Ce.setValue(P,"batchingTexture",B._matricesTexture,D),Ce.setOptional(P,B,"batchingIdTexture"),Ce.setValue(P,"batchingIdTexture",B._indirectTexture,D),Ce.setOptional(P,B,"batchingColorTexture"),B._colorsTexture!==null&&Ce.setValue(P,"batchingColorTexture",B._colorsTexture,D));const Ya=Y.morphAttributes;if((Ya.position!==void 0||Ya.normal!==void 0||Ya.color!==void 0)&&Zt.update(B,Y,Sn),(fn||Vt.receiveShadow!==B.receiveShadow)&&(Vt.receiveShadow=B.receiveShadow,Ce.setValue(P,"receiveShadow",B.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(zn.envMap.value=Bt,zn.flipEnvMap.value=Bt.isCubeTexture&&Bt.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&H.environment!==null&&(zn.envMapIntensity.value=H.environmentIntensity),fn&&(Ce.setValue(P,"toneMappingExposure",b.toneMappingExposure),Vt.needsLights&&Pi(zn,ja),xt&&K.fog===!0&&Tt.refreshFogUniforms(zn,xt),Tt.refreshMaterialUniforms(zn,K,X,$,m.state.transmissionRenderTarget[w.id]),To.upload(P,be(Vt),zn,D)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(To.upload(P,be(Vt),zn,D),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Ce.setValue(P,"center",B.center),Ce.setValue(P,"modelViewMatrix",B.modelViewMatrix),Ce.setValue(P,"normalMatrix",B.normalMatrix),Ce.setValue(P,"modelMatrix",B.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){const xn=K.uniformsGroups;for(let hi=0,fi=xn.length;hi<fi;hi++){const Fc=xn[hi];V.update(Fc,Sn),V.bind(Fc,Sn)}}return Sn}function Pi(w,H){w.ambientLightColor.needsUpdate=H,w.lightProbe.needsUpdate=H,w.directionalLights.needsUpdate=H,w.directionalLightShadows.needsUpdate=H,w.pointLights.needsUpdate=H,w.pointLightShadows.needsUpdate=H,w.spotLights.needsUpdate=H,w.spotLightShadows.needsUpdate=H,w.rectAreaLights.needsUpdate=H,w.hemisphereLights.needsUpdate=H}function Xe(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(w,H,Y){wt.get(w.texture).__webglTexture=H,wt.get(w.depthTexture).__webglTexture=Y;const K=wt.get(w);K.__hasExternalTextures=!0,K.__autoAllocateDepthBuffer=Y===void 0,K.__autoAllocateDepthBuffer||ot.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),K.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,H){const Y=wt.get(w);Y.__webglFramebuffer=H,Y.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(w,H=0,Y=0){I=w,T=H,C=Y;let K=!0,B=null,xt=!1,Pt=!1;if(w){const Bt=wt.get(w);if(Bt.__useDefaultFramebuffer!==void 0)vt.bindFramebuffer(P.FRAMEBUFFER,null),K=!1;else if(Bt.__webglFramebuffer===void 0)D.setupRenderTarget(w);else if(Bt.__hasExternalTextures)D.rebindTextures(w,wt.get(w.texture).__webglTexture,wt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Ht=w.depthTexture;if(Bt.__boundDepthTexture!==Ht){if(Ht!==null&&wt.has(Ht)&&(w.width!==Ht.image.width||w.height!==Ht.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(w)}}const Qt=w.texture;(Qt.isData3DTexture||Qt.isDataArrayTexture||Qt.isCompressedArrayTexture)&&(Pt=!0);const ne=wt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(ne[H])?B=ne[H][Y]:B=ne[H],xt=!0):w.samples>0&&D.useMultisampledRTT(w)===!1?B=wt.get(w).__webglMultisampledFramebuffer:Array.isArray(ne)?B=ne[Y]:B=ne,R.copy(w.viewport),F.copy(w.scissor),O=w.scissorTest}else R.copy(pt).multiplyScalar(X).floor(),F.copy(It).multiplyScalar(X).floor(),O=Xt;if(vt.bindFramebuffer(P.FRAMEBUFFER,B)&&K&&vt.drawBuffers(w,B),vt.viewport(R),vt.scissor(F),vt.setScissorTest(O),xt){const Bt=wt.get(w.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+H,Bt.__webglTexture,Y)}else if(Pt){const Bt=wt.get(w.texture),Qt=H||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,Bt.__webglTexture,Y||0,Qt)}M=-1},this.readRenderTargetPixels=function(w,H,Y,K,B,xt,Pt){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let kt=wt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Pt!==void 0&&(kt=kt[Pt]),kt){vt.bindFramebuffer(P.FRAMEBUFFER,kt);try{const Bt=w.texture,Qt=Bt.format,ne=Bt.type;if(!bt.textureFormatReadable(Qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!bt.textureTypeReadable(ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=w.width-K&&Y>=0&&Y<=w.height-B&&P.readPixels(H,Y,K,B,te.convert(Qt),te.convert(ne),xt)}finally{const Bt=I!==null?wt.get(I).__webglFramebuffer:null;vt.bindFramebuffer(P.FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(w,H,Y,K,B,xt,Pt){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let kt=wt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Pt!==void 0&&(kt=kt[Pt]),kt){const Bt=w.texture,Qt=Bt.format,ne=Bt.type;if(!bt.textureFormatReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!bt.textureTypeReadable(ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(H>=0&&H<=w.width-K&&Y>=0&&Y<=w.height-B){vt.bindFramebuffer(P.FRAMEBUFFER,kt);const Ht=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Ht),P.bufferData(P.PIXEL_PACK_BUFFER,xt.byteLength,P.STREAM_READ),P.readPixels(H,Y,K,B,te.convert(Qt),te.convert(ne),0);const de=I!==null?wt.get(I).__webglFramebuffer:null;vt.bindFramebuffer(P.FRAMEBUFFER,de);const we=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Mg(P,we,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Ht),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,xt),P.deleteBuffer(Ht),P.deleteSync(we),xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,H=null,Y=0){w.isTexture!==!0&&(cs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),H=arguments[0]||null,w=arguments[1]);const K=Math.pow(2,-Y),B=Math.floor(w.image.width*K),xt=Math.floor(w.image.height*K),Pt=H!==null?H.x:0,kt=H!==null?H.y:0;D.setTexture2D(w,0),P.copyTexSubImage2D(P.TEXTURE_2D,Y,0,0,Pt,kt,B,xt),vt.unbindTexture()},this.copyTextureToTexture=function(w,H,Y=null,K=null,B=0){w.isTexture!==!0&&(cs("WebGLRenderer: copyTextureToTexture function signature has changed."),K=arguments[0]||null,w=arguments[1],H=arguments[2],B=arguments[3]||0,Y=null);let xt,Pt,kt,Bt,Qt,ne,Ht,de,we;const Ae=w.isCompressedTexture?w.mipmaps[B]:w.image;Y!==null?(xt=Y.max.x-Y.min.x,Pt=Y.max.y-Y.min.y,kt=Y.isBox3?Y.max.z-Y.min.z:1,Bt=Y.min.x,Qt=Y.min.y,ne=Y.isBox3?Y.min.z:0):(xt=Ae.width,Pt=Ae.height,kt=Ae.depth||1,Bt=0,Qt=0,ne=0),K!==null?(Ht=K.x,de=K.y,we=K.z):(Ht=0,de=0,we=0);const rn=te.convert(H.format),pe=te.convert(H.type);let Vt;H.isData3DTexture?(D.setTexture3D(H,0),Vt=P.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(D.setTexture2DArray(H,0),Vt=P.TEXTURE_2D_ARRAY):(D.setTexture2D(H,0),Vt=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,H.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,H.unpackAlignment);const Xn=P.getParameter(P.UNPACK_ROW_LENGTH),me=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Sn=P.getParameter(P.UNPACK_SKIP_PIXELS),ea=P.getParameter(P.UNPACK_SKIP_ROWS),fn=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,Ae.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Ae.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Bt),P.pixelStorei(P.UNPACK_SKIP_ROWS,Qt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,ne);const ja=w.isDataArrayTexture||w.isData3DTexture,Ce=H.isDataArrayTexture||H.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){const zn=wt.get(w),Ya=wt.get(H),xn=wt.get(zn.__renderTarget),hi=wt.get(Ya.__renderTarget);vt.bindFramebuffer(P.READ_FRAMEBUFFER,xn.__webglFramebuffer),vt.bindFramebuffer(P.DRAW_FRAMEBUFFER,hi.__webglFramebuffer);for(let fi=0;fi<kt;fi++)ja&&P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,wt.get(w).__webglTexture,B,ne+fi),w.isDepthTexture?(Ce&&P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,wt.get(H).__webglTexture,B,we+fi),P.blitFramebuffer(Bt,Qt,xt,Pt,Ht,de,xt,Pt,P.DEPTH_BUFFER_BIT,P.NEAREST)):Ce?P.copyTexSubImage3D(Vt,B,Ht,de,we+fi,Bt,Qt,xt,Pt):P.copyTexSubImage2D(Vt,B,Ht,de,we+fi,Bt,Qt,xt,Pt);vt.bindFramebuffer(P.READ_FRAMEBUFFER,null),vt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Ce?w.isDataTexture||w.isData3DTexture?P.texSubImage3D(Vt,B,Ht,de,we,xt,Pt,kt,rn,pe,Ae.data):H.isCompressedArrayTexture?P.compressedTexSubImage3D(Vt,B,Ht,de,we,xt,Pt,kt,rn,Ae.data):P.texSubImage3D(Vt,B,Ht,de,we,xt,Pt,kt,rn,pe,Ae):w.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,B,Ht,de,xt,Pt,rn,pe,Ae.data):w.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,B,Ht,de,Ae.width,Ae.height,rn,Ae.data):P.texSubImage2D(P.TEXTURE_2D,B,Ht,de,xt,Pt,rn,pe,Ae);P.pixelStorei(P.UNPACK_ROW_LENGTH,Xn),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,me),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Sn),P.pixelStorei(P.UNPACK_SKIP_ROWS,ea),P.pixelStorei(P.UNPACK_SKIP_IMAGES,fn),B===0&&H.generateMipmaps&&P.generateMipmap(Vt),vt.unbindTexture()},this.copyTextureToTexture3D=function(w,H,Y=null,K=null,B=0){return w.isTexture!==!0&&(cs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Y=arguments[0]||null,K=arguments[1]||null,w=arguments[2],H=arguments[3],B=arguments[4]||0),cs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,H,Y,K,B)},this.initRenderTarget=function(w){wt.get(w).__webglFramebuffer===void 0&&D.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?D.setTextureCube(w,0):w.isData3DTexture?D.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?D.setTexture2DArray(w,0):D.setTexture2D(w,0),vt.unbindTexture()},this.resetState=function(){T=0,C=0,I=null,vt.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=ce._getUnpackColorSpace()}}class Ub extends Oe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new an,this.environmentIntensity=1,this.environmentRotation=new an,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Nb{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Bl,this.updateRanges=[],this.version=0,this.uuid=Gn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let a=0,s=this.stride;a<s;a++)this.array[t+a]=e.array[n+a];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Gn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Gn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ke=new N;class Uo{constructor(t,e,n,a=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=a}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix4(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyNormalMatrix(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.transformDirection(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Pn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ve(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Pn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Pn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Pn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Pn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,a){return t=t*this.data.stride+this.offset,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array),a=ve(a,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=a,this}setXYZW(t,e,n,a,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array),a=ve(a,this.array),s=ve(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=a,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const a=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[a+s])}return new hn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Uo(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const a=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[a+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class tf extends ui{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new ae(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let _a;const es=new N,xa=new N,ba=new N,ya=new dt,ns=new dt,ef=new _e,Qs=new N,is=new N,to=new N,Jd=new dt,Cr=new dt,Qd=new dt;class Ob extends Oe{constructor(t=new tf){if(super(),this.isSprite=!0,this.type="Sprite",_a===void 0){_a=new Ue;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Nb(e,5);_a.setIndex([0,1,2,0,2,3]),_a.setAttribute("position",new Uo(n,3,0,!1)),_a.setAttribute("uv",new Uo(n,2,3,!1))}this.geometry=_a,this.material=t,this.center=new dt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),xa.setFromMatrixScale(this.matrixWorld),ef.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ba.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&xa.multiplyScalar(-ba.z);const n=this.material.rotation;let a,s;n!==0&&(s=Math.cos(n),a=Math.sin(n));const o=this.center;eo(Qs.set(-.5,-.5,0),ba,o,xa,a,s),eo(is.set(.5,-.5,0),ba,o,xa,a,s),eo(to.set(.5,.5,0),ba,o,xa,a,s),Jd.set(0,0),Cr.set(1,0),Qd.set(1,1);let r=t.ray.intersectTriangle(Qs,is,to,!1,es);if(r===null&&(eo(is.set(-.5,.5,0),ba,o,xa,a,s),Cr.set(0,1),r=t.ray.intersectTriangle(Qs,to,is,!1,es),r===null))return;const c=t.ray.origin.distanceTo(es);c<t.near||c>t.far||e.push({distance:c,point:es.clone(),uv:vn.getInterpolation(es,Qs,is,to,Jd,Cr,Qd,new dt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function eo(i,t,e,n,a,s){ya.subVectors(i,e).addScalar(.5).multiply(n),a!==void 0?(ns.x=s*ya.x-a*ya.y,ns.y=a*ya.x+s*ya.y):ns.copy(ya),i.copy(t),i.x+=ns.x,i.y+=ns.y,i.applyMatrix4(ef)}class ti extends ui{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new ae(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const No=new N,Oo=new N,tu=new _e,as=new Xo,no=new Wo,Rr=new N,eu=new N;class Bn extends Oe{constructor(t=new Ue,e=new ti){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let a=1,s=e.count;a<s;a++)No.fromBufferAttribute(e,a-1),Oo.fromBufferAttribute(e,a),n[a]=n[a-1],n[a]+=No.distanceTo(Oo);t.setAttribute("lineDistance",new fe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,a=this.matrixWorld,s=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),no.copy(n.boundingSphere),no.applyMatrix4(a),no.radius+=s,t.ray.intersectsSphere(no)===!1)return;tu.copy(a).invert(),as.copy(t.ray).applyMatrix4(tu);const r=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=r*r,l=this.isLineSegments?2:1,d=n.index,u=n.attributes.position;if(d!==null){const h=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let v=h,g=p-1;v<g;v+=l){const m=d.getX(v),x=d.getX(v+1),_=io(this,t,as,c,m,x);_&&e.push(_)}if(this.isLineLoop){const v=d.getX(p-1),g=d.getX(h),m=io(this,t,as,c,v,g);m&&e.push(m)}}else{const h=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let v=h,g=p-1;v<g;v+=l){const m=io(this,t,as,c,v,v+1);m&&e.push(m)}if(this.isLineLoop){const v=io(this,t,as,c,p-1,h);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const a=e[n[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=a.length;s<o;s++){const r=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}}function io(i,t,e,n,a,s){const o=i.geometry.attributes.position;if(No.fromBufferAttribute(o,a),Oo.fromBufferAttribute(o,s),e.distanceSqToSegment(No,Oo,Rr,eu)>n)return;Rr.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Rr);if(!(c<t.near||c>t.far))return{distance:c,point:eu.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const nu=new N,iu=new N;class Ma extends Bn{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let a=0,s=e.count;a<s;a+=2)nu.fromBufferAttribute(e,a),iu.fromBufferAttribute(e,a+1),n[a]=a===0?0:n[a-1],n[a+1]=n[a]+nu.distanceTo(iu);t.setAttribute("lineDistance",new fe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Fb extends Bn{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class nf extends nn{constructor(t,e,n,a,s,o,r,c,l){super(t,e,n,a,s,o,r,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Wn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,a=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(a),e.push(s),a=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let a=0;const s=n.length;let o;e?o=e:o=t*n[s-1];let r=0,c=s-1,l;for(;r<=c;)if(a=Math.floor(r+(c-r)/2),l=n[a]-o,l<0)r=a+1;else if(l>0)c=a-1;else{c=a;break}if(a=c,n[a]===o)return a/(s-1);const d=n[a],u=n[a+1]-d,h=(o-d)/u;return(a+h)/(s-1)}getTangent(t,e){let a=t-1e-4,s=t+1e-4;a<0&&(a=0),s>1&&(s=1);const o=this.getPoint(a),r=this.getPoint(s),c=e||(o.isVector2?new dt:new N);return c.copy(r).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new N,a=[],s=[],o=[],r=new N,c=new _e;for(let h=0;h<=t;h++){const p=h/t;a[h]=this.getTangentAt(p,new N)}s[0]=new N,o[0]=new N;let l=Number.MAX_VALUE;const d=Math.abs(a[0].x),f=Math.abs(a[0].y),u=Math.abs(a[0].z);d<=l&&(l=d,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),u<=l&&n.set(0,0,1),r.crossVectors(a[0],n).normalize(),s[0].crossVectors(a[0],r),o[0].crossVectors(a[0],s[0]);for(let h=1;h<=t;h++){if(s[h]=s[h-1].clone(),o[h]=o[h-1].clone(),r.crossVectors(a[h-1],a[h]),r.length()>Number.EPSILON){r.normalize();const p=Math.acos(We(a[h-1].dot(a[h]),-1,1));s[h].applyMatrix4(c.makeRotationAxis(r,p))}o[h].crossVectors(a[h],s[h])}if(e===!0){let h=Math.acos(We(s[0].dot(s[t]),-1,1));h/=t,a[0].dot(r.crossVectors(s[0],s[t]))>0&&(h=-h);for(let p=1;p<=t;p++)s[p].applyMatrix4(c.makeRotationAxis(a[p],h*p)),o[p].crossVectors(a[p],s[p])}return{tangents:a,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Ac extends Wn{constructor(t=0,e=0,n=1,a=1,s=0,o=Math.PI*2,r=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=a,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=r,this.aRotation=c}getPoint(t,e=new dt){const n=e,a=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=a;for(;s>a;)s-=a;s<Number.EPSILON&&(o?s=0:s=a),this.aClockwise===!0&&!o&&(s===a?s=-a:s=s-a);const r=this.aStartAngle+t*s;let c=this.aX+this.xRadius*Math.cos(r),l=this.aY+this.yRadius*Math.sin(r);if(this.aRotation!==0){const d=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=c-this.aX,h=l-this.aY;c=u*d-h*f+this.aX,l=u*f+h*d+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class zb extends Ac{constructor(t,e,n,a,s,o){super(t,e,n,n,a,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Cc(){let i=0,t=0,e=0,n=0;function a(s,o,r,c){i=s,t=r,e=-3*s+3*o-2*r-c,n=2*s-2*o+r+c}return{initCatmullRom:function(s,o,r,c,l){a(o,r,l*(r-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,r,c,l,d,f){let u=(o-s)/l-(r-s)/(l+d)+(r-o)/d,h=(r-o)/d-(c-o)/(d+f)+(c-r)/f;u*=d,h*=d,a(o,r,u,h)},calc:function(s){const o=s*s,r=o*s;return i+t*s+e*o+n*r}}}const ao=new N,Pr=new Cc,Lr=new Cc,Dr=new Cc;class kb extends Wn{constructor(t=[],e=!1,n="centripetal",a=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=a}getPoint(t,e=new N){const n=e,a=this.points,s=a.length,o=(s-(this.closed?0:1))*t;let r=Math.floor(o),c=o-r;this.closed?r+=r>0?0:(Math.floor(Math.abs(r)/s)+1)*s:c===0&&r===s-1&&(r=s-2,c=1);let l,d;this.closed||r>0?l=a[(r-1)%s]:(ao.subVectors(a[0],a[1]).add(a[0]),l=ao);const f=a[r%s],u=a[(r+1)%s];if(this.closed||r+2<s?d=a[(r+2)%s]:(ao.subVectors(a[s-1],a[s-2]).add(a[s-1]),d=ao),this.curveType==="centripetal"||this.curveType==="chordal"){const h=this.curveType==="chordal"?.5:.25;let p=Math.pow(l.distanceToSquared(f),h),v=Math.pow(f.distanceToSquared(u),h),g=Math.pow(u.distanceToSquared(d),h);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),Pr.initNonuniformCatmullRom(l.x,f.x,u.x,d.x,p,v,g),Lr.initNonuniformCatmullRom(l.y,f.y,u.y,d.y,p,v,g),Dr.initNonuniformCatmullRom(l.z,f.z,u.z,d.z,p,v,g)}else this.curveType==="catmullrom"&&(Pr.initCatmullRom(l.x,f.x,u.x,d.x,this.tension),Lr.initCatmullRom(l.y,f.y,u.y,d.y,this.tension),Dr.initCatmullRom(l.z,f.z,u.z,d.z,this.tension));return n.set(Pr.calc(c),Lr.calc(c),Dr.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const a=t.points[e];this.points.push(a.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const a=this.points[e];t.points.push(a.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const a=t.points[e];this.points.push(new N().fromArray(a))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function au(i,t,e,n,a){const s=(n-t)*.5,o=(a-e)*.5,r=i*i,c=i*r;return(2*e-2*n+s+o)*c+(-3*e+3*n-2*s-o)*r+s*i+e}function Bb(i,t){const e=1-i;return e*e*t}function Hb(i,t){return 2*(1-i)*i*t}function $b(i,t){return i*i*t}function _s(i,t,e,n){return Bb(i,t)+Hb(i,e)+$b(i,n)}function Vb(i,t){const e=1-i;return e*e*e*t}function Gb(i,t){const e=1-i;return 3*e*e*i*t}function Wb(i,t){return 3*(1-i)*i*i*t}function Xb(i,t){return i*i*i*t}function xs(i,t,e,n,a){return Vb(i,t)+Gb(i,e)+Wb(i,n)+Xb(i,a)}class af extends Wn{constructor(t=new dt,e=new dt,n=new dt,a=new dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=a}getPoint(t,e=new dt){const n=e,a=this.v0,s=this.v1,o=this.v2,r=this.v3;return n.set(xs(t,a.x,s.x,o.x,r.x),xs(t,a.y,s.y,o.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class qb extends Wn{constructor(t=new N,e=new N,n=new N,a=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=a}getPoint(t,e=new N){const n=e,a=this.v0,s=this.v1,o=this.v2,r=this.v3;return n.set(xs(t,a.x,s.x,o.x,r.x),xs(t,a.y,s.y,o.y,r.y),xs(t,a.z,s.z,o.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class sf extends Wn{constructor(t=new dt,e=new dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new dt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class jb extends Wn{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class of extends Wn{constructor(t=new dt,e=new dt,n=new dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new dt){const n=e,a=this.v0,s=this.v1,o=this.v2;return n.set(_s(t,a.x,s.x,o.x),_s(t,a.y,s.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Yb extends Wn{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){const n=e,a=this.v0,s=this.v1,o=this.v2;return n.set(_s(t,a.x,s.x,o.x),_s(t,a.y,s.y,o.y),_s(t,a.z,s.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class rf extends Wn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new dt){const n=e,a=this.points,s=(a.length-1)*t,o=Math.floor(s),r=s-o,c=a[o===0?o:o-1],l=a[o],d=a[o>a.length-2?a.length-1:o+1],f=a[o>a.length-3?a.length-1:o+2];return n.set(au(r,c.x,l.x,d.x,f.x),au(r,c.y,l.y,d.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const a=t.points[e];this.points.push(a.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const a=this.points[e];t.points.push(a.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const a=t.points[e];this.points.push(new dt().fromArray(a))}return this}}var $l=Object.freeze({__proto__:null,ArcCurve:zb,CatmullRomCurve3:kb,CubicBezierCurve:af,CubicBezierCurve3:qb,EllipseCurve:Ac,LineCurve:sf,LineCurve3:jb,QuadraticBezierCurve:of,QuadraticBezierCurve3:Yb,SplineCurve:rf});class Zb extends Wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new $l[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),a=this.getCurveLengths();let s=0;for(;s<a.length;){if(a[s]>=n){const o=a[s]-n,r=this.curves[s],c=r.getLength(),l=c===0?0:1-o/c;return r.getPointAt(l,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,a=this.curves.length;n<a;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let a=0,s=this.curves;a<s.length;a++){const o=s[a],r=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(r);for(let l=0;l<c.length;l++){const d=c[l];n&&n.equals(d)||(e.push(d),n=d)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const a=t.curves[e];this.curves.push(a.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const a=this.curves[e];t.curves.push(a.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const a=t.curves[e];this.curves.push(new $l[a.type]().fromJSON(a))}return this}}class Vl extends Zb{constructor(t){super(),this.type="Path",this.currentPoint=new dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new sf(this.currentPoint.clone(),new dt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,a){const s=new of(this.currentPoint.clone(),new dt(t,e),new dt(n,a));return this.curves.push(s),this.currentPoint.set(n,a),this}bezierCurveTo(t,e,n,a,s,o){const r=new af(this.currentPoint.clone(),new dt(t,e),new dt(n,a),new dt(s,o));return this.curves.push(r),this.currentPoint.set(s,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new rf(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,a,s,o){const r=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+r,e+c,n,a,s,o),this}absarc(t,e,n,a,s,o){return this.absellipse(t,e,n,n,a,s,o),this}ellipse(t,e,n,a,s,o,r,c){const l=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(t+l,e+d,n,a,s,o,r,c),this}absellipse(t,e,n,a,s,o,r,c){const l=new Ac(t,e,n,a,s,o,r,c);if(this.curves.length>0){const f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);const d=l.getPoint(1);return this.currentPoint.copy(d),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Le extends Ue{constructor(t=1,e=1,n=1,a=32,s=1,o=!1,r=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:a,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:c};const l=this;a=Math.floor(a),s=Math.floor(s);const d=[],f=[],u=[],h=[];let p=0;const v=[],g=n/2;let m=0;x(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(d),this.setAttribute("position",new fe(f,3)),this.setAttribute("normal",new fe(u,3)),this.setAttribute("uv",new fe(h,2));function x(){const b=new N,A=new N;let T=0;const C=(e-t)/n;for(let I=0;I<=s;I++){const M=[],y=I/s,R=y*(e-t)+t;for(let F=0;F<=a;F++){const O=F/a,z=O*c+r,G=Math.sin(z),U=Math.cos(z);A.x=R*G,A.y=-y*n+g,A.z=R*U,f.push(A.x,A.y,A.z),b.set(G,C,U).normalize(),u.push(b.x,b.y,b.z),h.push(O,1-y),M.push(p++)}v.push(M)}for(let I=0;I<a;I++)for(let M=0;M<s;M++){const y=v[M][I],R=v[M+1][I],F=v[M+1][I+1],O=v[M][I+1];(t>0||M!==0)&&(d.push(y,R,O),T+=3),(e>0||M!==s-1)&&(d.push(R,F,O),T+=3)}l.addGroup(m,T,0),m+=T}function _(b){const A=p,T=new dt,C=new N;let I=0;const M=b===!0?t:e,y=b===!0?1:-1;for(let F=1;F<=a;F++)f.push(0,g*y,0),u.push(0,y,0),h.push(.5,.5),p++;const R=p;for(let F=0;F<=a;F++){const z=F/a*c+r,G=Math.cos(z),U=Math.sin(z);C.x=M*U,C.y=g*y,C.z=M*G,f.push(C.x,C.y,C.z),u.push(0,y,0),T.x=G*.5+.5,T.y=U*.5*y+.5,h.push(T.x,T.y),p++}for(let F=0;F<a;F++){const O=A+F,z=R+F;b===!0?d.push(z,z+1,O):d.push(z+1,z,O),I+=3}l.addGroup(m,I,b===!0?1:2),m+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Le(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Rc extends Ue{constructor(t=[],e=[],n=1,a=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:a};const s=[],o=[];r(a),l(n),d(),this.setAttribute("position",new fe(s,3)),this.setAttribute("normal",new fe(s.slice(),3)),this.setAttribute("uv",new fe(o,2)),a===0?this.computeVertexNormals():this.normalizeNormals();function r(x){const _=new N,b=new N,A=new N;for(let T=0;T<e.length;T+=3)h(e[T+0],_),h(e[T+1],b),h(e[T+2],A),c(_,b,A,x)}function c(x,_,b,A){const T=A+1,C=[];for(let I=0;I<=T;I++){C[I]=[];const M=x.clone().lerp(b,I/T),y=_.clone().lerp(b,I/T),R=T-I;for(let F=0;F<=R;F++)F===0&&I===T?C[I][F]=M:C[I][F]=M.clone().lerp(y,F/R)}for(let I=0;I<T;I++)for(let M=0;M<2*(T-I)-1;M++){const y=Math.floor(M/2);M%2===0?(u(C[I][y+1]),u(C[I+1][y]),u(C[I][y])):(u(C[I][y+1]),u(C[I+1][y+1]),u(C[I+1][y]))}}function l(x){const _=new N;for(let b=0;b<s.length;b+=3)_.x=s[b+0],_.y=s[b+1],_.z=s[b+2],_.normalize().multiplyScalar(x),s[b+0]=_.x,s[b+1]=_.y,s[b+2]=_.z}function d(){const x=new N;for(let _=0;_<s.length;_+=3){x.x=s[_+0],x.y=s[_+1],x.z=s[_+2];const b=g(x)/2/Math.PI+.5,A=m(x)/Math.PI+.5;o.push(b,1-A)}p(),f()}function f(){for(let x=0;x<o.length;x+=6){const _=o[x+0],b=o[x+2],A=o[x+4],T=Math.max(_,b,A),C=Math.min(_,b,A);T>.9&&C<.1&&(_<.2&&(o[x+0]+=1),b<.2&&(o[x+2]+=1),A<.2&&(o[x+4]+=1))}}function u(x){s.push(x.x,x.y,x.z)}function h(x,_){const b=x*3;_.x=t[b+0],_.y=t[b+1],_.z=t[b+2]}function p(){const x=new N,_=new N,b=new N,A=new N,T=new dt,C=new dt,I=new dt;for(let M=0,y=0;M<s.length;M+=9,y+=6){x.set(s[M+0],s[M+1],s[M+2]),_.set(s[M+3],s[M+4],s[M+5]),b.set(s[M+6],s[M+7],s[M+8]),T.set(o[y+0],o[y+1]),C.set(o[y+2],o[y+3]),I.set(o[y+4],o[y+5]),A.copy(x).add(_).add(b).divideScalar(3);const R=g(A);v(T,y+0,x,R),v(C,y+2,_,R),v(I,y+4,b,R)}}function v(x,_,b,A){A<0&&x.x===1&&(o[_]=x.x-1),b.x===0&&b.z===0&&(o[_]=A/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Rc(t.vertices,t.indices,t.radius,t.details)}}const so=new N,oo=new N,Ir=new N,ro=new vn;class lo extends Ue{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const a=Math.pow(10,4),s=Math.cos(Ua*e),o=t.getIndex(),r=t.getAttribute("position"),c=o?o.count:r.count,l=[0,0,0],d=["a","b","c"],f=new Array(3),u={},h=[];for(let p=0;p<c;p+=3){o?(l[0]=o.getX(p),l[1]=o.getX(p+1),l[2]=o.getX(p+2)):(l[0]=p,l[1]=p+1,l[2]=p+2);const{a:v,b:g,c:m}=ro;if(v.fromBufferAttribute(r,l[0]),g.fromBufferAttribute(r,l[1]),m.fromBufferAttribute(r,l[2]),ro.getNormal(Ir),f[0]=`${Math.round(v.x*a)},${Math.round(v.y*a)},${Math.round(v.z*a)}`,f[1]=`${Math.round(g.x*a)},${Math.round(g.y*a)},${Math.round(g.z*a)}`,f[2]=`${Math.round(m.x*a)},${Math.round(m.y*a)},${Math.round(m.z*a)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let x=0;x<3;x++){const _=(x+1)%3,b=f[x],A=f[_],T=ro[d[x]],C=ro[d[_]],I=`${b}_${A}`,M=`${A}_${b}`;M in u&&u[M]?(Ir.dot(u[M].normal)<=s&&(h.push(T.x,T.y,T.z),h.push(C.x,C.y,C.z)),u[M]=null):I in u||(u[I]={index0:l[x],index1:l[_],normal:Ir.clone()})}}for(const p in u)if(u[p]){const{index0:v,index1:g}=u[p];so.fromBufferAttribute(r,v),oo.fromBufferAttribute(r,g),h.push(so.x,so.y,so.z),h.push(oo.x,oo.y,oo.z)}this.setAttribute("position",new fe(h,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class Wa extends Vl{constructor(t){super(t),this.uuid=Gn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,a=this.holes.length;n<a;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const a=t.holes[e];this.holes.push(a.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const a=this.holes[e];t.holes.push(a.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const a=t.holes[e];this.holes.push(new Vl().fromJSON(a))}return this}}const Kb={triangulate:function(i,t,e=2){const n=t&&t.length,a=n?t[0]*e:i.length;let s=lf(i,0,a,e,!0);const o=[];if(!s||s.next===s.prev)return o;let r,c,l,d,f,u,h;if(n&&(s=ny(i,t,s,e)),i.length>80*e){r=l=i[0],c=d=i[1];for(let p=e;p<a;p+=e)f=i[p],u=i[p+1],f<r&&(r=f),u<c&&(c=u),f>l&&(l=f),u>d&&(d=u);h=Math.max(l-r,d-c),h=h!==0?32767/h:0}return ws(s,o,e,r,c,h,0),o}};function lf(i,t,e,n,a){let s,o;if(a===fy(i,t,e,n)>0)for(s=t;s<e;s+=n)o=su(s,i[s],i[s+1],o);else for(s=e-n;s>=t;s-=n)o=su(s,i[s],i[s+1],o);return o&&jo(o,o.next)&&(As(o),o=o.next),o}function Ji(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(jo(e,e.next)||Ie(e.prev,e,e.next)===0)){if(As(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ws(i,t,e,n,a,s,o){if(!i)return;!o&&s&&ry(i,n,a,s);let r=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,s?Qb(i,n,a,s):Jb(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),As(i),i=l.next,r=l.next;continue}if(i=l,i===r){o?o===1?(i=ty(Ji(i),t,e),ws(i,t,e,n,a,s,2)):o===2&&ey(i,t,e,n,a,s):ws(Ji(i),t,e,n,a,s,1);break}}}function Jb(i){const t=i.prev,e=i,n=i.next;if(Ie(t,e,n)>=0)return!1;const a=t.x,s=e.x,o=n.x,r=t.y,c=e.y,l=n.y,d=a<s?a<o?a:o:s<o?s:o,f=r<c?r<l?r:l:c<l?c:l,u=a>s?a>o?a:o:s>o?s:o,h=r>c?r>l?r:l:c>l?c:l;let p=n.next;for(;p!==t;){if(p.x>=d&&p.x<=u&&p.y>=f&&p.y<=h&&Ca(a,r,s,c,o,l,p.x,p.y)&&Ie(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Qb(i,t,e,n){const a=i.prev,s=i,o=i.next;if(Ie(a,s,o)>=0)return!1;const r=a.x,c=s.x,l=o.x,d=a.y,f=s.y,u=o.y,h=r<c?r<l?r:l:c<l?c:l,p=d<f?d<u?d:u:f<u?f:u,v=r>c?r>l?r:l:c>l?c:l,g=d>f?d>u?d:u:f>u?f:u,m=Gl(h,p,t,e,n),x=Gl(v,g,t,e,n);let _=i.prevZ,b=i.nextZ;for(;_&&_.z>=m&&b&&b.z<=x;){if(_.x>=h&&_.x<=v&&_.y>=p&&_.y<=g&&_!==a&&_!==o&&Ca(r,d,c,f,l,u,_.x,_.y)&&Ie(_.prev,_,_.next)>=0||(_=_.prevZ,b.x>=h&&b.x<=v&&b.y>=p&&b.y<=g&&b!==a&&b!==o&&Ca(r,d,c,f,l,u,b.x,b.y)&&Ie(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;_&&_.z>=m;){if(_.x>=h&&_.x<=v&&_.y>=p&&_.y<=g&&_!==a&&_!==o&&Ca(r,d,c,f,l,u,_.x,_.y)&&Ie(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;b&&b.z<=x;){if(b.x>=h&&b.x<=v&&b.y>=p&&b.y<=g&&b!==a&&b!==o&&Ca(r,d,c,f,l,u,b.x,b.y)&&Ie(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function ty(i,t,e){let n=i;do{const a=n.prev,s=n.next.next;!jo(a,s)&&cf(a,n,n.next,s)&&Ts(a,s)&&Ts(s,a)&&(t.push(a.i/e|0),t.push(n.i/e|0),t.push(s.i/e|0),As(n),As(n.next),n=i=s),n=n.next}while(n!==i);return Ji(n)}function ey(i,t,e,n,a,s){let o=i;do{let r=o.next.next;for(;r!==o.prev;){if(o.i!==r.i&&dy(o,r)){let c=df(o,r);o=Ji(o,o.next),c=Ji(c,c.next),ws(o,t,e,n,a,s,0),ws(c,t,e,n,a,s,0);return}r=r.next}o=o.next}while(o!==i)}function ny(i,t,e,n){const a=[];let s,o,r,c,l;for(s=0,o=t.length;s<o;s++)r=t[s]*n,c=s<o-1?t[s+1]*n:i.length,l=lf(i,r,c,n,!1),l===l.next&&(l.steiner=!0),a.push(cy(l));for(a.sort(iy),s=0;s<a.length;s++)e=ay(a[s],e);return e}function iy(i,t){return i.x-t.x}function ay(i,t){const e=sy(i,t);if(!e)return t;const n=df(e,i);return Ji(n,n.next),Ji(e,e.next)}function sy(i,t){let e=t,n=-1/0,a;const s=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const u=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=s&&u>n&&(n=u,a=e.x<e.next.x?e:e.next,u===s))return a}e=e.next}while(e!==t);if(!a)return null;const r=a,c=a.x,l=a.y;let d=1/0,f;e=a;do s>=e.x&&e.x>=c&&s!==e.x&&Ca(o<l?s:n,o,c,l,o<l?n:s,o,e.x,e.y)&&(f=Math.abs(o-e.y)/(s-e.x),Ts(e,i)&&(f<d||f===d&&(e.x>a.x||e.x===a.x&&oy(a,e)))&&(a=e,d=f)),e=e.next;while(e!==r);return a}function oy(i,t){return Ie(i.prev,i,t.prev)<0&&Ie(t.next,i,i.next)<0}function ry(i,t,e,n){let a=i;do a.z===0&&(a.z=Gl(a.x,a.y,t,e,n)),a.prevZ=a.prev,a.nextZ=a.next,a=a.next;while(a!==i);a.prevZ.nextZ=null,a.prevZ=null,ly(a)}function ly(i){let t,e,n,a,s,o,r,c,l=1;do{for(e=i,i=null,s=null,o=0;e;){for(o++,n=e,r=0,t=0;t<l&&(r++,n=n.nextZ,!!n);t++);for(c=l;r>0||c>0&&n;)r!==0&&(c===0||!n||e.z<=n.z)?(a=e,e=e.nextZ,r--):(a=n,n=n.nextZ,c--),s?s.nextZ=a:i=a,a.prevZ=s,s=a;e=n}s.nextZ=null,l*=2}while(o>1);return i}function Gl(i,t,e,n,a){return i=(i-e)*a|0,t=(t-n)*a|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function cy(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ca(i,t,e,n,a,s,o,r){return(a-o)*(t-r)>=(i-o)*(s-r)&&(i-o)*(n-r)>=(e-o)*(t-r)&&(e-o)*(s-r)>=(a-o)*(n-r)}function dy(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!uy(i,t)&&(Ts(i,t)&&Ts(t,i)&&hy(i,t)&&(Ie(i.prev,i,t.prev)||Ie(i,t.prev,t))||jo(i,t)&&Ie(i.prev,i,i.next)>0&&Ie(t.prev,t,t.next)>0)}function Ie(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function jo(i,t){return i.x===t.x&&i.y===t.y}function cf(i,t,e,n){const a=uo(Ie(i,t,e)),s=uo(Ie(i,t,n)),o=uo(Ie(e,n,i)),r=uo(Ie(e,n,t));return!!(a!==s&&o!==r||a===0&&co(i,e,t)||s===0&&co(i,n,t)||o===0&&co(e,i,n)||r===0&&co(e,t,n))}function co(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function uo(i){return i>0?1:i<0?-1:0}function uy(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&cf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ts(i,t){return Ie(i.prev,i,i.next)<0?Ie(i,t,i.next)>=0&&Ie(i,i.prev,t)>=0:Ie(i,t,i.prev)<0||Ie(i,i.next,t)<0}function hy(i,t){let e=i,n=!1;const a=(i.x+t.x)/2,s=(i.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&a<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function df(i,t){const e=new Wl(i.i,i.x,i.y),n=new Wl(t.i,t.x,t.y),a=i.next,s=t.prev;return i.next=t,t.prev=i,e.next=a,a.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function su(i,t,e,n){const a=new Wl(i,t,e);return n?(a.next=n.next,a.prev=n,n.next.prev=a,n.next=a):(a.prev=a,a.next=a),a}function As(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Wl(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function fy(i,t,e,n){let a=0;for(let s=t,o=e-n;s<e;s+=n)a+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return a}class Ti{static area(t){const e=t.length;let n=0;for(let a=e-1,s=0;s<e;a=s++)n+=t[a].x*t[s].y-t[s].x*t[a].y;return n*.5}static isClockWise(t){return Ti.area(t)<0}static triangulateShape(t,e){const n=[],a=[],s=[];ou(t),ru(n,t);let o=t.length;e.forEach(ou);for(let c=0;c<e.length;c++)a.push(o),o+=e[c].length,ru(n,e[c]);const r=Kb.triangulate(n,a);for(let c=0;c<r.length;c+=3)s.push(r.slice(c,c+3));return s}}function ou(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function ru(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Ps extends Ue{constructor(t=new Wa([new dt(.5,.5),new dt(-.5,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,a=[],s=[];for(let r=0,c=t.length;r<c;r++){const l=t[r];o(l)}this.setAttribute("position",new fe(a,3)),this.setAttribute("uv",new fe(s,2)),this.computeVertexNormals();function o(r){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,d=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1;let u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,h=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:h-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:py;let _,b=!1,A,T,C,I;m&&(_=m.getSpacedPoints(d),b=!0,u=!1,A=m.computeFrenetFrames(d,!1),T=new N,C=new N,I=new N),u||(g=0,h=0,p=0,v=0);const M=r.extractPoints(l);let y=M.shape;const R=M.holes;if(!Ti.isClockWise(y)){y=y.reverse();for(let it=0,ut=R.length;it<ut;it++){const P=R[it];Ti.isClockWise(P)&&(R[it]=P.reverse())}}const O=Ti.triangulateShape(y,R),z=y;for(let it=0,ut=R.length;it<ut;it++){const P=R[it];y=y.concat(P)}function G(it,ut,P){return ut||console.error("THREE.ExtrudeGeometry: vec does not exist"),it.clone().addScaledVector(ut,P)}const U=y.length,$=O.length;function X(it,ut,P){let mt,ot,bt;const vt=it.x-ut.x,zt=it.y-ut.y,wt=P.x-it.x,D=P.y-it.y,S=vt*vt+zt*zt,j=vt*D-zt*wt;if(Math.abs(j)>Number.EPSILON){const tt=Math.sqrt(S),lt=Math.sqrt(wt*wt+D*D),nt=ut.x-zt/tt,Ot=ut.y+vt/tt,Tt=P.x-D/lt,Dt=P.y+wt/lt,oe=((Tt-nt)*D-(Dt-Ot)*wt)/(vt*D-zt*wt);mt=nt+vt*oe-it.x,ot=Ot+zt*oe-it.y;const ft=mt*mt+ot*ot;if(ft<=2)return new dt(mt,ot);bt=Math.sqrt(ft/2)}else{let tt=!1;vt>Number.EPSILON?wt>Number.EPSILON&&(tt=!0):vt<-Number.EPSILON?wt<-Number.EPSILON&&(tt=!0):Math.sign(zt)===Math.sign(D)&&(tt=!0),tt?(mt=-zt,ot=vt,bt=Math.sqrt(S)):(mt=vt,ot=zt,bt=Math.sqrt(S/2))}return new dt(mt/bt,ot/bt)}const Z=[];for(let it=0,ut=z.length,P=ut-1,mt=it+1;it<ut;it++,P++,mt++)P===ut&&(P=0),mt===ut&&(mt=0),Z[it]=X(z[it],z[P],z[mt]);const at=[];let pt,It=Z.concat();for(let it=0,ut=R.length;it<ut;it++){const P=R[it];pt=[];for(let mt=0,ot=P.length,bt=ot-1,vt=mt+1;mt<ot;mt++,bt++,vt++)bt===ot&&(bt=0),vt===ot&&(vt=0),pt[mt]=X(P[mt],P[bt],P[vt]);at.push(pt),It=It.concat(pt)}for(let it=0;it<g;it++){const ut=it/g,P=h*Math.cos(ut*Math.PI/2),mt=p*Math.sin(ut*Math.PI/2)+v;for(let ot=0,bt=z.length;ot<bt;ot++){const vt=G(z[ot],Z[ot],mt);gt(vt.x,vt.y,-P)}for(let ot=0,bt=R.length;ot<bt;ot++){const vt=R[ot];pt=at[ot];for(let zt=0,wt=vt.length;zt<wt;zt++){const D=G(vt[zt],pt[zt],mt);gt(D.x,D.y,-P)}}}const Xt=p+v;for(let it=0;it<U;it++){const ut=u?G(y[it],It[it],Xt):y[it];b?(C.copy(A.normals[0]).multiplyScalar(ut.x),T.copy(A.binormals[0]).multiplyScalar(ut.y),I.copy(_[0]).add(C).add(T),gt(I.x,I.y,I.z)):gt(ut.x,ut.y,0)}for(let it=1;it<=d;it++)for(let ut=0;ut<U;ut++){const P=u?G(y[ut],It[ut],Xt):y[ut];b?(C.copy(A.normals[it]).multiplyScalar(P.x),T.copy(A.binormals[it]).multiplyScalar(P.y),I.copy(_[it]).add(C).add(T),gt(I.x,I.y,I.z)):gt(P.x,P.y,f/d*it)}for(let it=g-1;it>=0;it--){const ut=it/g,P=h*Math.cos(ut*Math.PI/2),mt=p*Math.sin(ut*Math.PI/2)+v;for(let ot=0,bt=z.length;ot<bt;ot++){const vt=G(z[ot],Z[ot],mt);gt(vt.x,vt.y,f+P)}for(let ot=0,bt=R.length;ot<bt;ot++){const vt=R[ot];pt=at[ot];for(let zt=0,wt=vt.length;zt<wt;zt++){const D=G(vt[zt],pt[zt],mt);b?gt(D.x,D.y+_[d-1].y,_[d-1].x+P):gt(D.x,D.y,f+P)}}}Q(),et();function Q(){const it=a.length/3;if(u){let ut=0,P=U*ut;for(let mt=0;mt<$;mt++){const ot=O[mt];$t(ot[2]+P,ot[1]+P,ot[0]+P)}ut=d+g*2,P=U*ut;for(let mt=0;mt<$;mt++){const ot=O[mt];$t(ot[0]+P,ot[1]+P,ot[2]+P)}}else{for(let ut=0;ut<$;ut++){const P=O[ut];$t(P[2],P[1],P[0])}for(let ut=0;ut<$;ut++){const P=O[ut];$t(P[0]+U*d,P[1]+U*d,P[2]+U*d)}}n.addGroup(it,a.length/3-it,0)}function et(){const it=a.length/3;let ut=0;yt(z,ut),ut+=z.length;for(let P=0,mt=R.length;P<mt;P++){const ot=R[P];yt(ot,ut),ut+=ot.length}n.addGroup(it,a.length/3-it,1)}function yt(it,ut){let P=it.length;for(;--P>=0;){const mt=P;let ot=P-1;ot<0&&(ot=it.length-1);for(let bt=0,vt=d+g*2;bt<vt;bt++){const zt=U*bt,wt=U*(bt+1),D=ut+mt+zt,S=ut+ot+zt,j=ut+ot+wt,tt=ut+mt+wt;jt(D,S,j,tt)}}}function gt(it,ut,P){c.push(it),c.push(ut),c.push(P)}function $t(it,ut,P){Gt(it),Gt(ut),Gt(P);const mt=a.length/3,ot=x.generateTopUV(n,a,mt-3,mt-2,mt-1);re(ot[0]),re(ot[1]),re(ot[2])}function jt(it,ut,P,mt){Gt(it),Gt(ut),Gt(mt),Gt(ut),Gt(P),Gt(mt);const ot=a.length/3,bt=x.generateSideWallUV(n,a,ot-6,ot-3,ot-2,ot-1);re(bt[0]),re(bt[1]),re(bt[3]),re(bt[1]),re(bt[2]),re(bt[3])}function Gt(it){a.push(c[it*3+0]),a.push(c[it*3+1]),a.push(c[it*3+2])}function re(it){s.push(it.x),s.push(it.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return my(e,n,t)}static fromJSON(t,e){const n=[];for(let s=0,o=t.shapes.length;s<o;s++){const r=e[t.shapes[s]];n.push(r)}const a=t.options.extrudePath;return a!==void 0&&(t.options.extrudePath=new $l[a.type]().fromJSON(a)),new Ps(n,t.options)}}const py={generateTopUV:function(i,t,e,n,a){const s=t[e*3],o=t[e*3+1],r=t[n*3],c=t[n*3+1],l=t[a*3],d=t[a*3+1];return[new dt(s,o),new dt(r,c),new dt(l,d)]},generateSideWallUV:function(i,t,e,n,a,s){const o=t[e*3],r=t[e*3+1],c=t[e*3+2],l=t[n*3],d=t[n*3+1],f=t[n*3+2],u=t[a*3],h=t[a*3+1],p=t[a*3+2],v=t[s*3],g=t[s*3+1],m=t[s*3+2];return Math.abs(r-d)<Math.abs(o-l)?[new dt(o,1-c),new dt(l,1-f),new dt(u,1-p),new dt(v,1-m)]:[new dt(r,1-c),new dt(d,1-f),new dt(h,1-p),new dt(g,1-m)]}};function my(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,a=i.length;n<a;n++){const s=i[n];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Ra extends Rc{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],a=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,a,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ra(t.radius,t.detail)}}class Pc extends Ue{constructor(t=new Wa([new dt(0,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],a=[],s=[],o=[];let r=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let d=0;d<t.length;d++)l(t[d]),this.addGroup(r,c,d),r+=c,c=0;this.setIndex(n),this.setAttribute("position",new fe(a,3)),this.setAttribute("normal",new fe(s,3)),this.setAttribute("uv",new fe(o,2));function l(d){const f=a.length/3,u=d.extractPoints(e);let h=u.shape;const p=u.holes;Ti.isClockWise(h)===!1&&(h=h.reverse());for(let g=0,m=p.length;g<m;g++){const x=p[g];Ti.isClockWise(x)===!0&&(p[g]=x.reverse())}const v=Ti.triangulateShape(h,p);for(let g=0,m=p.length;g<m;g++){const x=p[g];h=h.concat(x)}for(let g=0,m=h.length;g<m;g++){const x=h[g];a.push(x.x,x.y,0),s.push(0,0,1),o.push(x.x,x.y)}for(let g=0,m=v.length;g<m;g++){const x=v[g],_=x[0]+f,b=x[1]+f,A=x[2]+f;n.push(_,b,A),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return gy(e,t)}static fromJSON(t,e){const n=[];for(let a=0,s=t.shapes.length;a<s;a++){const o=e[t.shapes[a]];n.push(o)}return new Pc(n,t.curveSegments)}}function gy(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const a=i[e];t.shapes.push(a.uuid)}else t.shapes.push(i.uuid);return t}class Lc extends Ue{constructor(t=1,e=32,n=16,a=0,s=Math.PI*2,o=0,r=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:a,phiLength:s,thetaStart:o,thetaLength:r},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+r,Math.PI);let l=0;const d=[],f=new N,u=new N,h=[],p=[],v=[],g=[];for(let m=0;m<=n;m++){const x=[],_=m/n;let b=0;m===0&&o===0?b=.5/e:m===n&&c===Math.PI&&(b=-.5/e);for(let A=0;A<=e;A++){const T=A/e;f.x=-t*Math.cos(a+T*s)*Math.sin(o+_*r),f.y=t*Math.cos(o+_*r),f.z=t*Math.sin(a+T*s)*Math.sin(o+_*r),p.push(f.x,f.y,f.z),u.copy(f).normalize(),v.push(u.x,u.y,u.z),g.push(T+b,1-_),x.push(l++)}d.push(x)}for(let m=0;m<n;m++)for(let x=0;x<e;x++){const _=d[m][x+1],b=d[m][x],A=d[m+1][x],T=d[m+1][x+1];(m!==0||o>0)&&h.push(_,b,T),(m!==n-1||c<Math.PI)&&h.push(b,A,T)}this.setIndex(h),this.setAttribute("position",new fe(p,3)),this.setAttribute("normal",new fe(v,3)),this.setAttribute("uv",new fe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Lc(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Vi extends Ue{constructor(t=1,e=.4,n=12,a=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:a,arc:s},n=Math.floor(n),a=Math.floor(a);const o=[],r=[],c=[],l=[],d=new N,f=new N,u=new N;for(let h=0;h<=n;h++)for(let p=0;p<=a;p++){const v=p/a*s,g=h/n*Math.PI*2;f.x=(t+e*Math.cos(g))*Math.cos(v),f.y=(t+e*Math.cos(g))*Math.sin(v),f.z=e*Math.sin(g),r.push(f.x,f.y,f.z),d.x=t*Math.cos(v),d.y=t*Math.sin(v),u.subVectors(f,d).normalize(),c.push(u.x,u.y,u.z),l.push(p/a),l.push(h/n)}for(let h=1;h<=n;h++)for(let p=1;p<=a;p++){const v=(a+1)*h+p-1,g=(a+1)*(h-1)+p-1,m=(a+1)*(h-1)+p,x=(a+1)*h+p;o.push(v,g,x),o.push(g,m,x)}this.setIndex(o),this.setAttribute("position",new fe(r,3)),this.setAttribute("normal",new fe(c,3)),this.setAttribute("uv",new fe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vi(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class vy extends ui{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ae(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vo,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class _y extends ui{static get type(){return"MeshPhongMaterial"}constructor(t){super(),this.isMeshPhongMaterial=!0,this.color=new ae(16777215),this.specular=new ae(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vo,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.combine=Ho,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ss extends ui{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vo,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.combine=Ho,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class xy extends ti{static get type(){return"LineDashedMaterial"}constructor(t){super(),this.isLineDashedMaterial=!0,this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}}class uf extends Oe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ae(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class by extends uf{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ae(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Ur=new _e,lu=new N,cu=new N;class yy{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new dt(512,512),this.map=null,this.mapPass=null,this.matrix=new _e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wc,this._frameExtents=new dt(1,1),this._viewportCount=1,this._viewports=[new Ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;lu.setFromMatrixPosition(t.matrixWorld),e.position.copy(lu),cu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(cu),e.updateMatrixWorld(),Ur.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ur),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ur)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class My extends yy{constructor(){super(new jh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class du extends uf{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.target=new Oe,this.shadow=new My}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const uu=new _e;class hf{constructor(t,e,n=0,a=1/0){this.ray=new Xo(t,e),this.near=n,this.far=a,this.camera=null,this.layers=new Ec,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return uu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(uu),this}intersectObject(t,e=!0,n=[]){return Xl(t,this,n,e),n.sort(hu),n}intersectObjects(t,e=!0,n=[]){for(let a=0,s=t.length;a<s;a++)Xl(t[a],this,n,e);return n.sort(hu),n}}function hu(i,t){return i.distance-t.distance}function Xl(i,t,e,n){let a=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(a=!1),a===!0&&n===!0){const s=i.children;for(let o=0,r=s.length;o<r;o++)Xl(s[o],t,e,!0)}}class fu{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(We(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class ff extends ta{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:gc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=gc);const pu={type:"change"},Dc={type:"start"},pf={type:"end"},ho=new Xo,mu=new Hn,Sy=Math.cos(70*Na.DEG2RAD),He=new N,ln=2*Math.PI,Me={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Nr=1e-6;class Ey extends ff{constructor(t,e=null){super(t,e),this.state=Me.NONE,this.enabled=!0,this.target=new N,this.cursor=new N,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:La.ROTATE,MIDDLE:La.DOLLY,RIGHT:La.PAN},this.touches={ONE:Ta.ROTATE,TWO:Ta.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new N,this._lastQuaternion=new Te,this._lastTargetPosition=new N,this._quat=new Te().setFromUnitVectors(t.up,new N(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new fu,this._sphericalDelta=new fu,this._scale=1,this._panOffset=new N,this._rotateStart=new dt,this._rotateEnd=new dt,this._rotateDelta=new dt,this._panStart=new dt,this._panEnd=new dt,this._panDelta=new dt,this._dollyStart=new dt,this._dollyEnd=new dt,this._dollyDelta=new dt,this._dollyDirection=new N,this._mouse=new dt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Ty.bind(this),this._onPointerDown=wy.bind(this),this._onPointerUp=Ay.bind(this),this._onContextMenu=Uy.bind(this),this._onMouseWheel=Py.bind(this),this._onKeyDown=Ly.bind(this),this._onTouchStart=Dy.bind(this),this._onTouchMove=Iy.bind(this),this._onMouseDown=Cy.bind(this),this._onMouseMove=Ry.bind(this),this._interceptControlDown=Ny.bind(this),this._interceptControlUp=Oy.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(pu),this.update(),this.state=Me.NONE}update(t=null){const e=this.object.position;He.copy(e).sub(this.target),He.applyQuaternion(this._quat),this._spherical.setFromVector3(He),this.autoRotate&&this.state===Me.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,a=this.maxAzimuthAngle;isFinite(n)&&isFinite(a)&&(n<-Math.PI?n+=ln:n>Math.PI&&(n-=ln),a<-Math.PI?a+=ln:a>Math.PI&&(a-=ln),n<=a?this._spherical.theta=Math.max(n,Math.min(a,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+a)/2?Math.max(n,this._spherical.theta):Math.min(a,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=o!=this._spherical.radius}if(He.setFromSpherical(this._spherical),He.applyQuaternion(this._quatInverse),e.copy(this.target).add(He),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const r=He.length();o=this._clampDistance(r*this._scale);const c=r-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),s=!!c}else if(this.object.isOrthographicCamera){const r=new N(this._mouse.x,this._mouse.y,0);r.unproject(this.object);const c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=c!==this.object.zoom;const l=new N(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(r),this.object.updateMatrixWorld(),o=He.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(ho.origin.copy(this.object.position),ho.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ho.direction))<Sy?this.object.lookAt(this.target):(mu.setFromNormalAndCoplanarPoint(this.object.up,this.target),ho.intersectPlane(mu,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Nr||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Nr||this._lastTargetPosition.distanceToSquared(this.target)>Nr?(this.dispatchEvent(pu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?ln/60*this.autoRotateSpeed*t:ln/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){He.setFromMatrixColumn(e,0),He.multiplyScalar(-t),this._panOffset.add(He)}_panUp(t,e){this.screenSpacePanning===!0?He.setFromMatrixColumn(e,1):(He.setFromMatrixColumn(e,0),He.crossVectors(this.object.up,He)),He.multiplyScalar(t),this._panOffset.add(He)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const a=this.object.position;He.copy(a).sub(this.target);let s=He.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*s/n.clientHeight,this.object.matrix),this._panUp(2*e*s/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),a=t-n.left,s=e-n.top,o=n.width,r=n.height;this._mouse.x=a/o*2-1,this._mouse.y=-(s/r)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(ln*this._rotateDelta.x/e.clientHeight),this._rotateUp(ln*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(ln*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-ln*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(ln*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-ln*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),a=.5*(t.pageY+e.y);this._rotateStart.set(n,a)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),a=.5*(t.pageY+e.y);this._panStart.set(n,a)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,a=t.pageY-e.y,s=Math.sqrt(n*n+a*a);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),a=.5*(t.pageX+n.x),s=.5*(t.pageY+n.y);this._rotateEnd.set(a,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(ln*this._rotateDelta.x/e.clientHeight),this._rotateUp(ln*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),a=.5*(t.pageY+e.y);this._panEnd.set(n,a)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,a=t.pageY-e.y,s=Math.sqrt(n*n+a*a);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(t.pageX+e.x)*.5,r=(t.pageY+e.y)*.5;this._updateZoomParameters(o,r)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new dt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function wy(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function Ty(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Ay(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(pf),this.state=Me.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Cy(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case La.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Me.DOLLY;break;case La.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Me.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Me.ROTATE}break;case La.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Me.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Me.PAN}break;default:this.state=Me.NONE}this.state!==Me.NONE&&this.dispatchEvent(Dc)}function Ry(i){switch(this.state){case Me.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Me.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Me.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Py(i){this.enabled===!1||this.enableZoom===!1||this.state!==Me.NONE||(i.preventDefault(),this.dispatchEvent(Dc),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(pf))}function Ly(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function Dy(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Ta.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Me.TOUCH_ROTATE;break;case Ta.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Me.TOUCH_PAN;break;default:this.state=Me.NONE}break;case 2:switch(this.touches.TWO){case Ta.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Me.TOUCH_DOLLY_PAN;break;case Ta.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Me.TOUCH_DOLLY_ROTATE;break;default:this.state=Me.NONE}break;default:this.state=Me.NONE}this.state!==Me.NONE&&this.dispatchEvent(Dc)}function Iy(i){switch(this._trackPointer(i),this.state){case Me.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Me.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Me.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Me.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Me.NONE}}function Uy(i){this.enabled!==!1&&i.preventDefault()}function Ny(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Oy(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const Fi=new hf,Ye=new N,bi=new N,Re=new Te,gu={X:new N(1,0,0),Y:new N(0,1,0),Z:new N(0,0,1)},Or={type:"change"},vu={type:"mouseDown",mode:null},_u={type:"mouseUp",mode:null},xu={type:"objectChange"};class Fy extends ff{constructor(t,e=null){super(void 0,e);const n=new Vy(this);this._root=n;const a=new Gy;this._gizmo=a,n.add(a);const s=new Wy;this._plane=s,n.add(s);const o=this;function r(_,b){let A=b;Object.defineProperty(o,_,{get:function(){return A!==void 0?A:b},set:function(T){A!==T&&(A=T,s[_]=T,a[_]=T,o.dispatchEvent({type:_+"-changed",value:T}),o.dispatchEvent(Or))}}),o[_]=b,s[_]=b,a[_]=b}r("camera",t),r("object",void 0),r("enabled",!0),r("axis",null),r("mode","translate"),r("translationSnap",null),r("rotationSnap",null),r("scaleSnap",null),r("space","world"),r("size",1),r("dragging",!1),r("showX",!0),r("showY",!0),r("showZ",!0),r("minX",-1/0),r("maxX",1/0),r("minY",-1/0),r("maxY",1/0),r("minZ",-1/0),r("maxZ",1/0);const c=new N,l=new N,d=new Te,f=new Te,u=new N,h=new Te,p=new N,v=new N,g=new N,m=0,x=new N;r("worldPosition",c),r("worldPositionStart",l),r("worldQuaternion",d),r("worldQuaternionStart",f),r("cameraPosition",u),r("cameraQuaternion",h),r("pointStart",p),r("pointEnd",v),r("rotationAxis",g),r("rotationAngle",m),r("eye",x),this._offset=new N,this._startNorm=new N,this._endNorm=new N,this._cameraScale=new N,this._parentPosition=new N,this._parentQuaternion=new Te,this._parentQuaternionInv=new Te,this._parentScale=new N,this._worldScaleStart=new N,this._worldQuaternionInv=new Te,this._worldScale=new N,this._positionStart=new N,this._quaternionStart=new Te,this._scaleStart=new N,this._getPointer=zy.bind(this),this._onPointerDown=By.bind(this),this._onPointerHover=ky.bind(this),this._onPointerMove=Hy.bind(this),this._onPointerUp=$y.bind(this),e!==null&&this.connect()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointermove",this._onPointerHover),this.domElement.addEventListener("pointerup",this._onPointerUp),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerHover),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.style.touchAction="auto"}getHelper(){return this._root}pointerHover(t){if(this.object===void 0||this.dragging===!0)return;t!==null&&Fi.setFromCamera(t,this.camera);const e=Fr(this._gizmo.picker[this.mode],Fi);e?this.axis=e.object.name:this.axis=null}pointerDown(t){if(!(this.object===void 0||this.dragging===!0||t!=null&&t.button!==0)&&this.axis!==null){t!==null&&Fi.setFromCamera(t,this.camera);const e=Fr(this._plane,Fi,!0);e&&(this.object.updateMatrixWorld(),this.object.parent.updateMatrixWorld(),this._positionStart.copy(this.object.position),this._quaternionStart.copy(this.object.quaternion),this._scaleStart.copy(this.object.scale),this.object.matrixWorld.decompose(this.worldPositionStart,this.worldQuaternionStart,this._worldScaleStart),this.pointStart.copy(e.point).sub(this.worldPositionStart)),this.dragging=!0,vu.mode=this.mode,this.dispatchEvent(vu)}}pointerMove(t){const e=this.axis,n=this.mode,a=this.object;let s=this.space;if(n==="scale"?s="local":(e==="E"||e==="XYZE"||e==="XYZ")&&(s="world"),a===void 0||e===null||this.dragging===!1||t!==null&&t.button!==-1)return;t!==null&&Fi.setFromCamera(t,this.camera);const o=Fr(this._plane,Fi,!0);if(o){if(this.pointEnd.copy(o.point).sub(this.worldPositionStart),n==="translate")this._offset.copy(this.pointEnd).sub(this.pointStart),s==="local"&&e!=="XYZ"&&this._offset.applyQuaternion(this._worldQuaternionInv),e.indexOf("X")===-1&&(this._offset.x=0),e.indexOf("Y")===-1&&(this._offset.y=0),e.indexOf("Z")===-1&&(this._offset.z=0),s==="local"&&e!=="XYZ"?this._offset.applyQuaternion(this._quaternionStart).divide(this._parentScale):this._offset.applyQuaternion(this._parentQuaternionInv).divide(this._parentScale),a.position.copy(this._offset).add(this._positionStart),this.translationSnap&&(s==="local"&&(a.position.applyQuaternion(Re.copy(this._quaternionStart).invert()),e.search("X")!==-1&&(a.position.x=Math.round(a.position.x/this.translationSnap)*this.translationSnap),e.search("Y")!==-1&&(a.position.y=Math.round(a.position.y/this.translationSnap)*this.translationSnap),e.search("Z")!==-1&&(a.position.z=Math.round(a.position.z/this.translationSnap)*this.translationSnap),a.position.applyQuaternion(this._quaternionStart)),s==="world"&&(a.parent&&a.position.add(Ye.setFromMatrixPosition(a.parent.matrixWorld)),e.search("X")!==-1&&(a.position.x=Math.round(a.position.x/this.translationSnap)*this.translationSnap),e.search("Y")!==-1&&(a.position.y=Math.round(a.position.y/this.translationSnap)*this.translationSnap),e.search("Z")!==-1&&(a.position.z=Math.round(a.position.z/this.translationSnap)*this.translationSnap),a.parent&&a.position.sub(Ye.setFromMatrixPosition(a.parent.matrixWorld)))),a.position.x=Math.max(this.minX,Math.min(this.maxX,a.position.x)),a.position.y=Math.max(this.minY,Math.min(this.maxY,a.position.y)),a.position.z=Math.max(this.minZ,Math.min(this.maxZ,a.position.z));else if(n==="scale"){if(e.search("XYZ")!==-1){let r=this.pointEnd.length()/this.pointStart.length();this.pointEnd.dot(this.pointStart)<0&&(r*=-1),bi.set(r,r,r)}else Ye.copy(this.pointStart),bi.copy(this.pointEnd),Ye.applyQuaternion(this._worldQuaternionInv),bi.applyQuaternion(this._worldQuaternionInv),bi.divide(Ye),e.search("X")===-1&&(bi.x=1),e.search("Y")===-1&&(bi.y=1),e.search("Z")===-1&&(bi.z=1);a.scale.copy(this._scaleStart).multiply(bi),this.scaleSnap&&(e.search("X")!==-1&&(a.scale.x=Math.round(a.scale.x/this.scaleSnap)*this.scaleSnap||this.scaleSnap),e.search("Y")!==-1&&(a.scale.y=Math.round(a.scale.y/this.scaleSnap)*this.scaleSnap||this.scaleSnap),e.search("Z")!==-1&&(a.scale.z=Math.round(a.scale.z/this.scaleSnap)*this.scaleSnap||this.scaleSnap))}else if(n==="rotate"){this._offset.copy(this.pointEnd).sub(this.pointStart);const r=20/this.worldPosition.distanceTo(Ye.setFromMatrixPosition(this.camera.matrixWorld));let c=!1;e==="XYZE"?(this.rotationAxis.copy(this._offset).cross(this.eye).normalize(),this.rotationAngle=this._offset.dot(Ye.copy(this.rotationAxis).cross(this.eye))*r):(e==="X"||e==="Y"||e==="Z")&&(this.rotationAxis.copy(gu[e]),Ye.copy(gu[e]),s==="local"&&Ye.applyQuaternion(this.worldQuaternion),Ye.cross(this.eye),Ye.length()===0?c=!0:this.rotationAngle=this._offset.dot(Ye.normalize())*r),(e==="E"||c)&&(this.rotationAxis.copy(this.eye),this.rotationAngle=this.pointEnd.angleTo(this.pointStart),this._startNorm.copy(this.pointStart).normalize(),this._endNorm.copy(this.pointEnd).normalize(),this.rotationAngle*=this._endNorm.cross(this._startNorm).dot(this.eye)<0?1:-1),this.rotationSnap&&(this.rotationAngle=Math.round(this.rotationAngle/this.rotationSnap)*this.rotationSnap),s==="local"&&e!=="E"&&e!=="XYZE"?(a.quaternion.copy(this._quaternionStart),a.quaternion.multiply(Re.setFromAxisAngle(this.rotationAxis,this.rotationAngle)).normalize()):(this.rotationAxis.applyQuaternion(this._parentQuaternionInv),a.quaternion.copy(Re.setFromAxisAngle(this.rotationAxis,this.rotationAngle)),a.quaternion.multiply(this._quaternionStart).normalize())}this.dispatchEvent(Or),this.dispatchEvent(xu)}}pointerUp(t){t!==null&&t.button!==0||(this.dragging&&this.axis!==null&&(_u.mode=this.mode,this.dispatchEvent(_u)),this.dragging=!1,this.axis=null)}dispose(){this.disconnect(),this._root.dispose()}attach(t){return this.object=t,this._root.visible=!0,this}detach(){return this.object=void 0,this.axis=null,this._root.visible=!1,this}reset(){this.enabled&&this.dragging&&(this.object.position.copy(this._positionStart),this.object.quaternion.copy(this._quaternionStart),this.object.scale.copy(this._scaleStart),this.dispatchEvent(Or),this.dispatchEvent(xu),this.pointStart.copy(this.pointEnd))}getRaycaster(){return Fi}getMode(){return this.mode}setMode(t){this.mode=t}setTranslationSnap(t){this.translationSnap=t}setRotationSnap(t){this.rotationSnap=t}setScaleSnap(t){this.scaleSnap=t}setSize(t){this.size=t}setSpace(t){this.space=t}}function zy(i){if(this.domElement.ownerDocument.pointerLockElement)return{x:0,y:0,button:i.button};{const t=this.domElement.getBoundingClientRect();return{x:(i.clientX-t.left)/t.width*2-1,y:-(i.clientY-t.top)/t.height*2+1,button:i.button}}}function ky(i){if(this.enabled)switch(i.pointerType){case"mouse":case"pen":this.pointerHover(this._getPointer(i));break}}function By(i){this.enabled&&(document.pointerLockElement||this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.pointerHover(this._getPointer(i)),this.pointerDown(this._getPointer(i)))}function Hy(i){this.enabled&&this.pointerMove(this._getPointer(i))}function $y(i){this.enabled&&(this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.pointerUp(this._getPointer(i)))}function Fr(i,t,e){const n=t.intersectObject(i,!0);for(let a=0;a<n.length;a++)if(n[a].object.visible||e)return n[a];return!1}const fo=new an,Ee=new N(0,1,0),bu=new N(0,0,0),yu=new _e,po=new Te,Ao=new Te,kn=new N,Mu=new _e,us=new N(1,0,0),Bi=new N(0,1,0),hs=new N(0,0,1),mo=new N,os=new N,rs=new N;class Vy extends Oe{constructor(t){super(),this.isTransformControlsRoot=!0,this.controls=t,this.visible=!1}updateMatrixWorld(t){const e=this.controls;e.object!==void 0&&(e.object.updateMatrixWorld(),e.object.parent===null?console.error("TransformControls: The attached 3D object must be a part of the scene graph."):e.object.parent.matrixWorld.decompose(e._parentPosition,e._parentQuaternion,e._parentScale),e.object.matrixWorld.decompose(e.worldPosition,e.worldQuaternion,e._worldScale),e._parentQuaternionInv.copy(e._parentQuaternion).invert(),e._worldQuaternionInv.copy(e.worldQuaternion).invert()),e.camera.updateMatrixWorld(),e.camera.matrixWorld.decompose(e.cameraPosition,e.cameraQuaternion,e._cameraScale),e.camera.isOrthographicCamera?e.camera.getWorldDirection(e.eye).negate():e.eye.copy(e.cameraPosition).sub(e.worldPosition).normalize(),super.updateMatrixWorld(t)}dispose(){this.traverse(function(t){t.geometry&&t.geometry.dispose(),t.material&&t.material.dispose()})}}class Gy extends Oe{constructor(){super(),this.isTransformControlsGizmo=!0,this.type="TransformControlsGizmo";const t=new Nn({depthTest:!1,depthWrite:!1,fog:!1,toneMapped:!1,transparent:!0}),e=new ti({depthTest:!1,depthWrite:!1,fog:!1,toneMapped:!1,transparent:!0}),n=t.clone();n.opacity=.15;const a=e.clone();a.opacity=.5;const s=t.clone();s.color.setHex(16711680);const o=t.clone();o.color.setHex(65280);const r=t.clone();r.color.setHex(255);const c=t.clone();c.color.setHex(16711680),c.opacity=.5;const l=t.clone();l.color.setHex(65280),l.opacity=.5;const d=t.clone();d.color.setHex(255),d.opacity=.5;const f=t.clone();f.opacity=.25;const u=t.clone();u.color.setHex(16776960),u.opacity=.25,t.clone().color.setHex(16776960);const p=t.clone();p.color.setHex(7895160);const v=new Le(0,.04,.1,12);v.translate(0,.05,0);const g=new Yt(.08,.08,.08);g.translate(0,.04,0);const m=new Ue;m.setAttribute("position",new fe([0,0,0,1,0,0],3));const x=new Le(.0075,.0075,.5,3);x.translate(0,.25,0);function _(G,U){const $=new Vi(G,.0075,3,64,U*Math.PI*2);return $.rotateY(Math.PI/2),$.rotateX(Math.PI/2),$}function b(){const G=new Ue;return G.setAttribute("position",new fe([0,0,0,1,1,1],3)),G}const A={X:[[new Mt(v,s),[.5,0,0],[0,0,-Math.PI/2]],[new Mt(v,s),[-.5,0,0],[0,0,Math.PI/2]],[new Mt(x,s),[0,0,0],[0,0,-Math.PI/2]]],Y:[[new Mt(v,o),[0,.5,0]],[new Mt(v,o),[0,-.5,0],[Math.PI,0,0]],[new Mt(x,o)]],Z:[[new Mt(v,r),[0,0,.5],[Math.PI/2,0,0]],[new Mt(v,r),[0,0,-.5],[-Math.PI/2,0,0]],[new Mt(x,r),null,[Math.PI/2,0,0]]],XYZ:[[new Mt(new Ra(.1,0),f.clone()),[0,0,0]]],XY:[[new Mt(new Yt(.15,.15,.01),d.clone()),[.15,.15,0]]],YZ:[[new Mt(new Yt(.15,.15,.01),c.clone()),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new Mt(new Yt(.15,.15,.01),l.clone()),[.15,0,.15],[-Math.PI/2,0,0]]]},T={X:[[new Mt(new Le(.2,0,.6,4),n),[.3,0,0],[0,0,-Math.PI/2]],[new Mt(new Le(.2,0,.6,4),n),[-.3,0,0],[0,0,Math.PI/2]]],Y:[[new Mt(new Le(.2,0,.6,4),n),[0,.3,0]],[new Mt(new Le(.2,0,.6,4),n),[0,-.3,0],[0,0,Math.PI]]],Z:[[new Mt(new Le(.2,0,.6,4),n),[0,0,.3],[Math.PI/2,0,0]],[new Mt(new Le(.2,0,.6,4),n),[0,0,-.3],[-Math.PI/2,0,0]]],XYZ:[[new Mt(new Ra(.2,0),n)]],XY:[[new Mt(new Yt(.2,.2,.01),n),[.15,.15,0]]],YZ:[[new Mt(new Yt(.2,.2,.01),n),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new Mt(new Yt(.2,.2,.01),n),[.15,0,.15],[-Math.PI/2,0,0]]]},C={START:[[new Mt(new Ra(.01,2),a),null,null,null,"helper"]],END:[[new Mt(new Ra(.01,2),a),null,null,null,"helper"]],DELTA:[[new Bn(b(),a),null,null,null,"helper"]],X:[[new Bn(m,a.clone()),[-1e3,0,0],null,[1e6,1,1],"helper"]],Y:[[new Bn(m,a.clone()),[0,-1e3,0],[0,0,Math.PI/2],[1e6,1,1],"helper"]],Z:[[new Bn(m,a.clone()),[0,0,-1e3],[0,-Math.PI/2,0],[1e6,1,1],"helper"]]},I={XYZE:[[new Mt(_(.5,1),p),null,[0,Math.PI/2,0]]],X:[[new Mt(_(.5,.5),s)]],Y:[[new Mt(_(.5,.5),o),null,[0,0,-Math.PI/2]]],Z:[[new Mt(_(.5,.5),r),null,[0,Math.PI/2,0]]],E:[[new Mt(_(.75,1),u),null,[0,Math.PI/2,0]]]},M={AXIS:[[new Bn(m,a.clone()),[-1e3,0,0],null,[1e6,1,1],"helper"]]},y={XYZE:[[new Mt(new Lc(.25,10,8),n)]],X:[[new Mt(new Vi(.5,.1,4,24),n),[0,0,0],[0,-Math.PI/2,-Math.PI/2]]],Y:[[new Mt(new Vi(.5,.1,4,24),n),[0,0,0],[Math.PI/2,0,0]]],Z:[[new Mt(new Vi(.5,.1,4,24),n),[0,0,0],[0,0,-Math.PI/2]]],E:[[new Mt(new Vi(.75,.1,2,24),n)]]},R={X:[[new Mt(g,s),[.5,0,0],[0,0,-Math.PI/2]],[new Mt(x,s),[0,0,0],[0,0,-Math.PI/2]],[new Mt(g,s),[-.5,0,0],[0,0,Math.PI/2]]],Y:[[new Mt(g,o),[0,.5,0]],[new Mt(x,o)],[new Mt(g,o),[0,-.5,0],[0,0,Math.PI]]],Z:[[new Mt(g,r),[0,0,.5],[Math.PI/2,0,0]],[new Mt(x,r),[0,0,0],[Math.PI/2,0,0]],[new Mt(g,r),[0,0,-.5],[-Math.PI/2,0,0]]],XY:[[new Mt(new Yt(.15,.15,.01),d),[.15,.15,0]]],YZ:[[new Mt(new Yt(.15,.15,.01),c),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new Mt(new Yt(.15,.15,.01),l),[.15,0,.15],[-Math.PI/2,0,0]]],XYZ:[[new Mt(new Yt(.1,.1,.1),f.clone())]]},F={X:[[new Mt(new Le(.2,0,.6,4),n),[.3,0,0],[0,0,-Math.PI/2]],[new Mt(new Le(.2,0,.6,4),n),[-.3,0,0],[0,0,Math.PI/2]]],Y:[[new Mt(new Le(.2,0,.6,4),n),[0,.3,0]],[new Mt(new Le(.2,0,.6,4),n),[0,-.3,0],[0,0,Math.PI]]],Z:[[new Mt(new Le(.2,0,.6,4),n),[0,0,.3],[Math.PI/2,0,0]],[new Mt(new Le(.2,0,.6,4),n),[0,0,-.3],[-Math.PI/2,0,0]]],XY:[[new Mt(new Yt(.2,.2,.01),n),[.15,.15,0]]],YZ:[[new Mt(new Yt(.2,.2,.01),n),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new Mt(new Yt(.2,.2,.01),n),[.15,0,.15],[-Math.PI/2,0,0]]],XYZ:[[new Mt(new Yt(.2,.2,.2),n),[0,0,0]]]},O={X:[[new Bn(m,a.clone()),[-1e3,0,0],null,[1e6,1,1],"helper"]],Y:[[new Bn(m,a.clone()),[0,-1e3,0],[0,0,Math.PI/2],[1e6,1,1],"helper"]],Z:[[new Bn(m,a.clone()),[0,0,-1e3],[0,-Math.PI/2,0],[1e6,1,1],"helper"]]};function z(G){const U=new Oe;for(const $ in G)for(let X=G[$].length;X--;){const Z=G[$][X][0].clone(),at=G[$][X][1],pt=G[$][X][2],It=G[$][X][3],Xt=G[$][X][4];Z.name=$,Z.tag=Xt,at&&Z.position.set(at[0],at[1],at[2]),pt&&Z.rotation.set(pt[0],pt[1],pt[2]),It&&Z.scale.set(It[0],It[1],It[2]),Z.updateMatrix();const Q=Z.geometry.clone();Q.applyMatrix4(Z.matrix),Z.geometry=Q,Z.renderOrder=1/0,Z.position.set(0,0,0),Z.rotation.set(0,0,0),Z.scale.set(1,1,1),U.add(Z)}return U}this.gizmo={},this.picker={},this.helper={},this.add(this.gizmo.translate=z(A)),this.add(this.gizmo.rotate=z(I)),this.add(this.gizmo.scale=z(R)),this.add(this.picker.translate=z(T)),this.add(this.picker.rotate=z(y)),this.add(this.picker.scale=z(F)),this.add(this.helper.translate=z(C)),this.add(this.helper.rotate=z(M)),this.add(this.helper.scale=z(O)),this.picker.translate.visible=!1,this.picker.rotate.visible=!1,this.picker.scale.visible=!1}updateMatrixWorld(t){const n=(this.mode==="scale"?"local":this.space)==="local"?this.worldQuaternion:Ao;this.gizmo.translate.visible=this.mode==="translate",this.gizmo.rotate.visible=this.mode==="rotate",this.gizmo.scale.visible=this.mode==="scale",this.helper.translate.visible=this.mode==="translate",this.helper.rotate.visible=this.mode==="rotate",this.helper.scale.visible=this.mode==="scale";let a=[];a=a.concat(this.picker[this.mode].children),a=a.concat(this.gizmo[this.mode].children),a=a.concat(this.helper[this.mode].children);for(let s=0;s<a.length;s++){const o=a[s];o.visible=!0,o.rotation.set(0,0,0),o.position.copy(this.worldPosition);let r;if(this.camera.isOrthographicCamera?r=(this.camera.top-this.camera.bottom)/this.camera.zoom:r=this.worldPosition.distanceTo(this.cameraPosition)*Math.min(1.9*Math.tan(Math.PI*this.camera.fov/360)/this.camera.zoom,7),o.scale.set(1,1,1).multiplyScalar(r*this.size/4),o.tag==="helper"){o.visible=!1,o.name==="AXIS"?(o.visible=!!this.axis,this.axis==="X"&&(Re.setFromEuler(fo.set(0,0,0)),o.quaternion.copy(n).multiply(Re),Math.abs(Ee.copy(us).applyQuaternion(n).dot(this.eye))>.9&&(o.visible=!1)),this.axis==="Y"&&(Re.setFromEuler(fo.set(0,0,Math.PI/2)),o.quaternion.copy(n).multiply(Re),Math.abs(Ee.copy(Bi).applyQuaternion(n).dot(this.eye))>.9&&(o.visible=!1)),this.axis==="Z"&&(Re.setFromEuler(fo.set(0,Math.PI/2,0)),o.quaternion.copy(n).multiply(Re),Math.abs(Ee.copy(hs).applyQuaternion(n).dot(this.eye))>.9&&(o.visible=!1)),this.axis==="XYZE"&&(Re.setFromEuler(fo.set(0,Math.PI/2,0)),Ee.copy(this.rotationAxis),o.quaternion.setFromRotationMatrix(yu.lookAt(bu,Ee,Bi)),o.quaternion.multiply(Re),o.visible=this.dragging),this.axis==="E"&&(o.visible=!1)):o.name==="START"?(o.position.copy(this.worldPositionStart),o.visible=this.dragging):o.name==="END"?(o.position.copy(this.worldPosition),o.visible=this.dragging):o.name==="DELTA"?(o.position.copy(this.worldPositionStart),o.quaternion.copy(this.worldQuaternionStart),Ye.set(1e-10,1e-10,1e-10).add(this.worldPositionStart).sub(this.worldPosition).multiplyScalar(-1),Ye.applyQuaternion(this.worldQuaternionStart.clone().invert()),o.scale.copy(Ye),o.visible=this.dragging):(o.quaternion.copy(n),this.dragging?o.position.copy(this.worldPositionStart):o.position.copy(this.worldPosition),this.axis&&(o.visible=this.axis.search(o.name)!==-1));continue}o.quaternion.copy(n),this.mode==="translate"||this.mode==="scale"?(o.name==="X"&&Math.abs(Ee.copy(us).applyQuaternion(n).dot(this.eye))>.99&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1),o.name==="Y"&&Math.abs(Ee.copy(Bi).applyQuaternion(n).dot(this.eye))>.99&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1),o.name==="Z"&&Math.abs(Ee.copy(hs).applyQuaternion(n).dot(this.eye))>.99&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1),o.name==="XY"&&Math.abs(Ee.copy(hs).applyQuaternion(n).dot(this.eye))<.2&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1),o.name==="YZ"&&Math.abs(Ee.copy(us).applyQuaternion(n).dot(this.eye))<.2&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1),o.name==="XZ"&&Math.abs(Ee.copy(Bi).applyQuaternion(n).dot(this.eye))<.2&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1)):this.mode==="rotate"&&(po.copy(n),Ee.copy(this.eye).applyQuaternion(Re.copy(n).invert()),o.name.search("E")!==-1&&o.quaternion.setFromRotationMatrix(yu.lookAt(this.eye,bu,Bi)),o.name==="X"&&(Re.setFromAxisAngle(us,Math.atan2(-Ee.y,Ee.z)),Re.multiplyQuaternions(po,Re),o.quaternion.copy(Re)),o.name==="Y"&&(Re.setFromAxisAngle(Bi,Math.atan2(Ee.x,Ee.z)),Re.multiplyQuaternions(po,Re),o.quaternion.copy(Re)),o.name==="Z"&&(Re.setFromAxisAngle(hs,Math.atan2(Ee.y,Ee.x)),Re.multiplyQuaternions(po,Re),o.quaternion.copy(Re))),o.visible=o.visible&&(o.name.indexOf("X")===-1||this.showX),o.visible=o.visible&&(o.name.indexOf("Y")===-1||this.showY),o.visible=o.visible&&(o.name.indexOf("Z")===-1||this.showZ),o.visible=o.visible&&(o.name.indexOf("E")===-1||this.showX&&this.showY&&this.showZ),o.material._color=o.material._color||o.material.color.clone(),o.material._opacity=o.material._opacity||o.material.opacity,o.material.color.copy(o.material._color),o.material.opacity=o.material._opacity,this.enabled&&this.axis&&(o.name===this.axis||this.axis.split("").some(function(c){return o.name===c}))&&(o.material.color.setHex(16776960),o.material.opacity=1)}super.updateMatrixWorld(t)}}class Wy extends Mt{constructor(){super(new oi(1e5,1e5,2,2),new Nn({visible:!1,wireframe:!0,side:gn,transparent:!0,opacity:.1,toneMapped:!1})),this.isTransformControlsPlane=!0,this.type="TransformControlsPlane"}updateMatrixWorld(t){let e=this.space;switch(this.position.copy(this.worldPosition),this.mode==="scale"&&(e="local"),mo.copy(us).applyQuaternion(e==="local"?this.worldQuaternion:Ao),os.copy(Bi).applyQuaternion(e==="local"?this.worldQuaternion:Ao),rs.copy(hs).applyQuaternion(e==="local"?this.worldQuaternion:Ao),Ee.copy(os),this.mode){case"translate":case"scale":switch(this.axis){case"X":Ee.copy(this.eye).cross(mo),kn.copy(mo).cross(Ee);break;case"Y":Ee.copy(this.eye).cross(os),kn.copy(os).cross(Ee);break;case"Z":Ee.copy(this.eye).cross(rs),kn.copy(rs).cross(Ee);break;case"XY":kn.copy(rs);break;case"YZ":kn.copy(mo);break;case"XZ":Ee.copy(rs),kn.copy(os);break;case"XYZ":case"E":kn.set(0,0,0);break}break;case"rotate":default:kn.set(0,0,0)}kn.length()===0?this.quaternion.copy(this.cameraQuaternion):(Mu.lookAt(Ye.set(0,0,0),kn,Ee),this.quaternion.setFromRotationMatrix(Mu)),super.updateMatrixWorld(t)}}function Xy(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),a=new Set(Object.keys(i[0].morphAttributes)),s={},o={},r=i[0].morphTargetsRelative,c=new Ue;let l=0;for(let d=0;d<i.length;++d){const f=i[d];let u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const h in f.attributes){if(!n.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;s[h]===void 0&&(s[h]=[]),s[h].push(f.attributes[h]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(r!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const h in f.morphAttributes){if(!a.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;o[h]===void 0&&(o[h]=[]),o[h].push(f.morphAttributes[h])}if(t){let h;if(e)h=f.index.count;else if(f.attributes.position!==void 0)h=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,h,d),l+=h}}if(e){let d=0;const f=[];for(let u=0;u<i.length;++u){const h=i[u].index;for(let p=0;p<h.count;++p)f.push(h.getX(p)+d);d+=i[u].attributes.position.count}c.setIndex(f)}for(const d in s){const f=Su(s[d]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;c.setAttribute(d,f)}for(const d in o){const f=o[d][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[d]=[];for(let u=0;u<f;++u){const h=[];for(let v=0;v<o[d].length;++v)h.push(o[d][v][u]);const p=Su(h);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;c.morphAttributes[d].push(p)}}return c}function Su(i){let t,e,n,a=-1,s=0;for(let l=0;l<i.length;++l){const d=i[l];if(t===void 0&&(t=d.array.constructor),t!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=d.itemSize),e!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=d.normalized),n!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(a===-1&&(a=d.gpuType),a!==d.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=d.count*e}const o=new t(s),r=new hn(o,e,n);let c=0;for(let l=0;l<i.length;++l){const d=i[l];if(d.isInterleavedBufferAttribute){const f=c/e;for(let u=0,h=d.count;u<h;u++)for(let p=0;p<e;p++){const v=d.getComponent(u,p);r.setComponent(u+f,p,v)}}else o.set(d.array,c);c+=d.count*e}return a!==void 0&&(r.gpuType=a),r}function qy(i,t,e,n){if(!i||i.kind==="box"||!i.kind)return new Yt(t,e,n);if(i.kind==="sapata")return jy(i,t,e,n);let a;if(i.kind==="cylinder")a=new Le(1,1,1,48,1),a.rotateZ(Math.PI/2),a.scale(t,e/2,n/2),a.computeVertexNormals();else{const s=new Wa;i.profile.forEach(([o,r],c)=>{const l=(.5-o)*n,d=(r-.5)*e;c?s.lineTo(l,d):s.moveTo(l,d)}),s.closePath(),a=new Ps(s,{depth:t,bevelEnabled:!1}),a.translate(0,0,-t/2),a.rotateY(Math.PI/2)}return a}function jy(i,t,e,n){const a=i.tb*e,s=e-a,o=i.pl*t,r=i.pw*n,c=i.fl*t,l=i.fw*n,d=Math.min(i.fd*e,s),f=(p,v,g,m)=>{const x=new Yt(p,v,g).toNonIndexed();return x.translate(0,m+v/2-e/2,0),x},u=[f(t,a,n,0)];if(c>0&&l>0&&d>.01){s-d>.01&&u.push(f(o,s-d,r,a));const p=new Wa;p.moveTo(-o/2,-r/2),p.lineTo(o/2,-r/2),p.lineTo(o/2,r/2),p.lineTo(-o/2,r/2),p.closePath();const v=new Vl;v.moveTo(-c/2,-l/2),v.lineTo(-c/2,l/2),v.lineTo(c/2,l/2),v.lineTo(c/2,-l/2),v.closePath(),p.holes.push(v);const g=new Ps(p,{depth:d,bevelEnabled:!1});g.rotateX(-Math.PI/2),g.translate(0,e/2-d,0),u.push(g)}else u.push(f(o,s,r,a));const h=Xy(u);return u.forEach(p=>p.dispose()),h}function Yy(i){const t=new ae(i);return .2126*t.r+.7152*t.g+.0722*t.b}function go(i,{color:t="#4b5563",size:e=64,bg:n=null,font:a='"Barlow Condensed", Arial, sans-serif'}={}){const s=document.createElement("canvas"),o=s.getContext("2d");o.font=`600 ${e}px ${a}`;const r=Math.ceil(o.measureText(i).width)+40;s.width=r,s.height=e+30,o.font=`600 ${e}px ${a}`,n&&(o.fillStyle=n,o.beginPath(),o.roundRect(0,0,s.width,s.height,14),o.fill()),o.fillStyle=t,o.textBaseline="middle",o.textAlign="center",o.fillText(i,s.width/2,s.height/2+3);const c=new nf(s);c.colorSpace=en;const l=new Ob(new tf({map:c,transparent:!0,depthWrite:!1}));return l.userData.aspect=s.width/s.height,l}function mf(i){const t=[[0,0,0],[0,0,0],[0,0,0]];if(i.forEach((s,o)=>{t[o][s]=1}),t[0][0]*(t[1][1]*t[2][2]-t[1][2]*t[2][1])-t[0][1]*(t[1][0]*t[2][2]-t[1][2]*t[2][0])+t[0][2]*(t[1][0]*t[2][1]-t[1][1]*t[2][0])<0){const s=i[2]!==1?i[2]:i[0];for(let o=0;o<3;o++)if(i[o]===s)for(let r=0;r<3;r++)t[o][r]*=-1}const n=new _e().set(t[0][0],t[0][1],t[0][2],0,t[1][0],t[1][1],t[1][2],0,t[2][0],t[2][1],t[2][2],0,0,0,0,1),a=new Te().setFromRotationMatrix(n);return[a.x,a.y,a.z,a.w]}const Eu=(i,t)=>{const e=String((i==null?void 0:i.obraSigla)||(i==null?void 0:i.obraKey)||"").trim().toUpperCase(),n=String((t==null?void 0:t.nome)||"").trim().toUpperCase();return e&&n?`${e}|${n}`:""},Xi=new Map,wu=new Map,zr=i=>{const t=atob(i),e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n);return e.buffer};function gf(i){let t=wu.get(i);if(t)return t;const e=Xi.get(i);if(!e||!e.p||!e.i||!Array.isArray(e.d))return null;try{const n=new Uint16Array(zr(e.p)),a=new Float32Array(n.length);for(let o=0;o<n.length;o++)a[o]=n[o]/65535;const s=e.w===4?new Uint32Array(zr(e.i)):new Uint16Array(zr(e.i));return t={pos:a,idx:s,d:e.d.map(Number)},wu.set(i,t),t}catch{return Xi.set(i,null),null}}async function Zy(i){var e;const t=[...new Set(i.filter(Boolean))].filter(n=>!Xi.has(n));if(t.length){const n=await Pp(t);for(const a of t)Xi.set(a,null);for(const a of n)Xi.set(a.chave,a.doc),((e=a.doc)==null?void 0:e.vr)>0&&a.doc.vr<=1&&jf.set(a.chave,a.doc.vr)}return i.filter(n=>n&&Xi.get(n))}const ql=i=>!!i&&!!Xi.get(i),Ky=(()=>{const i=[[0,1,2,1],[0,2,1,-1],[1,0,2,-1],[1,2,0,1],[2,0,1,1],[2,1,0,-1]],t=[];for(const[e,n,a,s]of i)for(let o=0;o<8;o++){const r=[o&1?-1:1,o&2?-1:1,o&4?-1:1];if(s*r[0]*r[1]*r[2]!==1)continue;const c=[e,n,a].filter((d,f)=>d!==f).length,l=r.filter(d=>d<0).length;t.push({perm:[e,n,a],sg:r,rank:c*10+l})}return t.sort((e,n)=>e.rank-n.rank)})();function Jy(i,t){let e=null,n=1/0;for(const a of Ky){let s=0;for(let o=0;o<3;o++)s+=Math.log(Math.max(i[a.perm[o]],1e-6)/Math.max(t[o],1e-6))**2;s<n-1e-6&&(n=s,e=a)}return e}function Qy(i,t,e,n){const a=gf(i);if(!a)return null;const s=[t,e,n],o=Jy(a.d,s),r=a.pos.length/3,c=new Float32Array(a.pos.length);for(let f=0;f<r;f++)for(let u=0;u<3;u++){const h=(a.pos[f*3+o.perm[u]]-.5)*o.sg[u];c[f*3+u]=h*s[u]}const l=new Ue;l.setAttribute("position",new hn(c,3)),l.setIndex(new hn(a.idx.slice(),1));const d=l.toNonIndexed();return l.dispose(),d.computeVertexNormals(),d}function tM(i){const t=gf(i);return t?t.idx.length/3:0}const Qe=-112,Pe=.5,vo=(i,t)=>i[0]*t[0]+i[1]*t[1]+i[2]*t[2],eM=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]];function vf(i){const[t,e,n,a]=i;return[[1-2*(e*e+n*n),2*(t*e+n*a),2*(t*n-e*a)],[2*(t*e-n*a),1-2*(t*t+n*n),2*(e*n+t*a)],[2*(t*n+e*a),2*(e*n-t*a),1-2*(t*t+e*e)]]}function _f(i){const t=i.map(a=>[a[0],a[1]]).sort((a,s)=>a[0]-s[0]||a[1]-s[1]),e=(a,s,o)=>(s[0]-a[0])*(o[1]-a[1])-(s[1]-a[1])*(o[0]-a[0]),n=a=>{const s=[];for(const o of a){for(;s.length>=2&&e(s[s.length-2],s[s.length-1],o)<=1e-9;)s.pop();s.push(o)}return s.pop(),s};return[...n(t),...n(t.reverse())]}function nM(i,t,e){const n=i.shape;if(!i.apoio||(n==null?void 0:n.kind)!=="prism"||!Array.isArray(n.profile)||Math.abs(e[0][0])<.999)return null;const a=_f(n.profile.map(([o,r])=>{const c=(o-.5)*i.w,l=(r-.5)*i.h;return[t[2]+e[1][2]*l+e[2][2]*c,t[1]+e[1][1]*l+e[2][1]*c]})),s=a.length===4&&a.every((o,r)=>{const c=a[(r+1)%4];return Math.abs(o[0]-c[0])<1e-6||Math.abs(o[1]-c[1])<1e-6});return a.length<3||s?null:a}function De(i,t,e){const n=vf(e),a=[i.l/2,i.h/2,i.w/2],s=[0,1,2].map(o=>Math.abs(n[0][o])*a[0]+Math.abs(n[1][o])*a[1]+Math.abs(n[2][o])*a[2]);return{c:t,ax:n,h:a,half:s,min:[t[0]-s[0],t[1]-s[1],t[2]-s[2]],max:[t[0]+s[0],t[1]+s[1],t[2]+s[2]],wedge:nM(i,t,n)}}function Tu(i){if(i.wedge)return i.wedge;const t=[];for(const e of[-1,1])for(const n of[-1,1])for(const a of[-1,1]){const s=[0,1,2].map(o=>e*i.h[0]*i.ax[0][o]+n*i.h[1]*i.ax[1][o]+a*i.h[2]*i.ax[2][o]);t.push([i.c[2]+s[2],i.c[1]+s[1]])}return _f(t)}function iM(i,t,e){for(const n of[i,t])for(let a=0;a<n.length;a++){const s=n[a],o=n[(a+1)%n.length],r=o[1]-s[1],c=s[0]-o[0],l=Math.hypot(r,c);if(l<1e-9)continue;const d=v=>{let g=1/0,m=-1/0;for(const x of v){const _=(x[0]*r+x[1]*c)/l;g=Math.min(g,_),m=Math.max(m,_)}return[g,m]},[f,u]=d(i),[h,p]=d(t);if(Math.min(u,p)-Math.max(f,h)<=e)return!0}return!1}function Ic(i,t,e=Pe){for(let s=0;s<3;s++)if(i.min[s]>=t.max[s]-e||t.min[s]>=i.max[s]-e)return!1;if(i.wedge||t.wedge)return!iM(Tu(i),Tu(t),e);const n=[t.c[0]-i.c[0],t.c[1]-i.c[1],t.c[2]-i.c[2]],a=s=>{const o=vo(s,s);if(o<1e-9)return!1;const r=1/Math.sqrt(o),c=[s[0]*r,s[1]*r,s[2]*r];let l=0,d=0;for(let f=0;f<3;f++)l+=Math.abs(vo(i.ax[f],c))*i.h[f],d+=Math.abs(vo(t.ax[f],c))*t.h[f];return Math.abs(vo(n,c))>=l+d-e};for(let s=0;s<3;s++)if(a(i.ax[s])||a(t.ax[s]))return!1;for(let s=0;s<3;s++)for(let o=0;o<3;o++)if(a(eM(i.ax[s],t.ax[o])))return!1;return!0}function xf(i){const t=i.ext;return!(t!=null&&t.aberta)||!(i.L>t.fechada+50)?null:[Math.min(320,t.fechada*.22),i.L-t.fechada*.42]}const bf=(i,t)=>i[0]>=0&&i[0]<=t.L&&i[2]>=0&&i[2]<=t.W;function fs(i,t,e,n,a){const s=De(i,t,e),o=bf(t,a)?0:Qe,r=new Set([o]);for(const l of n)l.max[0]<=s.min[0]+Pe||l.min[0]>=s.max[0]-Pe||l.max[2]<=s.min[2]+Pe||l.min[2]>=s.max[2]-Pe||l.max[1]>o&&r.add(+l.max[1].toFixed(2));for(const l of[...r].sort((d,f)=>d-f)){const d=l+s.half[1],f=De(i,[t[0],d,t[2]],e);if(!n.some(u=>Ic(f,u)))return[t[0],d,t[2]]}const c=Math.max(o,...n.map(l=>l.max[1]));return[t[0],c+s.half[1],t[2]]}function kr(i,t,e,n,{angleTol:a=90,maxDist:s=1/0,alignX:o=!1}={}){const r=[i.l,i.h,i.w],c=r.indexOf(Math.min(...r)),l=vf(e)[c];if(Math.abs(l[0])>.5||Math.hypot(l[1],l[2])<1e-6)return null;const d=Math.atan2(l[2],l[1]),f=De(i,t,e);let u=null;for(const p of n){if(!p.wedge)continue;const v=p.max[0]>f.min[0]+1&&p.min[0]<f.max[0]-1;if(!v&&!o)continue;const g=p.wedge;for(let m=0;m<g.length;m++){const x=g[m],_=g[(m+1)%g.length],b=_[0]-x[0],A=_[1]-x[1],T=Math.hypot(b,A);if(T<5)continue;const C=A/T,I=-b/T;if(Math.abs(C)<.2||I<-.05||Math.sign(C)!==Math.sign(t[2]-(x[0]+_[0])/2)&&Math.abs(t[2]-(x[0]+_[0])/2)>1)continue;let M=Math.atan2(C,I)-d;if(M=Math.atan2(Math.sin(M),Math.cos(M)),Math.abs(M)>Math.PI/2&&(M=Math.atan2(Math.sin(M+Math.PI),Math.cos(M+Math.PI))),Math.abs(M)*180/Math.PI>a)continue;const y=new Float64Array(4),R=Math.sin(M/2),F=Math.cos(M/2),[O,z,G,U]=e;y[0]=F*O+R*U,y[1]=F*z-R*G,y[2]=F*G+R*z,y[3]=F*U-R*O;const $=[y[0],y[1],y[2],y[3]],X=De(i,t,$).half,Z=p.min[1]+X[1],at=x[0]+(r[c]/2-I*(Z-x[1])+.1)/C,pt=Math.abs(at-t[2]);if(pt>s||u&&pt>=u.dist)continue;const It=v?t[0]:(p.min[0]+p.max[0])/2;u={dist:pt,p:[It,Z,at],q:$}}}if(!u)return null;const h=De(i,u.p,u.q);return{p:u.p,q:u.q,clear:!n.some(p=>Ic(h,p))}}function Ea(i,t,e,n){const a=De(i,[0,0,0],t),[s,o,r]=a.half,c=40,l=Math.max(n.L,1500)+600;for(let d=160;d<6e3;d+=60){const f=-d-r;for(let u=-250;u+2*s<l;u+=50){const h=[u+s,Qe+o,f],p=De(i,h,t),v=c/2;if(!e.some(g=>g.min[0]<p.max[0]+v&&g.max[0]>p.min[0]-v&&g.min[2]<p.max[2]+v&&g.max[2]>p.min[2]-v&&g.min[1]<p.max[1]&&g.max[1]>p.min[1]))return h}}return[0,Qe+o,-6e3]}const Fo=(i,t)=>!!i&&bf(i.p,t);function yf(i,t,e){const n=new Map;for(const m of i){const x=t[m.id];x&&n.set(m.id,De(m,x.p,x.q))}const a=new Map,s=(m,x,_)=>{a.has(m)||a.set(m,[]),a.get(m).push({level:x,text:_})},o=i.filter(m=>n.has(m.id));for(let m=0;m<o.length;m++){const x=n.get(o[m].id);for(let _=m+1;_<o.length;_++){const b=n.get(o[_].id);Ic(x,b)&&(s(o[m].id,"bad",`Colide com ${o[_].nome}`),s(o[_].id,"bad",`Colide com ${o[m].nome}`))}}let r=0,c=0,l=0,d=0,f=0,u=0,h=1/0,p=-1/0,v=0;for(const m of o){const x=t[m.id],_=n.get(m.id);if(_.min[1]<Qe-Pe&&s(m.id,"bad","Abaixo do solo"),!Fo(x,e))continue;u++;const b=m.peso||0;r+=b,d+=x.p[0]*b,f+=x.p[2]*b,x.p[0]<e.L/2?c+=b:l+=b,h=Math.min(h,_.min[0]),p=Math.max(p,_.max[0]),v=Math.max(v,_.max[1]),_.min[1]<-Pe&&s(m.id,"bad","Atravessa o piso da carroceria");const A=xf(e);if(A&&_.min[1]<=Pe&&(_.min[0]>A[0]+Pe&&_.min[0]<A[1]-Pe||_.max[0]>A[0]+Pe&&_.max[0]<A[1]-Pe)&&s(m.id,"bad","Ponta no vão da carreta aberta, sem piso embaixo"),2*_.half[1]>3*Math.min(2*_.half[0],2*_.half[2])&&2*_.half[1]>60){const C=[m.l,m.h,m.w],I=Math.abs(_.ax[C.indexOf(Math.min(...C))][1]);I>.05&&I<.6&&i.some(R=>R.cavalete&&n.has(R.id)&&n.get(R.id).max[0]>_.min[0]+1&&n.get(R.id).min[0]<_.max[0]-1)||i.some(R=>R.cavalete&&n.has(R.id)&&(()=>{const F=n.get(R.id);return F.max[0]>_.min[0]+1&&F.min[0]<_.max[0]-1&&F.min[2]<_.max[2]+40&&F.max[2]>_.min[2]-40})())||s(m.id,"warn","Em pé e estreita: sem paredes ela tomba, use cavalete e amarração")}(_.max[2]>e.W+Pe||_.min[2]<-Pe)&&s(m.id,"warn",`Excede a largura da carroceria (${Math.round(_.max[2]-_.min[2])} cm)`),_.max[1]>e.H+Pe&&s(m.id,"warn",`Passa da altura máxima de carga (${Math.round(_.max[1])} > ${e.H} cm)`),_.max[0]>e.L+Pe&&s(m.id,"warn",`Balanço traseiro de ${Math.round(_.max[0]-e.L)} cm`),_.min[0]<-Pe&&s(m.id,"warn",`Avança ${Math.round(-_.min[0])} cm sobre a cabine`);let T=_.min[1]<=Pe?0:-1;if(T<0)for(const C of o){if(C===m)continue;const I=n.get(C.id);if(I.max[0]>_.min[0]+Pe&&I.min[0]<_.max[0]-Pe&&I.max[2]>_.min[2]+Pe&&I.min[2]<_.max[2]-Pe&&Math.abs(I.max[1]-_.min[1])<6){T=1;break}}T<0&&s(m.id,"warn","Sem apoio embaixo")}const g=Math.max(1,c+l);return{alerts:a,stats:{count:u,weight:r,weightPct:e.maxWeight?r/e.maxWeight*100:0,over:e.maxWeight&&r>e.maxWeight+.01,frontPct:c/g*100,rearPct:l/g*100,cogX:r?d/r:e.L/2,cogZ:r?f/r:e.W/2,usedLength:u?Math.max(0,p-Math.max(0,h)):0,topHeight:v}}}const Fe=(i,t={})=>new vy({color:i,roughness:.5,metalness:.1,...t}),Au=()=>new _y({color:1911874,specular:10466518,shininess:110,side:gn});function aM({L:i,W:t,cab:e=null,groundY:n=-112,ext:a=null}){const s=!!(a!=null&&a.aberta)&&i>a.fechada+50,o=new On,r=!!e,c=(e==null?void 0:e.L)||0,l=e?Math.min(270,Math.max(190,e.L*.4)):230,d=Math.min((e==null?void 0:e.W)||250,262),f=n+Math.max((e==null?void 0:e.H)||342,200),u=n+98,h=f-u,v=-(l+26),g=6,m=2840008,x=2047902,_=2765115,b=13225686,A=(P,mt,ot,bt,vt,zt=o)=>{const wt=new Mt(P,mt);return wt.position.set(ot,bt,vt),zt.add(wt),wt},T=new On;T.position.set(v,u,t/2),o.add(T);const C=[[0,0],[0,.5],[.12,.985],[.2,1],[.8,1],[.97,.97],[1,.9],[1,0]],I=new Wa;C.forEach(([P,mt],ot)=>ot?I.lineTo(P*l,mt*h):I.moveTo(P*l,mt*h));const M=d-g*2,y=new Ps(I,{depth:M,bevelEnabled:!0,bevelSize:g,bevelThickness:g,bevelSegments:3,curveSegments:4});y.translate(0,0,-M/2);const R=Fe(m,{roughness:.35,metalness:.25});A(y,R,0,0,0,T);const F=d/2+g,O=.12*l,z=.485*h,G=Math.hypot(O,z),U=A(new Yt(G*.92,2,d*.86),Au(),O/2-z/G*(g+1),.5*h+z/2+O/G*(g+1),0,T);U.rotation.z=Math.atan2(z,O);const $=new Wa;[[.17,.58],[.62,.58],[.62,.9],[.25,.9]].forEach(([P,mt],ot)=>ot?$.lineTo(P*l,mt*h):$.moveTo(P*l,mt*h));for(const P of[-1,1])A(new Pc($),Au(),0,0,P*(F+.6),T);A(new Yt(l*.78,h*.05,d+g*2+1.4),Fe(15331063,{roughness:.6}),l*.52,h*.33,0,T),A(new Yt(.9,h*.74,d+g*2+1.2),Fe(1387107),l*.65,h*.47,0,T);for(const P of[-1,1])A(new Yt(14,3,3),Fe(14673390),l*.57,h*.5,P*(F+1.8),T);const X=-g-1.2;A(new Yt(3,h*.26,d*.56),Fe(1843755,{roughness:.7}),X,h*.26,0,T);for(let P=0;P<4;P++)A(new Yt(2,2.2,d*.52),Fe(9082019,{metalness:.6}),X-1.2,h*(.16+P*.065),0,T);A(new Yt(3,12,12),Fe(16742912,{emissive:5908992}),X-1.6,h*.31,0,T);const Z=new Nn({color:16774084});for(const P of[-1,1])A(new Yt(3,h*.075,d*.13),Z,X-.4,h*.34,P*d*.4,T),A(new Yt(3,h*.035,d*.1),new Nn({color:16751900}),X-.4,h*.25,P*d*.4,T);A(new Yt(9,26,d+g*2-6),Fe(_,{roughness:.7}),-g-4,-50,0,T),A(new Yt(l*.3,44,d*.58),Fe(_,{roughness:.8}),l*.15,-22,0,T);const at=A(new Yt(l*.26,16,d*.92),Fe(x,{roughness:.4,metalness:.3}),l*.2,h+8,0,T);at.rotation.z=-.16;for(let P=-2;P<=2;P++)A(new Yt(6,6,12),new Nn({color:16762941}),l*.08,h+15,P*22,T);for(const P of[-1,1])A(new Yt(4,4,22),Fe(1053980),l*.13,h*.7,P*(F+8),T),A(new Yt(5,34,14),Fe(1053980,{roughness:.4}),l*.13,h*.66,P*(F+19),T);for(const P of[-1,1]){A(new Yt(70,3,34),Fe(10134448,{metalness:.5,roughness:.4}),l*.5,-6,P*(F+12),T);const mt=A(new Le(26,26,130,22),Fe(b,{metalness:.7,roughness:.3}),l*.78,-30,P*(F-4),T);mt.rotation.z=Math.PI/2}A(new Le(7,7,h*.95,14),Fe(13883616,{metalness:.85,roughness:.2}),l+14,h*.5,d/2-10,T);const pt=Fe(1711911,{roughness:.8}),It=r?v+Math.max(c,l+200):0,Xt=It-(v+30);for(const P of[-1,1])A(new Yt(Xt,18,12),pt,v+30+Xt/2,-30,t/2+P*52);if(!s)A(new Yt(Math.max(i-10,10),24,Math.min(t*.55,150)),pt,(i-10)/2+5,-26,t/2);else{const P=Math.min(320,a.fechada*.22),mt=a.fechada*.42;A(new Yt(P,24,Math.min(t*.55,150)),pt,P/2,-26,t/2),A(new Yt(mt,24,Math.min(t*.55,150)),pt,i-mt/2,-26,t/2)}A(new Yt(8,14,Math.min(t*.9,240)),Fe(11778758,{metalness:.5}),i-6,-30,t/2);for(const P of[-1,1])A(new Yt(3,8,14),new Nn({color:16723245}),i+1,-22,t/2+P*100);const Q=Fe(1316636,{roughness:.95,metalness:0}),et=Fe(13094358,{metalness:.85,roughness:.28}),yt=48,gt=Fe(1909548,{roughness:.75}),$t=(P,mt,ot)=>{const bt=new Mt(new Le(yt+7,yt+7,ot,26,1,!0,Math.PI/2,Math.PI),gt);bt.material.side=gn,bt.rotation.x=Math.PI/2,bt.position.set(P,n+yt,mt),o.add(bt)},jt=(P,mt,ot)=>{const bt=new On;bt.add(new Mt(new Le(yt,yt,30,28),Q));for(const vt of[-1,1]){const zt=new Mt(new Le(31,31,2,24),et);zt.position.y=vt*15.4;const wt=new Mt(new Le(12,12,4,16),Fe(3752527,{metalness:.7}));wt.position.y=vt*16.6,bt.add(zt,wt)}return bt.rotation.x=Math.PI/2,bt.position.set(P,n+yt,mt),o.add(bt),bt},Gt=Math.min(t*.4,105),re=(P,mt)=>{jt(P,t/2+mt*(Gt+17)),jt(P,t/2+mt*(Gt-17)),$t(P,t/2+mt*Gt,72)},it=v+l*.22+6;for(const P of[-1,1])jt(it,t/2+P*(d/2-14)),$t(it,t/2+P*(d/2-14),36);if(r)for(const P of[It-85,It-210])for(const mt of[-1,1])re(P,mt);const ut=s?[i-100,i-220,i-340,i-460]:i>1e3?[i-340,i-220,i-100]:[i-190,i-80];for(const P of ut)for(const mt of[-1,1])re(P,mt);return o}const Br=16747008,Cu={bad:15020589,warn:16098596};class sM{constructor(t,e={}){this.host=t,this.hooks=e,this.space={L:1360,W:260,H:300,maxWeight:25e3},this.entries=new Map,this.selectedId=null,this.gravity=!0,this.labels=!0,this.gizmoMode="off",this.tool="move",this.magnet=!0,this.rotStep=5,this._dirty=!0,this.tween=null,this.geoCache=new Map,this.matCache=new Map,this.labelCache=new Map,this.renderer=new Ib({antialias:!0,alpha:!1}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.outputColorSpace=en,t.appendChild(this.renderer.domElement),this.scene=new Ub,this.scene.background=new ae(15199475),this.camera=new yn(38,1,5,9e4),this.raycaster=new hf,this._bindPointer(),this.controls=new Ey(this.camera,this.renderer.domElement),this.controls.maxPolarAngle=Math.PI*.499,this.controls.addEventListener("change",()=>this.requestRender()),this.scene.add(new by(16777215,12170667,1.6));const n=new du(16777215,1.5);n.position.set(500,900,600),this.scene.add(n);const a=new du(16777215,.45);a.position.set(-600,300,-500),this.scene.add(a),this.root=new On,this.scene.add(this.root),this.spaceGroup=new On,this.pieceGroup=new On,this.root.add(this.spaceGroup,this.pieceGroup),this.shadow=new On,this.shadowFill=new Mt(new oi(1,1),new Nn({color:659744,transparent:!0,opacity:.3,depthWrite:!1})),this.shadowFill.rotation.x=-Math.PI/2,this.shadowLine=new Ma(new lo(new oi(1,1)),new ti({color:Br,depthTest:!1})),this.shadowLine.rotation.x=-Math.PI/2,this.shadowLine.renderOrder=12,this.shadow.add(this.shadowFill,this.shadowLine),this.shadow.visible=!1,this.root.add(this.shadow),this.tc=new Fy(this.camera,this.renderer.domElement),this.tc.setSize(.85),this.tc.addEventListener("change",()=>this.requestRender()),this.tc.addEventListener("dragging-changed",s=>{this.controls.enabled=!s.value}),this.tc.addEventListener("objectChange",()=>this._gizmoChanged(!1)),this.tc.addEventListener("mouseUp",()=>this._gizmoChanged(!0)),this.helper=this.tc.getHelper(),this.scene.add(this.helper),this.helper.visible=!1,this.ro=new ResizeObserver(()=>this.resize()),this.ro.observe(t),this.resize(),this._loop=this._loop.bind(this),this._raf=requestAnimationFrame(this._loop)}requestRender(){this._dirty=!0}resize(){const t=this.host.clientWidth||300,e=this.host.clientHeight||300;this.renderer.setSize(t,e,!1),this.renderer.domElement.style.width="100%",this.renderer.domElement.style.height="100%",this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.requestRender()}_loop(t){var e,n;if(this._raf=requestAnimationFrame(this._loop),this.tween){const a=Math.min(1,(t-this.tween.t0)/this.tween.dur),s=1-Math.pow(1-a,3);this.camera.position.lerpVectors(this.tween.p0,this.tween.p1,s),this.controls.target.lerpVectors(this.tween.c0,this.tween.c1,s),this.controls.update(),a>=1&&(this.tween=null),this._dirty=!0}this._dirty&&(this._dirty=!1,this.renderer.render(this.scene,this.camera),(n=(e=this.hooks).onFrame)==null||n.call(e))}dispose(){cancelAnimationFrame(this._raf),this.ro.disconnect(),this.tc.dispose(),this.controls.dispose(),this.renderer.dispose(),this.renderer.domElement.remove()}_ndc(t){const e=this.renderer.domElement.getBoundingClientRect();return new dt((t.clientX-e.left)/e.width*2-1,-((t.clientY-e.top)/e.height)*2+1)}_pick(t){this.raycaster.setFromCamera(this._ndc(t),this.camera);const e=this.raycaster.intersectObjects([...this.entries.values()].map(n=>n.mesh),!1);return e.length?e[0]:null}_bindPointer(){const t=this.renderer.domElement;let e=null;const n=s=>{if(e){if(!e.started){if(Math.hypot(s.clientX-e.x,s.clientY-e.y)<5)return;e.started=!0,this._dragStart(e)}this._dragMove(e,s)}},a=()=>{var o,r;window.removeEventListener("pointermove",n),window.removeEventListener("pointerup",a),window.removeEventListener("pointercancel",a);const s=e;e=null,s&&(s.started?this._dragEnd(s):s.id||(r=(o=this.hooks).onSelect)==null||r.call(o,null),this.controls.enabled=!0)};t.addEventListener("pointerdown",s=>{var r,c;if(s.button!==0||!this.controls||this.tc.dragging||this.tc.axis)return;const o=this._pick(s);e={id:o?o.object.userData.id:null,x:s.clientX,y:s.clientY,started:!1,hit:o},e.id&&(this.controls.enabled=!1,e.id!==this.selectedId&&((c=(r=this.hooks).onSelect)==null||c.call(r,e.id))),window.addEventListener("pointermove",n),window.addEventListener("pointerup",a),window.addEventListener("pointercancel",a)}),t.addEventListener("pointermove",s=>{var r,c,l,d;if(s.buttons){(c=(r=this.hooks).onHover)==null||c.call(r,null,s);return}const o=this.tc&&(this.tc.axis||this.tc.dragging)?null:this._pick(s);t.style.cursor=o?{move:"grab",rotate:"ew-resize",tilt:"move"}[this.tool]||"grab":"",(d=(l=this.hooks).onHover)==null||d.call(l,o?o.object.userData.id:null,s)}),t.addEventListener("pointerleave",s=>{var o,r;return(r=(o=this.hooks).onHover)==null?void 0:r.call(o,null,s)})}_dragStart(t){const e=this.entries.get(t.id);if(!e){t.id=null;return}this.helper.visible=!1;const n=t.hit.point.clone().sub(this.root.position);t.grab=n,t.offset=[e.pl.p[0]-n.x,e.pl.p[1]-n.y,e.pl.p[2]-n.z],t.others=this._obbs(t.id),t.q0=e.pl.q.slice(),t.tool=this.tool,this.host.classList.add("dragging")}_magnet(t,e,n){const s=De(t.data,e,t.pl.q),o=e[0]>=0&&e[0]<=this.space.L&&e[2]>=0&&e[2]<=this.space.W,r=d=>n.filter(f=>f.min[d]<s.max[d]+30&&f.max[d]>s.min[d]-30&&f.min[1]<s.max[1]&&f.max[1]>s.min[1]),c=e.slice();let l=!1;for(const[d,f,u]of[[0,2,this.space.L],[2,0,this.space.W]]){const h=[];o&&h.push(0,u);for(const v of r(f))h.push(v.min[d],v.max[d]);let p=null;for(const v of h)for(const g of[v-s.min[d],v-s.max[d]])Math.abs(g)<=10&&(p===null||Math.abs(g)<Math.abs(p))&&(p=g);p!==null&&(c[d]+=p,l=!0)}return{p:c,snapped:l}}_showShadow(t,e,n){const a=De(t.data,e,t.pl.q).half;let s=e[1]-a[1];this.gravity||(s=fs(t.data,[e[0],0,e[2]],t.pl.q,this._lastOthers||[],this.space)[1]-a[1]),this.shadow.position.set(e[0],s+.4,e[2]),this.shadow.scale.set(a[0]*2,1,a[2]*2),this.shadowLine.material.color.setHex(n?1226355:Br),this.shadow.visible=!0}_dragMove(t,e){var l,d,f,u,h,p;const n=this.entries.get(t.id);if(!n||!t.grab)return;if(this._lastOthers=t.others,t.tool==="rotate"||t.tool==="tilt"){this._gesture(t,e,n);return}this.raycaster.setFromCamera(this._ndc(e),this.camera);const a=this.raycaster.ray,s=new N;let o=n.pl.p.slice(),r=n.pl.q,c=!1;if(e.shiftKey){const v=new N(this.camera.position.x-(t.grab.x+this.root.position.x),0,this.camera.position.z-(t.grab.z+this.root.position.z)).normalize(),g=new Hn().setFromNormalAndCoplanarPoint(v,t.grab.clone().add(this.root.position));if(!a.intersectPlane(g,s))return;o[1]=s.y+t.offset[1],(d=(l=this.hooks).onGesture)==null||d.call(l,"Erguendo",e)}else{const v=new Hn(new N(0,1,0),-t.grab.y);if(!a.intersectPlane(v,s))return;if(o[0]=s.x-this.root.position.x+t.offset[0],o[2]=s.z-this.root.position.z+t.offset[2],this.magnet){const m=this._magnet(n,o,t.others);o=m.p,c=m.snapped}const g=this.magnet&&kr(n.data,o,n.pl.q,t.others,{angleTol:12,maxDist:25});g!=null&&g.clear?(o=g.p,r=g.q,c=!0):this.gravity?o=fs(n.data,o,n.pl.q,t.others,this.space):o[1]=n.pl.p[1],(u=(f=this.hooks).onGesture)==null||u.call(f,c?"Encaixado":"Movendo",e)}this._apply(n,o,r),this._showShadow(n,o,c),(p=(h=this.hooks).onTransform)==null||p.call(h,t.id,n.pl,!1)}_gesture(t,e,n){var p,v,g,m;const a=e.clientX-t.x,s=e.clientY-t.y,o=e.shiftKey?0:this.rotStep,r=x=>o?Math.round(x/o)*o:Math.round(x*2)/2,c=new Te(...t.q0),l=new Te;let d;if(t.tool==="rotate"){const x=r(a*.5);l.setFromAxisAngle(new N(0,1,0),Na.degToRad(x)).multiply(c),d="Girando "+x+"°"}else{if(!t.axis){if(Math.hypot(a,s)<8)return;t.axis=Math.abs(a)>=Math.abs(s)?"roll":"pitch"}const x=r((t.axis==="roll"?a:-s)*.5),_=t.axis==="roll"?new N(1,0,0):new N(0,0,1);l.copy(c).multiply(new Te().setFromAxisAngle(_,Na.degToRad(x))),d=(t.axis==="roll"?"Tombando ":"Empinando ")+x+"°"}let f=[l.x,l.y,l.z,l.w],u=n.pl.p.slice();const h=t.tool==="tilt"&&this.magnet&&kr(n.data,u,f,t.others,{angleTol:6,maxDist:60});h!=null&&h.clear?(u=h.p,f=h.q,d="Encaixado"):this.gravity&&(u=fs(n.data,u,f,t.others,this.space)),this._apply(n,u,f),this._showShadow(n,u,!!(h!=null&&h.clear)),(v=(p=this.hooks).onGesture)==null||v.call(p,d,e),(m=(g=this.hooks).onTransform)==null||m.call(g,t.id,n.pl,!1)}_dragEnd(t){var n,a,s,o;const e=this.entries.get(t.id);this.host.classList.remove("dragging"),this.shadow.visible=!1,(a=(n=this.hooks).onGesture)==null||a.call(n,null),this.requestRender(),e&&(this.gravity&&this._settleEntry(e),this._attachGizmo(),(o=(s=this.hooks).onTransform)==null||o.call(s,t.id,e.pl,!0))}_gizmoChanged(t){var a,s;const e=this.entries.get(this.selectedId);if(!e)return;const n=e.mesh;e.pl={p:[n.position.x,n.position.y,n.position.z],q:[n.quaternion.x,n.quaternion.y,n.quaternion.z,n.quaternion.w]},t&&this.gravity&&this._settleEntry(e),(s=(a=this.hooks).onTransform)==null||s.call(a,e.data.id,e.pl,t)}_attachGizmo(){const t=this.entries.get(this.selectedId);!t||this.gizmoMode==="off"?(this.tc.detach(),this.helper.visible=!1):(this.tc.setMode(this.gizmoMode),this.tc.attach(t.mesh),this.helper.visible=!0),this.requestRender()}setGizmo(t){this.gizmoMode=t,this._attachGizmo()}setGizmoSpace(t){this.tc.setSpace(t),this.requestRender()}setSnap({move:t=null,rot:e=null}={}){this.tc.setTranslationSnap(t||null),this.tc.setRotationSnap(e?Na.degToRad(e):null),this.rotStep=e||0}setGravity(t){this.gravity=t}setTool(t){this.tool=t,this.renderer.domElement.style.cursor=""}setMagnet(t){this.magnet=t}projectSelected(){const t=this.entries.get(this.selectedId);if(!t)return null;const e=De(t.data,t.pl.p,t.pl.q),n=new N(t.pl.p[0],e.max[1]+12,t.pl.p[2]).add(this.root.position).project(this.camera);if(n.z>1)return null;const a=this.host.clientWidth,s=this.host.clientHeight;return{x:(n.x*.5+.5)*a,y:(-n.y*.5+.5)*s}}setSpace(t){this.space={...t};const{L:e,W:n,H:a}=this.space;this.root.position.set(-e/2,0,-n/2);for(const F of[...this.spaceGroup.children])this.spaceGroup.remove(F),F.traverse(O=>{var z,G,U,$,X,Z;(G=(z=O.geometry)==null?void 0:z.dispose)==null||G.call(z),O.material&&(($=(U=O.material.map)==null?void 0:U.dispose)==null||$.call(U),(Z=(X=O.material).dispose)==null||Z.call(X))});const s=this.spaceGroup,o=Math.max(e,1500)+1600,r=new Mt(new oi(o*2.2,o*1.4),new ss({color:13489891}));r.rotation.x=-Math.PI/2,r.position.set(e/2,Qe-.4,-o*.2+n/2),s.add(r);const c=-300,l=Math.max(e,1500)+500,d=-3200,f=-120,u=new Mt(new oi(l-c,f-d),new Nn({color:12240600}));u.rotation.x=-Math.PI/2,u.position.set((c+l)/2,Qe-.2,(d+f)/2),s.add(u);const h=[];for(let F=Math.ceil(c/100)*100;F<=l;F+=100)h.push(F,Qe+.1,d,F,Qe+.1,f);for(let F=Math.ceil(d/100)*100;F<=f;F+=100)h.push(c,Qe+.1,F,l,Qe+.1,F);const p=new Ue;p.setAttribute("position",new fe(h,3)),s.add(new Ma(p,new ti({color:0,transparent:!0,opacity:.07})));const v=new Fb(new Ue().setFromPoints([[c,d],[l,d],[l,f],[c,f]].map(([F,O])=>new N(F,Qe+.3,O))),new ti({color:16747008}));s.add(v);const g=go("PÁTIO · peças aguardando",{color:"#fff",bg:"#3b4a63",size:52});g.scale.set(30*g.userData.aspect,30,1),g.position.set(c+15*g.userData.aspect+40,Qe+30,f-40),s.add(g);const m=this.space.ext,x=!!(m!=null&&m.aberta)&&e>m.fechada+50,_=x?[[0,Math.min(320,m.fechada*.22)],[e-m.fechada*.42,e]]:[[0,e]],b=new ss({color:9137991});for(const[F,O]of _){const z=new Mt(new Yt(O-F,14,n),b);z.position.set((F+O)/2,-7,n/2),s.add(z)}if(x){const F=new ss({color:2378398}),[,O]=_[0],[z]=_[1];for(const G of[-1,1]){const U=new Mt(new Yt(z-O,18,14),F);U.position.set((O+z)/2,-9,n/2+G*46),s.add(U)}for(let G=O+60;G<z-30;G+=150){const U=new Mt(new Yt(10,10,100),F);U.position.set(G,-5,n/2),s.add(U)}}const A=[];for(const[F,O]of _){for(let z=Math.ceil((F+1)/100)*100;z<O;z+=100)A.push(z,.5,0,z,.5,n);for(let z=100;z<n;z+=100)A.push(F,.5,z,O,.5,z)}const T=new Ue;T.setAttribute("position",new fe(A,3)),s.add(new Ma(T,new ti({color:0,transparent:!0,opacity:.18})));const C=new Yt(e,a,n),I=new Ma(new lo(C),new xy({color:3820131,dashSize:14,gapSize:10,transparent:!0,opacity:.55}));I.computeLineDistances(),I.position.set(e/2,a/2,n/2),s.add(I),C.dispose();const M=go("FRENTE",{color:"#fff",bg:"#4b5563",size:48});M.scale.set(22*M.userData.aspect,22,1),M.position.set(-10,a+24,n/2),s.add(M);const y=go("TRASEIRA",{color:"#1b1200",bg:"#ffb020",size:48});y.scale.set(22*y.userData.aspect,22,1),y.position.set(e+10,a+24,n/2),s.add(y);const R=go(`${(e/100).toFixed(2).replace(".",",")} m × ${(n/100).toFixed(2).replace(".",",")} m · altura máx. ${(a/100).toFixed(2).replace(".",",")} m`,{color:"#475569",size:44});R.scale.set(18*R.userData.aspect,18,1),R.position.set(e/2,Qe+8,n+60),s.add(R),this._buildTruck(e,n,a),this.requestRender()}_buildTruck(t,e){this.spaceGroup.add(aM({L:t,W:e,cab:this.space.cab,groundY:Qe,ext:this.space.ext}))}_geo(t){const e=t.geom&&!t.formaEditada&&ql(t.geom)?t.geom:"",n=`${e||JSON.stringify(t.shape)}|${t.l}|${t.h}|${t.w}`;let a=this.geoCache.get(n);if(!a){const s=e&&Qy(e,t.l,t.h,t.w)||qy(t.shape,t.l,t.h,t.w);a={geo:s,edges:new lo(s,28)},this.geoCache.set(n,a)}return a}_plain(t,e=!1){const n=e?`${t}|2`:t;let a=this.matCache.get(n);return a||(a=new ss({color:t,side:e?gn:ci}),this.matCache.set(n,a)),a}_labelMat(t,e,n){const a=`${t.color}|${t.nome}|${t.l}x${t.w}x${t.h}|${Math.round(e)}|${Math.round(n)}`;let s=this.labelCache.get(a);if(s)return s;const o=Math.min(5,512/Math.max(e,n)),r=Math.max(32,Math.round(e*o)),c=Math.max(32,Math.round(n*o)),l=document.createElement("canvas");l.width=r,l.height=c;const d=l.getContext("2d");d.fillStyle=t.color,d.fillRect(0,0,r,c),d.strokeStyle="rgba(0,0,0,0.2)",d.lineWidth=Math.max(2,Math.min(r,c)*.03),d.strokeRect(0,0,r,c),d.fillStyle=Yy(t.color)>.55?"#1f2937":"#ffffff",d.textAlign="center",d.textBaseline="middle";const f=v=>`600 ${v}px "Barlow Condensed", Arial, sans-serif`;let u=Math.min(c*.34,90);d.font=f(u);const h=d.measureText(t.nome).width;h>r*.9&&(u=Math.max(8,u*(r*.9/h)),d.font=f(u)),u>=9&&d.fillText(t.nome,r/2,c/2);const p=new nf(l);return p.colorSpace=en,p.anisotropy=4,s=new ss({map:p}),this.labelCache.set(a,s),s}_makeEntry(t,e){const{geo:n,edges:a}=this._geo(t),s=n.groups.length>=6,o=s&&(!t.shape||t.shape.kind==="box"||!t.shape.kind);let r=this._plain(t.color,!s);if(o&&this.labels){const u=(h,p)=>this._labelMat(t,h,p);r=[u(t.w,t.h),u(t.w,t.h),u(t.l,t.w),this._plain(t.color),u(t.l,t.h),u(t.l,t.h)]}const c=new Mt(n,r);c.userData.id=t.id,c.add(new Ma(a,new ti({color:0,transparent:!0,opacity:.4})));const l=new Yt(t.l+3,t.h+3,t.w+3),d=new Ma(new lo(l),new ti({color:Br,depthTest:!1}));d.renderOrder=11,d.visible=!1;const f=new Mt(new Yt(t.l+1.5,t.h+1.5,t.w+1.5),new Nn({color:Cu.bad,transparent:!0,opacity:.4,depthWrite:!1}));return f.visible=!1,f.renderOrder=9,l.dispose(),c.add(d,f),c.position.set(...e.p),c.quaternion.set(...e.q),{data:t,mesh:c,sel:d,mark:f,pl:{p:e.p.slice(),q:e.q.slice()}}}_addEntry(t,e){const n=this._makeEntry(t,e);return this.entries.set(t.id,n),this.pieceGroup.add(n.mesh),n}_removeEntry(t){const e=this.entries.get(t);e&&(this.selectedId===t&&(this.tc.detach(),this.helper.visible=!1),this.pieceGroup.remove(e.mesh),this.entries.delete(t))}setPieces(t,e){for(const n of[...this.entries.keys()])this._removeEntry(n);for(const n of t)e[n.id]&&this._addEntry(n,e[n.id]);this.entries.has(this.selectedId)||(this.selectedId=null),this.select(this.selectedId),this.requestRender()}upsertPiece(t,e){const n=this.selectedId===t.id;this._removeEntry(t.id),this._addEntry(t,e),n&&this.select(t.id),this.requestRender()}removePiece(t){this._removeEntry(t),this.selectedId===t&&(this.selectedId=null),this.requestRender()}setLabels(t){this.labels=t;for(const e of[...this.entries.values()])this.upsertPiece(e.data,e.pl)}getPlacement(t){var e;return((e=this.entries.get(t))==null?void 0:e.pl)||null}_apply(t,e,n){t.pl={p:e.slice(),q:n.slice()},t.mesh.position.set(...e),t.mesh.quaternion.set(...n),this.requestRender()}setPlacement(t,e,n=!1){const a=this.entries.get(t);return a?(this._apply(a,e.p,e.q),n&&this.gravity&&this._settleEntry(a),a.pl):null}_obbs(t){const e=[];for(const[n,a]of this.entries)n!==t&&e.push(De(a.data,a.pl.p,a.pl.q));return e}_settleEntry(t){const e=fs(t.data,t.pl.p,t.pl.q,this._obbs(t.data.id),this.space);this._apply(t,e,t.pl.q)}drop(t){const e=this.entries.get(t);return e?(this._settleEntry(e),e.pl):null}lean(t){const e=this.entries.get(t);if(!e)return{why:"none"};const n=kr(e.data,e.pl.p,e.pl.q,this._obbs(t),{alignX:!0});return n?n.clear?(this._apply(e,n.p,n.q),{pl:e.pl}):{why:"blocked"}:{why:"none"}}obbs(t){return this._obbs(t)}select(t){this.selectedId=t&&this.entries.has(t)?t:null;for(const[e,n]of this.entries)n.sel.visible=e===this.selectedId;this._attachGizmo()}setMarks(t){for(const[e,n]of this.entries){const a=t.get(e),s=a!=null&&a.some(o=>o.level==="bad")?"bad":a!=null&&a.length?"warn":null;n.mark.visible=!!s,s&&n.mark.material.color.setHex(Cu[s])}this.requestRender()}_pose(t){const{L:e,W:n,H:a}=this.space,s=this.camera.fov*Math.PI/180,o=2*Math.atan(Math.tan(s/2)*this.camera.aspect);let r,c,l;if(t==="iso"){const u=e+100,h=-650,p=n+60,v=Qe,g=a;r=new N((-250+u)/2,(v+g)/2,(h+p)/2);const m=.5*Math.hypot(u- -250,g-v,p-h);c=new N(.55,.85,1).normalize(),l=m*1.1/Math.sin(Math.min(s,o)/2)*.82}else{r=new N(e/2,a*.35,n/2);const f={top:[0,1,1e-4],side:[0,.06,1],rear:[1,.06,0],front:[-1,.06,0]};c=new N(...f[t]||f.top).normalize();const u=p=>p*1.12/2/Math.tan(o/2),h=p=>p*1.5/2/Math.tan(s/2);t==="top"?l=Math.max(u(e),h(n*1.4))+a:t==="side"?l=Math.max(u(e+250),h(a+140))+n/2:l=Math.max(u(n*1.6),h(a+140))+e/2}const d=r.clone().add(this.root.position);return{pos:d.clone().add(c.multiplyScalar(l)),target:d}}setView(t,e=!0){const n=this._pose(t);if(!e){this.camera.position.copy(n.pos),this.controls.target.copy(n.target),this.controls.update(),this.requestRender();return}this.tween={t0:performance.now(),dur:450,p0:this.camera.position.clone(),p1:n.pos,c0:this.controls.target.clone(),c1:n.target}}focusSelected(){const t=this.entries.get(this.selectedId);if(!t)return;const e=t.mesh.getWorldPosition(new N),n=this.camera.position.clone().sub(this.controls.target).normalize(),a=Math.max(t.data.l,t.data.h,t.data.w);this.tween={t0:performance.now(),dur:450,p0:this.camera.position.clone(),p1:e.clone().add(n.multiplyScalar(Math.max(350,a*2.2))),c0:this.controls.target.clone(),c1:e}}capture(t,e=1100,n=640){const a={pos:this.camera.position.clone(),tgt:this.controls.target.clone(),size:this.renderer.getSize(new dt),aspect:this.camera.aspect,gizmo:this.helper.visible,sel:new Map([...this.entries].map(([r,c])=>[r,c.sel.visible]))};this.tween=null,this.helper.visible=!1;for(const r of this.entries.values())r.sel.visible=!1;this.renderer.setSize(e,n,!1),this.camera.aspect=e/n,this.camera.updateProjectionMatrix();const s=this._pose(t);this.camera.position.copy(s.pos),this.controls.target.copy(s.target),this.controls.update(),this.renderer.render(this.scene,this.camera);const o=this.renderer.domElement.toDataURL("image/png");this.renderer.setSize(a.size.x,a.size.y,!1),this.camera.aspect=a.aspect,this.camera.updateProjectionMatrix(),this.camera.position.copy(a.pos),this.controls.target.copy(a.tgt),this.controls.update(),this.helper.visible=a.gizmo;for(const[r,c]of a.sel){const l=this.entries.get(r);l&&(l.sel.visible=c)}return this.requestRender(),o}}const oM=i=>{let t="";for(let e=0;e<i.length;e+=32768)t+=String.fromCharCode(...i.subarray(e,e+32768));return btoa(t).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")},rM=i=>{const t=atob(i.replace(/-/g,"+").replace(/_/g,"/"));return Uint8Array.from(t,e=>e.charCodeAt(0))};async function Mf(i,t){return new Uint8Array(await new Response(new Blob([i]).stream().pipeThrough(t)).arrayBuffer())}async function lM(i){const t=new TextEncoder().encode(JSON.stringify(i,(e,n)=>typeof n=="number"?Math.round(n*1e4)/1e4:n));return oM(await Mf(t,new CompressionStream("deflate-raw")))}async function cM(i){try{const t=await Mf(rM(i.trim()),new DecompressionStream("deflate-raw"));return JSON.parse(new TextDecoder().decode(t))}catch{throw new Error("O link está incompleto ou foi alterado. Peça para enviar de novo.")}}const dM=i=>`${location.origin}${location.pathname}#/c/${i}`,Kt=.01,Ru={FIXED:"fixed",ANY:"any"};function Sf(i,t=null){const e=[i.l,i.h,i.w];let n;i.rot===Ru.FIXED?n=[[0,1,2]]:i.rot===Ru.ANY||i.rot==="lay"?n=[[0,1,2],[2,1,0],[0,2,1],[2,0,1],[1,0,2],[1,2,0]]:n=[[0,1,2],[2,1,0]];const a=new Set,s=[];for(const l of n){const[d,f,u]=l.map(p=>e[p]),h=`${d}x${f}x${u}`;a.has(h)||(a.add(h),s.push({dx:d,dy:f,dz:u,perm:l}))}const o=l=>!t||l.dx<=t.L+Kt&&l.dy<=t.H+Kt&&l.dz<=t.W+Kt,r=s.filter(o),c=r.length?r:s;if(i.rot==="lay"){const l=Math.min(...e),d=c.filter(f=>f.dy<=l+.01);if(d.length)return d}if(i.noTall){const l=c.filter(d=>d.dy<=3*Math.min(d.dx,d.dz));if(l.length)return l}return c}const bs=(i,t,e,n)=>Math.min(t,n)-Math.max(i,e);function Pu(i,t,e,n,a,s,o,r,c,l=!1,d=0){let f=0;const u=[];for(const h of i){const p=bs(t,t+a,h.x,h.x+h.dx);if(p<=Kt)continue;const v=bs(n,n+o,h.z,h.z+h.dz);if(v<=Kt)continue;if(bs(e,e+s,h.y,h.y+h.dy)>Kt)return null;e>Kt&&Math.abs(h.y+h.dy+d-e)<=Kt&&(f+=p*v,u.push(h))}if(e>Kt){if(f<c*a*o-Kt)return null;for(const h of u)if(!h.type.stack)return null;if(l){for(const h of u)if(r.weight>h.weight*1.1+1)return null}if(!uM(u,r.weight))return null}return u}function uM(i,t){const e=new Set,n=[...i];for(;n.length;){const a=n.pop();if(!e.has(a)){if(e.add(a),a.type.maxTop>0&&a.loadOn+t>a.type.maxTop+Kt)return!1;for(const s of a.supporters)n.push(s)}}return!0}function hM(i,t){const e=new Set,n=[...i];for(;n.length;){const a=n.pop();if(!e.has(a)){e.add(a),a.loadOn+=t;for(const s of a.supporters)n.push(s)}}}const ei={x:"dx",y:"dy",z:"dz"};function Sa(i,t,e,n=0){const[a,s]=["x","y","z"].filter(r=>r!==e);let o=0;for(const r of i)if(t[a]>=r[a]-Kt&&t[a]<r[a]+r[ei[a]]-Kt&&t[s]>=r[s]-Kt&&t[s]<r[s]+r[ei[s]]-Kt){const c=r[e]+r[ei[e]];c<=t[e]+Kt&&c>o&&(o=c)}return{...t,[e]:e==="y"&&o>0?o+n:o}}const Lu=(i,t)=>i.x>=t.x-Kt&&i.x<t.x+t.dx-Kt&&i.y>=t.y-Kt&&i.y<t.y+t.dy-Kt&&i.z>=t.z-Kt&&i.z<t.z+t.dz-Kt;function fM(i,t,e){const[n,a]=["x","y","z"].filter(o=>o!==e);let s=0;for(const o of i)bs(t[n],t[n]+t[ei[n]],o[n],o[n]+o[ei[n]])>Kt&&bs(t[a],t[a]+t[ei[a]],o[a],o[a]+o[ei[a]])>Kt&&o[e]+o[ei[e]]<=t[e]+Kt&&(s=Math.max(s,o[e]+o[ei[e]]));return s}function pM(i,t,e,n,a="wall",s=!1,o=0){const{L:r,W:c,H:l,maxWeight:d}=i,f=[];let u=[{x:0,y:0,z:0}],h=0;const p=[],v=new Map;for(const g of t){const m=g.type;if(h+m.weight>d+Kt){g.reason="Excede o peso máximo do espaço",p.push(g);continue}if(v.get(m.id)===f.length){p.push(g);continue}const x=n.get(m.id),_=i.gap,b=(G,U,$)=>!(_&&G<Kt&&(U>_[0]+Kt&&U<_[1]-Kt||U+$>_[0]+Kt&&U+$<_[1]-Kt)),A=G=>{let U=null,$=1/0;for(const X of u){if(!G&&(a==="floor"?X.y:X.x)*1e9>=$)break;for(const Z of x){let at=X;if(_&&at.y<Kt){const Xt=at.x+Z.dx,Q=at.x>_[0]+Kt&&at.x<_[1]-Kt,et=Xt>_[0]+Kt&&Xt<_[1]-Kt;if(Q)at={...at,x:_[1]};else if(et){const yt=_[1]-Z.dx;at={...at,x:yt>=at.x&&yt<=_[0]+Kt?yt:_[1]}}}if(at.x<X.x-Kt||at.x+Z.dx>r+Kt||at.y+Z.dy>l+Kt||at.z+Z.dz>c+Kt||G&&(at.x<G[0]*r-Kt||at.x+Z.dx>G[1]*r+Kt)||!b(at.y,at.x,Z.dx))continue;const pt=a==="floor"?at.y*1e9+at.x*1e6+(c-at.z-Z.dz)*1e3+Z.dx:at.x*1e9+at.y*1e6+(c-at.z-Z.dz)*1e3+Z.dx;if(pt>=$)continue;const It=Pu(f,at.x,at.y,at.z,Z.dx,Z.dy,Z.dz,m,e,s,o);It&&(U={ep:at,o:Z,sup:It},$=pt)}}return U},T=m.zone&&A(m.zone)||A(null);if(!T){g.reason="Sem espaço restante",v.set(m.id,f.length),p.push(g);continue}const{ep:C,o:I}=T,M={uid:g.uid,typeId:m.id,type:m,x:C.x,y:C.y,z:C.z,dx:I.dx,dy:I.dy,dz:I.dz,perm:I.perm,weight:m.weight,supporters:T.sup,loadOn:0};for(const G of["z","x"]){const U=fM(f,M,G);if(U<M[G]-Kt){const $={...M,[G]:U};if(!b($.y,$.x,$.dx))continue;const X=Pu(f,$.x,$.y,$.z,$.dx,$.dy,$.dz,m,e,s,o);X&&(M[G]=U,M.supporters=X)}}hM(M.supporters,m.weight),f.push(M),h+=m.weight,u=u.filter(G=>!Lu(G,M));const y={x:M.x+M.dx,y:M.y,z:M.z},R={x:M.x,y:M.y+M.dy+o,z:M.z},F={x:M.x,y:M.y,z:M.z+M.dz},O=[y,Sa(f,y,"z"),Sa(f,y,"y",o),R,Sa(f,R,"x"),Sa(f,R,"z"),F,Sa(f,F,"x"),Sa(f,F,"y",o)],z=new Set(u.map(G=>`${G.x}|${G.y}|${G.z}`));for(const G of O){if(G.x>=r-Kt||G.y>=l-Kt||G.z>=c-Kt)continue;const U=`${G.x}|${G.y}|${G.z}`;z.has(U)||f.some($=>Lu(G,$))||(z.add(U),u.push(G))}a==="floor"?u.sort((G,U)=>G.y-U.y||G.x-U.x||G.z-U.z):u.sort((G,U)=>G.x-U.x||G.y-U.y||G.z-U.z)}return{placed:f,leftover:p}}function mM(i,t,e={}){const{sortBy:n="volume",maxContainers:a=1,supportRatio:s=.75,mode:o="wall",heavyBelow:r=!1,sep:c=0}=e,l=new Map(t.map(x=>[x.id,Sf(x,i)])),d=new Map(t.map((x,_)=>[x.id,_])),f=[],u=[];let h=1;for(const x of t){const b=l.get(x.id).some(A=>A.dx<=i.L&&A.dy<=i.H&&A.dz<=i.W);for(let A=0;A<x.qty;A++){const T={uid:h++,type:x};b?x.weight>i.maxWeight?f.push({...T,reason:"Mais pesado que a capacidade"}):u.push(T):f.push({...T,reason:"Maior que o espaço de carga"})}}const p={volume:x=>x.l*x.w*x.h,weight:x=>x.weight,height:x=>Math.max(x.l,x.w,x.h),footprint:x=>Math.max(x.l*x.w,x.l*x.h,x.w*x.h)}[n]||(x=>x.l*x.w*x.h),v=n==="order";u.sort((x,_)=>_.type.stop-x.type.stop||(v?(x.type.order??0)-(_.type.order??0):0)||p(_.type)-p(x.type)||d.get(x.type.id)-d.get(_.type.id)||x.uid-_.uid);const g=[];let m=u;for(;m.length&&g.length<a;){const{placed:x,leftover:_}=pM(i,m,s,l,o,r,c);if(!x.length)break;g.push(gM(x)),m=_}for(const x of m)f.push({uid:x.uid,type:x.type,reason:x.reason||"Sem espaço restante"});return{containers:g,unplaced:f.map(x=>({uid:x.uid,typeId:x.type.id,reason:x.reason}))}}function gM(i,t){return{boxes:i.map((n,a)=>({uid:n.uid,typeId:n.typeId,x:n.x,y:n.y,z:n.z,dx:n.dx,dy:n.dy,dz:n.dz,perm:n.perm,weight:n.weight,step:a+1}))}}const Fa=[0,0,0,1],vM=new Set(["fixed","flat","any"]),jl={frente:[0,.4],meio:[.3,.7],tras:[.6,1]},Yl=i=>[i.nome,i.l,i.w,i.h,i.peso,i.rot,JSON.stringify(i.shape)].join("|");function Zl(i){const t=new Map;for(const e of i){const n=Yl(e);t.has(n)||t.set(n,{key:n,p:e,ids:[]}),t.get(n).ids.push(e.id)}return[...t.values()].sort((e,n)=>e.key<n.key?-1:e.key>n.key?1:0).map((e,n)=>({id:`g${n}`,p:e.p,ids:e.ids}))}function Hr(i,t){const e=new Map;for(const s of i)e.set(Yl(s),(e.get(Yl(s))||0)+1);const n=`${[...e].map(([s,o])=>`${s}x${o}`).sort().join(";")}${t?`@${t.L}|${t.W}|${t.H}|${t.maxWeight}`:""}`;let a=5381;for(let s=0;s<n.length;s++)a=(a<<5)+a+n.charCodeAt(s)|0;return(a>>>0).toString(36)}function _M(i){return i.map(t=>({id:t.id,nome:t.p.nome,tipo:t.p.produto||null,comprimentoCm:t.p.l,larguraCm:t.p.w,alturaCm:t.p.h,pesoUnitarioKg:t.p.peso||0,quantidade:t.ids.length,rotacao:t.p.rot||"flat"}))}function Ef(i,t,e={}){var o,r,c;if(!i||typeof i!="object")return null;const n=new Set(t.map(l=>l.id)),a={modo:i.modo==="floor"?"floor":"wall",resumo:String(i.resumo||"").slice(0,300),grupos:{},carretaId:(o=e.carretas)!=null&&o.has(i.carretaId)?i.carretaId:null,cavaloId:(r=e.cavalos)!=null&&r.has(i.cavaloId)?i.cavaloId:null,apoios:[]},s=new Set;for(const l of Array.isArray(i.apoios)?i.apoios:[])!l||!((c=e.apoios)!=null&&c.has(l.id))||!["base","entre"].includes(l.uso)||s.has(l.uso)||(s.add(l.uso),a.apoios.push({id:l.id,uso:l.uso,motivo:String(l.motivo||"").slice(0,160)}));for(const l of Array.isArray(i.grupos)?i.grupos:[])!l||!n.has(l.id)||(a.grupos[l.id]={ordem:Number.isFinite(+l.ordem)?+l.ordem:void 0,rot:vM.has(l.rot)?l.rot:void 0,empilhar:l.empilhar!==!1,suportaKg:Math.max(0,+l.suportaKg||0),zona:jl[l.zona]?l.zona:null});return Object.keys(a.grupos).length?a:null}function xM(i,t){let e=0,n=0,a=0,s=1/0,o=-1/0,r=1/0,c=-1/0;for(const u of i){const h=u.weight||1;e+=h,n+=(u.x+u.dx/2)*h,a+=(u.z+u.dz/2)*h,s=Math.min(s,u.x),o=Math.max(o,u.x+u.dx),r=Math.min(r,u.z),c=Math.max(c,u.z+u.dz)}if(!e)return;const l=(u,h,p)=>Math.min(p,Math.max(h,u)),d=t.gap?0:Math.round(l(t.L/2-n/e,-s,t.L-o)*10)/10,f=Math.round(l(t.W/2-a/e,-r,t.W-c)*10)/10;for(const u of i)u.x+=d,u.z+=f}function bM(i,t,e,n,a,s=[],o=0){const r={},c=[];s.forEach((_,b)=>{const A={id:`__ap${b}`,nome:_.def.nome,l:_.def.l,w:_.def.w,h:_.def.h,peso:_.def.peso||0,apoio:!0,shape:_.def.shape,cavalete:_.def.id==="ap-cavalete"};r[A.id]={p:_.p,q:_.q},c.push(A)});for(const _ of t){const b=e.get(_.uid);r[b.id]={p:[_.x+_.dx/2,_.y+_.dy/2,_.z+_.dz/2],q:_.q||mf(_.perm)},c.push(b)}const l=yf(c,r,i);let d=0,f=0;for(const _ of l.alerts.values())for(const b of _)b.level==="bad"?d++:f++;let u=0,h=0,p=0,v=0;for(const _ of t){const b=_.weight||0;if(v+=b,p+=b,h+=(_.y+_.dy/2)*b,!(_.y<1))for(const A of t)A===_||Math.abs(A.y+A.dy+o-_.y)>.6+(o?.5:0)||Math.min(_.x+_.dx,A.x+A.dx)-Math.max(_.x,A.x)<.6||Math.min(_.z+_.dz,A.z+A.dz)-Math.max(_.z,A.z)<.6||b>(A.weight||0)*1.1+1&&u++}const g=Math.abs(l.stats.cogX-i.L/2)/i.L,m=Math.abs(l.stats.cogZ-i.W/2)/i.W;return{score:(n-t.length)*300+(a-v)*1+d*2e4+f*500+u*800+g*600+m*1500+(p?h/p/i.H:0)*800+l.stats.topHeight/i.H*1500,placements:r,stats:l.stats,bad:d,warn:f,viol:u,cogY:p?h/p:0}}const yM=/painel|painéis|painei/i,MM=Math.PI/180;function SM(i){if(!i||i.apoio||i.rot==="fixed"||!yM.test(`${i.produto||""} ${i.nome||""}`))return!1;const[t,e]=[i.l,i.w,i.h].sort((n,a)=>n-a);return t>0&&t<=.3*e}function EM(i,t,e){const[n,a,s,o,r,c,l,d,f]=[...i,...t,...e],u=n+r+f;let h,p,v,g;if(u>0){const m=.5/Math.sqrt(u+1);g=.25/m,h=(c-d)*m,p=(l-s)*m,v=(a-o)*m}else if(n>r&&n>f){const m=2*Math.sqrt(1+n-r-f);g=(c-d)/m,h=.25*m,p=(o+a)/m,v=(l+s)/m}else if(r>f){const m=2*Math.sqrt(1+r-n-f);g=(l-s)/m,h=(o+a)/m,p=.25*m,v=(d+c)/m}else{const m=2*Math.sqrt(1+f-n-r);g=(a-o)/m,h=(l+s)/m,p=(d+c)/m,v=.25*m}return[h,p,v,g]}function wM(i,t){const e=[i.l,i.h,i.w],n=e.indexOf(Math.min(...e)),[a,s]=[0,1,2].filter(f=>f!==n).sort((f,u)=>e[u]-e[f]),o=e[a],r=e[s],c=e[n];if(o>t.L)return null;const l=12,d=Math.round(Math.min(110,Math.max(50,r*.4)));for(const f of[8,10,12,15,18,20,25]){const u=Math.round((l+d*Math.tan(f*MM))*10)/10,h=Math.atan((u-l)/d),p=Math.cos(h),v=Math.sin(h);if(r*p+c*v>t.H)continue;const g=Math.max(0,r*v-u),m=g+u,x=c/p+.2,_=Math.floor((t.W-1-(m+c*p))/x)+1;if(!(_<1))return{a,b:s,t:n,A:o,B:r,T:c,th:h,c:p,s:v,hs:d,bw:u,tw:l,zL:g,ez:m,step:x,kmax:_,hy:(r*p+c*v)/2,hz:(r*v+c*p)/2}}return null}function TM(i,t,e){if(t.gap)return null;const n=[];let a=0;for(const o of i){if(!SM(o.p))continue;const r=wM(o.p,t);if(!r)continue;const c=o.ids.map(l=>e.get(l));for(let l=0;l<c.length&&!(a+r.A>t.L);l+=r.kmax)n.push({geo:r,g:o,uids:c.slice(l,l+r.kmax),x0:a}),a+=r.A;n.groupIds=(n.groupIds||new Set).add(o.id)}if(!n.length)return null;const s=n.groupIds;return{len:a,ids:s,make(){const o=[];return n.forEach((r,c)=>{const{geo:l,g:d}=r,f=[0,l.c,-l.s],u=[0,l.s,l.c],h=[null,null,null];h[l.a]=[1,0,0],h[l.b]=f;const p=[[0,1,2],[1,2,0],[2,0,1]].some(([g,m,x])=>g===l.a&&m===l.b&&x===l.t);h[l.t]=p?u:u.map(g=>-g);const v=EM(...h);r.uids.forEach((g,m)=>{const x=l.ez+(l.T*l.c-l.B*l.s)/2+.1+m*l.step;o.push({uid:g,x:r.x0,y:0,z:x-l.hz,dx:l.A,dy:l.hy*2,dz:l.hz*2,weight:d.p.peso||0,q:v,rack:c,x0:r.x0,z0:x-l.hz})})}),o},supports(o){const r=[];return n.forEach((c,l)=>{const d=o.find(g=>g.rack===l);if(!d)return;const{geo:f}=c,u=d.x-d.x0,h=d.z-d.z0,p=Math.max(1,Math.ceil(f.A/300)),v=f.A/p;for(let g=0;g<p;g++)r.push({def:{id:"ap-cavalete",nome:"Apoio do painel (cunha)",l:Math.round(v*10)/10,w:f.bw,h:f.hs,peso:Math.round(v*f.bw*f.hs*5e-7*600),color:"#a16207",shape:{kind:"prism",preset:"custom",profile:[[0,0],[1,0],[+(f.tw/f.bw).toFixed(4),1],[0,1]]}},p:[c.x0+u+(g+.5)*v,f.hs/2,f.zL+f.bw/2+h].map(m=>Math.round(m*10)/10),q:Fa.slice()})}),r}}}const AM=[0,Math.SQRT1_2,0,Math.SQRT1_2],tn=(i,t,e,n)=>Math.min(t,n)-Math.max(i,e);function CM(i,t,e,n,a){const s=[],r=(l,d)=>i.some(f=>tn(l[0],d[0],f.x,f.x+f.dx)>.6&&tn(l[1],d[1],f.y,f.y+f.dy)>.6&&tn(l[2],d[2],f.z,f.z+f.dz)>.6)||s.some(f=>tn(l[0],d[0],f.min[0],f.max[0])>.6&&tn(l[1],d[1],f.min[1],f.max[1])>.6&&tn(l[2],d[2],f.min[2],f.max[2])>.6),c=(l,d,f,u,h)=>{if(s.length>=40)return;const p=(h?l.w:l.l)/2,v=(h?l.l:l.w)/2,g=[d-p,f-l.h/2,u-v],m=[d+p,f+l.h/2,u+v];g[0]<-.5||m[0]>t.L+.5||g[2]<-.5||m[2]>t.W+.5||r(g,m)||s.push({def:l,p:[d,f,u].map(x=>Math.round(x*10)/10),q:h?AM:Fa.slice(),min:g,max:m})};if(e.base&&n>0){const l=e.base,d=i.filter(f=>f.y<n+1);if(d.length){const f=Math.min(...d.map(v=>v.x)),u=Math.max(...d.map(v=>v.x+v.dx)),h=Math.min(14,Math.max(2,Math.round((u-f)/200)+1)),p=l.l<=t.W;if(!p)for(const v of d){const g=Math.max(1,Math.ceil(v.dx/l.l));for(let m=0;m<g;m++)c(l,v.x+(m+.5)*v.dx/g,l.h/2,v.z+v.dz/2,!1)}for(let v=0;p&&v<h;v++){const g=f+12+(u-f-24)*(v/(h-1)),m=d.filter(A=>g>=A.x&&g<=A.x+A.dx);if(!m.length)continue;const x=Math.min(...m.map(A=>A.z)),_=Math.max(...m.map(A=>A.z+A.dz)),b=p?Math.min(3,Math.max(1,Math.ceil((_-x)/l.l))):1;for(let A=0;A<b;A++)c(l,g,l.h/2,x+(_-x)*(A+.5)/b,p)}}}if(e.entre&&a>0){const l=e.entre;for(const d of i){if(d.y<n+1)continue;let f=null,u=0;for(const v of i){if(v===d||Math.abs(v.y+v.dy+a-d.y)>.6)continue;const g=tn(d.x,d.x+d.dx,v.x,v.x+v.dx),m=tn(d.z,d.z+d.dz,v.z,v.z+v.dz);g>1&&m>1&&g*m>u&&(u=g*m,f={x0:Math.max(d.x,v.x),x1:Math.min(d.x+d.dx,v.x+v.dx),z0:Math.max(d.z,v.z),z1:Math.min(d.z+d.dz,v.z+v.dz),top:v.y+v.dy})}if(!f)continue;const h=l.l<=f.z1-f.z0+1||l.l>f.x1-f.x0,p=f.x1-f.x0>60?[f.x0+(f.x1-f.x0)*.2,f.x0+(f.x1-f.x0)*.8]:[(f.x0+f.x1)/2];for(const v of p)c(l,v,f.top+a/2,(f.z0+f.z1)/2,h)}}return s}function RM(i,t){const e=i.filter(o=>!o.q&&o.dy>3*Math.min(o.dx,o.dz)&&o.dy>60),n=[],a=new Set,s=(o,r)=>i.some(c=>tn(o[0],r[0],c.x,c.x+c.dx)>.6&&tn(o[1],r[1],c.y,c.y+c.dy)>.6&&tn(o[2],r[2],c.z,c.z+c.dz)>.6)||n.some(c=>tn(o[0],r[0],c.min[0],c.max[0])>.6&&tn(o[1],r[1],c.min[1],c.max[1])>.6&&tn(o[2],r[2],c.min[2],c.max[2])>.6);for(const o of e){if(a.has(o))continue;const r=[o];a.add(o);for(let g=0;g<r.length;g++)for(const m of e){if(a.has(m))continue;const x=r[g];tn(x.x,x.x+x.dx,m.x,m.x+m.dx)>1&&Math.abs(x.y-m.y)<1&&Math.min(Math.abs(x.z+x.dz-m.z),Math.abs(m.z+m.dz-x.z))<3&&(r.push(m),a.add(m))}const c=Math.min(...r.map(g=>g.x)),l=Math.max(...r.map(g=>g.x+g.dx)),d=Math.min(...r.map(g=>g.z)),f=Math.max(...r.map(g=>g.z+g.dz)),u=Math.min(...r.map(g=>g.y)),h=Math.max(...r.map(g=>g.dy)),p=Math.round(h*.8),v=Math.max(1,Math.ceil((l-c)/300));for(const g of["alto","baixo"]){const m=g==="alto"?t.W-f:d,x=Math.min(Math.round(p*.5),Math.floor(m));if(!(x<15))for(let _=0;_<v;_++){const b=(l-c)/v,A=c+(_+.5)*b,T=g==="alto"?f+x/2:d-x/2,C=u+p/2,I=[A-b/2,u,T-x/2],M=[A+b/2,u+p,T+x/2];s(I,M)||n.push({def:{id:"ap-cavalete",nome:"Cavalete (calço lateral)",l:Math.round(b),w:x,h:p,peso:Math.round(b*x*p*5e-7*600),color:"#a16207",shape:{kind:"prism",preset:"custom",profile:g==="alto"?[[0,0],[1,0],[0,1]]:[[0,0],[1,0],[1,1]]}},p:[A,C,T].map(y=>Math.round(y*10)/10),q:Fa.slice(),min:I,max:M})}}}return n}function wf({pieces:i,space:t,hints:e=null,catalogo:n=[],fast:a=!1}){var R,F,O,z,G;const s=Zl(i),o=new Map(i.map(U=>[U.id,U])),r=new Map;let c=1;const l=new Map;for(const U of s)for(const $ of U.ids)l.set($,c),r.set(c++,o.get($));const d=i.length,f=i.reduce((U,$)=>U+($.peso||0),0),u={L:t.L,W:t.W,H:t.H,maxWeight:t.maxWeight,ext:t.ext||null,gap:xf(t)},h=TM(s,u,l),p=(h==null?void 0:h.ids)||new Set,v=s.filter(U=>!p.has(U.id)).flatMap(U=>U.ids.map($=>l.get($))),g=U=>s.map(($,X)=>({g:$,i:X})).filter(({g:$})=>!p.has($.id)).map(({g:$,i:X})=>{const Z=U?e.grupos[$.id]:null,at=$.p.rot||"flat";let pt=at==="fixed"?"fixed":at==="any"?(Z==null?void 0:Z.rot)||"any":(Z==null?void 0:Z.rot)==="any"?"any":(Z==null?void 0:Z.rot)==="fixed"?"fixed":"flat";pt==="flat"&&!Sf({...$.p,rot:"flat"},u).some(et=>et.dx<=u.L&&et.dy<=u.H&&et.dz<=u.W)&&(pt="any");const[It,Xt,Q]=[$.p.l,$.p.w,$.p.h].sort((et,yt)=>et-yt);return pt!=="fixed"&&(Z==null?void 0:Z.rot)!=="any"&&It<=.3*Xt&&It<=u.H&&Xt<=u.W&&Q<=u.L&&(pt="lay"),{id:$.id,name:$.p.nome,l:$.p.l,w:$.p.w,h:$.p.h,weight:$.p.peso||0,qty:$.ids.length,rot:pt,noTall:!0,stack:Z?Z.empilhar!==!1:!0,maxTop:(Z==null?void 0:Z.suportaKg)>0?Z.suportaKg:0,stop:1,order:(Z==null?void 0:Z.ordem)??X,zone:Z&&jl[Z.zona]?jl[Z.zona]:null}}),m=U=>n.find($=>$.id===U)||null,x={base:null,entre:null};for(const U of(e==null?void 0:e.apoios)||[])x[U.uso]=m(U.id);const _=!!(x.base||x.entre),b=[],A=d>80;if(a)b.push({mode:"wall",sortBy:"weight",heavyBelow:!0,ia:!1},{mode:"floor",sortBy:"volume",heavyBelow:!0,ia:!1});else for(const U of["wall","floor"])for(const $ of A?["weight","volume"]:["weight","volume","footprint","height"])for(const X of A?[!0]:[!0,!1])b.push({mode:U,sortBy:$,heavyBelow:X,ia:!1});if(e)for(const U of[e.modo,e.modo==="floor"?"wall":"floor"])for(const $ of[!0,!1])b.push({mode:U,sortBy:"order",heavyBelow:$,ia:!0,ap:null}),_&&b.push({mode:U,sortBy:"order",heavyBelow:$,ia:!0,ap:x});let T=null,C=1/0,I=0;for(const U of b){const $=((F=(R=U.ap)==null?void 0:R.base)==null?void 0:F.h)||0,X=((z=(O=U.ap)==null?void 0:O.entre)==null?void 0:z.h)||0,Z=(h==null?void 0:h.len)||0,pt=(((G=mM({...u,L:u.L-Z,H:u.H-$},g(U.ia),{sortBy:U.sortBy,mode:U.mode,heavyBelow:U.heavyBelow,sep:X,maxContainers:1}).containers[0])==null?void 0:G.boxes)||[]).map(gt=>({...gt,uid:v[gt.uid-1],x:gt.x+Z})),It=h?h.make():[],Xt=[...pt,...It];xM(Xt,u);for(const gt of pt)gt.y+=$;const Q=[...U.ap?CM(pt,u,U.ap,$,X):[],...h?h.supports(It):[],...RM(Xt,u)],et=bM(u,Xt,r,d,f,Q,X);!U.ia&&et.score<C&&(C=et.score,I=et.stats.topHeight);let yt;T?U.ap?yt=et.bad===0&&Xt.length>=T.boxes.length&&et.score<=C+800&&et.stats.topHeight<=Math.max(I*1.3,I+30)&&(!T.cfg.ap||et.score<T.score):U.ia?yt=et.score<=C+50&&(T.cfg.ap?Xt.length>T.boxes.length:!T.cfg.ia||et.score<T.score):yt=T.cfg.ap?Xt.length>T.boxes.length:et.score<T.score:yt=!0,yt&&(T={...et,boxes:Xt,sps:Q,cfg:U})}const M={};for(const U of T.boxes){const $=r.get(U.uid);M[$.id]={p:[U.x+U.dx/2,U.y+U.dy/2,U.z+U.dz/2].map(X=>Math.round(X*10)/10),q:U.q||mf(U.perm)}}const y=Object.entries(M).map(([U,$])=>De(o.get(U),$.p,$.q));for(const U of i){if(M[U.id])continue;const $=Ea(U,Fa,y,t);M[U.id]={p:$,q:Fa.slice()},y.push(De(U,$,Fa))}return{placements:M,apoios:T.sps.map(U=>({apoioId:U.def.id,def:U.def.id==="ap-cavalete"?U.def:void 0,p:U.p,q:U.q})),loaded:T.boxes.length,total:d,peso:T.stats.weight,score:T.score,alertas:T.bad,origem:T.cfg.ia?"ia":"local",resumo:T.cfg.ia?e.resumo:""}}function PM({pieces:i,combos:t,pref:e=null}){let n=null,a=null;for(const s of t){const o=wf({pieces:i,space:s.space,fast:!0}),r=o.score+(1-Math.min(1,o.peso/s.space.maxWeight))*400+s.space.L/2e3*150+(s.space.ext?400:0),c=e&&s.carretaId===e.carretaId&&s.cavaloId===e.cavaloId;(!n||r<n.v)&&(n={combo:s,v:r}),c&&(a={combo:s,v:r})}return a&&a.v<=n.v+150?a.combo:(n==null?void 0:n.combo)||null}async function LM(i,{space:t=null,frota:e=null,apoios:n=[],ctx:a={}}={}){try{const s=await fetch("/api/organizar-carga",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({veiculo:t?{nome:t.nome,L:t.L,W:t.W,H:t.H,maxWeight:t.maxWeight}:null,frota:t?null:e,apoios:n.map(c=>({id:c.id,nome:c.nome,comprimentoCm:c.l,larguraCm:c.w,alturaCm:c.h,pesoKg:c.peso})),grupos:_M(i)}),signal:AbortSignal.timeout(2e4)}),o=await s.json().catch(()=>({}));if(!s.ok||!o.ok)return{motivo:o.motivo==="sem-chave"||s.status===404?"sem-chave":"erro"};const r=Ef(o.plano,i,a);return r?{hints:r}:{motivo:"erro"}}catch{return{motivo:"offline"}}}const DM="http://www.w3.org/2000/svg",ls=320,zi=230,Du=34,IM=.025;class UM{constructor(t,e){this.svg=t,this.onChange=e||(()=>{}),this.shape={kind:"box"},this.dims={l:100,w:100,h:100},this.drag=null,t.setAttribute("viewBox",`0 0 ${ls} ${zi}`),t.addEventListener("pointermove",n=>this._move(n)),t.addEventListener("pointerup",n=>this._up(n)),t.addEventListener("pointercancel",n=>this._up(n)),t.addEventListener("dblclick",n=>this._dbl(n))}setShape(t){this.shape=JSON.parse(JSON.stringify(t||{kind:"box"})),this.render()}getShape(){return JSON.parse(JSON.stringify(this.shape))}setChoice(t){this.shape=ec(t,this.dims.l,this.dims.w,this.dims.h),this.render(),this.onChange(this.shape)}setDims(t,e,n=this.dims.l){t>0&&e>0&&(this.dims={l:n>0?n:this.dims.l,w:t,h:e}),this.render()}get valid(){return this.shape.kind!=="prism"||qf(this.shape.profile)}_box(){const{w:t,h:e}=this.dims,n=Math.min((ls-Du*2)/t,(zi-Du*2)/e),a=t*n,s=e*n;return{x0:(ls-a)/2,y0:(zi-s)/2,bw:a,bh:s}}_pt([t,e]){const n=this._box();return[n.x0+t*n.bw,n.y0+(1-e)*n.bh]}_uv(t){const e=this.svg.getBoundingClientRect(),n=(t.clientX-e.left)/e.width*ls,a=(t.clientY-e.top)/e.height*zi,s=this._box();return[(n-s.x0)/s.bw,1-(a-s.y0)/s.bh]}_el(t,e,n){const a=document.createElementNS(DM,t);for(const[s,o]of Object.entries(e||{}))a.setAttribute(s,o);return n!=null&&(a.textContent=n),this.svg.appendChild(a),a}render(){const t=this.svg;for(;t.firstChild;)t.removeChild(t.firstChild);const e=this._box(),n=this.valid,a=n?"rgba(245,165,36,.45)":"rgba(239,68,68,.35)",s=n?"#d97706":"#ef4444";this._el("rect",{x:e.x0,y:e.y0,width:e.bw,height:e.bh,fill:"none",stroke:"#94a3b8","stroke-dasharray":"4 4"});const o=this.shape.kind;if(o==="box")this._el("rect",{x:e.x0,y:e.y0,width:e.bw,height:e.bh,fill:a,stroke:s});else if(o==="cylinder")this._el("ellipse",{cx:e.x0+e.bw/2,cy:e.y0+e.bh/2,rx:e.bw/2,ry:e.bh/2,fill:a,stroke:s});else if(o==="sapata"){const{tb:c,pw:l,fw:d,fd:f}=this.shape,[u,h]=[.5-l/2,.5+l/2],p=[[0,0],[1,0],[1,c],[h,c],[h,1]];d>0&&f>0&&p.push([.5+d/2,1],[.5+d/2,1-f],[.5-d/2,1-f],[.5-d/2,1]),p.push([u,1],[u,c],[0,c]),this._el("polygon",{points:p.map(v=>this._pt(v).join(",")).join(" "),fill:a,stroke:s,"stroke-width":2,"stroke-linejoin":"round"})}else{const c=this.shape.profile.map(d=>this._pt(d).join(",")).join(" "),l=this._el("polygon",{points:c,fill:a,stroke:s,"stroke-width":2,"stroke-linejoin":"round"});l.style.cursor="copy",this.shape.profile.forEach((d,f)=>{const[u,h]=this._pt(d),p=this._el("circle",{cx:u,cy:h,r:6.5,fill:"#fff",stroke:s,"stroke-width":2});p.style.cursor="grab",p.dataset.i=f,p.addEventListener("pointerdown",v=>{v.preventDefault(),v.stopPropagation(),p.setPointerCapture(v.pointerId),this.drag={i:f,id:v.pointerId}})})}this._el("text",{x:ls/2,y:zi-8,"text-anchor":"middle","font-size":12,fill:"#64748b"},`largura ${this.dims.w} cm`),this._el("text",{x:12,y:zi/2,"text-anchor":"middle","font-size":12,fill:"#64748b",transform:`rotate(-90 12 ${zi/2})`},`altura ${this.dims.h} cm`).setAttribute("dominant-baseline","middle")}_move(t){if(!this.drag)return;let[e,n]=this._uv(t);const a=t.altKey?0:IM,s=r=>Math.min(1,Math.max(0,a?Math.round(r/a)*a:r));e=s(e),n=s(n),this.shape.profile[this.drag.i]=[+e.toFixed(4),+n.toFixed(4)],this.shape.preset="custom",this.render();const o=this.svg.querySelector(`circle[data-i="${this.drag.i}"]`);try{o==null||o.setPointerCapture(this.drag.id)}catch{}this.onChange(this.shape)}_up(){this.drag=null}_dbl(t){var l,d;if(this.shape.kind!=="prism")return;const e=this.shape.profile,n=(d=(l=t.target).closest)==null?void 0:d.call(l,"circle");if(n){e.length>3&&(e.splice(+n.dataset.i,1),this.shape.preset="custom",this.render(),this.onChange(this.shape));return}const[a,s]=this._uv(t);let o=0,r=1/0,c=[a,s];for(let f=0;f<e.length;f++){const u=e[f],h=e[(f+1)%e.length],p=h[0]-u[0],v=h[1]-u[1],g=p*p+v*v||1,m=Math.min(1,Math.max(0,((a-u[0])*p+(s-u[1])*v)/g)),x=u[0]+m*p,_=u[1]+m*v,b=(x-a)**2+(_-s)**2;b<r&&(r=b,o=f,c=[x,_])}e.splice(o+1,0,[+c[0].toFixed(4),+c[1].toFixed(4)]),this.shape.preset="custom",this.render(),this.onChange(this.shape)}choice(){return nc(this.shape)}}const Co=[["sp_tb","Altura da base (cm)","tb","h"],["sp_pl","Pedestal: comprimento (cm)","pl","l"],["sp_pw","Pedestal: largura (cm)","pw","w"],["sp_fl","Furo do pilar: comprimento (cm)","fl","l"],["sp_fw","Furo do pilar: largura (cm)","fw","w"],["sp_fd","Furo do pilar: profundidade (cm)","fd","h"]];function Tf(){return`<fieldset><legend>Forma da peça</legend>
    <div class="shape-grid"><svg id="shapeSvg" class="shape-svg" role="img" aria-label="Seção transversal da peça"></svg>
      <div style="display:flex;flex-direction:column;gap:8px">
        <label>Tipo de forma <select id="shapeChoice">${Xu.map(([i,t])=>`<option value="${i}">${t}</option>`).join("")}</select></label>
        <div class="hint" id="shapeHint"></div><div class="note err" id="shapeErr" hidden>Perfil inválido: as arestas se cruzam.</div>
        <div class="form-grid" id="sapataBox" hidden style="grid-template-columns:1fr 1fr;gap:8px">
          ${Co.map(([i,t])=>`<label>${t}<input name="${i}" type="number" min="0" step="0.5" /></label>`).join("")}
        </div>
      </div></div>
  </fieldset>`}function Af(i,t,e){const n=new UM(q("#shapeSvg",i),()=>l()),a=q("#shapeChoice",i),s=q("#sapataBox",i),o=()=>[+t.l.value,+t.w.value,+t.h.value],r=u=>Number.isFinite(u)?+u.toFixed(1):"";function c(){const u=n.getShape();if(u.kind!=="sapata")return;const[h,p,v]=o(),g=Vf(u,h,p,v),m={sp_tb:g.base,sp_pl:g.pedL,sp_pw:g.pedW,sp_fl:g.furoL,sp_fw:g.furoW,sp_fd:g.furoProf};for(const[x]of Co)document.activeElement!==t[x]&&(t[x].value=r(m[x]))}function l(){const u=n.getShape();a.value=nc(u),q("#shapeErr",i).hidden=n.valid,s.hidden=u.kind!=="sapata",q("#shapeHint",i).textContent=u.kind==="prism"?"Arraste os pontos para mudar a seção; duplo clique na borda cria um ponto e num ponto remove.":u.kind==="cylinder"?"Cilindro com o eixo ao longo do comprimento.":u.kind==="sapata"?"Sapata com cálice: a base ocupa o comprimento × largura da peça; o pedestal fica no centro e o furo do pilar abre no topo dele. O desenho é o corte pela largura.":"Escolha uma forma para ver e editar a seção transversal.",c()}const d=()=>{n.setDims(+t.w.value,+t.h.value,+t.l.value),l()};n.setShape(e||{kind:"box"}),n.setDims(+t.w.value,+t.h.value,+t.l.value),l(),a.addEventListener("change",()=>{n.setChoice(a.value),l()});for(const u of["l","w","h"])t[u].addEventListener("input",d);const f=()=>{const[u,h,p]=o();if(!(u>0&&h>0&&p>0))return;const v={l:u,w:h,h:p},g={kind:"sapata"};for(const[m,,x,_]of Co)g[x]=(parseFloat(t[m].value)||0)/v[_];n.shape=tc(g),n.render()};for(const[u]of Co)t[u].addEventListener("input",f),t[u].addEventListener("change",()=>{f(),c()});return{ed:n,get valid(){return n.valid},getShape:()=>n.getShape(),setChoice:u=>{n.setChoice(u),l()},setShape:u=>{n.setShape(u),l()},refresh:d}}function NM({carga:i,obra:t,space:e,rows:n,stats:a,imgs:s}){const o=n.filter(u=>u.on).sort((u,h)=>u.place.p[0]-h.place.p[0]||u.place.p[1]-h.place.p[1]),r=n.filter(u=>!u.on),c=t?`${t.sigla||""}${t.sigla&&t.nome&&t.nome!==t.sigla?" · ":""}${t.sigla&&t.nome===t.sigla?"":t.nome||""}`:i.obraNome,l=u=>Ft(u/100,2),d=(u,h)=>{const p=u.p,v=u.e.tomb||u.e.giro||u.e.emp?`${u.e.giro}° / ${u.e.tomb}° / ${u.e.emp}°`:"—";return`<tr><td>${h}</td><td><span class="sw" style="background:${rt(p.color)}"></span>${rt(p.nome)}${p.apoio?" <small>(apoio)</small>":""}</td><td>${rt(p.codigo||"—")}</td>
      <td>${Ft(p.l)} × ${Ft(p.w)} × ${Ft(p.h)}</td><td>${Ft(p.peso)} kg</td>
      <td>${Ft(u.place.p[0])} / ${Ft(u.place.p[1])} / ${Ft(u.place.p[2])}</td><td>${v}</td></tr>`},f="<thead><tr><th>#</th><th>Peça</th><th>Código</th><th>Medidas (cm)</th><th>Peso</th><th>Centro X / Y / Z (cm)</th><th>Giro / tombo / empino</th></tr></thead>";return`
    <div class="rhead">
      <div><h1>Carga ${rt(i.numCarga||"")} — ${rt(c)}</h1>
        <small>Plano de carga • gerado em ${new Date().toLocaleString("pt-BR")}</small></div>
      <div style="text-align:right"><b style="font:800 22px 'Barlow Condensed',sans-serif">cargo<span style="color:#ff7a00">flow</span> 3D</b></div>
    </div>
    <div class="kv">
      <div><small>Placa</small><b>${rt(i.placa||"—")}</b></div>
      <div><small>Veículo</small><b>${rt(e.nome)}</b></div>
      <div><small>Data</small><b>${In(i.data)}</b></div>
      <div><small>Motorista</small><b>${rt(i.motorista||"—")}</b></div>
      <div><small>Carroceria (C × L × A máx.)</small><b>${l(e.L)} × ${l(e.W)} × ${l(e.H)} m</b></div>
      <div><small>Capacidade</small><b>${Ft(e.maxWeight)} kg</b></div>
      <div><small>Peso carregado</small><b>${Ft(a.weight)} kg (${Ft(a.weightPct,1)}%)</b></div>
      <div><small>Peças no caminhão</small><b>${o.filter(u=>!u.p.apoio).length} de ${n.filter(u=>!u.p.apoio).length}</b></div>
    </div>
    <div class="imgs">
      <img src="${s.iso}" alt="Vista 3D" /><img src="${s.top}" alt="Vista superior" /><img src="${s.side}" alt="Vista lateral" />
    </div>
    <h2>Peças no caminhão (${o.length})</h2>
    ${o.length?`<table>${f}<tbody>${o.map((u,h)=>d(u,h+1)).join("")}</tbody></table>`:"<p>Nenhuma peça no caminhão.</p>"}
    ${r.length?`<h2>Peças fora do caminhão (${r.length})</h2><table>${f}<tbody>${r.map((u,h)=>d(u,h+1)).join("")}</tbody></table>`:""}`}const $r='viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"',Vr={move:`<svg ${$r}><path d="M10 2v16M2 10h16M10 2l-2.5 2.5M10 2l2.5 2.5M10 18l-2.5-2.5M10 18l2.5-2.5M2 10l2.5-2.5M2 10l2.5 2.5M18 10l-2.5-2.5M18 10l-2.5 2.5"/></svg>`,rotate:`<svg ${$r}><path d="M16.5 10a6.5 6.5 0 1 1-2.2-4.9M16.5 3v4h-4"/></svg>`,tilt:`<svg ${$r}><path d="M2.5 16h15M2.5 16L14 7.5M7.5 16a5.5 5.5 0 0 0-1.4-3.6"/></svg>`},OM={move:"Arraste a peça para movê-la. Shift + arrastar ergue.",rotate:"Arraste a peça para os lados para girá-la. Shift = giro livre.",tilt:"Arraste para os lados para tombar e para cima/baixo para empinar."},ys=Na.degToRad,FM=Na.radToDeg,yi=i=>Math.round(i*10)/10,zM={giro:new N(0,1,0)},An=[0,0,0,1];let _o=!1;const Iu=i=>{const t=new an().setFromQuaternion(new Te(...i),"YZX"),e=n=>{const a=yi(FM(n));return Object.is(a,-0)?0:a};return{tomb:e(t.x),giro:e(t.y),emp:e(t.z)}},Uu=(i,t,e)=>{const n=new Te().setFromEuler(new an(ys(i),ys(t),ys(e),"YZX"));return[n.x,n.y,n.z,n.w]};function kM(i,{id:t,go:e}){const n=Gp(t);if(!n)return i.innerHTML='<div class="page"><div class="empty-state"><h2>Carga não encontrada</h2><p>Ela pode ter sido excluída.</p><a class="b primary" href="#/">Voltar às obras</a></div></div>',()=>{};sm(n);const a=ch(n.obraKey),s=om(n);let o=ni(n),r=null,c="yard",l=new Map,d=null,f=!1;const u=E=>n.pecas.find(L=>L.id===E),h=E=>s.placements[E],p=E=>Fo(h(E.id),o);function v(){const E=n.pecas.filter(k=>!h(k.id));if(!E.length)return;const L=n.pecas.filter(k=>h(k.id)).map(k=>De(k,h(k.id).p,h(k.id).q));for(const k of E){const W=Ea(k,An,L,o);s.placements[k.id]={p:W,q:An.slice()},L.push(De(k,W,An))}}v();const g=E=>({p:E.p.slice(),q:E.q.slice()}),m=(E,L)=>E.p.every((k,W)=>Math.abs(k-L.p[W])<.05)&&E.q.every((k,W)=>Math.abs(k-L.q[W])<1e-4);let x=Object.fromEntries(Object.entries(s.placements).map(([E,L])=>[E,g(L)]));const _={undo:[],redo:[]},b=()=>{var E,L;((E=n.org)==null?void 0:E.modo)!=="manual"&&(n.org={modo:"manual",sig:((L=n.org)==null?void 0:L.sig)||""})};let A=!1,T=0,C="move",I=5,M=5,y=!1,R="world",F=!1;i.innerHTML=`
    <div class="ws-bar">
      <div class="title">
        <a class="b sm" href="#/obra/${encodeURIComponent(n.obraKey)}" title="Voltar às cargas da obra">← ${rt((a==null?void 0:a.sigla)||(a==null?void 0:a.nome)||"Obra")}</a>
        <span id="plateBox">${Lo(o.placaCard,!0)}</span>
        <div><h1>Carga ${rt(n.numCarga||"—")}</h1><small class="muted">${In(n.data)}${n.motorista?` · ${rt(n.motorista)}`:""}${n.transportadora?` · ${rt(n.transportadora)}`:""}</small></div>
      </div>
      <div class="veh" id="vpick">${Mh(n)}</div>
      <div class="acts">
        <button class="b dark" id="aShare" title="Gerar um link para outra pessoa abrir esta carga">Compartilhar</button>
        <button class="b" id="aAuto" title="A IA (Claude Haiku) define a estratégia e o motor distribui todas as peças na carroceria, considerando peso, tamanho e gravidade">Auto-organizar (IA)</button>
        <button class="b" id="aReport">Relatório</button>
        <button class="b" id="aCsv">Exportar CSV</button>
        <button class="b" id="aPng">Imagem</button>
        <button class="b danger" id="aDel">Excluir carga</button>
      </div>
    </div>
    <div class="ws">
      <aside class="side left" aria-label="Peças da carga">
        <section class="panel grow">
          <h3>Peças <span style="display:flex;gap:6px"><button class="b sm" id="addApoio" title="Leva uma peça de apoio (calço, caibro…) ao caminhão">+ Apoio</button><button class="b sm primary" id="addPiece">+ Adicionar</button></span></h3>
          <div class="seg" role="tablist">
            <button role="tab" data-tab="yard">No pátio<b id="nYard">0</b></button>
            <button role="tab" data-tab="truck">No caminhão<b id="nTruck">0</b></button>
          </div>
          <ul class="plist" id="plist"></ul>
        </section>
      </aside>
      <section class="stage" aria-label="Visualização 3D da carga">
        <div id="viewport"></div>
        <div class="float tl" id="views" role="toolbar" aria-label="Vistas">
          <button data-view="iso" class="on">3D</button><button data-view="top">Topo</button><button data-view="side">Lateral</button><button data-view="rear">Traseira</button><button data-view="front">Frente</button>
          <span class="sep"></span><button id="vFocus" title="Centralizar na peça selecionada (F)">Focar peça</button>
        </div>
        <div class="float tr">
          <label title="Ao soltar, a peça desce até apoiar no piso, no solo ou em outra peça (G)"><input type="checkbox" id="oGrav" checked /> Gravidade</label>
          <label title="Encosta a peça nas bordas da carroceria e nas peças vizinhas (M)"><input type="checkbox" id="oMag" checked /> Ímã</label>
          <label><input type="checkbox" id="oLabels" checked /> Rótulos</label>
        </div>
        <div class="dock" id="dock">
          <div class="tools" role="radiogroup" aria-label="O que o arrasto faz na peça">
            <button data-tool="move" class="on" role="radio" aria-checked="true" title="Arrastar move a peça (1)">${Vr.move}<span>Mover</span><kbd>1</kbd></button>
            <button data-tool="rotate" role="radio" aria-checked="false" title="Arrastar gira a peça no lugar (2)">${Vr.rotate}<span>Girar</span><kbd>2</kbd></button>
            <button data-tool="tilt" role="radio" aria-checked="false" title="Arrastar tomba ou empina a peça (3)">${Vr.tilt}<span>Inclinar</span><kbd>3</kbd></button>
          </div>
          <span class="sep"></span>
          <button class="ico" id="undo" title="Desfazer (Ctrl+Z)" aria-label="Desfazer" disabled>↶</button>
          <button class="ico" id="redo" title="Refazer (Ctrl+Y)" aria-label="Refazer" disabled>↷</button>
          <span class="tool-hint" id="toolHint"></span>
        </div>
        <div class="actionbar" id="abar" hidden>
          <button data-ab="giro" title="Girar 90° (R)">↻ Girar</button>
          <button data-ab="tomb" title="Tombar 90° (T)">⇋ Tombar</button>
          <button data-ab="emp" title="Empinar 90° (Y)">⤴ Empinar</button>
          <button data-ab="drop" title="Descer até apoiar">⤓ Assentar</button>
          <button data-ab="swap" id="abSwap">← Pátio</button>
        </div>
        <div class="vbanner" id="vbanner" hidden><b>Escolha o veículo desta carga</b><span>Escolha o cavalo e a carreta que vai nele: as medidas e o peso suportado vêm do cadastro.</span><button class="b sm primary" id="vbPick">Escolher veículo</button></div>
        <div class="tooltip" id="tip" hidden></div>
      </section>
      <aside class="side right" aria-label="Detalhes">
        <section class="panel" id="pStats"></section>
        <section class="panel" id="pSel"></section>
        <section class="panel" id="pAlerts" hidden></section>
        <section class="panel" id="pVeh"></section>
        <section class="panel"><h3>Atalhos</h3>
          <div class="tip">Escolha <b>Mover</b>, <b>Girar</b> ou <b>Inclinar</b> embaixo do 3D e arraste a peça. Arraste o fundo para girar a câmera; role para aproximar.<br>
          <kbd>1</kbd> <kbd>2</kbd> <kbd>3</kbd> ferramentas · <kbd>←</kbd><kbd>→</kbd><kbd>↑</kbd><kbd>↓</kbd> empurrar · <kbd>PgUp</kbd><kbd>PgDn</kbd> subir/descer · <kbd>R</kbd> girar 90° · <kbd>T</kbd> tombar · <kbd>Y</kbd> empinar · <kbd>Ctrl</kbd>+<kbd>Z</kbd> desfazer · <kbd>F</kbd> focar · <kbd>G</kbd> gravidade · <kbd>M</kbd> ímã · <kbd>Del</kbd> volta ao pátio · <kbd>Shift</kbd> no arrasto: erguer (mover) ou giro livre.</div>
        </section>
      </aside>
    </div>`;const O=new sM(q("#viewport",i),{onSelect:E=>mt(E,{fromScene:!0}),onTransform:(E,L,k)=>ot(E,L,k),onHover:G,onGesture:U,onFrame:X});O.setSpace(o),O.setPieces(n.pecas,s.placements),O.setView("iso",!1),O.setSnap({rot:5});const z=q("#tip",i);function G(E,L){const k=E&&u(E);if(!k){z.hidden=!0;return}const W=q(".stage",i).getBoundingClientRect();z.hidden=!1,z.innerHTML=`<b>${rt(k.nome)}</b><br>${Ft(k.l)} × ${Ft(k.w)} × ${Ft(k.h)} cm · ${Ft(k.peso)} kg${k.codigo?`<br><small>cód. ${rt(k.codigo)}</small>`:""}`,z.style.left=`${Math.min(L.clientX-W.left+14,W.width-220)}px`,z.style.top=`${L.clientY-W.top+14}px`}function U(E,L){if(!E){z.hidden=!0;return}const k=q(".stage",i).getBoundingClientRect();z.hidden=!1,z.innerHTML=`<b>${rt(E)}</b>`,z.style.left=`${Math.min(L.clientX-k.left+18,k.width-150)}px`,z.style.top=`${L.clientY-k.top-34}px`}const $=q("#abar",i);function X(){const E=r&&u(r),L=E&&!q(".stage",i).querySelector("#viewport.dragging")&&O.projectSelected();if(!L){$.hidden=!0;return}$.hidden=!1,q("#abSwap",i).hidden=!!E.apoio,q("#abSwap",i).textContent=p(E)?"← Pátio":"→ Caminhão";const k=q(".stage",i).clientWidth,W=q(".stage",i).clientHeight,ht=$.offsetWidth||360;$.style.left=`${Math.max(ht/2+8,Math.min(k-ht/2-8,L.x))}px`,$.style.top=`${Math.max(56,Math.min(W-110,L.y-26))}px`}function Z(E){C=E,O.setTool(E),Cn("[data-tool]",i).forEach(L=>{L.classList.toggle("on",L.dataset.tool===E),L.setAttribute("aria-checked",String(L.dataset.tool===E))}),q("#toolHint",i).textContent=OM[E]}function at(){q("#undo",i).disabled=!_.undo.length,q("#redo",i).disabled=!_.redo.length}function pt(E){E.length&&(_.undo.push({items:E}),_.undo.length>100&&_.undo.shift(),_.redo=[],at())}function It(E){const L=(E==="undo"?_.undo:_.redo).pop();if(L){for(const k of L.items){const W=E==="undo"?k.before:k.after;u(k.pid)&&(O.setPlacement(k.pid,W,!1),s.placements[k.pid]=g(W),x[k.pid]=g(W))}(E==="undo"?_.redo:_.undo).push(L),b(),he(),et(),it(),ut(),at(),ee(E==="undo"?"Desfeito":"Refeito")}}function Xt(E,L,k,W=1){const ht=r&&O.getPlacement(r);if(!ht)return;const ct=I*W,St=[ht.p[0]+E*ct,ht.p[1]+L*ct,ht.p[2]+k*ct];bt(r,{p:St,q:ht.q.slice()},O.gravity&&L===0)}function Q(E){if(!r)return;const L=u(r);E==="giro"||E==="tomb"||E==="emp"?vt(E,90):E==="drop"?ot(r,O.drop(r),!0):E==="swap"&&(p(L)?zt(r):D(r))}function et(){const E=yf(n.pecas,s.placements,o);l=E.alerts,d=E.stats,O.setMarks(l),gt(),$t()}function yt(){f||(f=!0,setTimeout(()=>{f=!1,et()},16))}function gt(){const E=d,L=Rn(n),k=L.filter(ht=>!p(ht)),W=k.reduce((ht,ct)=>ht+(ct.peso||0),0);q("#pStats",i).innerHTML=`
      <h3>Carga no caminhão</h3>
      <div class="gauge"><div class="top"><span>Peso carregado</span><b>${Ft(E.weightPct,1)}%</b></div>
        <div class="bar ${E.over?"over":""}"><i style="width:${Math.min(100,E.weightPct)}%"></i></div>
        <div class="top"><span>${Ft(E.weight)} kg de ${Ft(o.maxWeight)} kg</span><span>${E.over?'<b style="font:600 12.5px var(--body);color:var(--bad)">acima da capacidade</b>':""}</span></div></div>
      <div class="metrics">
        <div class="metric"><small>Peças</small><b>${L.length-k.length} / ${L.length}</b></div>
        <div class="metric"><small>Falta carregar</small><b>${Yi(W)}</b></div>
        <div class="metric"><small>Comprimento usado</small><b>${Ft(E.usedLength/100,2)} m</b></div>
        <div class="metric"><small>Altura do topo</small><b>${Ft(E.topHeight/100,2)} m</b></div>
        <div class="metric"><small>Frente / traseira</small><b>${Ft(E.frontPct)}% / ${Ft(E.rearPct)}%</b></div>
        <div class="metric"><small>Centro de gravidade</small><b>${E.count?`${Ft(E.cogX/100,2)} m`:"—"}</b></div>
      </div>`,q("#nYard",i).textContent=k.length,q("#nTruck",i).textContent=L.length-k.length}function $t(){const E=q("#pAlerts",i),L=[];for(const[W,ht]of l){const ct=u(W);if(ct)for(const St of ht)L.push({pid:W,level:St.level,text:St.text,nome:ct.nome})}if(L.sort((W,ht)=>(W.level==="bad"?0:1)-(ht.level==="bad"?0:1)),E.hidden=!L.length,!L.length)return;const k=L.filter(W=>W.level==="bad").length;E.innerHTML=`<h3>Alertas <span class="tag ${k?"":"man"}" style="${k?"background:#fbe3df;color:#8f1d12":""}">${L.length}</span></h3>
      <ul class="alerts">${L.slice(0,12).map(W=>`<li class="${W.level}" data-pid="${rt(W.pid)}"><div><b>${rt(W.nome)}</b><br><span>${rt(W.text)}</span></div></li>`).join("")}${L.length>12?`<li><span>…e mais ${L.length-12}</span></li>`:""}</ul>`}function jt(E){if(!E)return"";const L=k=>`${Ft(k/1e3,1)} t`;return`<div class="hint">Capacidade = PBTC ${L(E.pbtc)} (${E.somaPbt<E.lei?"soma dos PBT":`limite legal ${E.eixos}`}) − taras ${L(E.tara)} = <b>${L(E.util)}</b>. Limite legal: ${E.eixos==="6x4"?"traçado (6x4) 53,5 t":"não traçado (6x2) 48,5 t"}.</div>`}function Gt(){var k;Sh(q("#vpick",i),n),q("#plateBox",i).innerHTML=Lo(o.placaCard,!0),q("#vbanner",i).hidden=!o.semVeiculo;const E=o.cab||o.carretaId;q("#pVeh",i).innerHTML=`
      <h3>${E?"Conjunto":"Carroceria"}</h3>
      <div class="vname"><b>${rt(o.nome)}</b>${(k=o.placas)!=null&&k.length?`<small class="muted"> · ${rt(o.placas.join(" / "))}</small>`:""}</div>
      <div class="fields" style="grid-template-columns:repeat(2,1fr)">
        <label>Comprimento (cm)<input data-sp="L" type="number" min="50" step="10" value="${o.L}" /></label>
        <label>Largura (cm)<input data-sp="W" type="number" min="50" step="5" value="${o.W}" /></label>
        <label>Altura máx. da carga (cm)<input data-sp="H" type="number" min="50" step="5" value="${o.H}" /></label>
        <label>Capacidade (kg)<input data-sp="maxWeight" type="number" min="100" step="100" value="${o.maxWeight}" /></label>
      </div>
      <div class="hint">${o.semVeiculo?"Medidas provisórias até escolher o veículo.":o.vehicleId==="custom"?"Medidas personalizadas desta carga.":E?"Medidas da carreta; a cabine é a do cavalo. Alterar as medidas cria uma versão personalizada só desta carga.":"Alterar as medidas cria uma versão personalizada só desta carga."}</div>
      ${jt(o.peso)}
      ${re(o.ext)}`;const L=q("[data-abertura]",i);L&&(L.value=o.ext.modo)}function re(E){if(!E)return"";const L=E.modo!=="auto"?"escolhido à mão.":E.aberta?E.motivo==="pilar"?"a carga tem pilar.":"há peça mais comprida que a carreta fechada.":"sem pilar e nenhuma peça passa do comprimento fechado.";return`<div class="ext-box ${E.aberta?"open":""}">
      <label>Carreta extensiva<select data-abertura>
        <option value="auto">Automática</option>
        <option value="fechada">Fechada (${Ft(E.fechada/100,1)} m)</option>
        <option value="aberta">Aberta (${Ft(E.aberto/100,1)} m)</option></select></label>
      <div class="hint"><b>${E.aberta?"Aberta":"Fechada"}</b>: ${L}</div>
    </div>`}function it(){const E=n.pecas.filter(_t=>c==="truck"===p(_t)),L=E.filter(_t=>!_t.apoio),k=E.filter(_t=>_t.apoio);Cn("[data-tab]",i).forEach(_t=>_t.classList.toggle("on",_t.dataset.tab===c));const W=q("#plist",i),ht=_t=>{const qt=l.get(_t.id),ue=qt?`<span class="dot ${qt.some(ge=>ge.level==="bad")?"bad":"warn"}" title="${rt(qt[0].text)}"></span>`:"";return`<li class="prow ${_t.id===r?"sel":""}" data-pid="${rt(_t.id)}">
        <span class="sw" style="background:${rt(_t.color)}"></span>
        <div><div class="nm">${rt(_t.nome)} ${ue}</div><div class="mt">${Ft(_t.l)}×${Ft(_t.w)}×${Ft(_t.h)} cm · ${Ft(_t.peso)} kg${_t.estimada?" · medidas estimadas":""}</div></div>
        <span class="racts">${_t.apoio?"":`<button class="go" data-go="${c==="yard"?"truck":"yard"}">${c==="yard"?"→ Caminhão":"← Pátio"}</button>`}<button class="del" data-del title="Excluir esta peça da carga" aria-label="Excluir ${rt(_t.nome)}">✕</button></span></li>`},ct=_t=>`<li class="hint" style="padding:16px 4px;text-align:center">${_t}</li>`;let St="";Rn(n).length?L.length||(St+=ct(c==="yard"?"Todas as peças já estão no caminhão.":"Nada no caminhão ainda.<br>Arraste uma peça do pátio ou use “→ Caminhão”.")):St+=ct("Carga sem peças.<br>Use <b>+ Adicionar</b> para criar peças e testar a montagem."),St+=L.map(ht).join(""),k.length&&(St+='<li class="hint" style="padding:12px 4px 2px"><b>Peças de apoio</b></li>',St+=k.map(ht).join("")),W.innerHTML=St}function ut(){const E=q("#pSel",i),L=r&&u(r);if(!L){E.innerHTML='<h3>Peça selecionada</h3><div class="hint">Clique numa peça no 3D ou na lista. Depois use <b>Mover</b>, <b>Girar</b> ou <b>Inclinar</b> arrastando a peça, ou os controles abaixo.</div>';return}const k=(W,ht,ct)=>`<div class="slrow"><span title="${ct}">${ht}</span>
        <button data-rot="${W}" data-d="-90" aria-label="${ht} −90°">−90</button>
        <input type="range" data-sl="${W}" min="-180" max="180" step="5" aria-label="${ht}" />
        <button data-rot="${W}" data-d="90" aria-label="${ht} +90°">+90</button>
        <output data-out="${W}">0°</output></div>`;E.innerHTML=`
      <h3>Peça selecionada <span style="display:flex;gap:6px"><button class="b sm" id="sEdit">Editar</button><button class="b sm danger" id="sDel" title="Tira esta peça da carga">Excluir</button></span></h3>
      <div class="sel-head"><span class="sw" style="background:${rt(L.color)}"></span><div><b>${rt(L.nome)}</b><small class="muted">${Ft(L.l)} × ${Ft(L.w)} × ${Ft(L.h)} cm · ${Ft(L.peso)} kg${L.codigo?` · cód. ${rt(L.codigo)}`:""}</small>${L.geom&&!L.formaEditada&&ql(L.geom)?`<small class="muted" style="display:block" title="Forma lida do modelo Revit no Autodesk (bim-4d)">▣ Geometria real do modelo · ${tM(L.geom)} triângulos</small>`:""}</div></div>

      <div class="subhead">Empurrar <span class="stepchips" role="group" aria-label="Passo">${[1,5,10,25,50].map(W=>`<button data-step="${W}" class="${W===I?"on":""}">${W}</button>`).join("")}<small>cm</small></span></div>
      <div class="dpad">
        <span></span><button data-nudge="0,0,-1" title="Para o lado 1 (↑)">▲</button><span></span><button data-nudge="0,1,0" title="Subir (PgUp)" class="vert">⬆</button>
        <button data-nudge="-1,0,0" title="Para a frente da carroceria (←)">◀</button><button data-s="drop" title="Descer até apoiar" class="mid">⤓</button><button data-nudge="1,0,0" title="Para a traseira (→)">▶</button><span></span>
        <span></span><button data-nudge="0,0,1" title="Para o lado 2 (↓)">▼</button><span></span><button data-nudge="0,-1,0" title="Descer (PgDn)" class="vert">⬇</button>
      </div>
      <div class="hint">◀ frente · ▶ traseira · ▲▼ largura · ⤓ assentar</div>

      <div class="subhead">Girar e inclinar</div>
      ${k("giro","Girar","Gira a peça no lugar, como um prato (eixo vertical)")}
      ${k("tomb","Tombar","Rola a peça sobre o próprio comprimento (eixo longo)")}
      ${k("emp","Empinar","Levanta ou abaixa uma ponta da peça (eixo da largura)")}

      <div class="btnrow">
        <button class="b sm" data-s="reset" title="Volta à posição deitada original">Zerar rotação</button>
        <button class="b sm" data-s="focus">Focar</button>
        ${L.apoio?"":'<button class="b sm" data-s="lean" title="Inclina a peça e a encosta na face do apoio em cunha mais próximo (cavalete, trapézio…)">Encostar no apoio</button>'}
        ${L.apoio?"":`<button class="b sm" data-s="${p(L)?"yard":"truck"}">${p(L)?"← Pátio":"→ Caminhão"}</button>`}
      </div>
      <div id="sAl"></div>

      <details class="advd" ${F?"open":""}>
        <summary>Valores exatos e gizmo 3D</summary>
        <div class="hint" style="margin:8px 0 3px">Centro da peça (cm) · X comprimento, Y altura, Z largura</div>
        <div class="fields"><input data-p="0" type="number" step="1" aria-label="X" /><input data-p="1" type="number" step="1" aria-label="Y" /><input data-p="2" type="number" step="1" aria-label="Z" /></div>
        <div class="hint" style="margin:8px 0 3px">Rotação (graus) · tombar, girar, empinar</div>
        <div class="fields"><input data-e="tomb" type="number" step="5" aria-label="Tombar" /><input data-e="giro" type="number" step="5" aria-label="Girar" /><input data-e="emp" type="number" step="5" aria-label="Empinar" /></div>
        <div class="fields" style="grid-template-columns:1fr 1fr;margin-top:10px">
          <label>Giro do arrasto em passos de
            <select id="gsnapR">${[["","livre"],["1","1°"],["5","5°"],["15","15°"],["45","45°"],["90","90°"]].map(([W,ht])=>`<option value="${W}" ${String(M||"")===W?"selected":""}>${ht}</option>`).join("")}</select></label>
          <label>Eixos do gizmo
            <select id="gspace"><option value="world" ${R==="world"?"selected":""}>do caminhão</option><option value="local" ${R==="local"?"selected":""}>da peça</option></select></label>
        </div>
        <label class="check" style="margin-top:8px"><input type="checkbox" id="oGizmo" ${y?"checked":""} /> Mostrar gizmo 3D (setas e anéis na peça)</label>
      </details>`,P()}function P(){const E=r&&u(r),L=E&&h(E.id);if(!L)return;const k=De(E,L.p,L.q),W=(St,_t)=>{St&&document.activeElement!==St&&(St.value=_t)};Cn("[data-p]",i).forEach(St=>W(St,yi(L.p[+St.dataset.p])));const ht=Iu(L.q);Cn("[data-e]",i).forEach(St=>W(St,ht[St.dataset.e])),Cn("[data-sl]",i).forEach(St=>W(St,ht[St.dataset.sl])),Cn("[data-out]",i).forEach(St=>{St.textContent=`${ht[St.dataset.out]}°`});const ct=q("#sAl",i);if(ct){const St=l.get(E.id)||[],_t=yi(k.min[1]);ct.innerHTML=(p(E)?`<div class="hint">Base a ${Ft(_t,1)} cm do piso da carroceria.</div>`:'<div class="hint">No pátio, fora do caminhão.</div>')+St.map(qt=>`<div class="note ${qt.level==="bad"?"err":"warn"}" style="margin-top:4px">${rt(qt.text)}</div>`).join("")}}function mt(E,{fromScene:L=!1}={}){var k;if(r=E&&u(E)?E:null,O.select(r),r){const W=u(r),ht=p(W)?"truck":"yard";ht!==c&&(c=ht)}it(),ut(),L&&r&&((k=q(`.prow[data-pid="${CSS.escape(r)}"]`,i))==null||k.scrollIntoView({block:"nearest"}))}function ot(E,L,k){if(s.placements[E]={p:L.p.slice(),q:L.q.slice()},yt(),P(),k){s.placements[E]={p:L.p.map(yi),q:L.q.map(St=>Math.round(St*1e5)/1e5)};const W=x[E],ht=s.placements[E];W&&!m(W,ht)&&pt([{pid:E,before:W,after:g(ht)}]),x[E]=g(ht),b(),he();const ct=p(u(E))?"truck":"yard";E===r&&ct!==c&&(c=ct),it(),E===r&&ut()}}function bt(E,L,k){const W=O.setPlacement(E,L,k);W&&ot(E,W,!0)}function vt(E,L){const k=O.getPlacement(r);if(!k)return;const W=new Te(...k.q),ht=new Te;E==="giro"?ht.setFromAxisAngle(zM.giro,ys(L)).multiply(W):ht.copy(W).multiply(new Te().setFromAxisAngle(E==="tomb"?new N(1,0,0):new N(0,0,1),ys(L))),bt(r,{p:k.p.slice(),q:[ht.x,ht.y,ht.z,ht.w]},!0)}function zt(E){const L=u(E);if(L.apoio){Et(E);return}const k=O.getPlacement(E),W=Ea(L,k.q,O.obbs(E),o);bt(E,{p:W,q:k.q.slice()},!1)}function wt(E,L){const k=O.obbs(E.id),[W,ht,ct]=De(E,[0,0,0],L).half,St=[];if(2*W>o.L)St.push(o.L/2);else for(let ue=W;ue<=o.L-W+.01;ue+=30)St.push(ue);const _t=[];if(2*ct>=o.W)_t.push(o.W/2);else for(let ue=ct;ue<=o.W-ct+.01;ue+=20)_t.push(ue);let qt=null;for(const ue of St){for(const ge of _t){const Ze=fs(E,[ue,0,ge],L,k,o);if(Ze[1]+ht>o.H+Pe)continue;const be=Ze[1]-ht,sn=be*1e4+ue*10+Math.abs(ge-o.W/2)/100;(!qt||sn<qt.cost)&&(qt={cost:sn,pos:Ze,level:be})}if(qt&&qt.level<1)break}return(qt==null?void 0:qt.pos)||null}function D(E){const L=u(E),k=O.getPlacement(E),W=wt(L,k.q);if(!W){ee("Sem espaço livre para esta peça na carroceria. Arraste-a manualmente.","warn");return}bt(E,{p:W,q:k.q.slice()},!1),O.select(E)}const S=()=>Jr().filter(E=>E.ativo!==!1),j=()=>({carretas:new Set(ji("carreta").map(E=>E.id)),cavalos:new Set(ji("cavalo").map(E=>E.id)),apoios:new Map(S().map(E=>[E.id,E]))}),tt=()=>!!o.semVeiculo||!!n.veiculoIA;function lt(E){const L=[...tt()?Kr().filter(W=>W.ativo!==!1).map(W=>`${W.id}:${W.L}:${W.maxWeight}`):[],"|",...S().map(W=>`${W.id}:${W.h}`)].join(",");let k=5381;for(let W=0;W<L.length;W++)k=(k<<5)+k+L.charCodeAt(W)|0;return`${Hr(E,null)}|${tt()?"v":"f"}${(k>>>0).toString(36)}`}const nt=(E,L)=>{var k;return((k=n.ia)==null?void 0:k.sig)===E?Ef(n.ia.hints,L,j()):null},Ot=E=>LM(E,{space:tt()?null:o,frota:tt()?Yp(n):null,apoios:S(),ctx:j()});function Tt(E,L,{history:k=!1}={}){const W=new Set(n.pecas.filter(_t=>_t.apoio&&_t.auto).map(_t=>_t.id));if(W.size){n.pecas=n.pecas.filter(_t=>!W.has(_t.id));for(const _t of W)delete s.placements[_t],delete x[_t]}const ht={...E.placements};for(const _t of E.apoios||[]){const qt=_t.def||S().find(ge=>ge.id===_t.apoioId);if(!qt)continue;const ue={...Wc(n,qt),auto:!0,cavalete:qt.id==="ap-cavalete"};n.pecas.push(ue),ht[ue.id]={p:_t.p.slice(),q:_t.q.slice()}}const ct=Object.entries(ht).map(([_t,qt])=>De(u(_t),qt.p,qt.q));for(const _t of n.pecas){if(ht[_t.id])continue;const qt=Ea(_t,An,ct,o);ht[_t.id]={p:qt,q:An.slice()},ct.push(De(_t,qt,An))}const St=[];if(k)for(const[_t,qt]of Object.entries(ht)){const ue=x[_t];ue&&!m(ue,qt)&&St.push({pid:_t,before:ue,after:g(qt)})}s.placements=ht,x=Object.fromEntries(Object.entries(ht).map(([_t,qt])=>[_t,g(qt)])),k&&pt(St),n.org={modo:"auto",sig:L},O.setPieces(n.pecas,s.placements),he(),et(),it(),ut()}function Dt(E,L){const k=fh(n);if(!k.length)return!1;const W=L!=null&&L.carretaId?jp(n,L.carretaId,L.cavaloId):null,ht=W&&!k.some(_t=>_t.carretaId===W.carretaId&&_t.cavaloId===W.cavaloId)?[...k,W]:k,ct=PM({pieces:E,combos:ht,pref:W});if(!ct)return!1;const St=!!o.semVeiculo||ct.carretaId!==n.carretaId||ct.cavaloId!==n.cavaloId||(ct.abertura||null)!==(n.abertura||null);return n.carretaId=ct.carretaId,n.cavaloId=ct.cavaloId,n.vehicleId=null,n.space=null,n.abertura=ct.abertura||null,n.veiculoIA=!0,St&&(o=ni(n),O.setSpace(o),Gt()),St}function oe(E,L){const k=tt()?Dt(E,L):!1;return{r:wf({pieces:E,space:o,hints:L,catalogo:S()}),sig:Hr(E,o),veiculoMudou:k}}const ft=E=>`${E.loaded} de ${E.total} peças no caminhão${E.total-E.loaded?`; ${E.total-E.loaded} ficaram no pátio`:""}`,Lt=(E,L)=>{var k;return`${L?` Veículo: ${o.nome}.`:""}${(k=E.apoios)!=null&&k.length?` ${E.apoios.length} peças de apoio.`:""}`};async function Wt({manual:E=!1}={}){var Pi;const L=Rn(n);if(!L.length){E&&ee("A carga não tem peças","err");return}const k=++T,W=Zl(L),ht=lt(L);let ct=nt(ht,W),St=null;const _t=!ct&&!_o,qt=q("#aAuto",i);if(E){if(qt.disabled=!0,qt.textContent="Organizando…",_t){const Xe=await Ot(W);Xe.motivo==="sem-chave"&&(_o=!0),St=Xe.motivo||null,Xe.hints&&(ct=Xe.hints,n.ia={sig:ht,hints:ct})}if(qt.disabled=!1,qt.textContent="Auto-organizar (IA)",A||k!==T)return;if(lt(Rn(n))!==ht){ee("A carga mudou durante a organização. Tente de novo.","warn");return}}const ue=E&&n.pecas.some(Xe=>Xe.apoio&&!Xe.auto);if(E){for(const Xe of n.pecas.filter(w=>w.apoio))delete s.placements[Xe.id],delete x[Xe.id];n.pecas=L}const{r:ge,sig:Ze,veiculoMudou:be}=oe(L,ct);if(Tt(ge,Ze,{history:E}),E){const Xe=ge.origem==="ia"&&ge.resumo?` IA: ${ge.resumo}`:"";St==="sem-chave"?ee(`${ft(ge)}.${Lt(ge,be)} IA indisponível (o servidor não tem ANTHROPIC_API_KEY): montado pelo motor local.`,"warn"):St?ee(`${ft(ge)}.${Lt(ge,be)} A IA não respondeu: montado pelo motor local.`,"warn"):ee(`${ft(ge)}.${Lt(ge,be)}${Xe}`,ge.total>ge.loaded?"warn":"ok"),ue&&ee("As peças de apoio que você tinha saíram da carga: use + Apoio para colocar de novo.","warn");return}if(ee(`Carga montada automaticamente: ${ft(ge)}.${Lt(ge,be)}`,ge.total>ge.loaded?"warn":"ok"),!_t)return;const sn=await Ot(W);if(sn.motivo==="sem-chave"&&(_o=!0),!sn.hints||(n.ia={sig:ht,hints:sn.hints},he(),A||k!==T||((Pi=n.org)==null?void 0:Pi.modo)!=="auto"||n.org.sig!==Ze))return;const on=oe(L,sn.hints);on.r.origem!=="ia"&&!on.r.apoios.length&&!on.veiculoMudou||(Tt(on.r,on.sig),ee(`IA ajustou a montagem: ${ft(on.r)}.${Lt(on.r,on.veiculoMudou)} ${on.r.resumo}`,"ok"))}async function Zt(){if(!Rn(n).length){ee("A carga não tem peças","err");return}n.pecas.some(p)&&!await za({title:"Refazer a organização?",text:"As peças já colocadas serão reorganizadas automaticamente. Posições feitas à mão se perdem, e as peças de apoio que você adicionou saem da carga (adicione de novo depois).",ok:"Auto-organizar"})||Wt({manual:!0})}function Nt(){const E=Rn(n);if(!E.length)return;const L=n.org,k=n.pecas.some(p);if((L==null?void 0:L.modo)==="manual"||!L&&k)return;const W=Hr(E,o);if(L&&L.sig===W){!nt(lt(E),Zl(E))&&!_o&&Wt();return}Wt()}function le(E){const L=!!E,k=E||{nome:`Peça ${n.pecas.length+1}`,l:600,w:40,h:40,peso:1e3,color:Ro[n.pecas.length%Ro.length],shape:{kind:"box"}},W=L?n.pecas.filter(ct=>ct!==E&&ct.nome===E.nome&&ct.l===E.l&&ct.w===E.w&&ct.h===E.h&&ct.peso===E.peso):[],{el:ht}=Mn({title:L?"Editar peça":"Adicionar peças",wide:!0,body:`<form id="pf" method="dialog" style="display:contents">
        <div class="form-grid">
          ${L?"":`<label class="s3">Modelo pronto <select id="ptpl"><option value="">— medidas livres —</option>${zc.map((ct,St)=>`<option value="${St}">${rt(ct.nome)} (${ct.l}×${ct.w}×${ct.h} cm, ${Ft(ct.peso)} kg)</option>`).join("")}</select></label>`}
          <label class="s3">Nome <input name="nome" required maxlength="60" value="${rt(k.nome)}" /></label>
          <label>Comprimento (cm) <input name="l" type="number" min="1" step="0.1" required value="${k.l}" /></label>
          <label>Largura (cm) <input name="w" type="number" min="1" step="0.1" required value="${k.w}" /></label>
          <label>Altura (cm) <input name="h" type="number" min="1" step="0.1" required value="${k.h}" /></label>
          <label>Peso (kg) <input name="peso" type="number" min="0" step="0.1" required value="${k.peso}" /></label>
          ${L?`<label>Cor <input name="color" type="color" value="${rt(k.color)}" /></label>`:'<label>Quantidade <input name="qty" type="number" min="1" max="200" step="1" value="1" /></label>'}
          ${L?"<span></span>":`<label>Cor <input name="color" type="color" value="${rt(k.color)}" /></label>`}
          ${W.length?`<label class="check s3"><input type="checkbox" name="all" checked /> Aplicar também às ${W.length} peça${W.length===1?"":"s"} idêntica${W.length===1?"":"s"}</label>`:""}
        </div>
        ${Tf()}
        <p class="hint" style="margin:0">A colisão usa a caixa que envolve a peça (comprimento × largura × altura); a forma só muda o desenho.</p>
        ${E!=null&&E.apoio?'<div class="note warn">Peça de apoio: o que você mudar aqui vale só para esta carga. Para mudar em todas as cargas, use <b>Peças de apoio</b> no menu do topo.</div>':""}
      </form>`,footer:`${L?'<button type="button" class="b danger" id="pdel" style="margin-right:auto">Remover da carga</button>':""}<button type="button" class="b" data-close>Cancelar</button><button type="submit" class="b primary" form="pf">${L?"Salvar":"Adicionar ao pátio"}</button>`,onMount(ct,St){var ue,ge;const _t=q("#pf",ct),qt=Af(ct,_t,k.shape);(ue=q("#ptpl",ct))==null||ue.addEventListener("change",Ze=>{const be=zc[Ze.target.value];be&&(_t.nome.value=be.nome,_t.l.value=be.l,_t.w.value=be.w,_t.h.value=be.h,_t.peso.value=be.peso,qt.refresh(),qt.setChoice(be.shape))}),(ge=q("#pdel",ct))==null||ge.addEventListener("click",async()=>{St(),Et(E.id)}),_t.addEventListener("submit",Ze=>{var w;if(Ze.preventDefault(),!qt.valid){ee("Corrija o perfil da forma","err");return}const be={nome:_t.nome.value.trim()||"Peça",l:parseFloat(_t.l.value),w:parseFloat(_t.w.value),h:parseFloat(_t.h.value),peso:parseFloat(_t.peso.value)||0,color:_t.color.value,shape:ic(qt.getShape())};if(!(be.l>0&&be.w>0&&be.h>0)){ee("Informe medidas maiores que zero","err");return}if(St(),L){const H=(w=_t.all)!=null&&w.checked?[E,...W]:[E],Y=["l","w","h"].some(B=>E[B]!==be[B]),K=wa(E.shape)!==wa(be.shape);for(const B of H)if(Object.assign(B,be,{estimada:!1,pesoEstimado:!1,...B.manual||B.apoio?{}:{travada:Y||B.travada},...K||B.formaEditada?{formaEditada:!0}:{},...B.apoio?{local:!0}:{}}),O.upsertPiece(B,h(B.id)),Y){const xt=O.setPlacement(B.id,h(B.id),!0);s.placements[B.id]={p:xt.p.map(yi),q:xt.q.slice()},x[B.id]=g(s.placements[B.id])}he(),et(),it(),ut(),Se();return}const sn=Math.max(1,Math.min(200,Math.round(parseFloat(_t.qty.value)||1))),on=ac(be.nome),Pi=n.pecas.map(H=>De(H,h(H.id).p,h(H.id).q)),Xe=[];for(let H=0;H<sn;H++){const Y={id:`${n.id}|m${Date.now().toString(36)}${H}`,codigo:null,nome:be.nome,produto:on.tipo,...be,rot:on.rot,manual:!0},K=Ea(Y,An,Pi,o);s.placements[Y.id]={p:K,q:An.slice()},x[Y.id]=g(s.placements[Y.id]),Pi.push(De(Y,K,An)),n.pecas.push(Y),O.upsertPiece(Y,s.placements[Y.id]),Xe.push(Y)}he(),et(),Se(),c="yard",mt(Xe[0].id),ee(`${sn} peça${sn===1?"":"s"} no pátio. Arraste para o caminhão.`,"ok")})}});return ht}function te(E){const L=Wc(n,E),k=An.slice(),W=wt(L,k),ht={p:W||Ea(L,k,n.pecas.map(ct=>De(ct,h(ct.id).p,h(ct.id).q)),o),q:k};s.placements[L.id]=ht,x[L.id]=g(ht),n.pecas.push(L),O.upsertPiece(L,ht),b(),he(),et(),Se(),c=W?"truck":"yard",mt(L.id),ee(W?`${L.nome} no caminhão`:`Sem espaço livre no caminhão para ${L.nome}: ficou no pátio. Arraste-a para onde precisar.`,W?"ok":"warn")}function xe(){const E=Jr().filter(L=>L.ativo!==!1);Mn({title:"Adicionar peça de apoio",body:`<p class="hint" style="margin:0">Cada clique coloca <b>uma</b> peça no caminhão. Depois é só arrastá-la para o lugar (calço sob a peça, caibro entre as camadas…). Para tirar uma, use o ✕ dela na lista.</p>
        <ul class="plist" id="apList" style="max-height:340px">${E.map(L=>`<li class="prow" data-ap="${rt(L.id)}" style="cursor:default">
          <span class="sw" style="background:${rt(L.color)}"></span>
          <div><div class="nm">${rt(L.nome)}</div><div class="mt">${Ft(L.l,1)}×${Ft(L.w,1)}×${Ft(L.h,1)} cm · ${Ft(L.peso,1)} kg · <span data-n>${n.pecas.filter(k=>k.apoio&&k.apoioId===L.id).length}</span> nesta carga</div></div>
          <span class="racts"><button class="go" data-add="${rt(L.id)}">+ Adicionar</button></span></li>`).join("")||'<li class="hint" style="padding:14px 4px">Nenhuma peça de apoio disponível. Cadastre em <b>Peças de apoio</b>, no menu do topo.</li>'}</ul>`,footer:'<button class="b primary" data-close>Pronto</button>',onMount(L){L.addEventListener("click",k=>{const W=k.target.closest("[data-add]");if(!W)return;const ht=E.find(St=>St.id===W.dataset.add);if(!ht)return;te(ht);const ct=W.closest(".prow").querySelector("[data-n]");ct.textContent=n.pecas.filter(St=>St.apoio&&St.apoioId===ht.id).length})}})}function V(E,L){return new Promise(k=>{let W=null;const ht=E.apoio?"Para colocar de novo, use + Apoio.":E.manual?"":"Ela não volta com a próxima sincronização do Plannix.",{el:ct}=Mn({title:"Excluir peça da carga?",body:`<p style="margin:0"><b>${rt(E.nome)}</b> sai desta carga. ${ht}</p>
          ${L.length?`<label class="check"><input type="checkbox" id="rmSame" /> Excluir também as ${L.length} peça${L.length===1?"":"s"} idêntica${L.length===1?"":"s"} (mesmas medidas e peso)</label>`:""}`,footer:'<button class="b" data-close>Cancelar</button><button class="b dark" data-ok>Excluir</button>',onMount(St,_t){St.querySelector("[data-ok]").addEventListener("click",()=>{var qt;W=[E.id,...(qt=St.querySelector("#rmSame"))!=null&&qt.checked?L.map(ue=>ue.id):[]],_t()})}});ct.addEventListener("close",()=>k(W))})}async function Et(E){const L=u(E);if(!L)return;const k=n.pecas.filter(ct=>ct!==L&&!!ct.apoio==!!L.apoio&&ct.l===L.l&&ct.w===L.w&&ct.h===L.h&&ct.peso===L.peso&&wa(ct.shape)===wa(L.shape)&&(!L.apoio||ct.apoioId===L.apoioId)),W=await V(L,k);if(!W)return;const ht=new Set(W);for(const ct of n.pecas.filter(St=>ht.has(St.id)))!ct.apoio&&!ct.manual&&(n.pecasExcluidas=[...n.pecasExcluidas||[],ct.id]);n.pecas=n.pecas.filter(ct=>!ht.has(ct.id));for(const ct of W)delete s.placements[ct],delete x[ct],O.removePiece(ct);ht.has(r)&&(r=null),he(),et(),Se(),mt(null),ee(`${W.length} peça${W.length===1?"":"s"} excluída${W.length===1?"":"s"}`,"ok")}const J=E=>String(E||"carga").normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^a-z0-9]+/gi,"-").replace(/^-|-$/g,"").toLowerCase()||"carga";function st(E,L){const k=document.createElement("a");k.href=E,k.download=L,document.body.appendChild(k),k.click(),k.remove()}function Ct(){return n.pecas.filter(E=>!E.apoio||p(E)).map(E=>{const L=h(E.id);return{p:E,place:L,on:Fo(L,o),e:Iu(L.q)}})}q("#aCsv",i).addEventListener("click",()=>{const E=W=>`"${String(W??"").replace(/"/g,'""')}"`,L=["peca;codigo_controle;local;x_cm;y_cm;z_cm;tombar_graus;girar_graus;empinar_graus;comprimento_cm;largura_cm;altura_cm;peso_kg"];for(const W of Ct().sort((ht,ct)=>Number(ct.on)-Number(ht.on)||ht.place.p[0]-ct.place.p[0]))L.push([E(W.p.nome),E(W.p.codigo),W.on?"caminhao":"patio",yi(W.place.p[0]),yi(W.place.p[1]),yi(W.place.p[2]),W.e.tomb,W.e.giro,W.e.emp,W.p.l,W.p.w,W.p.h,W.p.peso].join(";"));const k=URL.createObjectURL(new Blob(["\uFEFF"+L.join(`
`)],{type:"text/csv;charset=utf-8"}));st(k,`carga-${J(n.numCarga)}-${J(n.obraSigla||n.obraNome)}.csv`),setTimeout(()=>URL.revokeObjectURL(k),2e3)}),q("#aPng",i).addEventListener("click",()=>st(O.capture("iso",1600,900),`carga-${J(n.numCarga)}.png`)),q("#aReport",i).addEventListener("click",async()=>{const E={iso:O.capture("iso",1100,560),top:O.capture("top",700,260),side:O.capture("side",700,260)},L=q("#report");L.innerHTML=NM({carga:n,obra:a,space:o,rows:Ct(),stats:d,imgs:E}),await Promise.all([...L.querySelectorAll("img")].map(W=>W.decode().catch(()=>{})));const k=document.title;document.title=`Carga ${n.numCarga} — ${n.obraSigla||n.obraNome}`,window.print(),document.title=k}),q("#aAuto",i).addEventListener("click",Zt),q("#aShare",i).addEventListener("click",async()=>{ms();const E=um(n),L=await lM(E),k=dM(L),W=/^(localhost|127\.|\[::1\])/.test(location.hostname),ht=`carga-${J(n.numCarga)}-${J(n.obraSigla||n.obraNome)}`;Mn({title:"Compartilhar carga",body:`<p style="margin:0">Quem abrir o link recebe uma <b>cópia</b> desta carga: peças, posições no caminhão e medidas do veículo. Alterações feitas por essa pessoa não mudam a sua carga.</p>
        <label>Link <input id="shUrl" readonly value="${rt(k)}" /></label>
        <div class="btnrow"><button class="b primary" id="shCopy">Copiar link</button>${navigator.share?'<button class="b" id="shSend">Enviar…</button>':""}<button class="b" id="shFile">Baixar arquivo</button></div>
        ${W?'<div class="note warn">Este endereço é do seu computador (localhost): o link só abre aqui. Use o site publicado para compartilhar de verdade, ou envie o arquivo.</div>':""}
        ${k.length>6e3?`<div class="note warn">O link ficou longo (${Ft(k.length)} caracteres). Alguns aplicativos de mensagem cortam links grandes: prefira enviar o arquivo.</div>`:""}
        <p class="hint" style="margin:0">O arquivo pode ser aberto em <b>Importar romaneio</b> por quem receber. Nada é enviado a servidor: a carga viaja dentro do link.</p>`,footer:'<button class="b" data-close>Fechar</button>',onMount(ct){var _t;const St=q("#shUrl",ct);St.addEventListener("focus",()=>St.select()),q("#shCopy",ct).addEventListener("click",async()=>{try{await navigator.clipboard.writeText(k),ee("Link copiado","ok")}catch{St.select(),ee("Selecione o link e copie com Ctrl+C","warn")}}),(_t=q("#shSend",ct))==null||_t.addEventListener("click",()=>navigator.share({title:`Carga ${n.numCarga} — ${n.obraSigla||n.obraNome}`,url:k}).catch(()=>{})),q("#shFile",ct).addEventListener("click",()=>{const qt=URL.createObjectURL(new Blob([JSON.stringify(E)],{type:"application/json"}));st(qt,`${ht}.cargoflow.json`),setTimeout(()=>URL.revokeObjectURL(qt),2e3)})}})}),q("#aDel",i).addEventListener("click",async()=>{await za({title:"Excluir carga?",danger:!0,ok:"Excluir",text:`A carga <b>${rt(n.numCarga)}</b> e a posição das peças saem do CargoFlow.`})&&(hc(n.id),e(`#/obra/${encodeURIComponent(n.obraKey)}`))}),q("#addPiece",i).addEventListener("click",()=>le(null)),q("#addApoio",i).addEventListener("click",xe),q(".seg[role=tablist]",i).addEventListener("click",E=>{const L=E.target.closest("[data-tab]");L&&(c=L.dataset.tab,it())}),q("#plist",i).addEventListener("click",E=>{const L=E.target.closest(".prow");if(!L)return;if(E.target.closest("[data-del]")){E.stopPropagation(),Et(L.dataset.pid);return}const k=E.target.closest("[data-go]");if(k){E.stopPropagation(),k.dataset.go==="truck"?D(L.dataset.pid):zt(L.dataset.pid),mt(L.dataset.pid);return}mt(L.dataset.pid)}),q("#plist",i).addEventListener("dblclick",E=>{const L=E.target.closest(".prow");L&&!E.target.closest("button")&&(mt(L.dataset.pid),O.focusSelected())}),q("#pAlerts",i).addEventListener("click",E=>{const L=E.target.closest("[data-pid]");L&&(mt(L.dataset.pid),O.focusSelected())}),q("#pSel",i).addEventListener("click",E=>{var ct;const L=E.target.closest("[data-rot]");if(L){vt(L.dataset.rot,+L.dataset.d);return}const k=E.target.closest("[data-step]");if(k){I=+k.dataset.step,Cn("[data-step]",i).forEach(St=>St.classList.toggle("on",St===k));return}const W=E.target.closest("[data-nudge]");if(W){const[St,_t,qt]=W.dataset.nudge.split(",").map(Number);Xt(St,_t,qt);return}if(E.target.closest("#sEdit")){le(u(r));return}if(E.target.closest("#sDel")){Et(r);return}const ht=(ct=E.target.closest("[data-s]"))==null?void 0:ct.dataset.s;if(!(!ht||!r))if(ht==="drop")Q("drop");else if(ht==="reset"){const St=O.getPlacement(r);bt(r,{p:St.p.slice(),q:An.slice()},!0)}else if(ht==="lean"){const St=O.lean(r);St.pl?(ot(r,St.pl,!0),ut(),ee("Peça encostada no apoio","ok")):ee(St.why==="blocked"?"Não coube: há outra peça no lugar de encosto":"Nenhum apoio em cunha com face inclinada. Leve um com + Apoio (cavalete, trapézio…)","err")}else ht==="focus"?O.focusSelected():ht==="yard"?zt(r):ht==="truck"&&D(r)});const Rt=()=>{const E=L=>parseFloat(q(`[data-sl=${L}]`,i).value)||0;return Uu(E("tomb"),E("giro"),E("emp"))};q("#pSel",i).addEventListener("input",E=>{if(!E.target.dataset.sl||!r)return;const L=O.getPlacement(r),k=O.setPlacement(r,{p:L.p.slice(),q:Rt()},!0);k&&(ot(r,k,!1),Cn("[data-out]",i).forEach(W=>{W.textContent=`${q(`[data-sl=${W.dataset.out}]`,i).value}°`}))}),q("#pSel",i).addEventListener("change",E=>{const L=E.target;if(L.id==="gsnapR"){M=+L.value||0,O.setSnap({rot:M||null});return}if(L.id==="gspace"){R=L.value,O.setGizmoSpace(R);return}if(L.id==="oGizmo"){y=L.checked,O.setGizmo(y?C==="rotate"||C==="tilt"?"rotate":"translate":"off");return}const k=r&&O.getPlacement(r);if(k){if(L.dataset.sl)ot(r,O.getPlacement(r),!0);else if(L.dataset.p!==void 0){const W=k.p.slice();W[+L.dataset.p]=parseFloat(L.value)||0,bt(r,{p:W,q:k.q.slice()},!1)}else if(L.dataset.e){const W=ht=>parseFloat(q(`[data-e=${ht}]`,i).value)||0;bt(r,{p:k.p.slice(),q:Uu(W("tomb"),W("giro"),W("emp"))},!0)}}}),q("#pSel",i).addEventListener("toggle",E=>{E.target.matches("details")&&(F=E.target.open)},!0),q("#dock",i).addEventListener("click",E=>{const L=E.target.closest("[data-tool]");if(L){Z(L.dataset.tool);return}E.target.closest("#undo")&&It("undo"),E.target.closest("#redo")&&It("redo")}),$.addEventListener("click",E=>{const L=E.target.closest("[data-ab]");L&&Q(L.dataset.ab)}),q("#views",i).addEventListener("click",E=>{const L=E.target.closest("[data-view]");L&&(Cn("[data-view]",i).forEach(k=>k.classList.toggle("on",k===L)),O.setView(L.dataset.view)),E.target.closest("#vFocus")&&O.focusSelected()}),q("#oGrav",i).addEventListener("change",E=>O.setGravity(E.target.checked)),q("#oMag",i).addEventListener("change",E=>O.setMagnet(E.target.checked)),q("#oLabels",i).addEventListener("change",E=>O.setLabels(E.target.checked));function Jt(){var E;o=ni(n),O.setSpace(o),he(),et(),Gt(),it(),((E=n.org)==null?void 0:E.modo)==="auto"&&Wt()}function Se(){const E=ni(n);(E.L!==o.L||E.maxWeight!==o.maxWeight||E.vehicleId!==o.vehicleId)&&Jt()}Eh(q("#vpick",i),n,()=>{n.space=null,n.veiculoIA=!1,n.abertura=null,Jt()}),q("#vbPick",i).addEventListener("click",()=>{var E;return(E=[...Cn("#vpick select",i)].find(L=>L.offsetParent))==null?void 0:E.focus()}),q("#pVeh",i).addEventListener("change",E=>{if(E.target.dataset.abertura!==void 0){n.abertura=E.target.value==="auto"?null:E.target.value,Jt();return}const L=E.target.dataset.sp;if(!L)return;const k=parseFloat(E.target.value);if(!(k>0)){E.target.value=o[L];return}n.space={nome:o.vehicleId==="custom"?o.nome:`${o.nome} (ajustado)`,L:o.L,W:o.W,H:o.H,maxWeight:o.maxWeight,[L]:k},n.vehicleId="custom",n.veiculoIA=!1,n.cavaloId=null,n.carretaId=null,Jt()});function Be(E){if(document.querySelector("dialog[open]")||E.target.matches("input:not([type=range]), select, textarea"))return;const L=E.key.toLowerCase();if((E.ctrlKey||E.metaKey)&&!E.altKey){L==="z"?(E.preventDefault(),It(E.shiftKey?"redo":"undo")):L==="y"&&(E.preventDefault(),It("redo"));return}if(E.altKey)return;const k={arrowleft:[-1,0,0],arrowright:[1,0,0],arrowup:[0,0,-1],arrowdown:[0,0,1],pageup:[0,1,0],pagedown:[0,-1,0]};if(L==="escape")mt(null);else if(L==="1")Z("move");else if(L==="2")Z("rotate");else if(L==="3")Z("tilt");else if(L==="g"){const W=q("#oGrav",i);W.checked=!W.checked,O.setGravity(W.checked)}else if(L==="m"){const W=q("#oMag",i);W.checked=!W.checked,O.setMagnet(W.checked)}else r&&k[L]?(E.preventDefault(),Xt(...k[L],E.shiftKey?5:1)):r&&L==="r"?vt("giro",E.shiftKey?-90:90):r&&L==="t"?vt("tomb",E.shiftKey?-90:90):r&&L==="y"?vt("emp",E.shiftKey?-90:90):r&&L==="f"?O.focusSelected():r&&(L==="delete"||L==="backspace")&&(E.preventDefault(),zt(r))}return document.addEventListener("keydown",Be),Gt(),et(),it(),ut(),Z("move"),at(),Nt(),ms(),(async()=>{const E=n.pecas.filter(k=>!k.apoio&&!k.manual);try{await Zy(E.map(k=>Eu(n,k)))}catch{return}if(A)return;let L=!1;for(const k of E){const W=Eu(n,k);ql(W)&&(k.geom!==W&&(k.geom=W,L=!0),!k.formaEditada&&h(k.id)&&O.upsertPiece(k,h(k.id)))}L&&he(),et(),ut()})(),()=>{A=!0,document.removeEventListener("keydown",Be),ms(),O.dispose()}}function BM(i,{code:t,go:e}){i.innerHTML='<div class="page"><p class="muted">Abrindo a carga compartilhada…</p></div>';let n=!0;return(async()=>{let a,s;try{a=await cM(t),s=_h(a)}catch(f){if(!n)return;i.innerHTML=`<div class="page"><div class="empty-state"><h2>Não foi possível abrir a carga</h2><p>${rt(f.message)}</p><a class="b primary" href="#/">Ir para as obras</a></div></div>`;return}if(!n)return;const o=s.space,r=s.pecas.filter(f=>!f.apoio),c=r.reduce((f,u)=>f+(u.peso||0),0),l=r.filter(f=>{var u;return Fo((u=s.placements)==null?void 0:u[f.id],o)}).length,d=hm(a);i.innerHTML=`<div class="page" style="max-width:760px">
      <div class="crumbs"><a href="#/">Obras</a><span>/</span><span>Carga compartilhada</span></div>
      <div class="page-head"><div><h1>Carga ${rt(s.numCarga||"—")}</h1><div class="sub">${rt(s.obraSigla||s.obraNome||"Sem obra")}${s.obraSigla&&s.obraNome&&s.obraNome!==s.obraSigla?` · ${rt(s.obraNome)}`:""}</div></div>
        <div class="tools">${Lo(s.placa)}</div></div>
      <div class="panel">
        <div class="chips" style="margin:0">
          <div class="chip"><b>${r.length}</b><span>peças</span></div>
          <div class="chip"><b>${l}</b><span>no caminhão</span></div>
          <div class="chip"><b>${Yi(c)}</b><span>de ${Yi(o.maxWeight)}</span></div>
          <div class="chip"><b>${Ft(o.L/100,1)} m</b><span>${rt(o.nome||"carroceria")}</span></div>
        </div>
        <div class="meta" style="display:grid;grid-template-columns:1fr 1fr;gap:6px 14px;font-size:13px">
          <div><span class="muted">Data</span><br>${In(s.data)}</div><div><span class="muted">Motorista</span><br>${rt(s.motorista||"—")}</div>
        </div>
        <p class="hint" style="margin:0">Ao abrir, uma cópia da carga é salva neste navegador, com as posições das peças. Mudanças que você fizer não alteram a carga de quem enviou.${d?" <b>Você já tem uma cópia desta carga: abrir de novo substitui as suas alterações.</b>":""}</p>
        <div class="btnrow"><button class="b primary" id="open">${d?"Substituir minha cópia e abrir":"Abrir e salvar cópia"}</button><a class="b" href="#/">Agora não</a></div>
      </div></div>`,i.querySelector("#open").addEventListener("click",async()=>{if(d&&!await za({title:"Substituir sua cópia?",text:"As posições que você alterou nesta carga serão trocadas pelas do link.",ok:"Substituir",danger:!0}))return;const f=xh(a);ee("Carga salva neste navegador","ok"),e(`#/carga/${encodeURIComponent(f.id)}`)})})(),()=>{n=!1}}const Nu=[["","Todas"],["nenhuma","Nada montado"],["parcial","Em montagem"],["completa","Tudo no caminhão"]],HM=[["obra","Por obra"],["placa","Placa"],["num","Número da carga"],["peso","Maior peso"],["cap","Maior uso da capacidade"]],Gr={q:"",peca:"",montagem:"",obras:[],sort:"obra",grupo:!0},Ou=i=>String(i).padStart(2,"0"),Cf=i=>`${i.getFullYear()}-${Ou(i.getMonth()+1)}-${Ou(i.getDate())}`,Kl=()=>Cf(new Date),Uc=i=>new Date(`${i}T12:00:00`),Wr=(i,t)=>{const e=Uc(i);return e.setDate(e.getDate()+t),Cf(e)},Fu=i=>Uc(i).toLocaleDateString("pt-BR",{weekday:"long",day:"numeric",month:"long"}),$M=i=>Uc(i).toLocaleDateString("pt-BR",{weekday:"short"}).replace(".","");function VM(i,{date:t,go:e}){const n=mc("dia",Gr),a=t==="sem-data",s=a?null:/^\d{4}-\d{2}-\d{2}$/.test(t||"")?t:Kl(),o=Kl();let r=!0;const c=()=>{const p=new Map;for(const v of Gc()){const g=v.data||"";p.set(g,(p.get(g)||0)+1)}return p},l=p=>p.obraSigla||p.obraNome||"Sem obra";function d(){return Gc().filter(p=>a?!p.data:p.data===s).map(Qr)}function f(p){const v=n.q.trim().toLowerCase();let g=p;v&&(g=g.filter(({c:_,sp:b})=>`${_.numCarga} ${(b.placas||[]).join(" ")} ${l(_)} ${_.obraNome} ${b.nome} ${_.pecas.filter(A=>!A.apoio).map(A=>`${A.nome} ${A.codigo||""}`).join(" ")}`.toLowerCase().includes(v)));const m=n.peca.trim().toLowerCase();m&&(g=g.filter(({c:_})=>_.pecas.some(b=>!b.apoio&&`${b.nome} ${b.codigo||""}`.toLowerCase().includes(m)))),n.montagem&&(g=g.filter(_=>_.mont===n.montagem)),n.obras.length&&(g=g.filter(({c:_})=>n.obras.includes(_.obraKey)));const x={obra:(_,b)=>l(_.c).localeCompare(l(b.c),"pt-BR",{numeric:!0})||String(_.c.numCarga).localeCompare(String(b.c.numCarga),"pt-BR",{numeric:!0}),placa:(_,b)=>String(_.sp.placaCard).localeCompare(String(b.sp.placaCard)),num:(_,b)=>String(_.c.numCarga).localeCompare(String(b.c.numCarga),"pt-BR",{numeric:!0}),peso:(_,b)=>b.peso-_.peso,cap:(_,b)=>b.cap-_.cap}[n.sort];return[...g].sort((_,b)=>x(_,b))}function u(){const p=c(),v=d(),g=v.reduce((R,F)=>R+F.peso,0),m=v.reduce((R,F)=>R+F.total,0),x=new Set(v.map(R=>R.c.obraKey)).size,_=new Set(v.map(R=>R.sp.placaCard).filter(Boolean)).size,b=v.reduce((R,F)=>R+F.noCam,0),A=[...new Set(v.flatMap(R=>R.c.pecas.filter(F=>!F.apoio).map(F=>F.nome)))].sort((R,F)=>String(R).localeCompare(String(F),"pt-BR",{numeric:!0})),T=p.get("")||0,C=a?[]:[-3,-2,-1,0,1,2,3].map(R=>Wr(s,R)),I=[...p.keys()].filter(Boolean).sort(),M=a?null:[...I].reverse().find(R=>R<s),y=a?null:I.find(R=>R>s);i.innerHTML=`
      <section class="hero">
        <div class="grid-bg"></div><div class="road"></div><div class="truck">${ii.truck}</div>
        <div class="wrap">
          <div class="crumbs"><a href="#/">Obras</a><span>/</span><span>Cargas diárias</span></div>
          <div class="hero-title">
            <div><h1>${a?"Cargas <em>sem data</em>":`<em>${rt(Fu(s).split(",")[0])}</em>, ${rt(Fu(s).split(",").slice(1).join(",").trim())}`}</h1>
              <div class="sub">${a?"Cargas importadas sem data de saída.":s===o?"Hoje · tudo o que sai hoje, de todas as obras.":"Tudo o que sai neste dia, de todas as obras."}</div></div>
            <div class="hero-side">
              ${a?'<a class="btn" href="#/dia">Voltar a hoje</a>':`
              <a class="btn icon" href="#/dia/${Wr(s,-1)}" title="Dia anterior" aria-label="Dia anterior">‹</a>
              <a class="btn ${s===o?"solid":""}" href="#/dia/${o}">Hoje</a>
              <a class="btn icon" href="#/dia/${Wr(s,1)}" title="Próximo dia" aria-label="Próximo dia">›</a>
              <input class="datepick" type="date" id="pick" value="${s}" aria-label="Escolher dia" />`}
            </div>
          </div>
          <div class="kpis">
            <div class="kpi ${v.length?"hot":""}"><b data-count="${v.length}">0</b><span>cargas</span></div>
            <div class="kpi"><b data-count="${x}">0</b><span>obras</span></div>
            <div class="kpi"><b data-count="${_}">0</b><span>veículos</span></div>
            <div class="kpi"><b data-count="${m}">0</b><span>peças</span></div>
            <div class="kpi"><b data-count="${g/1e3}" data-dec="${g>=1e5?0:1}">0</b><span>toneladas</span></div>
            <div class="kpi"><b data-count="${b}">0</b><span>peças no caminhão</span></div>
          </div>
        </div>
      </section>
      <div class="page">
        ${a?"":`<div class="weekbar" role="navigation" aria-label="Dias da semana">
          <a class="wk-jump ${M?"":"off"}" ${M?`href="#/dia/${M}"`:""} title="Dia anterior com cargas">‹ ${M?`${M.slice(8)}/${M.slice(5,7)}`:"—"}</a>
          <div class="days">${C.map((R,F)=>`<a class="day ${R===s?"sel":""} ${R===o?"hoje":""} ${p.get(R)?"has":""}" style="--i:${F}" href="#/dia/${R}"><small>${rt($M(R))}</small><b>${+R.slice(8)}</b><i>${p.get(R)||""}</i></a>`).join("")}</div>
          <a class="wk-jump ${y?"":"off"}" ${y?`href="#/dia/${y}"`:""} title="Próximo dia com cargas">${y?`${y.slice(8)}/${y.slice(5,7)}`:"—"} ›</a>
          ${T?`<a class="wk-jump sem" href="#/dia/sem-data">Sem data <span class="n">${T}</span></a>`:""}
        </div>`}
        <div class="filters flat">
          <div class="f-row">
            <div class="search-wrap">${ii.search}<input id="q" type="search" placeholder="Buscar por obra, nº da carga, veículo ou peça" aria-label="Buscar carga do dia" value="${rt(n.q)}" autocomplete="off" /></div>
            <div class="chipset" id="montSet"></div>
          </div>
          <div class="f-row obra-row" id="obraRow">
            <span class="f-label">Obras</span>
            <div class="chipset" id="obraSet" role="group" aria-label="Escolher obras"></div>
          </div>
          <div class="f-row">
            <label>Peça <input id="peca" type="search" list="pecas-dl" placeholder="ex.: PP-036" value="${rt(n.peca)}" autocomplete="off" /></label>
            <datalist id="pecas-dl">${A.map(R=>`<option value="${rt(R)}"></option>`).join("")}</datalist>
            <label class="f-select">Ordenar<select id="sort">${HM.map(([R,F])=>`<option value="${R}">${F}</option>`).join("")}</select></label>
            <label class="check"><input type="checkbox" id="grupo" /> Agrupar por obra</label>
            <span class="result-line" id="count"></span>
          </div>
          <div class="active-row" id="active"></div>
        </div>
        <div id="results"></div>
      </div>`,fc(i)}function h({animate:p=!1}={}){const v=d();q("#montSet",i).innerHTML=Nu.map(([C,I])=>{const M=v.filter(y=>C?y.mont===C:!0).length;return`<button class="fchip ${n.montagem===C?"on":""}" data-mont="${C}">${I}<span class="n">${M}</span></button>`}).join("");const g=new Map;for(const C of v){const I=g.get(C.c.obraKey)||[l(C.c),0];I[1]++,g.set(C.c.obraKey,I)}const m=[...g.entries()].sort((C,I)=>C[1][0].localeCompare(I[1][0],"pt-BR",{numeric:!0}));n.obras=n.obras.filter(C=>g.has(C)),q("#obraRow",i).hidden=m.length<2,q("#obraSet",i).innerHTML=`<button class="fchip ${n.obras.length?"":"on"}" data-obra="">Todas<span class="n">${v.length}</span></button>${m.map(([C,[I,M]])=>`<button class="fchip ${n.obras.includes(C)?"on":""}" data-obra="${rt(C)}" aria-pressed="${n.obras.includes(C)}">${rt(I)}<span class="n">${M}</span></button>`).join("")}`,q("#sort",i).value=n.sort,q("#grupo",i).checked=n.grupo;const x=[];n.q.trim()&&x.push(["q",`Busca: “${n.q.trim()}”`]),n.peca.trim()&&x.push(["peca",`Peça: ${n.peca.trim()}`]),n.montagem&&x.push(["montagem",Nu.find(([C])=>C===n.montagem)[1]]),n.obras.length&&x.push(["obras",`Obras: ${n.obras.map(C=>g.get(C)[0]).join(", ")}`]),q("#active",i).innerHTML=x.map(([C,I])=>`<span class="pill">${rt(I)}<button data-drop="${C}" aria-label="Remover filtro">✕</button></span>`).join("");const _=f(v),b=p||r;r=!1;const A=_n().filter(C=>qi(C.obraKey)&&(a?!C.data:C.data===s)).length;q("#count",i).textContent=`${_.length} de ${v.length} carga${v.length===1?"":"s"}${A?` · ${A} carga${A===1?"":"s"} de obras ocultas fora da lista`:""}`;const T=q("#results",i);if(!v.length){const I=[...c().keys()].filter(Boolean).sort(),M=a?null:I.find(y=>y>s);T.innerHTML=`<div class="empty-state"><div class="big" aria-hidden="true">📅</div><h2>Nenhuma carga ${a?"sem data":"neste dia"}</h2>
        <p>${a?"Todas as cargas têm data de saída.":"Sincronize com o Plannix, importe um romaneio ou escolha outro dia."}</p>
        <div class="row">${M?`<a class="b primary" href="#/dia/${M}">Ir ao próximo dia com cargas</a>`:""}<a class="b" href="#/">Ver obras</a></div></div>`;return}if(!_.length){T.innerHTML='<div class="empty-state"><h2>Nenhuma carga com esses filtros</h2><div class="row"><button class="b primary" id="clear">Limpar filtros</button></div></div>';return}if(n.grupo&&n.sort==="obra"){const C=new Map;for(const M of _){const y=M.c.obraKey;C.has(y)||C.set(y,[]),C.get(y).push(M)}let I=0;T.innerHTML=[...C.values()].map(M=>{const y=M[0].c,R=M.reduce((F,O)=>F+O.peso,0);return`<section class="grp"><header class="grp-h"><a href="#/obra/${encodeURIComponent(y.obraKey)}" class="sg">${rt(l(y))}</a>
          <span class="nm">${y.obraSigla&&y.obraNome&&y.obraNome!==y.obraSigla?rt(y.obraNome):""}</span>
          <span class="meta">${M.length} carga${M.length===1?"":"s"} · ${Yi(R)}</span></header>
          <div class="grid">${M.map(F=>tl(F,I++,b)).join("")}</div></section>`}).join("")}else T.innerHTML=`<div class="grid">${_.map((C,I)=>tl(C,I,b,l(C.c))).join("")}</div>`}return i.addEventListener("click",async p=>{const v=p.target.closest("[data-del]");if(v){p.preventDefault(),p.stopPropagation();const _=_n().find(A=>A.id===v.dataset.del);await za({title:"Excluir carga?",danger:!0,ok:"Excluir",text:`A carga <b>${rt((_==null?void 0:_.numCarga)||"")}</b> e a posição das peças no caminhão saem do CargoFlow.${(_==null?void 0:_.origem)==="plannix"?" Ela volta na próxima sincronização, sem as posições.":""}`})&&(hc(v.dataset.del),ee("Carga excluída"),e(location.hash));return}const g=p.target.closest("[data-obra]");if(g){const _=g.dataset.obra;n.obras=_?n.obras.includes(_)?n.obras.filter(b=>b!==_):[...n.obras,_]:[],ke("dia",n),h({animate:!0});return}const m=p.target.closest("[data-mont]");if(m){n.montagem=m.dataset.mont,ke("dia",n),h({animate:!0});return}if(p.target.closest("#clear")){Object.assign(n,{...Gr,obras:[],grupo:n.grupo}),ke("dia",n),q("#q",i).value="",q("#peca",i).value="",h({animate:!0});return}const x=p.target.closest("[data-drop]");x&&(n[x.dataset.drop]=Gr[x.dataset.drop],x.dataset.drop==="q"&&(q("#q",i).value=""),x.dataset.drop==="peca"&&(q("#peca",i).value=""),ke("dia",n),h({animate:!0}))}),i.addEventListener("input",p=>{(p.target.id==="q"||p.target.id==="peca")&&(n[p.target.id]=p.target.value,ke("dia",n),h())}),i.addEventListener("change",p=>{const v=p.target.id;if(v==="pick"){p.target.value&&e(`#/dia/${p.target.value}`);return}if(v==="sort")n.sort=p.target.value;else if(v==="grupo")n.grupo=p.target.checked;else return;ke("dia",n),h({animate:!0})}),pc(i),u(),h(),()=>{}}const GM=()=>({id:`ap-${Date.now().toString(36)}`,nome:"Nova peça de apoio",l:100,w:10,h:10,peso:5,color:"#a16207",shape:{kind:"box"},ativo:!0});function zu(i,t){const{el:e}=Mn({title:i._novo?"Nova peça de apoio":"Editar peça de apoio",wide:!0,body:`<form id="af" method="dialog" style="display:contents">
      <div class="form-grid">
        <label class="s3">Nome <input name="nome" required maxlength="60" value="${rt(i.nome)}" /></label>
        <label>Comprimento (cm) <input name="l" type="number" min="1" step="0.1" required value="${i.l}" /></label>
        <label>Largura (cm) <input name="w" type="number" min="1" step="0.1" required value="${i.w}" /></label>
        <label>Altura (cm) <input name="h" type="number" min="1" step="0.1" required value="${i.h}" /></label>
        <label>Peso (kg) <input name="peso" type="number" min="0" step="0.1" required value="${i.peso}" /></label>
        <label>Cor <input name="color" type="color" value="${rt(i.color)}" /></label>
        <label class="check s3"><input type="checkbox" name="ativo" ${i.ativo!==!1?"checked":""} /> Disponível para adicionar nas cargas</label>
      </div>
      ${Tf()}
      <p class="hint" style="margin:0">A mudança vale para as próximas peças que forem adicionadas nas cargas; as que já estão em alguma carga não mudam.</p>
    </form>`,footer:'<button type="button" class="b" data-close>Cancelar</button><button type="submit" class="b primary" form="af">Salvar</button>',onMount(n,a){const s=q("#af",n),o=Af(n,s,i.shape);s.addEventListener("submit",r=>{if(r.preventDefault(),!o.valid){ee("Corrija o perfil da forma","err");return}const c={...i,nome:s.nome.value.trim()||"Peça de apoio",l:parseFloat(s.l.value),w:parseFloat(s.w.value),h:parseFloat(s.h.value),peso:parseFloat(s.peso.value)||0,color:s.color.value,ativo:s.ativo.checked,shape:ic(o.getShape())};if(delete c._novo,!(c.l>0&&c.w>0&&c.h>0)){ee("Informe medidas maiores que zero","err");return}a(),t(c)})}});return e}function WM(){let i=Jr().map(t=>({...t}));return Mn({title:"Peças de apoio",wide:!0,body:`<p class="hint" style="margin:0">Calços, caibros e outras peças que ajudam a firmar a carga. Dentro de uma carga, use <b>+ Apoio</b> para levar uma delas ao caminhão, <b>uma de cada vez</b>, só quando precisar; elas não entram nos totais de peças. Altere o tamanho, a forma e cada medida em <b>Editar</b>.</p>
      <div class="scroll"><table class="t" id="atbl"></table></div>
      <div><button class="b sm" id="aadd">+ Nova peça de apoio</button></div>`,footer:'<button class="b" data-close>Fechar</button>',onMount(t){const e=q("#atbl",t),n=()=>{e.innerHTML=`<thead><tr><th>Disponível</th><th>Nome</th><th>Medidas C × L × A (cm)</th><th>Peso</th><th>Forma</th><th></th></tr></thead><tbody>${i.map((s,o)=>`<tr data-i="${o}">
            <td><input type="checkbox" data-on ${s.ativo!==!1?"checked":""} aria-label="Disponível para adicionar nas cargas" /></td>
            <td><span class="sw" style="display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:6px;background:${rt(s.color)}"></span>${rt(s.nome)}</td>
            <td>${Ft(s.l,1)} × ${Ft(s.w,1)} × ${Ft(s.h,1)}</td>
            <td>${Ft(s.peso,1)} kg</td>
            <td>${rt(Wf(s.shape))}</td>
            <td class="nowrap"><button class="b sm" data-edit="${o}">Editar</button> <button class="b sm danger" data-del="${o}" aria-label="Remover ${rt(s.nome)}">✕</button></td></tr>`).join("")||'<tr><td colspan="6" class="muted" style="padding:14px">Nenhuma peça de apoio. Use “+ Nova peça de apoio”.</td></tr>'}</tbody>`},a=()=>{rm(i.map(s=>({...s}))),n()};n(),q("#aadd",t).addEventListener("click",()=>{zu({...GM(),_novo:!0},s=>{i.push(s),a(),ee("Peça de apoio salva","ok")})}),e.addEventListener("change",s=>{const o=s.target.closest("tr[data-i]");o&&s.target.matches("[data-on]")&&(i[+o.dataset.i].ativo=s.target.checked,a())}),e.addEventListener("click",async s=>{const o=s.target.closest("[data-edit]");if(o){const d=+o.dataset.edit;zu(i[d],f=>{i[d]=f,a(),ee("Peça de apoio salva","ok")});return}const r=s.target.closest("[data-del]");if(!r)return;const c=+r.dataset.del;await za({title:"Remover peça de apoio?",danger:!0,ok:"Remover",text:`<b>${rt(i[c].nome)}</b> sai do cadastro. As peças que já foram adicionadas em cargas continuam nelas.`})&&(i.splice(c,1),a())})}})}const XM="modulepreload",qM=function(i,t){return new URL(i,t).href},ku={},Bu=function(t,e,n){let a=Promise.resolve();if(e&&e.length>0){let o=function(d){return Promise.all(d.map(f=>Promise.resolve(f).then(u=>({status:"fulfilled",value:u}),u=>({status:"rejected",reason:u}))))};const r=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),l=(c==null?void 0:c.nonce)||(c==null?void 0:c.getAttribute("nonce"));a=o(e.map(d=>{if(d=qM(d,n),d in ku)return;ku[d]=!0;const f=d.endsWith(".css"),u=f?'[rel="stylesheet"]':"";if(!!n)for(let v=r.length-1;v>=0;v--){const g=r[v];if(g.href===d&&(!f||g.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${d}"]${u}`))return;const p=document.createElement("link");if(p.rel=f?"stylesheet":XM,f||(p.as="script"),p.crossOrigin="",p.href=d,l&&p.setAttribute("nonce",l),document.head.appendChild(p),f)return new Promise((v,g)=>{p.addEventListener("load",v),p.addEventListener("error",()=>g(new Error(`Unable to preload CSS for ${d}`)))})}))}function s(o){const r=new Event("vite:preloadError",{cancelable:!0});if(r.payload=o,window.dispatchEvent(r),!r.defaultPrevented)throw o}return a.then(o=>{for(const r of o||[])r.status==="rejected"&&s(r.reason);return t().catch(s)})};function Rf(i){try{return new TextDecoder("utf-8",{fatal:!0}).decode(i)}catch{return new TextDecoder("windows-1252").decode(i)}}function Pf(i,t=""){const e=i;return e[0]===37&&e[1]===80&&e[2]===68&&e[3]===70?"pdf":e[0]===80&&e[1]===75?"xlsx":e[0]===208&&e[1]===207&&e[2]===17&&e[3]===224?"xls-binario":/\.json$/i.test(t)?"json":"texto"}function Jl(i){const t=i.replace(/^﻿/,"").split(/\r?\n/),e=t.filter(s=>s.trim()).slice(0,12),n=["	",";",","].map(s=>[s,e.reduce((o,r)=>o+(r.split(s).length-1),0)]).sort((s,o)=>o[1]-s[1])[0],a=n[1]>0?n[0]:null;return t.map(s=>{if(!a)return s.trim()?[s.trim()]:[];const o=[];let r="",c=!1;for(const l of s)l==='"'?c=!c:l===a&&!c?(o.push(r),r=""):r+=l;return o.push(r),o.map(l=>l.trim())})}async function Lf(i){const t=await Bu(()=>import("./pdf-q-5ow4VI.js"),[],import.meta.url),e=(await Bu(async()=>{const{default:s}=await import("./pdf.worker-BqXkuGml.js");return{default:s}},[],import.meta.url)).default;t.GlobalWorkerOptions.workerSrc=e;const n=await t.getDocument({data:i.slice(),useSystemFonts:!0}).promise,a=[];for(let s=1;s<=n.numPages;s++){const o=await n.getPage(s),r=o.getViewport({scale:1}),l=(await o.getTextContent()).items.filter(f=>f.str&&f.str.trim()).map(f=>{const[u,h]=r.convertToViewportPoint(f.transform[4],f.transform[5]);return{s:f.str.trim(),x:u,y:h}}).sort((f,u)=>f.y-u.y||f.x-u.x),d=[];for(const f of l){const u=d.find(h=>Math.abs(h.y-f.y)<3);u?u.items.push(f):d.push({y:f.y,items:[f]})}d.sort((f,u)=>f.y-u.y);for(const f of d)a.push(f.items.sort((u,h)=>u.x-h.x).map(u=>u.s))}if(!a.length)throw new Error("Este PDF não tem texto selecionável (parece uma imagem escaneada). Exporte o romaneio do Plannix em PDF, Excel ou CSV.");return a}async function jM(i){const t=new Blob([i]).stream().pipeThrough(new DecompressionStream("deflate-raw"));return new Uint8Array(await new Response(t).arrayBuffer())}async function YM(i){const t=new DataView(i.buffer,i.byteOffset,i.byteLength);let e=-1;for(let r=i.length-22;r>=Math.max(0,i.length-65557);r--)if(t.getUint32(r,!0)===101010256){e=r;break}if(e<0)throw new Error("Arquivo .xlsx inválido.");const n=t.getUint16(e+10,!0);let a=t.getUint32(e+16,!0);const s=new Map,o=new TextDecoder;for(let r=0;r<n;r++){const c=t.getUint16(a+10,!0),l=t.getUint32(a+20,!0),d=t.getUint16(a+28,!0),f=t.getUint16(a+30,!0),u=t.getUint16(a+32,!0),h=t.getUint32(a+42,!0),p=o.decode(i.subarray(a+46,a+46+d));s.set(p,{method:c,csize:l,off:h}),a+=46+d+f+u}return async r=>{const c=s.get(r);if(!c)return null;const l=t.getUint16(c.off+26,!0),d=t.getUint16(c.off+28,!0),f=i.subarray(c.off+30+l+d,c.off+30+l+d+c.csize);return o.decode(c.method===0?f:await jM(f))}}const ZM=i=>{let t=0;for(const e of i.replace(/\d+/g,""))t=t*26+(e.charCodeAt(0)-64);return t-1};async function Df(i){var d,f;const t=await YM(i),e=u=>new DOMParser().parseFromString(u,"application/xml"),n=[],a=await t("xl/sharedStrings.xml");if(a)for(const u of e(a).getElementsByTagName("si"))n.push([...u.getElementsByTagName("t")].map(h=>h.textContent).join(""));let s="xl/worksheets/sheet1.xml";const o=await t("xl/_rels/workbook.xml.rels"),r=await t("xl/workbook.xml");if(o&&r){const u=(d=e(r).getElementsByTagName("sheet")[0])==null?void 0:d.getAttribute("r:id"),h=[...e(o).getElementsByTagName("Relationship")].find(p=>p.getAttribute("Id")===u);h&&(s=`xl/${h.getAttribute("Target").replace(/^\/?(xl\/)?/,"")}`)}const c=await t(s);if(!c)throw new Error("Não encontrei a planilha dentro do arquivo .xlsx.");const l=[];for(const u of e(c).getElementsByTagName("row")){const h=[];for(const p of u.getElementsByTagName("c")){const v=p.getAttribute("t");let g="";if(v==="inlineStr")g=[...p.getElementsByTagName("t")].map(m=>m.textContent).join("");else{const m=((f=p.getElementsByTagName("v")[0])==null?void 0:f.textContent)??"";g=v==="s"?n[+m]??"":m}h[ZM(p.getAttribute("r")||"A1")]=String(g).trim()}l.push(Array.from(h,p=>p??""))}return l}const If=i=>String(i??"").replace(/^﻿/,"").replace(/\(.*?\)/g,"").replace(/[_\s-]+(cm|mm|m|kg|t|m3|m²)$/i,"").trim(),KM={obra:["obra","nomeobra","siglaobra","sigla","projeto","cliente"],carga:["carga","numcarga","numerocarga","ncarga","romaneio","numeroromaneio","nromaneio","numromaneio"],placa:["placa","placaveiculo","veiculo","cavalo"],motorista:["motorista","condutor"],transportadora:["transportadora","transportador"],data:["data","dataprogramacao","dataexpedicao","dataembarque","dataentrega"]};function JM(i,t){const e=new Map(i.map(n=>[Ln(n),n]));for(const n of t)if(e.has(n))return e.get(n);return null}function Nc(i){const t=String(i??"").trim();let e=t.match(/^(\d{4})-(\d{2})-(\d{2})/);return e?`${e[1]}-${e[2]}-${e[3]}`:(e=t.match(/^(\d{1,2})[/.-](\d{1,2})[/.-](\d{2,4})/),e?`${e[3].length===2?"20"+e[3]:e[3]}-${e[2].padStart(2,"0")}-${e[1].padStart(2,"0")}`:"")}function Uf(i){const t=[...new Set(i.slice(0,50).flatMap(a=>Object.keys(a)))],e=Object.fromEntries(Object.entries(KM).map(([a,s])=>[a,JM(t,s)])),n=new Map;for(const a of i){const s=l=>e[l]?String(a[e[l]]??"").trim():"",o={obra:s("obra"),numCarga:s("carga"),placa:s("placa")},r=`${o.obra}|${o.numCarga}|${o.placa}`;let c=n.get(r);if(!c){const[l,...d]=o.obra.split("|").map(f=>f.trim());c={obra:(d.length?d.join(" | "):l)||null,sigla:d.length?l:null,numCarga:o.numCarga,placa:o.placa,motorista:s("motorista"),transportadora:s("transportadora"),data:Nc(s("data")),recs:[]},n.set(r,c)}c.recs.push(a)}return[...n.values()]}function QM(i){const t=i.filter(n=>n.some(a=>String(a).trim()));if(t.length<2)return[];const e=t[0].map(If);return t.slice(1).map(n=>{const a={};return e.forEach((s,o)=>{s&&(a[s]=String(n[o]??"").trim())}),a})}const Nf=i=>i.map(t=>String(t??"").trim()).filter(Boolean).join(" "),Hu=/^\d[\d.]*,\d+$/,tS=/^(\d+)\s*[xX]\s*(\d+)$/;function eS(i){const t=i.map(e=>Nf(e));return t.some(e=>/^Obra:?\s+\S/i.test(e))&&t.some(e=>/^Carga\s+\S+/i.test(e))&&t.some(e=>/^Pe[cç]a\b.*\bCodigo\b/i.test(e))}function nS(i){const t=[];let e=null,n=!1;const a=()=>{e={obra:null,sigla:null,numCarga:"",rev:"",transportadora:"",veiculo:"",motorista:"",placa:"",data:"",recs:[]},t.push(e)};for(const s of i){const o=Nf(s);if(!o)continue;let r;if(r=o.match(/^Obra:?\s+(.+)$/i)){a();const[c,...l]=r[1].split("|").map(d=>d.trim());e.sigla=l.length?c:null,e.obra=l.length?l.join(" | "):c,n=!1;continue}if(e){if((r=o.match(/^Carga\s+(\S+?)\s*(?:-\s*)?(?:Rev\.?:?\s*(\S+))?$/i))&&!e.numCarga){e.numCarga=r[1],e.rev=r[2]||"";continue}if(r=o.match(/^Transportadora:?\s+(.+)$/i)){e.transportadora=r[1],n=!0;continue}if(/^Data\s+programa/i.test(o)){e.data=Nc((o.match(/\d{1,2}\/\d{1,2}\/\d{2,4}/)||[""])[0]),n=!1;continue}if(n&&!/^Endere/i.test(o)){e.veiculo=o,n=!1;continue}if(r=o.match(/^Motorista:?\s*(.*)$/i)){e.motorista=r[1].replace(/\s*(CNH|CPF):.*$/i,"").replace(/[\s.\-:]+$/,"").trim();continue}if(r=o.match(/^Placa:?\s+(\S+)/i)){e.placa=r[1].toUpperCase();continue}if(s.length>=6&&/^\d{5,}$/.test(String(s[1]).trim())){const c=s.slice(2).map(v=>String(v).trim()),l=c.filter(v=>Hu.test(v)),d=c.map(v=>v.match(tS)).find(Boolean),f=Hu.test(c[0])?"":c[0],[u,h,p]=l.map(v=>cn(v));e.recs.push({NomePeca:String(s[0]).trim(),CodigoControle:String(s[1]).trim(),Produto:f&&!/^-$/.test(f)?f:"",Peso:u,Volume:h,Comprimento:p,...d?{Largura:+d[1]/100,Altura:+d[2]/100}:{},Quantidade:1})}}}return t.filter(s=>s.recs.length).map(s=>{const o=s.placa||(s.veiculo.match(/[A-Za-z]{3}-?\d[A-Za-z0-9]\d{2}/)||[""])[0].toUpperCase();return{obra:s.obra,sigla:s.sigla,numCarga:s.numCarga,rev:s.rev,placa:o,motorista:s.motorista,transportadora:s.transportadora,data:s.data,recs:s.recs}})}async function iS(i){const t=new Uint8Array(await i.arrayBuffer()),e=Pf(t,i.name);if(e==="xls-binario")throw new Error("Este .xls é o formato antigo do Excel. Abra no Excel e salve como “Pasta de Trabalho (.xlsx)” ou CSV, ou exporte o romaneio direto do Plannix.");let n,a;if(e==="pdf")n=await Lf(t),a="PDF";else if(e==="xlsx")n=await Df(t),a="Excel";else{const o=Rf(t);if(e==="json"||/^\s*[[{]/.test(o))return aS(o);n=Jl(o),a=/\.xls$/i.test(i.name)?"Excel (texto do Plannix)":"CSV"}if(eS(n)){const o=nS(n);if(!o.length)throw new Error("Achei o cabeçalho do romaneio, mas nenhuma peça com código.");return{groups:o,formato:`${a} · romaneio do Plannix`}}const s=QM(n);if(!s.length)throw new Error("Não consegui ler peças neste arquivo: precisa de um cabeçalho na primeira linha e ao menos uma peça.");return{groups:Uf(s),formato:a}}function aS(i){let t;try{t=JSON.parse(i)}catch{throw new Error("O arquivo não é um JSON válido.")}if((t==null?void 0:t.cargoflow)==="carga")return{shared:t};const e=Array.isArray(t)?t:t.cargas||t.loads||t.romaneios||t.items||(t.pecas?[t]:null);if(!Array.isArray(e)||!e.length)throw new Error('O JSON precisa ser uma lista de cargas (com "pecas") ou de peças.');return e.some(n=>Array.isArray(n==null?void 0:n.pecas))?{groups:e.filter(a=>Array.isArray(a==null?void 0:a.pecas)&&a.pecas.length).map(a=>({obra:a.nomeObra||a.siglaObra||a.obra||null,sigla:a.siglaObra||null,numCarga:a.numCarga??a.carga??a.romaneio??"",placa:a.Placa||a.placa||"",motorista:a.Motorista||a.motorista||"",transportadora:a.transportadora||"",data:Nc(a.DataProgramacao||a.Data||a.data),recs:a.pecas})),formato:"JSON de cargas"}:{groups:Uf(e.map(n=>Object.fromEntries(Object.entries(n).map(([a,s])=>[If(a),s])))),formato:"JSON de peças"}}function sS(i,t,e){const n=Ln(String(e||"arquivo").replace(/\.[^.]+$/,""))||"arquivo";return i.map((a,s)=>{const o=a.obra||t||"Sem obra",r=Ai(a.sigla||o),c=a.numCarga?`${Ln(a.numCarga)}`:`${n}-${s+1}`;return{id:`rm:${r}:${c}`,obra:{sigla:a.sigla||null,nome:o},meta:{numCarga:a.numCarga||`R${s+1}`,placa:a.placa,motorista:a.motorista,transportadora:a.transportadora,data:a.data,status:a.rev?`Rev. ${a.rev}`:""},recs:a.recs}})}const $u=i=>i.recs.reduce((t,e)=>t+Math.max(1,Math.round(cn(e.Quantidade??e.quantidade??e.qtd??e.Qtd??e.qtde??1,1)||1)),0),Xr=q("#view");let Jn=null;const ps=i=>{location.hash===i?Ri():location.hash=i};function Ql(){Jn==null||Jn(),Jn=null;const i=document.createElement("div");i.className="host",Xr.replaceChildren(i),Xr.scrollTop=0;const[,t,...e]=location.hash.replace(/^#/,"").split("/"),n=e.join("/"),a=n&&t!=="c"?decodeURIComponent(n):n;Xr.classList.toggle("ws",t==="carga"),document.querySelectorAll("[data-nav]").forEach(o=>o.classList.toggle("on",o.dataset.nav===(t==="dia"?"dia":"obras")));const s={go:ps,actions:cS};t==="obra"?Jn=vm(i,{...s,key:a}):t==="carga"?Jn=kM(i,{...s,id:a}):t==="c"?Jn=BM(i,{...s,code:a}):t==="dia"?Jn=VM(i,{...s,date:a}):Jn=pm(i,s),oS()}function Ri(){if(!document.startViewTransition||bh()||document.hidden){Ql();return}let i=!1;const t=()=>{i||(i=!0,Ql())},e=document.startViewTransition(t);for(const n of[e.ready,e.finished,e.updateCallbackDone])n.catch(()=>{});setTimeout(t,250)}window.addEventListener("hashchange",Ri);function oS(){const i=lh().lastSync;q("#syncInfo").textContent=i?`Plannix: ${new Date(i).toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"})}`:"",Op()&&ee("Sem espaço no navegador para salvar tudo. Exclua cargas antigas.","err")}async function Of(){const i=q("#btnSync");i.disabled=!0,i.classList.add("spin"),document.body.classList.add("syncing"),q("span",i).textContent="Sincronizando…";try{const t=await em(),e=`${t.obras.total} obra${t.obras.total===1?"":"s"}${t.obras.novas?` (${t.obras.novas} nova${t.obras.novas===1?"":"s"})`:""}`;if(t.cargasErro){const n=t.cargasErro.split(/ [(—]/)[0];ee(`Plannix: ${e} atualizadas. As cargas programadas não vieram (${n}). Crie a carga do zero ou importe um romaneio.`,"warn")}else{const n=t.cargas.novas.length,a=t.cargas.atualizadas.length;ee(`Plannix: ${e}${n?`, ${n} carga${n===1?"":"s"} nova${n===1?"":"s"}`:""}${a?`, ${a} atualizada${a===1?"":"s"}`:""}`,"ok")}Ri()}catch(t){ee(t.message||"Não foi possível sincronizar","err")}finally{i.disabled=!1,i.classList.remove("spin"),document.body.classList.remove("syncing"),q("span",i).textContent="Sincronizar com Plannix"}}function rS(){const i=lh();Mn({title:"Ajustes da sincronização",body:`<div class="form-grid">
        <label>De <input type="date" id="sFrom" value="${rt(i.from)}" /></label>
        <label>Até <input type="date" id="sTo" value="${rt(i.to)}" /></label>
        <span></span>
        <label class="s3">Endereço da API do Plannix <input id="sBase" value="${rt(i.base)}" placeholder="/plannix-api" /></label>
      </div>
      <p class="hint" style="margin:0">Busca as <b>cargas programadas</b> do período. O endereço padrão <code>/plannix-api</code> passa pelo proxy do servidor de desenvolvimento (veja o README); o navegador não alcança o Plannix direto.</p>`,footer:'<button class="b" data-close>Cancelar</button><button class="b primary" id="sOk">Salvar</button>',onMount(t,e){q("#sOk",t).addEventListener("click",()=>{const n=q("#sFrom",t).value,a=q("#sTo",t).value;if(!n||!a||n>a){ee("Informe um período válido","err");return}i.from=n,i.to=a,i.base=q("#sBase",t).value.trim().replace(/\/+$/,"")||"/plannix-api",he(),e(),ee("Ajustes salvos","ok")})}})}function Oc(i){let t=null,e="";const n=Ms(),{el:a,close:s}=Mn({title:"Importar romaneio",body:`<div class="drop" id="drop" tabindex="0" role="button">
        <b>Escolha o arquivo do romaneio</b>
        <span>ou solte aqui · PDF, Excel (.xls, .xlsx), CSV ou JSON</span>
        <input type="file" id="rfile" accept=".pdf,.xls,.xlsx,.csv,.json,.txt,application/pdf,text/csv,application/json,text/plain" hidden />
      </div>
      <div id="rinfo"></div>
      <p class="hint" style="margin:0">Lê direto o relatório <b>“Romaneio de cargas” do Plannix</b> (PDF ou Excel) — obra, carga, placa, motorista e peças com peso e medidas. Planilhas próprias precisam de cabeçalho com <i>obra, carga, placa, peça, código, comprimento, largura, altura, peso, quantidade</i>. Cada carga do arquivo vira um card dentro da obra.</p>`,footer:'<button class="b" data-close>Cancelar</button><button class="b primary" id="rgo" disabled>Importar</button>',onMount(c){const l=q("#drop",c),d=q("#rfile",c);l.addEventListener("click",()=>d.click()),l.addEventListener("keydown",f=>{(f.key==="Enter"||f.key===" ")&&(f.preventDefault(),d.click())}),l.addEventListener("dragover",f=>{f.preventDefault(),l.classList.add("over")}),l.addEventListener("dragleave",()=>l.classList.remove("over")),l.addEventListener("drop",f=>{f.preventDefault(),l.classList.remove("over"),f.dataTransfer.files[0]&&o(f.dataTransfer.files[0])}),d.addEventListener("change",()=>{d.files[0]&&o(d.files[0])}),q("#rgo",c).addEventListener("click",r)}});async function o(c){var d;const l=q("#rinfo",a);q("#rgo",a).disabled=!0;try{l.innerHTML='<div class="note">Lendo o arquivo…</div>';const f=await iS(c);if(f.shared){const p=xh(f.shared);s(),ee("Carga compartilhada salva neste navegador","ok"),ps(`#/carga/${encodeURIComponent(p.id)}`);return}if(t=f.groups,e=c.name,!t.length)throw new Error("Nenhuma carga com peças foi encontrada no arquivo.");const u=t.some(p=>!p.obra),h=t.reduce((p,v)=>p+$u(v),0);l.innerHTML=`<div class="note ok"><b>${rt(c.name)}</b> · ${f.formato} · ${t.length} carga${t.length===1?"":"s"}, ${Ft(h)} peça${h===1?"":"s"}</div>
        <div class="scroll" style="max-height:28vh;margin-top:10px"><table class="t"><thead><tr><th>Obra</th><th>Carga</th><th>Data programação</th><th>Peças</th></tr></thead><tbody>
          ${t.map(p=>`<tr><td>${rt(p.obra||"—")}</td><td>${rt(p.numCarga||"—")}</td><td>${p.data?In(p.data):'<i class="muted">sem data</i>'}</td><td>${$u(p)}</td></tr>`).join("")}
        </tbody></table></div>
        ${u?`<label style="margin-top:10px">Obra das cargas sem obra no arquivo
          <input id="robra" list="obras-dl" placeholder="sigla ou nome da obra" /></label>
          <datalist id="obras-dl">${n.map(p=>`<option value="${rt(p.sigla||p.nome)}">${rt(p.nome||"")}</option>`).join("")}</datalist>`:""}`,q("#rgo",a).disabled=!1,(d=q("#robra",a))==null||d.addEventListener("input",()=>{q("#rgo",a).disabled=!q("#robra",a).value.trim()}),u&&(q("#rgo",a).disabled=!0)}catch(f){t=null,l.innerHTML=`<div class="note err">${rt(f.message||"Arquivo inválido")}</div>`}}function r(){var g;if(!t)return;const c=((g=q("#robra",a))==null?void 0:g.value.trim())||"";if(t.some(m=>!m.obra)&&!c){ee("Informe a obra das cargas","err");return}const l=sS(t,c,e),d=im(l);s();const f=d.novas.length,u=d.atualizadas.length;ee(f?`${f} carga${f===1?"":"s"} adicionada${f===1?"":"s"}${u?` e ${u} atualizada${u===1?"":"s"}`:""}`:u?`${u} carga${u===1?"":"s"} atualizada${u===1?"":"s"}`:"Nada novo no romaneio",f||u?"ok":"warn");const h=l.filter(m=>qi(Ai(m.obra.sigla||m.obra.nome))).length;h&&ee(`${h} carga${h===1?"":"s"} de obra${h===1?"":"s"} oculta${h===1?"":"s"} não aparece${h===1?"":"m"} (veja “Obras visíveis” na aba Obras)`,"warn");const p=[...new Set(l.filter(m=>!qi(Ai(m.obra.sigla||m.obra.nome))).map(m=>m.meta.data).filter(Boolean))].sort(),v=p.find(m=>m>=Kl())||p[p.length-1];v?ps(`#/dia/${v}`):d.obras.length===1&&!qi(d.obras[0])?ps(`#/obra/${encodeURIComponent(d.obras[0])}`):ps("#/")}i&&o(i)}const Vu={carreta:{label:"Carretas",one:"carreta",hint:"A <b>carroceria</b> onde a carga vai. Marque <b>extensiva</b> e informe o comprimento <b>fechada</b> e <b>aberta</b>: ela só abre quando a carga tem <b>pilar</b> ou uma peça mais comprida que a carreta fechada. O peso suportado é um só.",cols:[["ext","Extensiva"],["L","Compr. fechada (m)",.1],["Lmax","Compr. aberta (m)",.1],["W","Largura (m)",.05],["H","Altura da carga (m)",.05],["t","Peso suportado (t)",.5],["tara","Tara (t)",.1],["pbt","PBT (t)",.5]],novo:{L:1360,W:260,H:300,maxWeight:25e3,extensiva:!1}},cavalo:{label:"Cavalos",one:"cavalo",hint:"Medidas do <b>cavalo</b> (cabine e chassi). O <b>eixos</b> define o limite legal do conjunto (PBTC): <b>6x2</b> não traçado 48,5 t, <b>6x4</b> traçado 53,5 t. Com tara e PBT do cavalo e da carreta, a capacidade da carga é o menor entre o limite legal e a soma dos PBT, menos as taras. Na carga você escolhe o cavalo e a carreta que vai nele.",cols:[["eixos","Eixos"],["L","Comprimento (m)",.1],["W","Largura (m)",.05],["H","Altura (m)",.05],["tara","Tara (t)",.1],["pbt","PBT (t)",.5],["t","Tração (t, opcional)",.5]],novo:{L:600,W:260,H:340,maxWeight:0}}};function lS(i="carreta"){let t=Kr().map(a=>({...a,tipo:a.tipo||"carreta"})),e=i;const{el:n}=Mn({title:"Veículos",wide:!0,body:`<div class="seg" id="vtabs" role="tablist" aria-label="Tipo de veículo"></div>
      <p class="hint" style="margin:0" id="vhint"></p>
      <div class="vimport">
        <textarea id="vpaste" rows="2" placeholder="Cole aqui as linhas do Plannix (Ctrl+V): nome, placa, capacidade (t), comprimento (m). Entram como o tipo desta aba" aria-label="Colar veículos"></textarea>
        <div class="btnrow"><button class="b primary sm" id="vimp">Importar o que colei</button><button class="b sm" id="vfile">Importar arquivo (Excel, PDF, CSV)…</button><input type="file" id="vfin" accept=".xls,.xlsx,.csv,.txt,.pdf" hidden /></div>
        <div id="vmsg"></div>
      </div>
      <div class="scroll"><table class="t" id="vtbl"></table></div>
      <div><button class="b sm" id="vadd">+ Novo</button></div>`,footer:'<button class="b" data-close>Cancelar</button><button class="b primary" id="vsave">Salvar veículos</button>',onMount(a,s){const o=q("#vtbl",a),r=()=>Vu[e],c=(u,h,p)=>h==="ext"?`<td><input type="checkbox" data-f="ext" ${u.extensiva?"checked":""} aria-label="Extensiva" /></td>`:h==="Lmax"?`<td><input class="n" data-f="Lmax" type="number" min="0" step="${p}" value="${u.extensiva?+(u.Lmax/100).toFixed(2):""}" ${u.extensiva?"":"disabled"} placeholder="—" /></td>`:h==="eixos"?`<td><select data-f="eixos">${mp.map(v=>`<option value="${v}" ${(u.eixos||"6x2")===v?"selected":""}>${v}</option>`).join("")}</select></td>`:h==="tara"||h==="pbt"?`<td><input class="n" data-f="${h}" type="number" min="0" step="${p}" value="${u[h]?+(u[h]/1e3).toFixed(2):""}" placeholder="—" /></td>`:`<td><input class="n" data-f="${h}" type="number" min="0" step="${p}" value="${h==="t"?+(u.maxWeight/1e3).toFixed(2):+(u[h]/100).toFixed(2)}" /></td>`,l=()=>{q("#vtabs",a).innerHTML=Object.entries(Vu).map(([h,p])=>`<button role="tab" data-vtab="${h}" class="${h===e?"on":""}">${p.label}<b>${t.filter(v=>v.tipo===h).length}</b></button>`).join(""),q("#vhint",a).innerHTML=r().hint,q("#vadd",a).textContent=`+ Nov${e==="carreta"?"a":"o"} ${r().one}`;const u=t.map((h,p)=>[h,p]).filter(([h])=>h.tipo===e);o.innerHTML=`<thead><tr><th>Ativo</th><th>Nome</th><th>Placa</th>${r().cols.map(([,h])=>`<th>${h}</th>`).join("")}<th></th></tr></thead><tbody>${u.map(([h,p])=>`<tr data-i="${p}">
            <td><input type="checkbox" data-f="ativo" ${h.ativo!==!1?"checked":""} aria-label="Ativo" /></td>
            <td><input data-f="nome" value="${rt(h.nome)}" /></td>
            <td><input data-f="placa" value="${rt(h.placa)}" style="width:100px;font-family:var(--mono)" /></td>
            ${r().cols.map(([v,,g])=>c(h,v,g)).join("")}
            <td class="nowrap"><button class="b sm" data-move="${p}" title="Mover este veículo para ${e==="carreta"?"Cavalos":"Carretas"}">→ ${e==="carreta"?"Cavalo":"Carreta"}</button> <button class="b sm danger" data-del="${p}" aria-label="Remover">✕</button></td></tr>`).join("")||'<tr><td colspan="10" class="muted" style="padding:14px">Nenhum cadastrado. Cole as linhas do Plannix acima ou use “+ Nova”.</td></tr>'}</tbody>`};l(),q("#vtabs",a).addEventListener("click",u=>{const h=u.target.closest("[data-vtab]");h&&(e=h.dataset.vtab,q("#vmsg",a).innerHTML="",l())}),o.addEventListener("change",u=>{const h=u.target.closest("tr[data-i]"),p=u.target.dataset.f;if(!h||!p)return;const v=t[+h.dataset.i],g=parseFloat(u.target.value);p==="ativo"?v.ativo=u.target.checked:p==="ext"?(v.extensiva=u.target.checked,v.extensiva&&!(v.Lmax>v.L)&&(v.Lmax=v.L),l()):p==="nome"?v.nome=u.target.value.trim()||"Veículo":p==="placa"?v.placa=u.target.value.trim().toUpperCase():p==="eixos"?v.eixos=u.target.value:p==="tara"||p==="pbt"?g>0?v[p]=Math.round(g*1e3):delete v[p]:p==="t"?v.maxWeight=g>=0?Math.round(g*1e3):v.maxWeight:g>0?v[p]=Math.round(g*100):l()}),o.addEventListener("click",u=>{const h=u.target.closest("[data-move]");if(h){const v=t[+h.dataset.move];v.tipo=e==="carreta"?"cavalo":"carreta",v.tipo==="cavalo"?(v.extensiva=!1,delete v.Lmax,v.maxWeight=0):v.maxWeight=v.maxWeight||25e3,e=v.tipo,l();return}const p=u.target.closest("[data-del]");p&&(t.splice(+p.dataset.del,1),l())});const d=(u,h="ok")=>{q("#vmsg",a).innerHTML=u?`<div class="note ${h}">${rt(u)}</div>`:""},f=u=>{const h=yp(u,{tipo:e});if(!h.length){d(`Não encontrei ${r().label.toLowerCase()}: preciso de linhas com placa${e==="cavalo"?" e comprimento (m)":", capacidade (t) e comprimento (m)"}.`,"err");return}const p=dm(h);t=Kr().map(m=>({...m,tipo:m.tipo||"carreta"})),l();const v=h.some(m=>!m.W||!m.H),g=h.filter(m=>m.extensiva).length;d(`${p.novos} novo${p.novos===1?"":"s"}, ${p.atualizados} atualizado${p.atualizados===1?"":"s"}.${g?` ${g} extensiva${g===1?"":"s"}: o comprimento da tabela entrou como aberto; confira o fechado.`:""}${v?" A tabela não traz largura nem altura: usei 2,60 m de largura e a altura padrão do tipo (edite na lista se precisar).":""}`),Ri()};q("#vimp",a).addEventListener("click",()=>{const u=q("#vpaste",a).value;if(!u.trim()){d("Cole primeiro as linhas copiadas do Plannix.","warn");return}f(Jl(u)),q("#vpaste",a).value=""}),q("#vfile",a).addEventListener("click",()=>q("#vfin",a).click()),q("#vfin",a).addEventListener("change",async u=>{const h=u.target.files[0];if(u.target.value="",!!h)try{const p=new Uint8Array(await h.arrayBuffer()),v=Pf(p,h.name);if(v==="xls-binario")throw new Error("Formato .xls antigo do Excel: salve como .xlsx ou CSV.");f(v==="pdf"?await Lf(p):v==="xlsx"?await Df(p):Jl(Rf(p)))}catch(p){d(p.message||"Arquivo inválido","err")}}),q("#vadd",a).addEventListener("click",()=>{t.unshift({id:`v-novo-${Date.now().toString(36)}`,_novo:!0,tipo:e,nome:`Nov${e==="carreta"?"a":"o"} ${r().one}`,placa:"",ativo:!0,...r().novo}),l()}),q("#vsave",a).addEventListener("click",()=>{const u=new Set;for(const h of t){if(h.tipo==="carreta"&&h.extensiva&&!(h.Lmax>h.L)){ee(`A carreta ${h.placa||h.nome} é extensiva: o comprimento aberto precisa ser maior que o fechado`,"err");return}const p=li(h.placa);if(p&&u.has(p)){ee(`A placa ${h.placa} está repetida`,"err");return}p&&u.add(p),h._novo&&(p&&!t.some(v=>v!==h&&v.id===`v-${p}`)&&(h.id=`v-${p}`),delete h._novo)}Zp(t),s(),ee("Veículos salvos","ok"),Ri()})}});return n}const cS={sync:Of,import:()=>Oc(),demo:()=>{gh(),ee("Dados de demonstração carregados","ok"),Ri()}};q("#btnSync").addEventListener("click",Of);q("#btnSyncCfg").addEventListener("click",rS);q("#btnImport").addEventListener("click",()=>Oc());q("#btnVeic").addEventListener("click",()=>lS());q("#btnApoio").addEventListener("click",()=>WM());window.addEventListener("dragover",i=>{var t,e;(e=(t=i.dataTransfer)==null?void 0:t.types)!=null&&e.includes("Files")&&!document.querySelector("dialog[open]")&&i.preventDefault()});window.addEventListener("drop",i=>{var t,e;document.querySelector("dialog[open]")||!((e=(t=i.dataTransfer)==null?void 0:t.files)!=null&&e.length)||(i.preventDefault(),Oc(i.dataTransfer.files[0]))});const dS={carregando:"Nuvem…",sincronizando:"Nuvem: sincronizando…",ok:"Nuvem: salvo",erro:"Nuvem: sem conexão"};kp(({status:i,msg:t},e)=>{const n=q("#cloudInfo");n.textContent=dS[i]||"",n.title=t||"",n.dataset.status=i,e&&!location.hash.startsWith("#/carga/")&&!document.querySelector("dialog[open]")&&Ri()});rc();document.addEventListener("visibilitychange",()=>{document.hidden||rc()});setInterval(()=>{document.hidden||rc()},6e4);Ri();localStorage.getItem("replica-cargoflow-iniciada")||(localStorage.setItem("replica-cargoflow-iniciada","1"),gh(),Ql());
