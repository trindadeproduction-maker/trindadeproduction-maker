(function () {
  const url = new URL(window.location.href);
  if (url.searchParams.has("utm_source")) {
    url.searchParams.delete("utm_source");
    window.history.replaceState({}, document.title, url.pathname + url.search + url.hash);
  }
  document.getElementById("year").textContent = new Date().getFullYear();
})();
