/* Выключатель: страница «Прозрачность» ставит gr-noga=1, тогда Google Analytics на этом устройстве не загружается вовсе, а её метки _ga стираются. */
/* 26.12: Яндекс Метрика снята по слову автора, статистика сайта теперь в Google Analytics (GA4).
   ym(...,'reachGoal',цель) оставлен как обёртка: старые вызовы целей уходят событиями в GA. На тестовом сайте GA не грузится. */
(function(){var ID='G-XMKFK0GZH5';
window.dataLayer=window.dataLayer||[];window.gtag=window.gtag||function(){dataLayer.push(arguments);};
window.ym=function(c,act,goal,p){if(act==='reachGoal'&&goal){try{gtag('event',String(goal),p||{});}catch(e){}}};
var off=false;try{off=localStorage.getItem('gr-noga')==='1';}catch(e){}
if(off){try{document.cookie.split(';').forEach(function(c){var n=c.split('=')[0].trim();if(/^_ga/.test(n))['','.'+location.hostname].forEach(function(d){document.cookie=n+'=;path=/;max-age=0'+(d?';domain='+d:'');});});}catch(e){}window['ga-disable-'+ID]=true;return;}
if(!ID||(/gosrasstrel-test/.test(location.hostname)&&!/[?&]ga=1/.test(location.search)))return;
var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+ID;document.head.appendChild(s);
gtag('js',new Date());gtag('config',ID);})();
