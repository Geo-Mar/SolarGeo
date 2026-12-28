// 3 designuri: 1 = original, 2 = modern inchis, 3 = luminos (pentru soare)
const char tema_js[] PROGMEM = R"rawliteral(
(function(){
var t='1';
try{t=localStorage.getItem('tema')||'1'}catch(e){}
var auto=false;
try{auto=localStorage.getItem('tema_auto')==='1'}catch(e){}
var mq=window.matchMedia?window.matchMedia('(prefers-color-scheme: dark)'):null;
if(auto&&mq){
  t=mq.matches?'2':'3';
  var laSchimbare=function(){ location.reload(); };
  if(mq.addEventListener) mq.addEventListener('change',laSchimbare);
  else if(mq.addListener) mq.addListener(laSchimbare);
}
window.temaAuto=function(da){
  try{
    localStorage.setItem('tema_auto',da?'1':'0');
    if(!da) localStorage.setItem('tema',t);
    sessionStorage.setItem('toast_pending',da?'Tema urmează telefonul':'Tema automată oprită');
  }catch(e){}
  location.hash='aspect';
  location.reload();
};
window.temaCurenta=t;
window.alegeTema=function(n){
  try{
    localStorage.setItem('tema',n);
    localStorage.setItem('tema_auto','0');
    sessionStorage.setItem('scroll_target', 'meniu');
  }catch(e){}
  window.stop();
  window.location.replace('/?tm=' + n + '&r=' + Date.now());
};

window.arataToast = function(msg){
  var old = document.getElementById('toast_msg');
  if(old) old.remove();
  var d = document.createElement('div');
  d.id = 'toast_msg';
  d.textContent = '✅ ' + msg;
  d.style.cssText = 'position:fixed;top:18px;left:50%;transform:translateX(-50%);z-index:99999;background:linear-gradient(135deg,#10b981,#059669);color:#fff;padding:14px 22px;border-radius:16px;font-weight:800;font-size:0.98rem;box-shadow:0 8px 25px rgba(0,0,0,0.45);text-align:center;max-width:88vw;transition:opacity 0.4s ease;';
  document.body.appendChild(d);
  setTimeout(function(){ d.style.opacity = '0'; setTimeout(function(){ d.remove(); }, 400); }, 2500);
};

try{
  var msgSalvat = sessionStorage.getItem('toast_pending');
  if(msgSalvat){
    sessionStorage.removeItem('toast_pending');
    if(document.body) window.arataToast(msgSalvat);
    else document.addEventListener('DOMContentLoaded', function(){ window.arataToast(msgSalvat); });
  }
}catch(e){}

var origAlert = window.alert;
window.alert = function(msg){
  var txt = String(msg || '');
  if(txt === 'SALVAT!') txt = 'Setări Pompe Salvate!';
  if(/Salvat|SALVAT|oprit|Locație găsită/i.test(txt)){
    if(location.pathname === '/setari'){
      try{
        sessionStorage.setItem('toast_pending', txt);
        if(/Aerisire/i.test(txt)) sessionStorage.setItem('scroll_target', 'aerisire');
        else if(/Pompe/i.test(txt)) sessionStorage.setItem('scroll_target', 'irigare');
      }catch(e){}
      return;
    }
    window.arataToast(txt);
    return;
  }
  origAlert.call(window, msg);
};

var DEFAULT_LOC = 'Merenii de Jos';
var DEFAULT_LAT = 44.2314;
var DEFAULT_LON = 25.6409;

var baseCss = `
.container>a[href="/setari"]{display:none!important}
#tbar{display:flex;gap:8px;width:100%;max-width:420px;margin:12px auto 6px auto}
#tbar a{
  flex:1;display:flex;align-items:center;justify-content:center;gap:6px;
  padding:15px 6px;border-radius:16px;text-decoration:none;
  font-weight:800;font-size:0.95rem;letter-spacing:0.3px;
  color:#ffffff!important;border:1px solid rgba(255,255,255,0.18)!important;
  box-shadow:0 4px 14px rgba(0,0,0,0.28);
  transition:transform 0.15s ease,filter 0.15s ease;
}
#tbar a:active{transform:scale(0.95);filter:brightness(1.15);}
#tbar a.nav-home{background:linear-gradient(135deg,#0284c7,#0369a1)!important;}
#tbar a.nav-graf{background:linear-gradient(135deg,#10b981,#047857)!important;}
#tbar a.nav-set{background:linear-gradient(135deg,#f59e0b,#b45309)!important;}
#tstop{
  display:block;width:100%;padding:18px;border:0;border-radius:16px;
  background:linear-gradient(135deg,#ef4444,#b91c1c);color:#fff;
  font-size:1.1rem;font-weight:900;letter-spacing:0.5px;
  margin-top:12px;margin-bottom:6px;cursor:pointer;
  box-shadow:0 6px 18px rgba(220,38,38,0.4);
  transition:transform 0.15s ease;
}
#tstop:active{transform:scale(0.96);}
.btn-mod-link{
  display:flex!important;flex-direction:column!important;
  justify-content:center!important;align-items:center!important;gap:8px!important;
  cursor:pointer!important;border:1px solid rgba(148,163,184,0.35)!important;
  box-shadow:0 3px 8px rgba(0,0,0,0.12)!important;
  transition:transform 0.15s ease,box-shadow 0.15s ease!important;
}
.btn-mod-link:active{transform:scale(0.95);}
.btn-mod-link::after{
  content:'⚙️ Setări';display:inline-flex;align-items:center;justify-content:center;
  font-size:0.78rem;font-weight:700;padding:4px 11px;border-radius:20px;
  background:rgba(148,163,184,0.22);color:var(--text,#e2e8f0);letter-spacing:0.2px;
}
`;
var sb = document.createElement('style'); sb.textContent = baseCss; document.head.appendChild(sb);
if(t=='2'||t=='3'){
  var h=document.documentElement;
  h.classList.add('tm','t'+t);
  var c=`
html.tm{--bg:#0b1426;--card:#16233b;--text:#f4f7fb;--primary:#60a5fa;--cyan:#a9b8d0;--accent:#4ade80;--warning:#fbbf24;--amber:#fbbf24;--danger:#ef4444;--tile:#0e1a30;--line:#24375a}
html.t3{--bg:#eef2f7;--card:#ffffff;--text:#0f172a;--primary:#0369a1;--cyan:#334155;--accent:#15803d;--warning:#b45309;--amber:#b45309;--danger:#b91c1c;--tile:#f1f5f9;--line:#cbd5e1}
html.tm body{background:var(--bg);color:var(--text);font-family:system-ui,sans-serif}
html.tm .card{background:var(--card)!important;border:1px solid var(--line);border-radius:18px;box-shadow:none;backdrop-filter:none;padding:16px;margin-bottom:12px}
html.tm i{font-style:normal}
html.tm .header{background:none;color:var(--text);padding:4px 0;margin-bottom:8px}
html.tm .temp-circle{width:190px!important;height:190px!important;border-width:10px;background:none;margin:12px auto}
html.tm #temp{font-size:3.6rem!important;color:var(--text)!important}
html.tm .unit-deg{font-size:2.6rem!important;top:-10px;color:var(--text)!important}
html.tm .motor-unit,html.tm .pump-unit,html.tm .mode-indicator,html.tm .sub-card{background:var(--tile);border-color:var(--line);box-shadow:none}
html.tm .m-timer{color:var(--text)}
html.tm .status-line,html.tm .motor-unit{height:auto;min-height:110px}
html.tm .motor-unit>div:last-child{font-size:.85rem!important;margin-top:4px}
html.tm .m-big[data-st]::after{content:attr(data-st);display:block;font-size:.7rem}
html.tm select,html.tm input{background:var(--tile);color:var(--text);border-color:var(--line)}
html.tm .toggle-group{background:var(--tile);border-color:var(--line)}
html.tm .btn-premium{background:var(--tile)!important;color:var(--text)!important;border:1px solid var(--line)!important;box-shadow:none}
html.tm .btn-save-p{background:#15803d!important;color:#fff!important}
html.t3 .card :is(span,div,small,i,b,h2)[style*="color"]:not(.m-big):not(#vnt_status):not(.mode-indicator):not(.m-val):not(.m-res),html.t3 label,html.t3 h2,html.t3 .section-title{color:var(--text)!important}
html.t3 .grid{stroke:#cbd5e1}
html.t3 .y-text,html.t3 .axis-text{fill:#0f172a!important;text-shadow:none}
`;
  var s=document.createElement('style');s.textContent=c;document.head.appendChild(s);
}

var pc=`
html{color-scheme:dark}
html.t3{color-scheme:light}
#temp,.m-timer,.clock,.m-val,#vnt_val{font-variant-numeric:tabular-nums}
.toggle-group label{min-height:52px;justify-content:center;border:1px solid transparent}
:is(button,a,input,select):focus-visible{outline:3px solid #38bdf8;outline-offset:2px}

html.t1 body{background:radial-gradient(circle at 50% 0,#1b2a4a 0,#0f172a 420px) fixed}
html.t1 .card{border-color:rgba(148,163,184,.18)}
html.t1 .status-line{height:auto;min-height:110px}
html.t1 label.up{color:#34d399}
html.t1 label.stop{color:#f87171}
html.t1 label.dn{color:#60a5fa}

html.t2{--bg:#0a1020;--card:#141e33;--tile:#0d1527;--line:#2b3c5e}
html.t2 .card{box-shadow:inset 0 1px 0 rgba(255,255,255,.05)}
html.t2 .motor-unit,html.t2 .mode-indicator{border-radius:14px}
html.t2 .toggle-group label.up{color:#4ade80;border-color:#1f5c3d}
html.t2 .toggle-group label.stop{color:#f87171;border-color:#6b2a33}
html.t2 .toggle-group label.dn{color:#60a5fa;border-color:#27487a}

html.t3{--bg:#e8eef4;--line:#aebccd;--tile:#f3f6fa}
html.t3 .card{border-width:2px;box-shadow:0 2px 6px rgba(15,23,42,.08)}
html.t3 .motor-unit,html.t3 .pump-unit,html.t3 .mode-indicator,html.t3 .sub-card{border:2px solid var(--line)}
html.t3 .toggle-group label.up{color:#166534!important;background:#dcfce7;border-color:#166534}
html.t3 .toggle-group label.stop{color:#991b1b!important;background:#fee2e2;border-color:#991b1b}
html.t3 .toggle-group label.dn{color:#1e40af!important;background:#dbeafe;border-color:#1e40af}
html.t3 .btn-p{background:#fff;color:#991b1b;border-color:#64748b}
html.t3 .btn-p.btn-active{background:#15803d;color:#fff!important;border-color:#14532d}
html.t3 .time-label{text-shadow:none;color:#92400e}
html.t3 small[style]{color:#475569!important}

html.tm .toggle-group input:checked+label.up{background:#15803d;color:#fff!important;box-shadow:none}
html.tm .toggle-group input:checked+label.stop{background:#c81e1e;color:#fff!important;box-shadow:none}
html.tm .toggle-group input:checked+label.dn{background:#1d4ed8;color:#fff!important;box-shadow:none}
`;
document.documentElement.classList.add('t'+t);
var sp=document.createElement('style');sp.textContent=pc;document.head.appendChild(sp);
var mt=document.createElement('meta');mt.name='theme-color';
mt.content=t=='3'?'#e8eef4':t=='2'?'#0a1020':'#0f172a';
document.head.appendChild(mt);

var chAuto=document.getElementById('tema_auto');
if(chAuto){
  chAuto.checked=auto;
  if(auto) document.getElementById('tema_auto_txt').textContent='Automat, după telefon (acum: '+(t=='2'?'închis':'luminos')+')';
}

var bTema=document.getElementById("tema"+t);
if(bTema) bTema.insertAdjacentText("beforeend"," ✔");

window.schimbaLocatia = function(){
  var locNou = prompt("Introdu numele localității (ex: Merenii de Jos, Videle, București):", localStorage.getItem('m_loc') || DEFAULT_LOC);
  if(!locNou || !locNou.trim()) return;
  locNou = locNou.trim();

  var geoUrl = 'https://' + 'geocoding-api.' + 'open-meteo.com' + '/v1/' + 'search?name=' + encodeURIComponent(locNou) + '&count=1&language=ro&format=json';
  fetch(geoUrl)
  .then(function(r){ return r.json(); })
  .then(function(data){
    if(data && data.results && data.results.length > 0){
      var res = data.results[0];
      localStorage.setItem('m_loc', res.name);
      localStorage.setItem('m_lat', res.latitude);
      localStorage.setItem('m_lon', res.longitude);
      try{ sessionStorage.setItem('toast_pending', "Locație găsită: " + res.name + (res.admin1 ? " (" + res.admin1 + ")" : "")); }catch(e){}
      location.reload();
    } else {
      origAlert.call(window, "Nu am găsit localitatea '" + locNou + "'. Încearcă să scrii fără diacritice sau numele comunei.");
    }
  })
  .catch(function(){
    origAlert.call(window, "Eroare la căutarea localității. Verifică conexiunea la internet.");
  });
};

function descriereVreme(cod){
  if(cod === 0) return '☀️ Senin';
  if(cod === 1) return '🌤️ Mai mult senin';
  if(cod === 2) return '⛅ Parțial noros';
  if(cod === 3) return '☁️ Înnorat';
  if(cod === 45 || cod === 48) return '🌫️ Ceață';
  if(cod >= 51 && cod <= 57) return '🌦️ Burniță';
  if(cod >= 61 && cod <= 67) return '🌧️ Ploaie';
  if(cod >= 71 && cod <= 77) return '❄️ Ninsoare';
  if(cod >= 80 && cod <= 82) return '🌧️ Averse de ploaie';
  if(cod >= 85 && cod <= 86) return '🌨️ Averse de ninsoare';
  if(cod >= 95) return '⛈️ Furtună';
  return '🌡️ Vreme variabilă';
}
function pornestePagina(){
  if(location.pathname=='/setari'){
    var containerSetari = document.querySelector('.container');
    var headerBox = containerSetari ? containerSetari.querySelector('.header-box') : null;
    var titluri = document.querySelectorAll('.section-title');
    var hash = location.hash;

    titluri.forEach(function(tit){
      var txt = tit.textContent.toUpperCase();
      var card = tit.closest('.card');
      if(!card) return;

      if(txt.indexOf('ASPECT') !== -1 && headerBox && headerBox.nextSibling){
        containerSetari.insertBefore(card, headerBox.nextSibling);
      }

      if((hash=='#aspect' && txt.indexOf('ASPECT')!==-1) ||
         (hash=='#aerisire' && txt.indexOf('AERISIRE')!==-1) ||
         (hash=='#irigare' && txt.indexOf('POMPE')!==-1)){
        setTimeout(function(){
          card.scrollIntoView({behavior:'smooth', block:'center'});
          card.style.transition = 'box-shadow 0.4s ease, border-color 0.4s ease';
          card.style.borderColor = '#fbbf24';
          card.style.boxShadow = '0 0 20px rgba(251, 191, 36, 0.4)';
        }, 150);
      }
    });
    return;
  }

  if(location.pathname!='/')return;

  var LOC = localStorage.getItem('m_loc') || DEFAULT_LOC;
  var baseLat = parseFloat(localStorage.getItem('m_lat')) || DEFAULT_LAT;
  var baseLon = parseFloat(localStorage.getItem('m_lon')) || DEFAULT_LON;

  var box=document.querySelector('.container'),v=document.getElementById('vnt_card'),m=document.getElementById('mode_text');
  if(!box)return;

  var modBoxes = box.querySelectorAll('.mode-indicator');
  if(modBoxes.length >= 1){
    modBoxes[0].classList.add('btn-mod-link');
    modBoxes[0].title = 'Apasă pentru setări Aerisire';
    modBoxes[0].onclick = function(){ window.location.href = '/setari#aerisire'; };
  }
  if(modBoxes.length >= 2){
    modBoxes[1].classList.add('btn-mod-link');
    modBoxes[1].title = 'Apasă pentru setări Irigare';
    modBoxes[1].onclick = function(){ window.location.href = '/setari#irigare'; };
  }

  box.querySelectorAll('div, span, p, b, h2, h3').forEach(function(el){
    if(el.children.length === 0 && el.textContent.indexOf('Alexandria') !== -1){
      el.textContent = el.textContent.replace('Alexandria', LOC);
    }
  });

  var tempEl = document.getElementById('temp');
  var tempCard = tempEl ? tempEl.closest('.card') : box.querySelector('.card');
  if(tempCard){
    var minMaxBox = document.createElement('div');
    minMaxBox.id = 'solar_minmax';
    minMaxBox.style.cssText = 'margin-top:8px;font-size:0.88rem;font-weight:800;cursor:pointer;text-align:center;';
    minMaxBox.title = 'Apasă pentru graficul complet';
    minMaxBox.onclick = function(){ window.location.href = '/grafic'; };
    tempCard.appendChild(minMaxBox);

    function actualizeazaMinMaxSolar(){
      fetch('/citeste-log')
      .then(function(r){ return r.text(); })
      .then(function(txt){
        var lines = txt.trim().split('\n').filter(function(l){ return l.indexOf(',') !== -1; });
        if(lines.length < 1) return;
        var minObj = null, maxObj = null;
        lines.forEach(function(l){
          var p = l.split(',');
          var ora = p[0].trim();
          var val = parseFloat(p[1].trim());
          if(!isNaN(val)){
            if(!minObj || val < minObj.val) minObj = { val: val, ora: ora };
            if(!maxObj || val > maxObj.val) maxObj = { val: val, ora: ora };
          }
        });
        if(minObj && maxObj){
          var colTxt = (t=='3') ? '#000000' : '#ffffff';
          var colMin = (t=='3') ? '#0369a1' : '#38bdf8';
          var colMax = (t=='3') ? '#dc2626' : '#fb923c';
          minMaxBox.innerHTML =
            '<span style="color:'+colTxt+' !important;">🌡️ Log Solar: </span>'
            + '<span style="color:'+colMin+' !important;">Min '+minObj.val.toFixed(1)+'°</span>'
            + '<span style="color:'+colTxt+' !important;font-size:0.78rem;"> ('+minObj.ora+')</span>'
            + '<span style="color:'+colTxt+' !important;"> · </span>'
            + '<span style="color:'+colMax+' !important;">Max '+maxObj.val.toFixed(1)+'°</span>'
            + '<span style="color:'+colTxt+' !important;font-size:0.78rem;"> ('+maxObj.ora+')</span>';
        }
      })
      .catch(function(){});
    }
    actualizeazaMinMaxSolar();
    setInterval(actualizeazaMinMaxSolar, 300000);
  }
  function meteo(el){
    var unghi = Math.random() * 2 * Math.PI;
    var raza = 0.005;
    var lat = (baseLat + raza * Math.cos(unghi)).toFixed(4);
    var lon = (baseLon + raza * Math.sin(unghi)).toFixed(4);

    var proto = 'https://';
    var dom = 'api.' + 'open-meteo.com';
    var cale = '/v1/' + 'forecast';
    var query = '?latitude=' + lat
              + '&longitude=' + lon
              + '&current=temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m,wind_gusts_10m,shortwave_radiation'
              + '&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max'
              + '&timezone=auto&forecast_days=2'
              + '&_t=' + Date.now();

    fetch(proto + dom + cale + query, { cache: 'no-store' })
    .then(function(r){ if(!r.ok) throw 'HTTP '+r.status; return r.json(); })
    .then(function(d){
      var a=d.current, z=d.daily;
      var tempExt = a.temperature_2m;
      var tempRes = a.apparent_temperature;
      var stare = descriereVreme(a.weather_code);
      var radiatie = Math.round(a.shortwave_radiation || 0);

      var colTemp = (t=='3')
        ? (tempExt < 10 ? '#0369a1' : (tempExt > 25 ? '#dc2626' : '#15803d'))
        : (tempExt < 10 ? '#38bdf8' : (tempExt > 25 ? '#fb923c' : '#4ade80'));
      var colRes = (t=='3') ? '#b45309' : '#fbbf24';
      var colText = (t=='3') ? '#000000' : '#ffffff';

      el.innerHTML =
        '<div style="text-align:center;padding:2px 6px;">'
          + '<div style="font-size:1rem;font-weight:800;color:'+colText+' !important;margin-top:4px;">'+stare+'</div>'
          + '<div style="margin:6px 0 4px 0;line-height:1.1;">'
            + '<span class="m-val" style="font-size:2.5rem;font-weight:900;color:'+colTemp+' !important;">'+tempExt+'</span>'
            + '<span class="m-val" style="font-size:1.3rem;font-weight:800;color:'+colTemp+' !important;margin-left:2px;">°C</span>'
          + '</div>'
          + '<div style="font-size:0.95rem;font-weight:700;color:'+colText+' !important;margin-bottom:10px;">'
            + 'Resimțită: <span class="m-res" style="font-size:1.1rem;font-weight:900;color:'+colRes+' !important;">'+tempRes+'°C</span>'
          + '</div>'
          + '<div style="font-size:0.88rem;font-weight:700;color:'+colText+' !important;line-height:1.65;text-align:center;">'
            + '💨 Vânt: '+a.wind_speed_10m+' km/h (rafale '+a.wind_gusts_10m+' km/h)<br>'
            + '💧 Umiditate: '+a.relative_humidity_2m+'% &nbsp;·&nbsp; ☀️ Soare: '+radiatie+' W/m²<br>'
            + '🌧️ Șanse ploaie azi: '+z.precipitation_probability_max[0]+'%<br>'
            + '🌡️ Azi: Min '+z.temperature_2m_min[0]+'° &nbsp;·&nbsp; Max '+z.temperature_2m_max[0]+'°<br>'
            + '📅 Mâine: Min '+z.temperature_2m_min[1]+'° &nbsp;·&nbsp; Max '+z.temperature_2m_max[1]+'°'
          + '</div>'
        + '</div>';
    })
    .catch(function(err){ el.innerHTML='<b style="color:#ef4444">Meteo indisponibil ('+err+')</b>'; });
  }

  if(t=='2'||t=='3'){
    if(v&&m)box.insertBefore(v,m.closest('.card'));
  }

  var w=document.createElement('div');w.className='card';w.style.textAlign='center';
  var colPrefix = (t=='1') ? '#22d3ee' : (t=='3' ? '#334155' : '#a9b8d0');
  var colLoc = (t=='3') ? '#0369a1' : '#fbbf24';
  w.innerHTML =
    '<div class="tit-meteo" style="cursor:pointer;display:flex;align-items:center;justify-content:center;" onclick="schimbaLocatia()" title="Apasă pentru a schimba locația">'
      + '<span style="font-size:0.95rem;font-weight:800;color:'+colPrefix+' !important;">Loc:</span>'
      + '<span style="font-size:1.22rem;font-weight:900;color:'+colLoc+' !important;margin-left:5px;">'+LOC+'</span>'
      + '<span style="font-size:1.05rem;margin-left:10px;">✏️</span>'
    + '</div>'
    + '<div id="meteo" style="margin-top:4px;">Se încarcă...</div>';

  if(tempCard && tempCard.nextSibling){
    box.insertBefore(w, tempCard.nextSibling);
  } else if(v){
    box.insertBefore(w, v);
  } else {
    box.appendChild(w);
  }

  meteo(w.lastChild);setInterval(function(){meteo(w.lastChild)},900000);

  var b=document.createElement('button');b.id='tstop';b.textContent='🛑 STOP URGENȚĂ';
  b.onclick=function(){fetch('/stop').then(function(r){alert(r.ok?'Totul este oprit (MANUAL).':'STOP netrimis!')}).catch(function(){alert('STOP netrimis!')})};
  box.appendChild(b);

  var n=document.createElement('div');n.id='tbar';
  n.innerHTML='<a href="/" class="nav-home">🏠 Acasă</a><a href="/grafic" class="nav-graf">📈 Grafic</a><a href="/setari#aspect" class="nav-set">⚙️ Setări</a>';
  box.appendChild(n);

  var tintaScroll = '';
  try{
    tintaScroll = sessionStorage.getItem('scroll_target') || '';
    sessionStorage.removeItem('scroll_target');
  }catch(e){}
  if(!tintaScroll && location.hash) tintaScroll = location.hash.replace('#', '');

  if(tintaScroll === 'meniu'){
    setTimeout(function(){
      window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
    }, 550);
  } else if(tintaScroll === 'aerisire' || tintaScroll === 'irigare'){
    box.querySelectorAll('.card span').forEach(function(e){
      var txt = e.textContent.toUpperCase();
      if((tintaScroll === 'aerisire' && txt.indexOf('AERISIRE') !== -1) ||
         (tintaScroll === 'irigare' && txt.indexOf('IRIGARE') !== -1)){
        var targetCard = e.closest('.card');
        if(targetCard){
          setTimeout(function(){
            targetCard.scrollIntoView({behavior:'smooth', block:'center'});
            targetCard.style.transition = 'box-shadow 0.4s ease, border-color 0.4s ease';
            targetCard.style.borderColor = '#10b981';
            targetCard.style.boxShadow = '0 0 22px rgba(16, 185, 129, 0.45)';
          }, 550);
        }
      }
    });
  }

  if(t!='2'&&t!='3')return;

  var cul=t=='3'?['#b45309','#0e7490','#15803d','#1d4ed8','#7e22ce']:['#fbbf24','#22d3ee','#4ade80','#60a5fa','#c084fc'];
  box.querySelectorAll('.card span').forEach(function(e){
    if(e.querySelector('span') || e.closest('.tit-meteo') || e.closest('#solar_minmax'))return;
    var x=e.textContent,i=/TEMPERATUR/.test(x)?0:/MONITORIZARE/.test(x)?1:/AERISIRE/.test(x)?2:/IRIGARE/.test(x)?3:-1;
    if(i>=0)e.style.setProperty('color',cul[i],'important');
  });

  setInterval(function(){
    ['m1_s','m2_s'].forEach(function(id){
      var e=document.getElementById(id);
      if(!e)return;
      var x=e.textContent,mers=e.classList.contains('blink');
      var w=x=='▲'?(mers?'Se deschide':'Deschis'):x=='▼'?(mers?'Se închide':'Închis'):x=='■'?'Oprit':'Pauză';
      e.setAttribute('data-st',w);
    });
  },500);
}

if(document.readyState==='loading'){
  document.addEventListener('DOMContentLoaded',pornestePagina);
}else{
  pornestePagina();
}
})();
)rawliteral";
