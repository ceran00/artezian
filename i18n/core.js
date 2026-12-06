// ARTezian dil altyapısı. index.html ve map.html paylaşır.
// Dil paketleri i18n/<kod>.js dosyalarında (arayüz metinleri, akım/tema adları ve açıklamaları, sanatçı adı farkları).
// Şehir adları tek tabloda: i18n/cities.js. Veri (data.js) Türkçe kalır; paketler üstüne yazar.
(function(){
  var LS='artezian:v1:';
  var LANGS=[
    {c:'tr',n:'Türkçe',s:'TR'},{c:'en',n:'English',s:'EN'},{c:'fr',n:'Français',s:'FR'},{c:'it',n:'Italiano',s:'IT'},
    {c:'de',n:'Deutsch',s:'DE'},{c:'es',n:'Español',s:'ES'},{c:'nl',n:'Nederlands',s:'NL'},{c:'pt',n:'Português',s:'PT'},
    {c:'ru',n:'Русский',s:'RU'},{c:'ar',n:'العربية',s:'AR',rtl:true},{c:'el',n:'Ελληνικά',s:'EL'}
  ];
  var codes=LANGS.map(function(l){return l.c});
  var info=function(c){return LANGS.filter(function(l){return l.c===c})[0]||LANGS[1]};
  function detect(){
    try{var q=new URLSearchParams(location.search).get('lang'); if(codes.indexOf(q)>=0){try{localStorage.setItem(LS+'lang',q)}catch(e){} return q}}catch(e){}
    try{var s=localStorage.getItem(LS+'lang'); if(codes.indexOf(s)>=0) return s}catch(e){}
    var nl=(navigator.languages&&navigator.languages.length)?navigator.languages:[navigator.language||'en'];
    for(var i=0;i<nl.length;i++){var c=String(nl[i]).toLowerCase().split('-')[0]; if(codes.indexOf(c)>=0) return c}
    return 'en';
  }
  window.LANGS=LANGS; window.langInfo=info; window.I18N=window.I18N||{}; window.LANG=detect();
  function setDoc(){var i=info(window.LANG); document.documentElement.lang=window.LANG; document.documentElement.dir=i.rtl?'rtl':'ltr'}
  setDoc();

  // metin: tx('anahtar', {n:3}) -> paketteki ui.anahtar, {n} yerine değer
  window.tx=function(k,v){var P=window.I18N[window.LANG], s=P&&P.ui&&P.ui[k]; if(s==null) s=k;
    return v?s.replace(/\{(\w+)\}/g,function(_,n){return v[n]!=null?v[n]:''}):s};

  // şehir adı: veri kimlikleri Türkçe; görünen ad tablodan. Boş sütun -> İngilizce -> Türkçe.
  var COLS=['tr','en','fr','it','de','es','nl','pt','ru','ar','el'], cmap=null, cmapLang=null;
  window.cityName=function(c){
    if(window.LANG==='tr') return c;
    if(cmapLang!==window.LANG){cmap={}; var ci=COLS.indexOf(window.LANG);
      (window.CITIES_RAW||'').trim().split('\n').forEach(function(l){var f=l.split('|'); cmap[f[0]]=f[ci]||f[1]||f[0]}); cmapLang=window.LANG}
    return cmap[c]||c};

  window.loadLang=function(c){return new Promise(function(res,rej){
    if(window.I18N[c]) return res();
    var s=document.createElement('script'); s.src='i18n/'+c+'.js'; s.onload=function(){window.I18N[c]?res():rej(new Error('pack'))}; s.onerror=rej; document.head.appendChild(s)})};
  window.switchLang=function(c){return window.loadLang(c).then(function(){
    window.LANG=c; try{localStorage.setItem(LS+'lang',c)}catch(e){} setDoc()})};

  // dil düğmesi + açılır liste (aynı düğmeden değişir). onChange: sayfa kendi metnini yeniler.
  window.initLangMenu=function(btn,pop,onChange){
    pop.innerHTML=LANGS.map(function(l){return '<button class="lopt" data-l="'+l.c+'" lang="'+l.c+'">'+l.n+'<span>'+l.s+'</span></button>'}).join('');
    function mark(){btn.querySelector('.lc').textContent=info(window.LANG).s;
      Array.prototype.forEach.call(pop.querySelectorAll('.lopt'),function(b){b.classList.toggle('on',b.dataset.l===window.LANG)})}
    btn.addEventListener('click',function(e){e.stopPropagation(); pop.classList.toggle('open')});
    document.addEventListener('click',function(e){if(!e.target.closest('#lpop,#langBtn')) pop.classList.remove('open')});
    pop.addEventListener('click',function(e){var b=e.target.closest('.lopt'); if(!b) return; pop.classList.remove('open');
      if(b.dataset.l===window.LANG) return;
      window.switchLang(b.dataset.l).then(function(){mark(); onChange&&onChange()}).catch(function(){})});
    mark(); return mark;
  };

  // ilk dil paketi ve şehir tablosu eşzamanlı yüklenir (sayfa betiğinden önce hazır olsun)
  document.write('<script src="i18n/'+window.LANG+'.js"><\/script><script src="i18n/cities.js"><\/script>');
})();
