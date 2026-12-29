(async()=>{const W=window;while(!W.BOOT)await new Promise(r=>setTimeout(r,500));
const RG=/(彰化縣|雲林縣|嘉義[市縣])/;W.T2=['美食','小吃店','麵館','便當 飯','火鍋','早餐 早午餐','燒烤 串燒','日式 壽司 丼飯','牛肉湯 羊肉','肉圓 碗粿 肉粽','冰店 豆花 甜點','牛排 義大利麵','海鮮 熱炒','韓式 泰式 越南','咖啡廳 餐酒館','宵夜','老店','火雞肉飯 爌肉飯','素食','合菜 餐廳'];
const st=await ALL('st');W.GN={};W.CN=st.CY_CN||{};for(const k in st)if(k.startsWith('CY:'))GN[k.slice(3)]=st[k];W.GX=new Set(st.CY_GX||[]);
// 每格店數（含所有評論數，用來決定細掃密度）
W.SEEN=new Set(st.CY_SEEN||[]);const p=st.CY_HP||[0,0,0,0];
W.CC=[];for(let a=0;a<28;a++)for(let b=0;b<22;b++){const la=+(23.225+a*0.036).toFixed(4),lo=+(120.06+b*0.039).toFixed(4);if(lo>120.72&&(la<23.40||la>23.62))continue;CC.push([la,lo])}
W.HS={ph:p[0],c:p[1],t:p[2],z:p[3],n:0,q:0,req:0,e429:0,err:0,skip:0,done:0,stop:'',t0:Date.now()};let bad=0;
const Q=async(t,lo,la,rad)=>{const nw=[];let ok=0;for(let off=0;off<60;off+=20){let j;try{j=await GMZ0(t,lo,la,off,rad)}catch(e){HS.err++;if(++bad>=8){HS.stop='ERR '+e;return null}await sl2(8000);break}HS.req++;await sl2(3200+Math.random()*900);if(j.err){if(j.err==429)HS.e429=1;HS.stop=JSON.stringify(j).slice(0,80);return null}bad=0;
const raw=LS(j);for(const d of raw){const x=PARSE(d);if(!x.g||!RG.test(x.a+' '+x.c166))continue;ok++;const id=x.g.split(':')[1];if(!SEEN.has(id)){SEEN.add(id);const g=d[9];if(g&&g[2]){const k=Math.round(g[2]/0.012)+','+Math.round(g[3]/0.013);CN[k]=(CN[k]||0)+1}}
if(!(x.v>=300)||x.closed||GN[x.g])continue;GN[x.g]=x;nw.push(['CY:'+x.g,x])}if(raw.length<18||(!ok&&off==0))break}return {nw,ok}};
const SV=nw=>PUTS('st',[...nw,['CY_HP',[HS.ph,HS.c,HS.t,HS.z]],['CY_CN',CN],['CY_SEEN',[...SEEN]]]);
W.MKH=()=>{W.HC=st.CY_HC||Object.entries(CN).map(([k,n])=>({k,n,t:n>=15?20:n>=6?12:6})).sort((a,b)=>b.n-a.n)};
W.HRUN=async()=>{if(HS.ph==0){HS.n=CC.length;const T1=['餐廳','小吃','早餐 飲食店'];for(;HS.c<CC.length;HS.c++,HS.t=0){const [la,lo]=CC[HS.c];for(;HS.t<T1.length;HS.t++){const r=await Q(T1[HS.t],lo,la,6000);if(!r)return;HS.q++;const s=HS.t;HS.t++;await SV(r.nw);HS.t=s;if(!r.ok)break}}
HS.ph=1;HS.c=0;HS.t=0;HS.z=0;MKH();await PUTS('st',[['CY_HC',HC],['CY_HP',[1,0,0,0]]])}
if(!W.HC)MKH();HS.n=HC.length;for(;HS.c<HC.length;HS.c++,HS.t=0,HS.z=0){const C=HC[HS.c],[a,b]=C.k.split(',');for(;HS.t<C.t;HS.t++){if(HS.z>=5){HS.skip+=C.t-HS.t;break}const r=await Q(T2[HS.t],+(b*0.013).toFixed(4),+(a*0.012).toFixed(4),2500);if(!r)return;HS.q++;HS.z=r.nw.length?0:HS.z+1;const s=HS.t;HS.t++;await SV(r.nw);HS.t=s}}HS.done=1};
const wb=w=>{w=cl2(w).split('?')[0].slice(0,120);return /(profile|story)\.php$/.test(w)?'':w};
const row=x=>[x.g,cl2(x.n),cl2(x.a).replace(/^\d+/,''),cl2(x.c166),x.r,x.v,(x.cats||[]).map(cl2).join('^'),cl2(x.ph),wb(x.web),(x.hrs||[]).map(h=>h[0]+'='+h[1].map(cl2).join('+')).join('^'),x.tier==null?'':x.tier,x.newo?1:0].join('|');
W.MKG=()=>{const n=Object.values(GN).filter(x=>!GX.has(x.g));W.GB=n.map(x=>x.g);return CUT(n.map(row))};W.DONEG=async()=>{GB.forEach(g=>GX.add(g));await PUT('st','CY_GX',[...GX]);return GX.size};
HRUN();W.BOOT6=1})()
