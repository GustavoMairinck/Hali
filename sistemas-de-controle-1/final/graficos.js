/* ===== Gráficos das paradas =====
   .graf[data-g]  = gráfico fixo    .lab[data-lab] = gráfico com controles deslizantes */
(function(){
  const C={y:'var(--curva)',r:'var(--errado)',g:'var(--certo)',b:'var(--azul)',m:'var(--cinza)'};
  const fmt=(x,d=2)=>{if(!isFinite(x))return '∞';return (+x.toFixed(d)).toString().replace('-','−').replace('.',',');};
  const amostra=(f,T,n=400)=>Array.from({length:n+1},(_,i)=>[i/n*T,f(i/n*T)]);

  // Desenha linhas num SVG. o = {T, y:[min,max], linhas:[{f|p,c,nome,dash}], extra(X,Y), xl, yl}
  function plot(o){
    const W=560,H=o.h||280,l=44,r=14,t=16,b=34,[y0,y1]=o.y,T=o.T;
    const X=x=>l+x/T*(W-l-r), Y=y=>t+(y1-y)/(y1-y0)*(H-t-b);
    const passo=v=>{const p=Math.pow(10,Math.floor(Math.log10(v)));return [0.2,0.5,1,2].map(k=>k*p).find(k=>v/k<=6.01);};
    let s=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${o.alt||'gráfico no tempo'}">`;
    const py=passo(y1-y0),px=passo(T);
    for(let v=Math.ceil(y0/py)*py;v<=y1+1e-9;v+=py) s+=`<line x1="${l}" y1="${Y(v)}" x2="${W-r}" y2="${Y(v)}" stroke="${Math.abs(v)<1e-9?'var(--cinza)':'var(--traco-leve)'}"/><text x="${l-6}" y="${Y(v)+4}" fill="var(--apoio)" font-size="12" text-anchor="end">${fmt(v)}</text>`;
    for(let v=0;v<=T*0.93;v+=px) s+=`<text x="${X(v)}" y="${H-14}" fill="var(--apoio)" font-size="12" text-anchor="middle">${fmt(v)}</text>`;
    s+=`<text x="${W-r}" y="${H-14}" fill="var(--apoio)" font-size="12" text-anchor="end">${o.xl||'t (s)'}</text>`;
    const id='c'+Math.random().toString(36).slice(2);
    s+=`<clipPath id="${id}"><rect x="${l}" y="${t-4}" width="${W-l-r}" height="${H-t-b+8}"/></clipPath><g clip-path="url(#${id})">`;
    o.linhas.forEach(L=>{L.p=L.p||amostra(L.f,T);s+=`<path d="${L.p.map((q,i)=>(i?'L':'M')+X(q[0]).toFixed(1)+' '+Y(Math.max(y0-9,Math.min(y1+9,q[1]))).toFixed(1)).join('')}" fill="none" stroke="${L.c}" stroke-width="3"${L.dash?' stroke-dasharray="6 5"':''}/>`;});
    s+='</g>'+(o.extra?o.extra(X,Y):'')+`<line class="mira" x1="0" x2="0" y1="${t}" y2="${H-b}" stroke="var(--apoio)" stroke-dasharray="3 3" visibility="hidden"/></svg>`;
    const leg=o.linhas.length>1||o.legenda?`<div class="cleg">${o.linhas.map(L=>`<span><i style="background:${L.c}"></i>${L.nome}</span>`).join('')}</div>`:'';
    return s+leg+'<div class="gtip" aria-hidden="true"></div>';
  }
  // Leitura do valor ao passar o mouse ou o dedo
  function mira(el,o){
    const svg=el.querySelector('svg'),m=svg.querySelector('.mira'),tip=el.querySelector('.gtip');
    const mostra=e=>{
      const R=svg.getBoundingClientRect(),x=(e.clientX-R.left)/R.width*560,t=(x-44)/(560-58)*o.T;
      if(t<0||t>o.T){some();return;}
      m.setAttribute('x1',x);m.setAttribute('x2',x);m.setAttribute('visibility','visible');
      tip.innerHTML=`t = ${fmt(t)}<br>`+o.linhas.map(L=>{const q=L.p[Math.min(L.p.length-1,Math.round(t/o.T*(L.p.length-1)))];return `<i style="background:${L.c}"></i>${L.nome||'saída'}: <b>${fmt(q[1])}</b>`;}).join('<br>');
      tip.style.display='block';const meio=x>300;
      tip.style.left=meio?'auto':(e.clientX-R.left+14)+'px';tip.style.right=meio?(R.right-e.clientX+14)+'px':'auto';
    };
    const some=()=>{m.setAttribute('visibility','hidden');tip.style.display='none';};
    svg.addEventListener('pointermove',mostra);svg.addEventListener('pointerdown',mostra);svg.addEventListener('pointerleave',some);
  }
  const poe=(el,o)=>{el.innerHTML=plot(o);mira(el,o);};
  const txt=(x,y,s,c,a)=>`<text x="${x}" y="${y}" fill="${c||'var(--texto)'}" font-size="12" text-anchor="${a||'start'}" paint-order="stroke" stroke="var(--cartao)" stroke-width="4">${s}</text>`;

  // 2ª ordem padrão: resposta ao degrau e a derivada dela
  function deg2(z,w){
    return t=>{
      if(Math.abs(z-1)<1e-3) return 1-Math.exp(-w*t)*(1+w*t);
      if(z<1){const q=Math.sqrt(1-z*z),d=w*q;return 1-Math.exp(-z*w*t)*(Math.cos(d*t)+z/q*Math.sin(d*t));}
      const q=Math.sqrt(z*z-1),a=-w*(z-q),b=-w*(z+q);return 1+(b*Math.exp(a*t)-a*Math.exp(b*t))/(a-b);
    };
  }
  const imp2=(z,w)=>t=>{const d=w*Math.sqrt(1-z*z);return w*w/d*Math.exp(-z*w*t)*Math.sin(d*t);};

  /* Planta usada nas paradas de controle: G = 6/((s+1)(s+2)(s+3)), com PID em malha fechada.
     x' = A x + B u, y = 6·x1. O degrau no D entra como condição inicial (x3 = Kd). */
  function malha(kp,ki,kd,T,n=500){
    const der=(x)=>{const e=1-6*x[0],u=kp*e+ki*x[3]-kd*6*x[1];return [x[1],x[2],u-6*x[0]-11*x[1]-6*x[2],e];};
    const mais=(x,k,h)=>x.map((v,i)=>v+h*k[i]);
    let x=[0,0,kd,0];const p=[[0,0]],sub=Math.max(1,Math.ceil(T/n/0.01)),h=T/n/sub;
    for(let i=1;i<=n;i++){
      for(let j=0;j<sub;j++){const a=der(x),b=der(mais(x,a,h/2)),c=der(mais(x,b,h/2)),d=der(mais(x,c,h));x=x.map((v,m)=>v+h/6*(a[m]+2*b[m]+2*c[m]+d[m]));}
      p.push([i*T/n,Math.max(-50,Math.min(50,6*x[0]))]);
    }
    return p;
  }
  // Routh do polinômio s⁴+6s³+(11+6Kd)s²+(6+6Kp)s+6Ki
  function folga(kp,ki,kd){const b=(6*(11+6*kd)-(6+6*kp))/6;return ki<=0?b:Math.min(b,((6+6*kp)*b-36*ki)/Math.max(b,1e-9));}

  const G={
    subida(){ // carro numa subida: simulação simples, massa com atrito
      const sim=fechada=>{let v=100,I=0,p=[],h=0.1;for(let t=0;t<=80;t+=h){p.push([t,v]);const e=100-v,u=100+(fechada?4*e+0.6*I:0);if(fechada)I+=e*h;v+=h*(u-v-(t>=20?15:0))/10;}return p;};
      return {T:80,y:[80,105],linhas:[{p:sim(false),c:C.r,nome:'malha aberta'},{p:sim(true),c:C.g,nome:'malha fechada'}],extra:(X,Y)=>`<line x1="${X(20)}" x2="${X(20)}" y1="${Y(105)}" y2="${Y(80)}" stroke="var(--cinza)" stroke-dasharray="4 4"/>`+txt(X(20)+6,Y(81.5),'começa a subida','var(--apoio)'),alt:'velocidade do carro numa subida'};
    },
    fracoes(){return {T:1.4,y:[0,1.1],linhas:[{f:t=>0.4+0.6*Math.exp(-5*t),c:C.y,nome:'c(t) = soma'},{f:()=>0.4,c:C.b,nome:'forçada: 0,4',dash:1},{f:t=>0.6*Math.exp(-5*t),c:C.r,nome:'natural: 0,6·e⁻⁵ᵗ',dash:1}]};},
    sinais(){return {T:3,y:[0,3],linhas:[{f:()=>1,c:C.y,nome:'degrau: 1'},{f:t=>t,c:C.g,nome:'rampa: t'},{f:t=>t*t/2,c:C.b,nome:'parábola: t²/2'}]};},
    zeros(){const c=deg2(0.4,5),d=imp2(0.4,5);return {T:3,y:[-0.6,2],linhas:[{f:c,c:C.y,nome:'sem zero'},{f:t=>c(t)+d(t)/3,c:C.g,nome:'zero em −3'},{f:t=>c(t)-d(t)/3,c:C.r,nome:'zero em +3'}]};},
    rampa(){ // T = 10/(s²+5s+10) seguindo r = t
      let y=0,v=0,p=[],h=0.01;for(let t=0;t<=5.0001;t+=h){p.push([t,y]);v+=h*(10*(t-y)-5*v);y+=h*v;}
      return {T:5,y:[0,5],linhas:[{f:t=>t,c:C.b,nome:'o que você pediu (rampa)',dash:1},{p,c:C.y,nome:'saída'}],extra:(X,Y)=>`<line x1="${X(4)}" x2="${X(4)}" y1="${Y(4)}" y2="${Y(3.5)}" stroke="${C.r}" stroke-width="3"/>`+txt(X(4)+8,Y(3.62),'erro 0,5')};
    },
    reacao(){ // (1−e⁻ᵗ)³ com a tangente no ponto de inflexão
      const m=4/9,ti=Math.log(3),yi=8/27,L=ti-yi/m,Tt=1/m;
      return {T:7,y:[0,1.1],linhas:[{f:t=>Math.pow(1-Math.exp(-t),3),c:C.y,nome:'saída em malha aberta'},{p:[[L,0],[L+Tt,1]],c:C.b,nome:'tangente',dash:1}],semMira:1,
        extra:(X,Y)=>`<circle cx="${X(ti)}" cy="${Y(yi)}" r="5" fill="${C.b}" stroke="var(--cartao)" stroke-width="2"/>`+txt(X(ti)+10,Y(yi)+12,'inflexão')+
        `<line x1="${X(L+Tt)}" x2="${X(L+Tt)}" y1="${Y(1)}" y2="${Y(0)}" stroke="var(--cinza)" stroke-dasharray="4 4"/><line x1="${X(0)}" x2="${X(L)}" y1="${Y(0.05)}" y2="${Y(0.05)}" stroke="${C.r}" stroke-width="4"/><line x1="${X(L)}" x2="${X(L+Tt)}" y1="${Y(0.05)}" y2="${Y(0.05)}" stroke="${C.g}" stroke-width="4"/>`+
        txt(X(L/2),Y(0.09),'L',null,'middle')+txt(X(L+Tt/2+0.5),Y(0.09),'T',null,'middle')};
    },
    critico(){return {T:10,y:[-0.5,2.5],linhas:[{p:malha(5,0,0,10),c:C.g,nome:'Kp = 5: morre'},{p:malha(10,0,0,10),c:C.y,nome:'Kp = 10: não para (Ku)'},{p:malha(11.5,0,0,10),c:C.r,nome:'Kp = 11,5: cresce'}]};},
    acoes(){return {T:10,y:[0,1.8],linhas:[{p:malha(4,0,0,10),c:C.b,nome:'P'},{p:malha(4,2.5,0,10),c:C.r,nome:'PI'},{p:malha(4,2.5,2,10),c:C.g,nome:'PID'}],extra:(X,Y)=>`<line x1="${X(0)}" x2="${X(10)}" y1="${Y(1)}" y2="${Y(1)}" stroke="var(--cinza)" stroke-dasharray="4 4"/>`};},
    ajuste(){return {T:8,y:[0,1.8],linhas:[{p:malha(6,6/0.947,6*0.237,8),c:C.r,nome:'ZN puro'},{p:malha(4,3,2,8),c:C.g,nome:'depois do ajuste fino'}],extra:(X,Y)=>`<line x1="${X(0)}" x2="${X(8)}" y1="${Y(1)}" y2="${Y(1)}" stroke="var(--cinza)" stroke-dasharray="4 4"/>`};},
    satelite(){return {T:8,y:[0,2.1],linhas:[{f:t=>1-Math.cos(2*t),c:C.r,nome:'só P'},{f:t=>{const c=deg2(0.5,2),d=imp2(0.5,2);return c(t)+d(t)*0.5;},c:C.g,nome:'PD'}]};}
  };
  document.querySelectorAll('.graf').forEach(el=>{const o=G[el.dataset.g]();if(o.semMira)el.innerHTML=plot(o);else poe(el,o);});

  // Cada laboratório: controles [chave, rótulo, mín, máx, passo, inicial] e desenho
  const PID={kp:['kp','Kp',0,12,0.5,4],ki:['ki','Ki',0,8,0.25,0],kd:['kd','Kd',0,4,0.25,0]};
  const labPid=(quais)=>({c:quais.map(k=>PID[k]),d(v){
    const kp=v.kp||0,ki=v.ki||0,kd=v.kd||0,T=12,p=malha(kp,ki,kd,T),f=folga(kp,ki,kd),est=f>1e-6,marg=Math.abs(f)<=1e-6;
    const fim=ki>0?1:kp/(1+kp),pico=Math.max(...p.map(q=>q[1])),up=fim>0?Math.max(0,(pico/fim-1)*100):0;
    return {o:{T,y:[0,2],linhas:[{p,c:est?C.y:C.r,nome:'saída'}],extra:(X,Y)=>`<line x1="${X(0)}" x2="${X(T)}" y1="${Y(1)}" y2="${Y(1)}" stroke="var(--cinza)" stroke-dasharray="4 4"/>`+txt(X(T)-4,Y(1)-6,'referência = 1','var(--apoio)','end')},
      l:[['Situação',est?'estável':marg?'no limite: oscila sem parar':'instável',est?'g':marg?'y':'r'],['Valor final',est?fmt(fim):'não existe'],['Erro que sobra',est?fmt(1-fim):'não existe'],['Sobressinal',est?fmt(up,0)+'%':'não existe']]};
  }});
  const LAB={
    ordem1:{c:[['k','ganho k',0.5,2,0.1,1],['tau','τ (s)',0.2,3,0.1,1]],d(v){
      return {o:{T:12,y:[0,2.2],linhas:[{f:t=>v.k*(1-Math.exp(-t/v.tau)),c:C.y,nome:'saída'}],extra:(X,Y)=>`<circle cx="${X(v.tau)}" cy="${Y(0.632*v.k)}" r="5" fill="${C.g}"/>`+txt(X(v.tau)+9,Y(0.632*v.k)+14,'63% em t = τ')},
        l:[['Polo',fmt(-1/v.tau)],['Valor final',fmt(v.k)],['Tr = 2,2·τ',fmt(2.2*v.tau)+' s'],['Ts = 4·τ',fmt(4*v.tau)+' s']]};}},
    ordem2:{c:[['z','ζ',0,2,0.05,0.3],['w','ωn (rad/s)',1,10,0.5,4]],d(v){
      const nome=v.z===0?'não amortecida':v.z<1?'subamortecida':v.z===1?'criticamente amortecida':'superamortecida',q=Math.sqrt(Math.max(0,1-v.z*v.z)),sub=v.z>0&&v.z<1;
      return {o:{T:6,y:[0,2.1],linhas:[{f:deg2(v.z,v.w),c:C.y,nome:'saída'}]},
        l:[['Tipo',nome],['%UP',v.z===0?'100%':sub?fmt(100*Math.exp(-v.z*Math.PI/q),1)+'%':'0%'],['Tp',v.z<1?fmt(Math.PI/(v.w*q))+' s':'não tem pico'],['Ts',v.z===0?'nunca acomoda':sub?fmt(4/(v.z*v.w))+' s':'sem fórmula direta']]};}},
    polo:{c:[['s','parte real σ',-3,1,0.1,-0.5],['w','parte imaginária ω',0,8,0.5,4]],d(v){
      const f=t=>Math.exp(v.s*t)*Math.cos(v.w*t),z=Math.abs(v.s)<1e-9;
      return {o:{T:6,y:[-2,2],linhas:[{f,c:v.s>1e-9?C.r:z?C.y:C.g,nome:'pedaço da resposta'}]},
        l:[['Polo',`<span class="red">${fmt(v.s)}${v.w?' ± '+fmt(v.w)+'j':''}</span>`],['Lado',z?'em cima do eixo':v.s<0?'esquerdo':'direito'],['Com o tempo',z?'fica para sempre':v.s<0?'morre':'explode',z?'y':v.s<0?'g':'r'],['Oscila?',v.w?'sim, a cada '+fmt(2*Math.PI/v.w)+' s':'não']]};}},
    p:labPid(['kp']),pi:labPid(['kp','ki']),pd:labPid(['kp','kd']),pid:labPid(['kp','ki','kd'])
  };
  document.querySelectorAll('.lab').forEach(el=>{
    const L=LAB[el.dataset.lab],v={},pre=(el.dataset.v||'').split(',').map(parseFloat);
    el.innerHTML='<div class="labc">'+L.c.map((c,i)=>{v[c[0]]=isNaN(pre[i])?c[5]:pre[i];return `<label><span>${c[1]} = <output></output></span><input type="range" min="${c[2]}" max="${c[3]}" step="${c[4]}" value="${v[c[0]]}" data-k="${c[0]}"></label>`;}).join('')+'</div><div class="graf"></div><dl class="labr" aria-live="polite"></dl>';
    const faz=()=>{
      el.querySelectorAll('input').forEach(i=>{v[i.dataset.k]=+i.value;i.closest('label').querySelector('output').textContent=fmt(+i.value);});
      const {o,l}=L.d(v);poe(el.querySelector('.graf'),o);
      el.querySelector('.labr').innerHTML=l.map(x=>`<div><dt>${x[0]}</dt><dd class="${x[2]||''}">${x[1]}</dd></div>`).join('');
    };
    el.addEventListener('input',faz);faz();
  });
})();
