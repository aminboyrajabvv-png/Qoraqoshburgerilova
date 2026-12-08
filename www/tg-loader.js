/* Telegram Mini App sifatida ochilganda (URL'da tgWebApp bo‘ladi) Telegram skriptini yuklaydi. APK ichida yuklanmaydi. */
(function () {
  try { if (/tgWebApp/.test(location.hash + location.search)) document.write('<script src="https://telegram.org/js/telegram-web-app.js"><\/script>'); } catch (e) {}
})();
