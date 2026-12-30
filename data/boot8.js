(()=>{const W=window,g=W.GMZ0;W.GMZ0=async(t,lo,la,...r)=>{while(la<24.28&&!(W.HS7&&W.HS7.done===1))await new Promise(z=>setTimeout(z,5000));return g(t,lo,la,...r)}})();
(async()=>{const W=window;W.HS7={wait:1};
const RG=/(基隆市|宜蘭縣)/;W.T27=['美食','小吃店','麵館','便當 飯','火鍋','早餐 早午餐','燒烤 串燒','日式 壽司 丼飯','牛肉麵 羊肉','肉羹 魚丸 鼎邊銼','冰店 豆花 甜點','牛排 義大利麵','海鮮 熱炒','韓式 泰式 越南','咖啡廳 餐酒館','宵夜','老店','蔥油餅 卜肉 糕渣','素食','合菜 餐廳'];
const st=await ALL('st');W.GN7={};W.CN7=st.KL_CN||{};for(const k in st)if(k.startsWith('KL:'))GN7[k.slice(3)]=st[k];W.GX7=new Set(st.KL_GX||[]);
// 每格店數（含所有評論數，用來決定細掃密度）
W.SEEN7=new Set(st.KL_SEEN||[]);const p=st.KL_HP||[0,0,0,0];
W.CC7=[];const bx=(a0,a1,o0,o1)=>{for(let la=a0;la<=a1;la+=0.036)for(let lo=o0;lo<=o1;lo+=0.039)CC7.push([+la.toFixed(4),+lo.toFixed(4)])};bx(25.06,25.19,121.63,121.83);bx(24.56,25.01,121.40,121.95);bx(24.31,24.54,121.68,121.87);
W.HS7={ph:p[0],c:p[1],t:p[2],z:p[3],n:0,q:0,req:0,e429:0,err:0,skip:0,done:0,stop:'',t0:Date.now()};let bad=0;
const Q=async(t,lo,la,rad)=>{const nw=[];let ok=0;for(let off=0;off<60;off+=20){let j;try{j=await GMZ0(t,lo,la,off,rad)}catch(e){HS7.err++;if(++bad>=8){HS7.stop='ERR '+e;return null}await sl2(8000);break}HS7.req++;await sl2(3200+Math.random()*900);if(j.err){if(j.err==429)HS7.e429=1;HS7.stop=JSON.stringify(j).slice(0,80);return null}bad=0;
const raw=LS(j);for(const d of raw){const x=PARSE(d);if(!x.g||!RG.test(x.a+' '+x.c166))continue;ok++;const id=x.g.split(':')[1];if(!SEEN7.has(id)){SEEN7.add(id);const g=d[9];if(g&&g[2]){const k=Math.round(g[2]/0.012)+','+Math.round(g[3]/0.013);CN7[k]=(CN7[k]||0)+1}}
if(!(x.v>=400)||x.closed||GN7[x.g])continue;GN7[x.g]=x;nw.push(['KL:'+x.g,x])}if(raw.length<18||(!ok&&off==0))break}return {nw,ok}};
const SV=nw=>PUTS('st',[...nw,['KL_HP',[HS7.ph,HS7.c,HS7.t,HS7.z]],['KL_CN',CN7],['KL_SEEN',[...SEEN7]]]);
W.MKH7=()=>{W.HC7=st.KL_HC||Object.entries(CN7).map(([k,n])=>({k,n,t:n>=15?20:n>=6?12:6})).sort((a,b)=>b.n-a.n)};
W.HRUN7=async()=>{if(HS7.ph==0){HS7.n=CC7.length;const T1=['餐廳','小吃','早餐 飲食店'];for(;HS7.c<CC7.length;HS7.c++,HS7.t=0){const [la,lo]=CC7[HS7.c];for(;HS7.t<T1.length;HS7.t++){const r=await Q(T1[HS7.t],lo,la,6000);if(!r)return;HS7.q++;const s=HS7.t;HS7.t++;await SV(r.nw);HS7.t=s;if(!r.ok)break}}
HS7.ph=1;HS7.c=0;HS7.t=0;HS7.z=0;MKH7();await PUTS('st',[['KL_HC',HC7],['KL_HP',[1,0,0,0]]])}
if(!W.HC7)MKH7();HS7.n=HC7.length;for(;HS7.c<HC7.length;HS7.c++,HS7.t=0,HS7.z=0){const C=HC7[HS7.c],[a,b]=C.k.split(',');for(;HS7.t<C.t;HS7.t++){if(HS7.z>=5){HS7.skip+=C.t-HS7.t;break}const r=await Q(T27[HS7.t],+(b*0.013).toFixed(4),+(a*0.012).toFixed(4),2500);if(!r)return;HS7.q++;HS7.z=r.nw.length?0:HS7.z+1;const s=HS7.t;HS7.t++;await SV(r.nw);HS7.t=s}}HS7.done=1};
const wb=w=>{w=cl2(w).split('?')[0].slice(0,120);return /(profile|story)\.php$/.test(w)?'':w};
const row=x=>[x.g,cl2(x.n),cl2(x.a).replace(/^\d+/,''),cl2(x.c166),x.r,x.v,(x.cats||[]).map(cl2).join('^'),cl2(x.ph),wb(x.web),(x.hrs||[]).map(h=>h[0]+'='+h[1].map(cl2).join('+')).join('^'),x.tier==null?'':x.tier,x.newo?1:0].join('|');
W.MKG7=()=>{const n=Object.values(GN7).filter(x=>!GX7.has(x.g));W.GB7=n.map(x=>x.g);return CUT(n.map(row))};W.DONEG7=async()=>{GB7.forEach(g=>GX7.add(g));await PUT('st','KL_GX',[...GX7]);return GX7.size};
HRUN7();W.BOOT7=1})()
