const FLAP=[[0.7738, 0.3918], [0.7744, 0.3919], [0.7761, 0.3922], [0.7788, 0.3926], [0.7826, 0.3932], [0.7874, 0.3941], [0.7913, 0.3961], [0.7947, 0.3985], [0.7977, 0.4014], [0.8002, 0.4046], [0.8023, 0.4081], [0.804, 0.4118], [0.8054, 0.4157], [0.8066, 0.4196], [0.8075, 0.4234], [0.8084, 0.4271], [0.8093, 0.4307], [0.8107, 0.434], [0.8116, 0.4374], [0.812, 0.4411], [0.8117, 0.4449], [0.8108, 0.4489], [0.809, 0.4531], [0.8066, 0.4574], [0.8033, 0.4619], [0.7993, 0.4664], [0.7945, 0.471], [0.789, 0.4757], [0.783, 0.4804], [0.7764, 0.4851], [0.7694, 0.4898], [0.7622, 0.4944], [0.7548, 0.4989], [0.7523, 0.5013], [0.7503, 0.5031], [0.7489, 0.5047], [0.748, 0.5064], [0.7477, 0.5087], [0.7546, 0.517], [0.762, 0.5251], [0.7694, 0.5322], [0.7765, 0.5376], [0.783, 0.5409], [0.7887, 0.5417], [0.7934, 0.5401], [0.797, 0.5362], [0.7997, 0.5303], [0.8014, 0.5229], [0.8023, 0.5144], [0.8026, 0.5057], [0.8025, 0.4973], [0.8022, 0.4896], [0.8018, 0.4824], [0.8014, 0.4758], [0.801, 0.4697], [0.8007, 0.4641], [0.8004, 0.4588], [0.8002, 0.4539], [0.8, 0.4492], [0.7998, 0.4447], [0.7996, 0.4402], [0.7993, 0.4364], [0.7992, 0.4326], [0.7992, 0.429], [0.7992, 0.4256], [0.7994, 0.4225], [0.7995, 0.42], [0.7997, 0.418], [0.7998, 0.4167], [0.7998, 0.4169], [0.7999, 0.4177], [0.8002, 0.419], [0.8005, 0.4208], [0.8008, 0.4232], [0.8012, 0.426], [0.8032, 0.4406], [0.8048, 0.4567], [0.8055, 0.4736], [0.8051, 0.4902], [0.8034, 0.506], [0.8001, 0.5201], [0.7951, 0.5322], [0.7882, 0.542], [0.7797, 0.5496], [0.7696, 0.5552], [0.7562, 0.5584], [0.7392, 0.5608], [0.7187, 0.5619], [0.6953, 0.5616], [0.6697, 0.5598], [0.6429, 0.5566], [0.616, 0.5523], [0.5904, 0.5472], [0.5673, 0.5418], [0.5478, 0.5363], [0.5421, 0.5368], [0.537, 0.5372], [0.5327, 0.5375], [0.5292, 0.5378], [0.5264, 0.538], [0.5244, 0.5382], [0.5232, 0.5383], [0.5228, 0.5383], [0.5423, 0.5322], [0.5679, 0.5239], [0.5977, 0.5136], [0.6296, 0.5018], [0.6615, 0.4892], [0.6916, 0.4767], [0.7182, 0.465], [0.7404, 0.4548], [0.7579, 0.4464], [0.7707, 0.44], [0.7793, 0.4356], [0.7843, 0.433], [0.786, 0.4321], [0.786, 0.4321], [0.786, 0.4321], [0.786, 0.4321], [0.786, 0.4321], [0.786, 0.4321], [0.786, 0.4321], [0.786, 0.4321], [0.786, 0.4321], [0.786, 0.4321], [0.786, 0.4321], [0.786, 0.4321], [0.786, 0.4321]];
const ROUTE=[[[445.0, 553.0], [450.0, 551.1], [455.0, 550.0], [460.0, 550.0], [465.0, 550.0], [470.0, 550.0], [475.0, 550.0], [480.0, 550.0], [485.0, 549.6], [490.0, 548.8], [495.0, 547.9], [500.0, 546.5], [505.0, 544.8], [510.0, 544.0], [515.0, 544.1], [520.0, 544.5], [525.0, 545.5], [530.0, 546.4], [535.0, 547.4], [540.0, 548.4], [545.0, 549.4], [550.0, 550.4], [555.0, 550.9], [560.0, 551.0], [565.0, 551.5], [568.9, 552.7], [572.5, 552.6], [577.0, 550.8], [582.0, 548.1], [587.0, 544.0], [592.0, 539.0], [597.0, 534.0], [601.7, 529.0], [605.8, 524.0], [609.0, 519.0], [611.9, 514.0], [614.8, 509.0], [617.5, 504.0], [620.4, 499.0], [622.6, 494.0], [624.8, 489.0], [627.4, 484.0], [629.7, 479.0], [631.6, 474.0], [632.8, 469.0], [633.5, 464.0], [633.5, 459.0], [632.5, 454.0], [630.9, 449.0], [630.1, 444.2], [632.3, 440.2], [637.0, 438.3], [642.0, 437.9], [647.0, 437.3], [652.0, 436.1], [657.0, 434.3], [662.0, 431.9], [667.0, 429.6], [672.0, 427.9], [677.0, 427.0], [682.0, 427.0], [687.0, 427.0], [692.0, 427.0], [697.0, 426.5], [702.0, 423.8], [707.0, 420.9], [712.0, 419.5], [717.0, 418.0], [722.0, 415.6], [727.0, 413.5], [732.0, 411.5], [737.0, 409.9], [742.0, 408.2], [747.0, 406.0], [752.0, 403.8], [757.0, 401.7], [762.0, 399.7], [767.0, 397.7], [772.0, 395.8], [777.0, 394.1], [782.0, 392.3], [786.0, 390.4], [790.0, 388.0]], [[790.0, 388.0], [795.0, 388.0], [800.0, 388.0], [805.0, 388.0], [810.0, 388.0], [815.0, 388.0], [820.0, 388.0], [825.0, 388.0], [830.0, 388.0], [834.8, 387.5], [839.4, 386.5], [844.0, 385.8], [849.0, 386.0], [854.0, 386.0], [859.0, 386.0], [864.0, 386.0], [869.0, 386.0], [874.0, 386.0], [879.0, 385.0], [884.0, 382.2], [889.0, 380.0], [894.0, 379.8], [899.0, 380.0], [904.0, 380.0], [909.0, 380.0], [914.0, 379.6], [919.0, 379.0], [924.0, 378.2], [929.0, 377.3], [934.0, 376.5], [939.0, 375.5], [944.0, 374.7], [949.0, 374.2], [954.0, 373.5], [959.0, 372.2], [964.0, 371.1], [969.0, 370.4], [974.0, 369.0], [979.0, 368.0], [984.0, 368.0], [989.0, 367.6], [994.0, 366.9], [999.0, 366.0], [1004.0, 365.1], [1009.0, 363.7], [1014.0, 362.5], [1019.0, 362.0], [1024.0, 362.0], [1029.0, 361.5], [1034.0, 360.7], [1039.0, 359.8], [1044.0, 358.6], [1049.0, 357.4], [1054.0, 355.9], [1059.0, 354.5], [1064.0, 353.2], [1069.0, 352.1], [1074.0, 350.8], [1079.0, 349.4], [1084.0, 347.9], [1089.0, 346.8], [1094.0, 345.5], [1099.0, 344.1], [1104.0, 342.7], [1109.0, 341.5], [1114.0, 340.4], [1119.0, 338.7], [1124.0, 336.6], [1129.0, 334.4], [1134.0, 332.1], [1139.0, 329.8], [1144.0, 327.5], [1149.0, 325.4], [1154.0, 323.1], [1159.0, 320.8], [1164.0, 318.5], [1169.0, 316.3], [1174.0, 313.7], [1179.0, 310.5], [1184.0, 307.0], [1189.0, 303.8], [1192.4, 301.2], [1195.0, 298.0]], [[1195.0, 298.0], [1190.0, 301.5], [1185.0, 304.6], [1180.0, 307.6], [1175.0, 310.3], [1170.0, 312.1], [1165.0, 313.7], [1160.0, 315.9], [1155.0, 318.1], [1150.0, 320.4], [1145.0, 322.7], [1140.0, 324.9], [1135.0, 327.1], [1130.0, 329.4], [1125.0, 331.6], [1120.0, 333.9], [1115.0, 335.6], [1110.0, 337.0], [1105.0, 338.5], [1100.0, 339.7], [1095.0, 340.9], [1090.0, 342.2], [1085.0, 343.6], [1080.0, 345.1], [1075.0, 346.2], [1070.0, 347.4], [1065.0, 348.7], [1060.0, 350.2], [1055.0, 351.5], [1050.0, 352.6], [1045.0, 354.0], [1040.0, 355.2], [1035.0, 356.3], [1030.0, 357.5], [1025.0, 358.9], [1020.0, 359.8], [1015.0, 360.7], [1010.0, 361.6], [1005.0, 362.0], [1000.0, 362.7], [995.0, 363.8], [990.0, 364.6], [985.0, 365.5], [980.0, 366.2], [975.0, 366.9], [970.0, 367.6], [965.0, 368.5], [960.0, 369.3], [955.0, 370.0], [950.0, 370.6], [945.0, 371.5], [940.0, 372.3], [935.0, 373.1], [930.0, 373.9], [925.0, 374.6], [920.0, 375.4], [915.0, 376.2], [910.0, 377.1], [905.0, 377.9], [900.0, 378.7], [895.0, 379.5], [890.0, 379.9], [885.0, 380.5], [880.0, 381.7], [875.0, 383.2], [871.7, 386.3], [871.3, 391.0], [872.3, 396.0], [872.8, 401.0], [873.0, 406.0], [873.0, 411.0], [873.0, 416.0], [873.0, 421.0], [873.0, 426.0], [872.7, 431.0], [871.8, 436.0], [870.3, 441.0], [868.8, 446.0], [866.6, 451.0], [863.5, 456.0], [861.3, 461.0], [859.9, 466.0], [857.4, 471.0], [854.5, 476.0], [851.5, 481.0], [848.9, 486.0], [846.1, 491.0], [842.0, 495.9], [837.0, 500.4], [832.0, 504.0], [827.0, 507.5], [822.0, 510.0], [817.0, 511.5], [812.0, 513.2], [807.0, 514.0], [802.0, 514.8], [797.0, 516.4], [792.0, 517.5], [787.0, 518.0], [782.0, 518.3], [777.0, 518.7], [772.0, 519.0], [767.0, 519.0], [762.0, 519.0], [757.0, 519.0], [752.0, 519.0], [747.0, 519.0], [742.0, 519.0], [737.0, 519.0], [732.0, 519.0], [727.0, 518.5], [722.0, 517.5], [717.0, 516.3], [712.0, 515.1], [707.3, 514.8], [704.5, 517.3], [703.9, 522.0], [703.0, 527.0], [702.1, 532.0], [701.6, 537.0], [700.9, 542.0], [700.1, 547.0], [699.1, 552.0], [697.9, 557.0], [696.8, 562.0], [695.7, 567.0], [694.1, 572.0], [690.8, 576.1], [686.0, 577.9], [681.0, 577.5], [676.0, 576.1], [671.0, 575.0], [666.0, 575.0], [661.0, 574.8], [656.0, 574.3], [651.0, 573.5], [646.0, 572.6], [641.0, 571.9], [636.0, 571.5], [631.7, 573.5], [629.0, 578.0], [626.3, 582.0], [622.0, 583.7], [617.0, 583.1], [612.0, 583.1], [607.0, 586.1], [602.3, 590.3], [597.7, 592.5], [593.0, 593.0], [588.0, 593.0], [583.0, 593.0], [578.0, 593.0], [573.0, 593.0], [568.0, 593.1], [563.0, 593.6], [558.0, 594.0], [553.3, 591.7], [549.2, 587.0], [545.0, 582.0], [540.0, 577.0], [535.2, 572.0], [531.5, 567.0], [529.8, 562.0], [527.5, 557.0], [524.1, 552.0], [520.5, 548.4], [516.0, 546.6], [511.0, 546.1], [506.0, 545.0], [501.0, 544.1], [496.0, 544.1], [491.0, 544.5], [486.0, 545.4], [481.0, 546.2], [476.0, 547.1], [471.0, 548.0], [466.0, 548.9], [461.0, 549.6], [456.0, 550.5], [451.0, 551.9], [448.0, 553.0], [445.0, 553.0]], [[445.0, 553.0], [450.0, 551.1], [455.0, 550.0], [460.0, 550.0], [465.0, 550.0], [470.0, 550.0], [475.0, 550.0], [480.0, 550.0], [485.0, 549.6], [490.0, 548.8], [495.0, 547.9], [500.0, 546.5], [505.0, 544.8], [510.0, 544.0], [515.0, 544.1], [520.0, 544.5], [525.0, 545.5], [530.0, 546.4], [535.0, 547.4], [540.0, 548.4], [545.0, 549.4], [550.0, 550.4], [555.0, 550.9], [560.0, 551.0], [565.0, 551.5], [568.9, 552.7], [572.5, 552.6], [577.0, 550.8], [582.0, 548.1], [587.0, 544.0], [592.0, 539.0], [597.0, 534.0], [601.7, 529.0], [605.8, 524.0], [609.0, 519.0], [611.9, 514.0], [614.8, 509.0], [617.5, 504.0], [620.4, 499.0], [622.6, 494.0], [624.8, 489.0], [627.4, 484.0], [629.7, 479.0], [631.6, 474.0], [632.8, 469.0], [633.5, 464.0], [633.5, 459.0], [632.5, 454.0], [630.9, 449.0], [630.1, 444.2], [632.3, 440.2], [637.0, 438.3], [642.0, 437.9], [647.0, 437.3], [652.0, 436.1], [657.0, 434.3], [662.0, 431.9], [667.0, 429.6], [672.0, 427.9], [677.0, 427.0], [682.0, 427.0], [687.0, 427.0], [690.0, 427.0], [693.0, 427.0]]];
(()=>{'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],root=document.documentElement;
if(!$('#cv')||!$('#nap'))return;
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches,cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),ss=(v,a,b)=>{v=cl((v-a)/(b-a));return v*v*(3-2*v)};
const pad=n=>String(n).padStart(2,'0'),TX=JSON.parse($('#nap-t').textContent);

/* themes: the whole page changes, in a circle from the tap. site.js owns dark / light, this only follows it. */
const sw=$$('.sw button'),dl=$$('.dl2 button'),tb=$('.themebtn'),mode=()=>root.dataset.theme==='light'?'light':'dark';let cur=sw[0],inside=0;
const paint=()=>{const m=mode();$$('[data-look]').forEach(i=>{const s=cur.getAttribute('data-'+m);if(i.getAttribute('src')!==s)i.src=s});sw.forEach(b=>b.setAttribute('aria-pressed',b===cur));dl.forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===m))};
const turn=async(el,fn,next)=>{const im=new Image;im.src=next;try{await im.decode()}catch(_){}
 const set=()=>{inside=1;fn();inside=0;paint()};
 if(!document.startViewTransition||calm)return set();
 const r=el.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
 root.style.setProperty('--cx',x+'px');root.style.setProperty('--cy',y+'px');root.style.setProperty('--cr',Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y))+'px');
 root.classList.add('cir');const v=document.startViewTransition(set);v.ready.catch(()=>{});v.finished.finally(()=>root.classList.remove('cir'))};
sw.forEach(b=>b.addEventListener('click',()=>turn(b,()=>{cur=b;root.dataset.t=b.dataset.k},b.getAttribute('data-'+mode()))));
const flip=el=>turn(el,()=>tb.click(),cur.getAttribute('data-'+(mode()==='light'?'dark':'light')));
dl.forEach(b=>b.addEventListener('click',()=>{if(b.dataset.m!==mode())flip(b)}));
// the header button gets the same circle: caught before site.js, which then runs inside the transition
document.addEventListener('click',e=>{if(!inside&&e.target.closest?.('.themebtn')){e.stopPropagation();e.preventDefault();flip(tb)}},true);
new MutationObserver(paint).observe(root,{attributes:true,attributeFilter:['data-theme']});paint();

/* 1. az autó: képkockák, a közeli néhány van csak kibontva a memóriában */
const N=105,cv=$('#cv'),cx=cv.getContext('2d'),blob=[],bmp=new Map,busy=new Set;let want=0,shown=-1;
const light=navigator.connection?.saveData; // adattakarékos módban csak minden negyedik kocka
const draw=()=>{let b=-1;for(const k of bmp.keys())if(b<0||Math.abs(k-want)<Math.abs(b-want))b=k;if(b<0||shown<0&&Math.abs(b-want)>2)return;$('#fst').hidden=true;if(b>=0&&b!==shown){cx.clearRect(0,0,900,600);cx.drawImage(bmp.get(b),0,0,900,600);shown=b}};
const open=async i=>{if(!blob[i]||bmp.has(i)||busy.has(i))return;busy.add(i);try{let b;if(self.createImageBitmap)b=await createImageBitmap(blob[i]);else{b=new Image;b.src=URL.createObjectURL(blob[i]);await b.decode()}bmp.set(i,b);
 if(bmp.size>26){const far=[...bmp.keys()].sort((a,c)=>Math.abs(c-want)-Math.abs(a-want));while(bmp.size>26){const k=far.shift();if(k===shown){continue}bmp.get(k).close?.();bmp.delete(k)}}}catch(_){}busy.delete(i);draw()};
const near=()=>{let n=0;for(let d=0;d<N&&n<14;d++)for(const i of d?[want+d,want-d]:[want])if(blob[i]){n++;open(i)}};
const get=async L=>{for(const n of L)try{const o=await(await fetch(TX.f[n])).json();for(const [i,v] of Object.entries(o)){const t=atob(v),u=new Uint8Array(t.length);for(let j=0;j<t.length;j++)u[j]=t.charCodeAt(j);blob[i]=new Blob([u],{type:'image/webp'})}near()}catch(_){}};
// the first quarter after the page has loaded, the rest when somebody scrolls
let more=!light;const rest=()=>{if(more&&scrollY>40){more=0;removeEventListener('scroll',rest);q.then(()=>get([1,2,3]))}};let q;const first=()=>{q=get([0]);addEventListener('scroll',rest,{passive:true});rest()};
document.readyState==='complete'?first():addEventListener('load',first,{once:true});

const fn=$$('.fn'),stage=$('.stage'),cb=$('#cb');let head=8,goal=8,last=0,run=0;
const cable=()=>{const [x,y]=FLAP[want],X=x*1080,Y=y*720;cb.children[0].setAttribute('d',`M${X} ${Y}C${X-20} ${Y+190} ${X+40} 640 ${X+330} 670S1300 720 1500 710`);for(const c of [cb.children[1],cb.children[2]]){c.setAttribute('cx',X);c.setAttribute('cy',Y)}};
// az autó saját tempóban fordul a következő helyzetbe, nem az ujj húzza
const roll=t=>{const dt=Math.min(.05,(t-last)/1000||.016);last=t;const d=goal-head;
 head=calm||Math.abs(d)<.4?goal:head+Math.sign(d)*Math.min(Math.abs(d),dt*Math.max(14,Math.min(75,Math.abs(d)*3.2)));
 want=Math.round(cl(head,0,N-1));near();draw();const on=goal>90&&head>93;cb.classList.toggle('on',on);if(on)cable();
 if(head!==goal)requestAnimationFrame(roll);else run=0};
const pick=()=>{const wide=innerWidth>899,line=wide?innerHeight*.55:stage.getBoundingClientRect().bottom+(innerHeight-stage.offsetHeight)*.45;let g=+fn[0].dataset.f;
 for(const e of fn)if(e.getBoundingClientRect().top<line)g=+e.dataset.f;
 if(g!==goal){goal=g;if(!run){run=1;last=performance.now();requestAnimationFrame(roll)}}};
addEventListener('scroll',pick,{passive:true});addEventListener('resize',pick);want=8;pick();

/* 3. egy nap a térképen */
const D=ROUTE.map(l=>{let s=0;const c=[0];for(let i=1;i<l.length;i++)c.push(s+=Math.hypot(l[i][0]-l[i-1][0],l[i][1]-l[i-1][1]));return {l,c,s}}),KMP=.0258;
const on=(g,u)=>{const L=D[g],t=u*L.s;let i=1;while(i<L.c.length-1&&L.c[i]<t)i++;const a=L.l[i-1],b=L.l[i],w=(t-L.c[i-1])/((L.c[i]-L.c[i-1])||1),j=Math.min(L.l.length-1,i+3),h=Math.max(0,i-4);
 return [a[0]+(b[0]-a[0])*w,a[1]+(b[1]-a[1])*w,Math.atan2(L.l[j][0]-L.l[h][0],-(L.l[j][1]-L.l[h][1]))*180/Math.PI]};
// perc, súly a görgetésben, név, leírás, szakasz, akku
const m=(h,n)=>h*60+n,hu=v=>v.toFixed(1).replace('.',TX.dec);
const ev=$$('.day button'),nm=i=>ev[i].lastChild.textContent,kmt=(s,g)=>s.replace('#',hu(D[g].s*KMP));
const E=[[m(6,58),1,nm(0),TX.d1,-1,62,62],[m(7,18),2,nm(1),TX.d2,0,62,54],[m(7,35),1.1,nm(2),kmt(TX.d3,0),-1,54,54],[m(12,4),1.8,nm(3),TX.d4,1,54,46],[m(12,22),1.6,nm(4),TX.d5,-1,46,80],[m(12,46),.8,nm(5),TX.d6,-1,80,80],[m(12,50),2.6,TX.way,kmt(TX.d7,2),2,80,63],[m(13,9),1.1,nm(6),TX.d8,-1,63,63],[m(17,5),1.1,nm(7),TX.d9,-1,63,62],[m(17,23),1.8,nm(8),'',3,62,56],[m(17,37),.6,TX.eve,TX.da,-1,56,56]];
const W=E.reduce((a,e)=>a+e[1],0),T0=m(6,40),T1=m(18,0),ax=$('#ax'),pos=t=>cl((t-T0)/(T1-T0))*100;
ax.insertAdjacentHTML('afterbegin',E.filter((e,i)=>i!==10&&i!==6).map(e=>`<u style="left:${pos(e[0])}%"></u>`).join('')+'<b></b>');const hd=ax.querySelector('b'),rg=$('#rg');
const mp=$('#mp'),day=$('#day'),li=$('#li'),me=$('#me'),t0=$('#t0'),t1=$('#t1');
const pinAt=[[ROUTE[0][0],0],[ROUTE[0].at(-1),0],[ROUTE[1].at(-1),0]];
$('#pin').innerHTML=pinAt.map(([p])=>`<circle cx="${p[0]}" cy="${p[1]}" r="8" fill="#fff"/><circle cx="${p[0]}" cy="${p[1]}" r="4.5" fill="var(--acc)"/>`).join('');
const path=(g,u)=>{let o='';for(let i=0;i<=g;i++){const L=D[i],t=i<g?1e9:u*L.s;let k=0;while(k<L.l.length&&L.c[k]<=t)k++;o+='M'+L.l.slice(0,Math.max(1,k)).map(p=>p.join(' ')).join('L');if(i===g){const e=on(g,u);o+=`L${e[0]} ${e[1]}`}}return o};
// napszak: perc, nappali térkép, fényréteg
const L=[[m(6,58),.0,[20,30,80,.25]],[m(7,18),.25,[255,120,60,.28]],[m(7,35),.75,[255,190,110,.18]],[m(12,4),1,[255,255,255,0]],[m(13,9),1,[255,200,120,.1]],[m(15,40),.6,[255,120,50,.34]],[m(17,5),.04,[60,20,90,.28]],[m(18,0),0,[5,8,30,.3]]];
const day0=t=>{let i=0;while(i<L.length-2&&t>=L[i+1][0])i++;const a=L[i],b=L[i+1],u=cl((t-a[0])/(b[0]-a[0]));return [a[1]+(b[1]-a[1])*u,a[2].map((v,j)=>v+(b[2][j]-v)*u)]};
let old='';
const drawDay=p=>{let x=p*W*.9999,i=0;while(x>E[i][1]){x-=E[i][1];i++}const e=E[i],nx=E[i+1]||[m(17,37)];let u=x/e[1];
 // megálláskor az idő a rész végén pörög előre
 const mv=e[4]>=0,v=mv?ss(u,.06,.94):i===4?u:ss(u,.45,1),t=e[0]+(nx[0]-e[0])*v;
 let g=-1;for(let j=0;j<=i;j++)if(E[j][4]>=0)g=E[j][4];
 const at=mv?on(g,v):g<0?on(0,0):on(g,1);
 $('#ck').textContent=pad(t/60|0)+':'+pad(Math.floor(t%60));
 if(old!==i){old=i;const k=[0,1,2,3,4,5,5,6,7,8,8][i];ev.forEach((b,j)=>b.classList.toggle('on',j===k));$('#en').textContent=e[2];$('#ed').textContent=e[3]||'\u00a0'}
 hd.style.left=pos(t)+'%';$('#ak').textContent=Math.round(e[5]+(e[6]-e[5])*(mv||i===4?v:0))+'%';
 let km=0;for(let j=0;j<i;j++)if(E[j][4]>=0)km+=D[E[j][4]].s;if(mv)km+=D[g].s*v;$('#km').textContent=hu(km*KMP)+' km';
 const d=g<0?'':path(g,mv?v:1);t0.setAttribute('d',d);t1.setAttribute('d',d);
 const [o,c]=day0(t);day.style.opacity=o;li.style.background=`rgba(${c.map((z,j)=>j<3?Math.round(z):z.toFixed(3)).join()})`;
 const vw=innerWidth,vh=$('#nap').clientHeight,wide=vw>899,s=Math.max(wide?vw/960:1.25,vh/824*1.02),ty=vh*(wide?.5:.56);
 const X=cl(vw*(wide?.66:.5)-at[0]*s,vw-1536*s,0),Y=cl(ty-at[1]*s,vh-824*s,0);
 mp.style.transform=`translate3d(${X}px,${Y}px,0) scale(${s})`;
 me.style.transform=`translate3d(${at[0]*s+X}px,${at[1]*s+Y}px,0) rotate(${at[2]}deg)`};

/* lejátszás: magától indul, amikor látszik; húzni is lehet */
const nap=$('#nap'),pp=$('#pp'),LEN=24;let dp=0,play=0,seen=0,vis=0,lt=0;
// a csúszka az órát követi, a rajz a nap szakaszait
const toT=p=>{let x=p*W*.9999,i=0;while(x>E[i][1]){x-=E[i][1];i++}const nx=E[i+1]||[m(17,37)];return E[i][0]+(nx[0]-E[i][0])*(x/E[i][1])};
const toP=t=>{let a=0,b=1;for(let k=0;k<22;k++){const c=(a+b)/2;toT(c)<t?a=c:b=c}return a};
const icon=()=>{$('#pp path').setAttribute('d',play?'M6 4h4v16H6zM14 4h4v16h-4z':'M7 4l13 8-13 8z');pp.setAttribute('aria-label',pp.dataset[play?'pause':'play'])};
const tick=t=>{if(!play||!vis){lt=0;return}if(lt)dp=Math.min(1,dp+Math.min(.05,(t-lt)/1000)/LEN);lt=t;drawDay(dp);rg.value=pos(toT(dp))*10;if(dp>=1){play=0;icon();return}requestAnimationFrame(tick)};
const start=v=>{play=v;if(v&&dp>=1)dp=0;lt=0;icon();if(v)requestAnimationFrame(tick)};
pp.onclick=()=>{seen=1;start(play?0:1)};
rg.oninput=()=>{seen=1;start(0);dp=toP(T0+(T1-T0)*rg.value/1000);drawDay(dp)};
const io=new IntersectionObserver(([e])=>{const was=vis;vis=e.intersectionRatio>=.45;if(vis&&!was){if(!seen&&!calm){seen=1;start(1)}else if(play){lt=0;requestAnimationFrame(tick)}}},{threshold:[0,.45,.6]});io.observe(nap);
ev.forEach((b,j)=>b.addEventListener('click',()=>{const i=[0,1,2,3,4,5,7,8,9][j];let a=0;for(let k=0;k<i;k++)a+=E[k][1];dp=(a+.02)/W;seen=1;drawDay(dp);rg.value=pos(toT(dp))*10;if(innerWidth<900)nap.scrollIntoView({block:'start',behavior:calm?'auto':'smooth'});if(!calm)start(1)}));
// the download bar would cover the timeline on a phone
new IntersectionObserver(([e])=>document.body.classList.toggle('nap-on',e.isIntersecting),{rootMargin:'-60% 0px 0px 0px'}).observe($('.bt'));
addEventListener('resize',()=>drawDay(dp));drawDay(0);

})();
