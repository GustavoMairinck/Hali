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
      s+='<rect x="0" y="0" width="'+cx+'" height="'+H+'" fill="rgba(95,211,141,.10)"/><rect x="'+cx+'" y="0" width="'+cx+'" height="'+H+'" fill="rgba(255,107,107,.10)"/>';
      s+='<text x="12" y="20" fill="#5fd38d" font-size="13">estável</text><text x="'+(W-12)+'" y="20" fill="#ff6b6b" font-size="13" text-anchor="end">instável</text>';
    } else {
      s+='<rect x="0" y="0" width="'+cx+'" height="'+H+'" fill="rgba(95,211,141,.05)"/>';
    }
    s+='<line x1="0" y1="'+cy+'" x2="'+W+'" y2="'+cy+'" stroke="#666"/><line x1="'+cx+'" y1="0" x2="'+cx+'" y2="'+H+'" stroke="#f5c518" stroke-width="2"/>';
    s+='<text x="'+(W-6)+'" y="'+(cy-6)+'" fill="#888" font-size="12" text-anchor="end">Re</text><text x="'+(cx+6)+'" y="14" fill="#888" font-size="12">jω</text>';
    Z.forEach(function(v){var far=Math.abs(v[0])>mx, o=v; if(far){v=[Math.sign(v[0])*mx*0.95,v[1]];}
      s+='<circle cx="'+X(v[0])+'" cy="'+Y(v[1])+'" r="8" fill="none" stroke="#5aa9ff" stroke-width="3"/><text x="'+X(v[0])+'" y="'+(Y(v[1])+24)+'" fill="#5aa9ff" font-size="12" text-anchor="middle" paint-order="stroke" stroke="#161616" stroke-width="4">'+(far?lab(o)+' (longe)':lab(v))+'</text>';});
    P.forEach(function(v){var x=X(v[0]),y=Y(v[1]),d=7;s+='<path d="M'+(x-d)+' '+(y-d)+'L'+(x+d)+' '+(y+d)+'M'+(x+d)+' '+(y-d)+'L'+(x-d)+' '+(y+d)+'" stroke="#ff6b6b" stroke-width="3" stroke-linecap="round"/><text x="'+(x+(v[0]<0?-10:10))+'" y="'+(y-8)+'" text-anchor="'+(v[0]<0?'end':'start')+'" fill="#ff6b6b" font-size="12" paint-order="stroke" stroke="#161616" stroke-width="4">'+lab(v)+'</text>';});
    s+='</svg>';
    el.innerHTML='<figure style="margin:0">'+s+(el.dataset.cap?'<figcaption>'+el.dataset.cap+'</figcaption>':'')+'</figure>';
  });
  function lab(v){var re=fmt(v[0]),im=Math.abs(v[1])<1e-9?'':(v[1]>0?'+':'−')+fmt(Math.abs(v[1]))+'j';return (re==='0'&&im?'':re)+im;}
  function fmt(x){var r=Math.round(x*100)/100;return String(r).replace('-','−').replace('.',',');}

  // Fórmulas
  if(window.renderMathInElement){
    renderMathInElement(document.body,{
      delimiters:[{left:'$$',right:'$$',display:true},{left:'$',right:'$',display:false}],
      macros:{'\\pr':'\\textcolor{##ff6b6b}{#1}','\\zb':'\\textcolor{##5aa9ff}{#1}'},
      throwOnError:false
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
  var cols=['#f5c518','#ff6b6b','#5fd38d','#5aa9ff'];
  function f(x,d){return x.toFixed(d).replace('.',',');}
  document.querySelectorAll('.curva').forEach(function(el){
    var Z=el.dataset.z.split(',').map(Number),w=+el.dataset.wn,T=+el.dataset.t,L=(el.dataset.l||'').split(',').filter(Boolean),marks=el.dataset.marks;
    var W=520,H=marks?300:260,l=44,r=14,t=16,b=34,ymax=marks?1.4:2.1;
    function X(x){return l+x/T*(W-l-r);} function Y(y){return t+(ymax-y)/ymax*(H-t-b);}
    var s='<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="resposta ao degrau">';
    s+='<line x1="'+l+'" y1="'+Y(0)+'" x2="'+(W-r)+'" y2="'+Y(0)+'" stroke="#666"/><line x1="'+l+'" y1="'+t+'" x2="'+l+'" y2="'+Y(0)+'" stroke="#666"/>';
    s+='<line x1="'+l+'" y1="'+Y(1)+'" x2="'+(W-r)+'" y2="'+Y(1)+'" stroke="#555" stroke-dasharray="4 4"/><text x="'+(l-6)+'" y="'+(Y(1)+4)+'" fill="#888" font-size="12" text-anchor="end">1</text>';
    s+='<text x="'+(W-r)+'" y="'+(H-8)+'" fill="#888" font-size="12" text-anchor="end">t (s)</text><text x="'+(l-6)+'" y="'+(Y(0)+4)+'" fill="#888" font-size="12" text-anchor="end">0</text>';
    if(marks){var zz=Z[0],rr=Math.sqrt(1-zz*zz),tp=Math.PI/(w*rr),ts=4/(zz*w),cm=c(zz,w,tp);
      var tr1=0,tr9=0;for(var u=0;u<T;u+=T/4000){var v=c(zz,w,u);if(!tr1&&v>=0.1)tr1=u;if(!tr9&&v>=0.9){tr9=u;break;}}
      s+='<rect x="'+l+'" y="'+Y(1.02)+'" width="'+(W-l-r)+'" height="'+(Y(0.98)-Y(1.02))+'" fill="rgba(95,211,141,.15)"/>';
      s+='<line x1="'+X(tp)+'" y1="'+Y(cm)+'" x2="'+X(tp)+'" y2="'+Y(0)+'" stroke="#ff6b6b" stroke-dasharray="3 3"/><text x="'+X(tp)+'" y="'+(Y(0)+16)+'" fill="#ff6b6b" font-size="12" text-anchor="middle">Tp='+f(tp,3)+'</text>';
      s+='<text x="'+(X(tp)+6)+'" y="'+(Y(cm)-4)+'" fill="#ff6b6b" font-size="12">pico '+f(cm,3)+' (%UP='+f((cm-1)*100,1)+'%)</text>';
      s+='<line x1="'+X(ts)+'" y1="'+Y(1.1)+'" x2="'+X(ts)+'" y2="'+Y(0)+'" stroke="#5fd38d" stroke-dasharray="3 3"/><text x="'+X(ts)+'" y="'+(Y(0)+16)+'" fill="#5fd38d" font-size="12" text-anchor="middle">Ts='+f(ts,2)+'</text>';
      s+='<line x1="'+X(tr1)+'" y1="'+Y(0.1)+'" x2="'+X(tr9)+'" y2="'+Y(0.1)+'" stroke="#5aa9ff"/><line x1="'+X(tr9)+'" y1="'+Y(0.9)+'" x2="'+X(tr9)+'" y2="'+Y(0.1)+'" stroke="#5aa9ff" stroke-dasharray="3 3"/><text x="'+(X(tr9)+4)+'" y="'+(Y(0.3))+'" fill="#5aa9ff" font-size="12">Tr='+f(tr9-tr1,3)+'</text>';
      s+='<text x="'+(W-r)+'" y="'+(Y(1.02)-4)+'" fill="#5fd38d" font-size="11" text-anchor="end">faixa ±2%</text>';
    }
    Z.forEach(function(z,i){var d='';for(var k=0;k<=300;k++){var u=k/300*T,v=c(z,w,u);d+=(k?'L':'M')+X(u).toFixed(1)+' '+Y(v).toFixed(1);}
      var col=marks?'#f5c518':cols[i%4];s+='<path d="'+d+'" fill="none" stroke="'+col+'" stroke-width="2.5"/>';
    });
    s+='</svg>';
    if(L.length){s+='<div class="cleg">'+L.map(function(x,i){return '<span style="color:'+cols[i%4]+'">━ '+x+'</span>';}).join('')+'</div>';}
    el.innerHTML=s;
  });
})();
