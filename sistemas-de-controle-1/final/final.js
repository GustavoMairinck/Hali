(function(){
  // Plano s: polos (✕ vermelho) e zeros (○ azul)
  function parse(s){return (s||'').split(';').filter(Boolean).map(function(p){var a=p.split(',');return [parseFloat(a[0]),parseFloat(a[1])];});}
  document.querySelectorAll('.plano').forEach(function(el){
    var P=parse(el.dataset.p), Z=parse(el.dataset.z), all=P.concat(Z);
    var mx=2,my=2; P.forEach(function(v){mx=Math.max(mx,Math.abs(v[0])*1.3);my=Math.max(my,Math.abs(v[1])*1.3);});
    Z.forEach(function(v){my=Math.max(my,Math.abs(v[1])*1.3);});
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
