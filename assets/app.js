function copyText(id){var e=document.getElementById(id);if(!e)return;e.select&&e.select();if(navigator.clipboard)navigator.clipboard.writeText(e.value||e.innerText);else document.execCommand('copy');}
function download(url,name){var a=document.createElement('a');a.href=url;a.download=name||'download.txt';document.body.appendChild(a);a.click();a.remove();}
(function(){
  var saved=localStorage.getItem('mt-theme');if(saved==='dark')document.body.classList.add('dark');
  var btn=document.getElementById('themeBtn');
  function label(){if(btn)btn.textContent=document.body.classList.contains('dark')?'Light':'Dark';}label();
  if(btn)btn.onclick=function(){document.body.classList.toggle('dark');localStorage.setItem('mt-theme',document.body.classList.contains('dark')?'dark':'light');label();};
  // Admin-managed visibility (this browser only; see admin.html)
  try{var disabled=JSON.parse(localStorage.getItem('mt-disabled-tools')||'[]');
    document.querySelectorAll('.tool-col[data-slug]').forEach(function(c){if(disabled.indexOf(c.dataset.slug)>-1)c.style.display='none';});
    var shell=document.querySelector('[data-tool]');
    if(shell&&disabled.indexOf(shell.dataset.tool)>-1){shell.innerHTML='<h1>Tool temporarily unavailable</h1><p>This tool is switched off by the site admin. Please try another tool from the <a href="../index.html">home page</a>.</p>';}
  }catch(e){}
  // Search + category filter (home)
  var search=document.getElementById('toolSearch'),filter='All';
  function apply(){var q=search?search.value.toLowerCase():'';var any=false;
    document.querySelectorAll('.tool-col[data-cat]').forEach(function(c){
      var show=(filter==='All'||c.dataset.cat===filter)&&(!q||c.dataset.name.indexOf(q)>-1);
      if(c.style.display==='none'&&disabled&&disabled.indexOf(c.dataset.slug)>-1)show=false;
      c.style.display=show?'':'none';if(show)any=true;});
    document.querySelectorAll('.cat-section').forEach(function(s){var vis=[].some.call(s.querySelectorAll('.tool-col'),function(c){return c.style.display!=='none'});s.style.display=vis?'':'none';});
    var nr=document.getElementById('noResult');if(nr)nr.style.display=any?'none':'block';}
  if(search)search.addEventListener('input',apply);
  document.querySelectorAll('[data-filter]').forEach(function(b){b.onclick=function(){filter=b.dataset.filter;
    document.querySelectorAll('[data-filter]').forEach(function(x){x.className='btn btn-outline-primary chip';});
    b.className='btn btn-primary chip';apply();};});
  // AdSense: load only with a real Publisher ID from config.js or admin settings
  var pub=(window.SITE_CONFIG&&window.SITE_CONFIG.ADSENSE_PUBLISHER_ID)||localStorage.getItem('mt-adsense-id')||'';
  if(/^ca-pub-\d+$/.test(pub)){
    var s=document.createElement('script');s.async=true;s.crossOrigin='anonymous';
    s.src='https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client='+pub;document.head.appendChild(s);
    document.querySelectorAll('[data-ad-slot]').forEach(function(slot){
      slot.innerHTML='<ins class="adsbygoogle" style="display:block" data-ad-client="'+pub+'" data-ad-format="auto" data-full-width-responsive="true"></ins>';
      (window.adsbygoogle=window.adsbygoogle||[]).push({});});
  }
})();// Cookie consent banner (AdSense/EEA consent note: choice stored locally;
// when AdSense is enabled, pair this with Google's certified CMP / Privacy
// & messaging consent form for EEA/UK/CH traffic as Google requires.)
(function(){
  try{
    if(localStorage.getItem('mt-cookie-consent'))return;
    var p=(location.pathname.indexOf('/tools/')>-1||location.pathname.indexOf('/articles/')>-1)?'../':'';
    var bar=document.createElement('div');bar.id='cookieConsent';bar.setAttribute('role','dialog');bar.setAttribute('aria-label','Cookie consent');
    bar.innerHTML='<p>We use cookies to run this site, remember your settings and, once advertising is enabled, show ads through Google AdSense. See our <a href="'+p+'privacy.html">Privacy Policy</a> and <a href="'+p+'cookie-policy.html">Cookie Policy</a>.</p><div class="cookie-btns"><button type="button" id="cookieAccept" class="btn btn-primary btn-sm">Accept</button><button type="button" id="cookieDecline" class="btn btn-outline-secondary btn-sm">Decline</button></div>';
    document.body.appendChild(bar);
    function choose(v){localStorage.setItem('mt-cookie-consent',v);bar.remove();}
    document.getElementById('cookieAccept').onclick=function(){choose('accepted');};
    document.getElementById('cookieDecline').onclick=function(){choose('declined');};
  }catch(e){}
})();

// Adsterra banner (300x250) on tool/article pages; index.html has it inline
(function(){
  try{
    if(document.querySelector('script[src*="6018c06a0edfbe2b57ab1e3d3aebad97"]'))return;
    var footer=document.querySelector('footer');
    var wrap=document.createElement('div');
    wrap.className='adsterra-banner';
    wrap.style.cssText='text-align:center;margin:24px auto;max-width:100%;overflow:hidden';
    window.atOptions={'key':'6018c06a0edfbe2b57ab1e3d3aebad97','format':'iframe','height':250,'width':300,'params':{}};
    var sc=document.createElement('script');
    sc.type='text/javascript';sc.src='https://bauval.org/22/6018c06a0edfbe2b57ab1e3d3aebad97';
    wrap.appendChild(sc);
    if(footer&&footer.parentNode)footer.parentNode.insertBefore(wrap,footer);
    else document.body.appendChild(wrap);
  }catch(e){}
})();

// Adsterra Popunder + Social Bar (sitewide)
(function(){
  try{
    ['https://bauval.org/5/daefdc7bcfba4f8e3c0d9a0c3c8ab1ad',
     'https://bauval.org/8a/7b/9f/8a7b9f3a5c2d1e0f6b4a8c9d2e5f7a1b.js'].forEach(function(src){
      if(document.querySelector('script[src="'+src+'"]'))return;
      var sc=document.createElement('script');sc.type='text/javascript';sc.src=src;
      document.body.appendChild(sc);
    });
  }catch(e){}
})();
// Adsterra Native + 728x90 banner on tool/article pages (index.html has them inline)
(function(){
  try{
    if(document.getElementById('container-cce0a1ef1a6b9ad5e8e9e1a5a9c0b5e5'))return;
    var footer=document.querySelector('footer');
    var wrap=document.createElement('div');
    wrap.style.cssText='text-align:center;margin:24px auto;max-width:100%;overflow:hidden';
    var nat=document.createElement('div');nat.id='container-cce0a1ef1a6b9ad5e8e9e1a5a9c0b5e5';
    var nsc=document.createElement('script');nsc.async=true;
    nsc.setAttribute('data-cfasync','false');
    nsc.src='https://bauval.org/22/cce0a1ef1a6b9ad5e8e9e1a5a9c0b5e5';
    wrap.appendChild(nsc);wrap.appendChild(nat);
    var fr=document.createElement('iframe');
    fr.width='728';fr.height='90';fr.frameBorder='0';fr.scrolling='no';
    fr.style.cssText='max-width:100%;border:0;display:block;margin:24px auto';
    fr.srcdoc='<script type="text/javascript">atOptions={\'key\':\'576b3a8ee30f11e5da2cf746677d8bfa\',\'format\':\'iframe\',\'height\':90,\'width\':728,\'params\':{}};<\/script><script type="text/javascript" src="https://bauval.org/22/576b3a8ee30f11e5da2cf746677d8bfa"><\/script>';
    wrap.appendChild(fr);
    if(footer&&footer.parentNode)footer.parentNode.insertBefore(wrap,footer);
    else document.body.appendChild(wrap);
  }catch(e){}
})();
