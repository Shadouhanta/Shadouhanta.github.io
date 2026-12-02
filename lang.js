// Two languages on one page: English and Turkish. The choice is kept in this browser only.
(function () {
  var lang = null;
  try { lang = localStorage.getItem("lang"); } catch (e) {}
  if (lang !== "en" && lang !== "tr") lang = (navigator.language || "en").toLowerCase().indexOf("tr") === 0 ? "tr" : "en";
  function show(l) {
    document.documentElement.lang = l;
    var buttons = document.querySelectorAll(".langs button");
    for (var i = 0; i < buttons.length; i++) buttons[i].className = buttons[i].getAttribute("data-set") === l ? "on" : "";
  }
  show(lang);
  document.addEventListener("click", function (e) {
    var l = e.target && e.target.getAttribute && e.target.getAttribute("data-set");
    if (!l) return;
    try { localStorage.setItem("lang", l); } catch (err) {}
    show(l);
  });
})();
