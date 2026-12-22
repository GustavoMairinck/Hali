(function(){
  // Plano s: polos (✕ vermelho) e zeros (○ azul)
  function parse(s){return (s||'').split(';').filter(Boolean).map(function(p){var a=p.split(',');return [parseFloat(a[0]),parseFloat(a[1])];});}
  document.querySelectorAll('.plano').forEach(function(el){
    var P=parse(el.dataset.p), Z=parse(el.dataset.z), all=P.concat(Z);
    var mx=2,my=2; P.forEach(function(v){mx=Math.max(mx,Math.abs(v[0])*1.3);my=Math.max(my,Math.abs(v[1])*1.3);});
    Z.forEach(function(v){my=Math.max(my,Math.abs(v[1])*1.3);if(Math.abs(v[0])<=5)mx=Math.max(mx,Math.abs(v[0])*1.3);});
    var W=400,H=240,cx=W/2,cy=H/2,k=(cx*0.9)/mx,ky=(cy*0.85)/my;
    function X(x){return cx+x*k;} function Y(y){return cy-y*ky;}
    var s='<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="plano s">';
    if(el.classList.contains('zones')){
      s+='<rect x="0" y="0" width="'+cx+'" height="'+H+'" fill="var(--certo)" fill-opacity=".14"/><rect x="'+cx+'" y="0" width="'+cx+'" height="'+H+'" fill="var(--errado)" fill-opacity=".14"/>';
      s+='<text x="12" y="20" fill="var(--certo)" font-size="13">estável</text><text x="'+(W-12)+'" y="20" fill="var(--errado)" font-size="13" text-anchor="end">instável</text>';
    } else {
      s+='<rect x="0" y="0" width="'+cx+'" height="'+H+'" fill="var(--certo)" fill-opacity=".07"/>';
    }
    s+='<line x1="0" y1="'+cy+'" x2="'+W+'" y2="'+cy+'" stroke="var(--cinza)"/><line x1="'+cx+'" y1="0" x2="'+cx+'" y2="'+H+'" stroke="var(--curva)" stroke-width="2"/>';
    s+='<text x="'+(W-6)+'" y="'+(cy-6)+'" fill="var(--apoio)" font-size="12" text-anchor="end">Re</text><text x="'+(cx+6)+'" y="14" fill="var(--apoio)" font-size="12">jω</text>';
    Z.forEach(function(v){var far=Math.abs(v[0])>mx, o=v; if(far){v=[Math.sign(v[0])*mx*0.95,v[1]];}
      s+='<circle cx="'+X(v[0])+'" cy="'+Y(v[1])+'" r="8" fill="none" stroke="var(--azul)" stroke-width="3"/><text x="'+X(v[0])+'" y="'+(Y(v[1])+24)+'" fill="var(--azul)" font-size="12" text-anchor="middle" paint-order="stroke" stroke="var(--cartao)" stroke-width="4">'+(far?lab(o)+' (longe)':lab(v))+'</text>';});
    P.forEach(function(v){var x=X(v[0]),y=Y(v[1]),d=7;s+='<path d="M'+(x-d)+' '+(y-d)+'L'+(x+d)+' '+(y+d)+'M'+(x+d)+' '+(y-d)+'L'+(x-d)+' '+(y+d)+'" stroke="var(--errado)" stroke-width="3" stroke-linecap="round"/><text x="'+(x+(v[0]<0?-10:10))+'" y="'+(y-8)+'" text-anchor="'+(v[0]<0?'end':'start')+'" fill="var(--errado)" font-size="12" paint-order="stroke" stroke="var(--cartao)" stroke-width="4">'+lab(v)+'</text>';});
    s+='</svg>';
    el.innerHTML='<figure style="margin:0">'+s+(el.dataset.cap?'<figcaption>'+el.dataset.cap+'</figcaption>':'')+'</figure>';
  });
  function lab(v){var re=fmt(v[0]),im=Math.abs(v[1])<1e-9?'':(v[1]>0?'+':'−')+fmt(Math.abs(v[1]))+'j';return (re==='0'&&im?'':re)+im;}
  function fmt(x){var r=Math.round(x*100)/100;return String(r).replace('-','−').replace('.',',');}

  // Fórmulas
  if(window.renderMathInElement){
    renderMathInElement(document.body,{
      delimiters:[{left:'$$',right:'$$',display:true},{left:'$',right:'$',display:false}],
      macros:{'\\pr':'\\htmlClass{red}{#1}','\\zb':'\\htmlClass{blue}{#1}'},
      // fração no meio do texto sai no tamanho cheio, não encolhida
      preProcess:function(m){return '\\displaystyle '+m;},
      throwOnError:false,
      strict:false,
      trust:function(c){return c.command==='\\htmlClass';} // só as classes de cor dos polos e zeros
    });
  }
})();
(function(){
  // Resposta ao degrau de 2ª ordem padrão
  function c(z,w,t){
    if(z===0) return 1-Math.cos(w*t);
    if(z<1){var r=Math.sqrt(1-z*z),wd=w*r;return 1-Math.exp(-z*w*t)*(Math.cos(wd*t)+z/r*Math.sin(wd*t));}
    if(z===1) return 1-Math.exp(-w*t)*(1+w*t);
    var q=Math.sqrt(z*z-1),s1=-w*(z-q),s2=-w*(z+q);return 1+(s2*Math.exp(s1*t)-s1*Math.exp(s2*t))/(s1-s2);
  }
  var cols=['var(--curva)','var(--errado)','var(--certo)','var(--azul)'];
  function f(x,d){return x.toFixed(d).replace('.',',');}
  document.querySelectorAll('.curva').forEach(function(el){
    var Z=el.dataset.z.split(',').map(Number),w=+el.dataset.wn,T=+el.dataset.t,L=(el.dataset.l||'').split(',').filter(Boolean),marks=el.dataset.marks;
    var W=520,H=marks?300:260,l=44,r=14,t=16,b=34,ymax=marks?1.4:2.1;
    function X(x){return l+x/T*(W-l-r);} function Y(y){return t+(ymax-y)/ymax*(H-t-b);}
    var s='<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="resposta ao degrau">';
    s+='<line x1="'+l+'" y1="'+Y(0)+'" x2="'+(W-r)+'" y2="'+Y(0)+'" stroke="var(--cinza)"/><line x1="'+l+'" y1="'+t+'" x2="'+l+'" y2="'+Y(0)+'" stroke="var(--cinza)"/>';
    s+='<line x1="'+l+'" y1="'+Y(1)+'" x2="'+(W-r)+'" y2="'+Y(1)+'" stroke="var(--cinza)" stroke-dasharray="4 4"/><text x="'+(l-6)+'" y="'+(Y(1)+4)+'" fill="var(--apoio)" font-size="12" text-anchor="end">1</text>';
    s+='<text x="'+(W-r)+'" y="'+(H-8)+'" fill="var(--apoio)" font-size="12" text-anchor="end">t (s)</text><text x="'+(l-6)+'" y="'+(Y(0)+4)+'" fill="var(--apoio)" font-size="12" text-anchor="end">0</text>';
    if(marks){var zz=Z[0],rr=Math.sqrt(1-zz*zz),tp=Math.PI/(w*rr),ts=4/(zz*w),cm=c(zz,w,tp);
      var tr1=0,tr9=0;for(var u=0;u<T;u+=T/4000){var v=c(zz,w,u);if(!tr1&&v>=0.1)tr1=u;if(!tr9&&v>=0.9){tr9=u;break;}}
      s+='<rect x="'+l+'" y="'+Y(1.02)+'" width="'+(W-l-r)+'" height="'+(Y(0.98)-Y(1.02))+'" fill="var(--certo)" fill-opacity=".18"/>';
      s+='<line x1="'+X(tp)+'" y1="'+Y(cm)+'" x2="'+X(tp)+'" y2="'+Y(0)+'" stroke="var(--errado)" stroke-dasharray="3 3"/><text x="'+X(tp)+'" y="'+(Y(0)+16)+'" fill="var(--errado)" font-size="12" text-anchor="middle">Tp='+f(tp,3)+'</text>';
      s+='<text x="'+(X(tp)+6)+'" y="'+(Y(cm)-4)+'" fill="var(--errado)" font-size="12">pico '+f(cm,3)+' (%UP='+f((cm-1)*100,1)+'%)</text>';
      s+='<line x1="'+X(ts)+'" y1="'+Y(1.1)+'" x2="'+X(ts)+'" y2="'+Y(0)+'" stroke="var(--certo)" stroke-dasharray="3 3"/><text x="'+X(ts)+'" y="'+(Y(0)+16)+'" fill="var(--certo)" font-size="12" text-anchor="middle">Ts='+f(ts,2)+'</text>';
      s+='<line x1="'+X(tr1)+'" y1="'+Y(0.1)+'" x2="'+X(tr9)+'" y2="'+Y(0.1)+'" stroke="var(--azul)"/><line x1="'+X(tr9)+'" y1="'+Y(0.9)+'" x2="'+X(tr9)+'" y2="'+Y(0.1)+'" stroke="var(--azul)" stroke-dasharray="3 3"/><text x="'+(X(tr9)+4)+'" y="'+(Y(0.3))+'" fill="var(--azul)" font-size="12">Tr='+f(tr9-tr1,3)+'</text>';
      s+='<text x="'+(W-r)+'" y="'+(Y(1.02)-4)+'" fill="var(--certo)" font-size="11" text-anchor="end">faixa ±2%</text>';
    }
    Z.forEach(function(z,i){var d='';for(var k=0;k<=300;k++){var u=k/300*T,v=c(z,w,u);d+=(k?'L':'M')+X(u).toFixed(1)+' '+Y(v).toFixed(1);}
      var col=marks?'var(--curva)':cols[i%4];s+='<path d="'+d+'" fill="none" stroke="'+col+'" stroke-width="3"/>';
    });
    s+='</svg>';
    if(L.length){s+='<div class="cleg">'+L.map(function(x,i){return '<span><b style="color:'+cols[i%4]+'">━</b> '+x.replace('.',',')+'</span>';}).join('')+'</div>';}
    el.innerHTML=s;
  });
})();

/* Selo do Treino: quantas vezes aquele tipo de questão já caiu.
   data-provas = questões das Provas 1 e 2; data-outras = diagnóstica, processual e lista. */
(function(){
  document.querySelectorAll('.q[data-provas]').forEach(q=>{
    const pv=q.dataset.provas.split(' '),ou=(q.dataset.outras||'').split('|').filter(Boolean),n=pv.length;
    const link=x=>`<a href="#${x[1]==='1'?'a':'b'}${x.split('Q')[1]}">${x}</a>`;
    const d=document.createElement('div');d.className='caiu';
    d.innerHTML=`<b>${q.hasAttribute('data-mista')?'Junta temas que caíram':'Esse tipo caiu'} ${n} ${n>1?'vezes':'vez'} nas provas</b><span>${pv.map(link).join(' ')}</span>`+(ou.length?`<small>e ${ou.length} ${ou.length>1?'vezes':'vez'} em outras avaliações: ${ou.join(', ')}</small>`:'');
    q.querySelector('header').after(d);
  });
  // A letra da alternativa vai dentro da ogiva
  document.querySelectorAll('.alts li>b').forEach(b=>{b.textContent=b.textContent.replace(')','');});
  // Tabela larga rola dentro do cartão, sem empurrar a página
  document.querySelectorAll('.card table.t').forEach(t=>{
    if(t.closest('.rolar')) return;
    const d=document.createElement('div');d.className='rolar';t.before(d);d.appendChild(t);
  });
  // Passos seguidos ficam numa grade: duas colunas em tela larga
  document.querySelectorAll('.card.step').forEach(c=>{
    if(c.parentElement.classList.contains('steps')) return;
    const g=document.createElement('div');g.className='steps';c.before(g);
    let n=c;while(n&&n.matches('.card.step')){const p=n.nextElementSibling;g.appendChild(n);n=p;}
  });
  document.querySelectorAll('[data-umpor] .steps').forEach(g=>g.classList.add('umpor'));
})();

/* Uma tela por vez (.umpor), pergunta curta (.chk) e baralho das conceituais (.baralho) */
(function(){
  document.documentElement.classList.add('js');
  const cria=(tag,cls,txt)=>{const e=document.createElement(tag);e.className=cls;e.textContent=txt||'';if(tag==='button')e.type='button';return e;};

  document.querySelectorAll('.umpor').forEach(g=>{
    const cs=[...g.children]; if(cs.length<2) return;
    let i=0,um=true;
    const ctl=cria('div','umctl'),onde=cria('span',''),volta=cria('button','bt','Voltar'),vai=cria('button','bt vai','Próximo'),todos=cria('button','todos');
    onde.setAttribute('aria-live','polite');
    let fim=null;
    if(g.dataset.fim){const [href,txt]=g.dataset.fim.split('|');fim=cria('a','bt vai',txt);fim.href=href;}
    ctl.append(onde,volta,vai); if(fim) ctl.append(fim); ctl.append(todos); g.after(ctl);
    const mostra=()=>{
      const ult=i===cs.length-1;
      g.classList.toggle('um',um); cs.forEach((c,k)=>c.classList.toggle('on',k===i));
      onde.textContent=um?`Passo ${i+1} de ${cs.length}`:`${cs.length} passos`;
      volta.style.display=um?'':'none'; volta.disabled=i===0;
      vai.style.display=um&&!(ult&&fim)?'':'none'; vai.textContent=ult?'Recomeçar':'Próximo';
      if(fim) fim.style.display=um&&ult?'':'none';
      todos.textContent=um?'Ver todos os passos juntos':'Voltar para um passo por vez';
    };
    // Se o começo do passo ficou fora da tela, volta para ele
    const topo=()=>{const y=g.getBoundingClientRect().top;if(y<60) window.scrollBy(0,y-70);};
    volta.onclick=()=>{i--;mostra();topo();};
    vai.onclick=()=>{i=(i+1)%cs.length;mostra();topo();};
    todos.onclick=()=>{um=!um;mostra();topo();};
    mostra();
  });

  function responde(c,b){
    if(c.classList.contains('feita')) return null;
    c.classList.add('feita');
    c.querySelectorAll('.ops button').forEach(x=>{x.disabled=true;if('ok' in x.dataset)x.classList.add('certa');});
    const certo='ok' in b.dataset; if(!certo) b.classList.add('errada');
    return certo;
  }
  document.querySelectorAll('.chk').forEach(c=>{
    c.querySelector('.porque').setAttribute('role','status');
    if(!c.closest('.baralho')) c.addEventListener('click',e=>{const b=e.target.closest('.ops button');if(b) responde(c,b);});
  });

  document.querySelectorAll('.baralho').forEach(el=>{
    const cartas=[...el.querySelectorAll('.chk')],pilhas=cria('div','pilhas'),mesa=cria('div','mesa');
    let fila=[],grupo,total,primeira,erradas;
    const limpa=c=>{const n=c.cloneNode(true);n.classList.remove('feita');return n;};
    function comeca(g){
      grupo=g; fila=cartas.filter(c=>g==='*'||c.dataset.g===g);
      if(g==='*') for(let i=fila.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[fila[i],fila[j]]=[fila[j],fila[i]];}
      total=fila.length; primeira=0; erradas=new Set();
      pilhas.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.g===g));
      carta();
    }
    function carta(){
      mesa.innerHTML='';
      if(!fila.length){
        mesa.append(cria('small','','Fim da pilha'));
        const p=cria('p','',`Você acertou ${primeira} de ${total} de primeira.`+(erradas.size?' As que errou voltaram até você acertar.':'')); mesa.append(p);
        const b=cria('button','bt vai','Fazer de novo'); b.onclick=()=>comeca(grupo); mesa.append(b); return;
      }
      const o=fila.shift(),c=limpa(o);
      mesa.append(cria('small','',(fila.length?`Faltam ${fila.length+1}`:'Última')+(erradas.has(o)?' · essa voltou':'')),c);
      c.addEventListener('click',e=>{
        const b=e.target.closest('.ops button'); if(!b) return;
        const r=responde(c,b); if(r===null) return;
        if(!r){erradas.add(o);fila.push(o);} else if(!erradas.has(o)) primeira++;
        const n=cria('button','bt vai',fila.length?'Próxima':'Ver resultado'); n.onclick=carta; c.after(n); n.focus({preventScroll:true});
      });
    }
    el.dataset.grupos.split(';').forEach(x=>{const [g,t]=x.split(':'),b=cria('button','',t);b.dataset.g=g;b.onclick=()=>comeca(g);pilhas.append(b);});
    el.prepend(pilhas,mesa); comeca(el.dataset.grupos[0]);
  });
})();

/* ===== Páginas em vez de scroll infinito =====
   Cada seção é uma página. Paradas, provas, receitas e treino viram subpáginas
   (uma parada / questão / receita / grupo por vez). O endereço (#id) diz a página. */
(function(){
  const main=document.getElementById('main'); if(!main) return;
  const secs=[...main.querySelectorAll(':scope > section')];
  if(!secs[0].id) secs[0].id='inicio';
  const navName={inicio:'Início'};
  document.querySelectorAll('#nav a').forEach(a=>{const id=a.getAttribute('href').slice(1);navName[id]=a.textContent;});
  const nav=document.getElementById('nav');
  if(nav && !nav.querySelector('a[href="#inicio"]')){const a=document.createElement('a');a.href='#inicio';a.textContent='Início';nav.prepend(a);}

  const pages=[];  // {sec, unit, idx, n, label}
  secs.forEach(sec=>{
    let items=[];
    if(sec.id==='treino'){
      [...sec.querySelectorAll(':scope > h3.tgroup')].forEach(h=>{
        const w=document.createElement('div'); w.className='pgunit'; w.id='pg-'+h.id; w.title=h.childNodes[0].textContent.trim();
        const list=[]; let n=h;
        while(n && (n===h || !n.matches('h3.tgroup'))){list.push(n); n=n.nextElementSibling;}
        h.before(w); list.forEach(x=>w.appendChild(x)); items.push(w);
      });
    } else if(['paradas','prova1','prova','receitas'].includes(sec.id)){
      items=[...sec.querySelectorAll(':scope > article')];
    }
    if(!items.length){pages.push({sec,unit:null,idx:0,n:1,label:''});return;}
    sec._items=items;
    items.forEach((u,i)=>{
      let lab;
      if(sec.id==='treino'||sec.id==='paradas') lab=String(i+1);
      else {const b=u.querySelector('header b'); lab=b?b.textContent.replace(/^P\d\s*·\s*/,'').trim():String(i+1);}
      u.classList.add('pgitem'); u.dataset.lab=lab;
      pages.push({sec,unit:u,idx:i,n:items.length,label:lab});
    });
    // barra de subpáginas no topo da seção
    const bar=document.createElement('div'); bar.className='subnav';
    let bloco='',onde=bar;
    items.forEach(u=>{
      if(u.dataset.bloco&&u.dataset.bloco!==bloco){bloco=u.dataset.bloco;onde=document.createElement('div');onde.className='bloco';const s=document.createElement('span');s.textContent=bloco;onde.appendChild(s);bar.appendChild(onde);}
      const a=document.createElement('a'); a.href='#'+u.id; a.textContent=u.dataset.lab; const t=u.title||u.dataset.nome; if(t) a.title=t; onde.appendChild(a);
    });
    const h2=sec.querySelector(':scope > h2'); (h2||sec.firstElementChild).after(bar);
  });

  const pager=document.createElement('nav'); pager.className='pager'; pager.setAttribute('aria-label','Página anterior e próxima');
  main.appendChild(pager);
  const title=p=>p.sec.id==='paradas'?p.label+' · '+p.unit.dataset.nome:(navName[p.sec.id]||p.sec.id)+(p.unit?' · '+(p.sec.id==='treino'?'grupo '+p.label:p.label):'');

  function find(el){
    const sec=el.closest('#main > section'); if(!sec) return null;
    const unit=sec._items?sec._items.find(u=>u.contains(el)):null;
    return pages.find(p=>p.sec===sec && (p.unit===unit || (!unit && p.idx===0)));
  }
  let cur=null;
  function show(p,target){
    secs.forEach(s=>s.classList.toggle('pg-off',s!==p.sec));
    if(p.sec._items){
      p.sec._items.forEach(u=>u.classList.toggle('pg-off',u!==p.unit));
      // introdução da seção só na primeira subpágina
      [...p.sec.children].forEach(c=>{if(!c.classList.contains('pgitem') && !c.classList.contains('subnav') && c.tagName!=='H2' && !c.classList.contains('kicker')) c.classList.toggle('pg-off',p.idx!==0);});
      p.sec.querySelectorAll('.subnav a').forEach((a,i)=>a.classList.toggle('on',i===p.idx));
    }
    document.querySelectorAll('#nav a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+p.sec.id));
    const k=pages.indexOf(p), prev=pages[k-1], next=pages[k+1];
    const link=(q,cls,txt)=>q?`<a class="${cls}" href="#${(q.unit||q.sec).id}"><small>${txt}</small>${title(q)}</a>`:'<span></span>';
    pager.innerHTML=link(prev,'prev','← Anterior')+`<span class="where">${k+1} / ${pages.length}</span>`+link(next,'next','Próxima →');
    const on=nav&&nav.querySelector('a.on'); if(on) on.scrollIntoView({block:'nearest',inline:'center'});
    if(target && target!==p.sec && target!==p.unit && !(p.unit && target===p.unit.firstElementChild)) target.scrollIntoView();
    else window.scrollTo(0,0);
    cur=p;
  }
  // Endereços antigos do Reforço, que agora mora no Treino
  const antigo={reforco:'treino',r1:'t16',r2:'t33',r3:'t34',r4:'t24',r5:'t12',r6:'t6'};
  function route(){
    let id=decodeURIComponent(location.hash.slice(1)); id=antigo[id]||id;
    const el=id?document.getElementById(id):null;
    const p=(el&&find(el))||pages[0];
    if(el && el.tagName==='DETAILS') el.open=true;
    show(p,el);
  }
  window.addEventListener('hashchange',route);
  document.addEventListener('keydown',e=>{
    if(e.target.closest('input,textarea,select')||e.altKey||e.ctrlKey||e.metaKey) return;
    const k=pages.indexOf(cur);
    if(e.key==='ArrowRight'&&pages[k+1]) location.hash=(pages[k+1].unit||pages[k+1].sec).id;
    if(e.key==='ArrowLeft'&&pages[k-1]) location.hash=(pages[k-1].unit||pages[k-1].sec).id;
  });
  route();
})();
