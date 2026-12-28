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
  location.reload();
};
window.temaCurenta=t;
window.alegeTema=function(n){
  try{
    localStorage.setItem('tema',n);
    localStorage.setItem('tema_auto','0');
    sessionStorage.setItem('toast_pending','Tema ' + n + ' activată!');
  }catch(e){}
  location.reload();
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

var DEFAULT_LOC = 'Merenii de Jos';
var DEFAULT_LAT = 44.2314;
var DEFAULT_LON = 25.6409;

var baseCss = `
#tbar{display:flex;gap:8px;width:100%;max-width:420px;margin:12px auto 6px auto}
#tbar button{
  flex:1;display:flex;align-items:center;justify-content:center;gap:6px;
  padding:14px 6px;border-radius:16px;cursor:pointer;
  font-weight:800;font-size:0.9rem;letter-spacing:0.3px;
  color:#ffffff!important;border:1px solid rgba(255,255,255,0.18)!important;
  box-shadow:0 4px 14px rgba(0,0,0,0.28);
  transition:transform 0.15s ease,filter 0.15s ease;
}
#tbar button:active{transform:scale(0.95);filter:brightness(1.15);}
#tbar button.tm-1{background:linear-gradient(135deg,#0284c7,#0369a1)!important;}
#tbar button.tm-2{background:linear-gradient(135deg,#1e293b,#0f172a)!important;}
#tbar button.tm-3{background:linear-gradient(135deg,#f59e0b,#b45309)!important;}
#tbar button.tm-active{outline:3px solid #10b981!important;outline-offset:2px;}
#tstop{
  display:block;width:100%;padding:18px;border:0;border-radius:16px;
  background:linear-gradient(135deg,#ef4444,#b91c1c);color:#fff;
  font-size:1.1rem;font-weight:900;letter-spacing:0.5px;
  margin-top:12px;margin-bottom:6px;cursor:pointer;
  box-shadow:0 6px 18px rgba(220,38,38,0.4);
  transition:transform 0.15s ease;
}
#tstop:active{transform:scale(0.96);}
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
html.t3 .card :is(span,div,small,i,b,h2)[style*="color"]:not(.m-big):not(#vnt_status):not(.mode-indicator):not(.m-val):not(.m-res),html.t3 label,html.t3 h2{color:var(--text)!important}
`;
  var s=document.createElement('style');s.textContent=c;document.head.appendChild(s);
}

var pc=`
html{color-scheme:dark}
html.t3{color-scheme:light}
#temp,.m-timer,.clock,.m-val,#vnt_val{font-variant-numeric:tabular-nums}
.toggle-group label{min-height:52px;justify-content:center;border:1px solid transparent}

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
html.t3 .motor-unit,html.t3 .pump-unit,html.t3 .mode-indicator{border:2px solid var(--line)}
html.t3 .toggle-group label.up{color:#166534!important;background:#dcfce7;border-color:#166534}
html.t3 .toggle-group label.stop{color:#991b1b!important;background:#fee2e2;border-color:#991b1b}
html.t3 .toggle-group label.dn{color:#1e40af!important;background:#dbeafe;border-color:#1e40af}
html.t3 .btn-p{background:#fff;color:#991b1b;border-color:#64748b}
html.t3 .btn-p.btn-active{background:#15803d;color:#fff!important;border-color:#14532d}
html.t3 small[style]{color:#475569!important}

html.tm .toggle-group input:checked+label.up{background:#15803d;color:#fff!important;box-shadow:none}
html.tm .toggle-group input:checked+label.stop{background:#c81e1e;color:#fff!important;box-shadow:none}
html.tm .toggle-group input:checked+label.dn{background:#1d4ed8;color:#fff!important;box-shadow:none}
`;
document.documentElement.classList.add('t'+t);
var sp=document.createElement('style');sp.textContent=pc;document.head.appendChild(sp);

window.schimbaLocatia = function(){
  var locNou = prompt("Introdu numele localității (ex: Merenii de Jos, Videle, București):", localStorage.getItem('m_loc') || DEFAULT_LOC);
  if(!locNou || !locNou.trim()) return;
  locNou = locNou.trim();

  var geoUrl = 'https://geocoding-api.open-meteo.com/v1/search?name=' + encodeURIComponent(locNou) + '&count=1&language=ro&format=json';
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
      alert("Nu am găsit localitatea '" + locNou + "'. Încearcă să scrii fără diacritice sau numele comunei.");
    }
  })
  .catch(function(){
    alert("Eroare la căutarea localității. Verifică conexiunea la internet.");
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
  var LOC = localStorage.getItem('m_loc') || DEFAULT_LOC;
  var baseLat = parseFloat(localStorage.getItem('m_lat')) || DEFAULT_LAT;
  var baseLon = parseFloat(localStorage.getItem('m_lon')) || DEFAULT_LON;

  var box=document.querySelector('.container'),v=document.getElementById('vnt_card'),m=document.getElementById('mode_text');
  if(!box)return;

  var locEl = document.getElementById('locatie_txt');
  if(locEl) locEl.textContent = '📍 ' + LOC;

  var tempEl = document.getElementById('temp');
  var tempCard = tempEl ? tempEl.closest('.card') : box.querySelector('.card');

  function meteo(el){
    var unghi = Math.random() * 2 * Math.PI;
    var raza = 0.005;
    var lat = (baseLat + raza * Math.cos(unghi)).toFixed(4);
    var lon = (baseLon + raza * Math.sin(unghi)).toFixed(4);

    var query = 'https://api.open-meteo.com/v1/forecast?latitude=' + lat
              + '&longitude=' + lon
              + '&current=temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m,wind_gusts_10m,shortwave_radiation'
              + '&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max'
              + '&timezone=auto&forecast_days=2&_t=' + Date.now();

    fetch(query, { cache: 'no-store' })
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
  b.onclick=function(){
    if(window.sendCloudCmd) window.sendCloudCmd({ tip: 'stop_all' });
  };
  box.appendChild(b);

  var n=document.createElement('div');n.id='tbar';
  n.innerHTML='<button type="button" onclick="alegeTema(\'1\')" class="tm-1 '+(t=='1'?'tm-active':'')+'">🎨 Tema 1</button>'
            + '<button type="button" onclick="alegeTema(\'2\')" class="tm-2 '+(t=='2'?'tm-active':'')+'">🌙 Tema 2</button>'
            + '<button type="button" onclick="alegeTema(\'3\')" class="tm-3 '+(t=='3'?'tm-active':'')+'">☀️ Tema 3</button>';
  box.appendChild(n);

  if(t!='2'&&t!='3')return;

  var cul=t=='3'?['#b45309','#0e7490','#15803d','#1d4ed8','#7e22ce']:['#fbbf24','#22d3ee','#4ade80','#60a5fa','#c084fc'];
  box.querySelectorAll('.card span').forEach(function(e){
    if(e.querySelector('span') || e.closest('.tit-meteo'))return;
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
