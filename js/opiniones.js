/* Opiniones de clientes: rellena cada elemento con data-opiniones="producto,producto".
   Lee solo lo autorizado (función opiniones_publicas). Si no hay ninguna, el bloque sigue oculto.
   data-estilo="bk": usa las tarjetas de la página del libro (figure.bk-rev) sin título propio. */
(function(){
  var API='https://chwbvfyyorfjyttbwtad.supabase.co/rest/v1/rpc/opiniones_publicas';
  var KEY='sb_publishable_pG-IU-4E8rppZlhSt5I7bA_soRU3wOq';
  var NOTA='Все отзывы – от реальных учеников и читателей. Публикуются с их согласия после проверки на спам и личные данные, без изменений, кроме сокращений.';
  function esc(t){return String(t).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
  function estrellas(n){var s='';for(var i=1;i<=5;i++){s+='<span style="color:'+(i<=n?'#BF653F':'#D8D2CB')+'">★</span>';}return s;}
  function texto(o){return o.cambio||o.antes||o.recomendaria;}
  var css='.op-wrap{border-top:1px solid var(--line,#D8D2CB);padding-top:4rem;margin:0 auto 6rem;max-width:1100px}'+
    '.op-eye{display:block;text-align:center;font-size:.75rem;letter-spacing:.08em;text-transform:uppercase;color:var(--color-terracotta,#BF653F);font-weight:600;margin-bottom:1rem}'+
    '.op-h{text-align:center;font-family:var(--font-header,"Cormorant Garamond",serif);font-weight:400;font-size:1.8rem;margin:0 0 2.5rem;color:var(--color-charcoal,#2B2723)}'+
    '.op-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:2rem}'+
    '.op-card{margin:0;background:#fff;border:1px solid var(--line,#D8D2CB);border-radius:var(--radius,2px);padding:2rem}'+
    '.op-st{font-size:.9rem;letter-spacing:.15em;margin-bottom:.9rem}'+
    '.op-card blockquote{margin:0 0 1.2rem;font-family:var(--font-header,"Cormorant Garamond",serif);font-size:1.2rem;line-height:1.45;color:var(--color-charcoal,#2B2723)}'+
    '.op-card figcaption{font-size:.85rem;color:var(--muted,#7A716A)}'+
    '.op-note{text-align:center;font-size:.75rem;color:var(--muted,#8C8278);margin-top:1.6rem}';
  var els=document.querySelectorAll('[data-opiniones]');
  if(!els.length)return;
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  Array.prototype.forEach.call(els,function(el){
    var prods=el.getAttribute('data-opiniones').split(',');
    fetch(API,{method:'POST',headers:{'apikey':KEY,'Content-Type':'application/json'},body:JSON.stringify({p_productos:prods,p_limite:parseInt(el.getAttribute('data-limite')||'6',10)})})
      .then(function(r){return r.ok?r.json():[];})
      .then(function(l){
        l=(l||[]).filter(texto);
        if(!l.length)return;
        if(el.getAttribute('data-estilo')==='bk'){
          el.innerHTML=l.map(function(o){return '<figure class="bk-rev"><blockquote>«'+esc(texto(o))+'»</blockquote><figcaption>'+esc(o.firma)+'</figcaption></figure>';}).join('');
        }else{
          el.innerHTML='<div class="op-wrap"><span class="op-eye">Отзывы</span><h2 class="op-h">'+esc(el.getAttribute('data-titulo')||'Что говорят ученики')+'</h2><div class="op-grid">'+
            l.map(function(o){return '<figure class="op-card"><div class="op-st" aria-label="'+o.estrellas+' из 5">'+estrellas(o.estrellas)+'</div><blockquote>«'+esc(texto(o))+'»</blockquote><figcaption>'+esc(o.firma)+'</figcaption></figure>';}).join('')+
            '</div><p class="op-note">'+NOTA+'</p></div>';
        }
        el.hidden=false;
      }).catch(function(){});
  });
})();
