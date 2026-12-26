(async()=>{const W=window;const N=await fetch('https://raw.githubusercontent.com/kobeyaiba-create/zhenxin-food/9ff6173e34ed69b45de5887949290488c103f718/data/rq.json').then(r=>r.json());
const have=new Set(RV.map(x=>x[0]));for(const x of N.x)if(!have.has(x[0]))RV.push(x);RS.n=RV.length;
W.KN=new Set(N.k);W.T2=['美食','小吃店','麵館','便當 飯','火鍋','早餐 早午餐','燒烤 串燒','日式 壽司 丼飯','牛肉湯 羊肉','肉圓 碗粿 肉粽','冰店 豆花 甜點','牛排 義大利麵','海鮮 熱炒','韓式 泰式 越南','咖啡廳 餐酒館','宵夜','老店'];
W.HC=N.c.map(([k,n])=>({k,n,t:n>=15?17:n>=6?10:5,z:0,nw:0,d:0}));const st=await ALL('st');W.GN={};for(const k in st)if(k.startsWith('GN:'))GN[k.slice(3)]=st[k];W.GX=new Set(st.GX||[]);const pos=st.HP||[0,0,0];
W.HS={c:pos[0],t:pos[1],n:HC.reduce((a,c)=>a+c.t,0),q:0,req:0,e429:0,err:0,skip:0,done:0,t0:0};if(HC[HS.c])HC[HS.c].z=pos[2]||0;
W.HRUN=async()=>{while(RS.done!==1){if(RS.e429||CS.e429)return;await sl2(3000)}await sl2(3500);HS.t0=Date.now();
for(;HS.c<HC.length;HS.c++,HS.t=0){const C=HC[HS.c],[a,b]=C.k.split(',');for(;HS.t<C.t;HS.t++){if(C.z>=5){HS.skip+=C.t-HS.t;break}let nw=[];
for(let off=0;off<60;off+=20){let j;try{j=await GMZ0(T2[HS.t],+(b*0.013).toFixed(4),+(a*0.012).toFixed(4),off,2500)}catch(e){HS.err++;await sl2(6000);break}HS.req++;await sl2(3200+Math.random()*900);if(j.err){if(j.err==429){HS.e429=1;return}HS.err++;break}
const L=LS(j).map(PARSE);for(const p of L){if(!p.g||!(p.v>=400)||p.closed||!/(高雄市|[台臺]南市)/.test(p.a+' '+p.c166))continue;if(!KN.has(p.g.split(':')[1])&&!GN[p.g]){GN[p.g]=p;nw.push(['GN:'+p.g,p])}}if(L.length<18)break}
HS.q++;C.nw+=nw.length;C.d++;C.z=nw.length?0:C.z+1;await PUTS('st',[...nw,['HP',[HS.c,HS.t+1,C.z]]])}}HS.done=1};
const wb=w=>{w=cl2(w).split('?')[0].slice(0,120);return /(profile|story)\.php$/.test(w)?'':w};
const row=x=>[x.g,cl2(x.n),cl2(x.a).replace(/^\d+/,''),cl2(x.c166),x.r,x.v,(x.cats||[]).map(cl2).join('^'),cl2(x.ph),wb(x.web),(x.hrs||[]).map(h=>h[0]+'='+h[1].map(cl2).join('+')).join('^'),x.tier==null?'':x.tier,x.newo?1:0].join('|');
W.MKG=()=>{const n=Object.values(GN).filter(x=>!GX.has(x.g));W.GB=n.map(x=>x.g);return CUT(n.map(row))};W.DONEG=async()=>{GB.forEach(g=>GX.add(g));await PUT('st','GX',[...GX]);return GX.size};
HRUN();W.BOOT2=1})()
