if ("serviceWorker" in navigator && location.protocol !== "file:") {
  addEventListener("load", function () {
    var base = document.querySelector('meta[name="app-base"]');
    navigator.serviceWorker.register(((base && base.content) || "./") + "sw.js").catch(function () {});
  }, { once: true });
}
