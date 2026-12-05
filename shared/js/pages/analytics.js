// shared/js/analytics.js
console.log('🔍 Metrika counter:', __METRICA_NUMBER__);
console.log('🏢 Company:', __COMPANY_NAME__);
console.log('🌐 Site URL:', __CANONICAL_URL__);

// Или весь конфиг целиком
console.log('📊 Full site config:', __SITE_CONFIG__);

function goalCallback () {
    console.log('запрос в Метрику успешно отправлен');
}

document.addEventListener('copy', (evt)=> {
    ym(
      __METRICA_NUMBER__,
      "reachGoal",
      "copied",
      { 
        path: evt.target.baseURI, 
        el: evt.target.innerText 
      },
      goalCallback
    );
});