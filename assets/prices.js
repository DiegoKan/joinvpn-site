/* Цены JoinVPN на сайте. Меняются сами по дате (МСК), как в боте: services/pricing.py NEW, NEW2 и services/newyear.py.
   До 05.01.2027 23:59 — год со скидкой 30 %. С 06.01.2027 00:00 — новые цены. */
(function () {
  var OLD = {s: {1: 179, 3: 459, 6: 869, 12: 1489}, p: {1: 209, 3: 559, 6: 1039, 12: 1719}, f: {1: 229, 3: 629, 6: 1149, 12: 2059}};
  var NEW = {s: {1: 209, 3: 529, 6: 1009, 12: 1719}, p: {1: 249, 3: 649, 6: 1199, 12: 1979}, f: {1: 269, 3: 729, 6: 1329, 12: 2369}};
  var CHANGE = Date.parse("2027-01-06T00:00:00+03:00");
  var PROMO = true; /* false — убрать новогоднюю скидку с сайта раньше срока */
  var promo = PROMO && Date.now() < CHANGE;
  var T = Date.now() < CHANGE ? OLD : NEW;

  function rub(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " ₽"; }
  function price(t, m) { return promo && m === 12 ? Math.floor(T[t][12] * 70 / 100) : T[t][m]; }
  function month(t, m) { return Math.round(price(t, m) / m) + " ₽"; }
  function each(attr, fn) {
    document.querySelectorAll("[" + attr + "]").forEach(function (e) {
      var k = e.getAttribute(attr);
      fn(e, k.charAt(0), +k.slice(1));
    });
  }

  each("data-k", function (e, t, m) {
    e.textContent = rub(price(t, m));
    if (promo && m === 12) {
      var s = document.createElement("s");
      /* в карточке тарифа старая цена стоит строкой выше, иначе карточка шире экрана */
      s.style.cssText = "opacity:.55;font-weight:600" + (e.closest(".row") ? ";display:block;font-size:.75em;text-align:right" : "");
      s.textContent = rub(T[t][12]);
      e.prepend(s, " ");
    }
  });
  each("data-pm", function (e, t, m) { e.textContent = month(t, m) + " / мес"; });
  each("data-pn", function (e, t, m) { e.textContent = month(t, m); });
  each("data-sv", function (e, t, m) {
    e.textContent = "−" + (promo && m === 12 ? 30 : Math.round((1 - T[t][m] / (T[t][1] * m)) * 100)) + "%";
  });
  each("data-from", function (e, t) { e.textContent = "от " + month(t, 12); });

  if (!promo) { var b0 = document.getElementById("ny-promo"); if (b0) b0.style.display = "none"; return; }
  var text = "Новогодняя акция −30 % на год до 5 января, 23:59 МСК: год «Стандарт» — " + rub(price("s", 12)) + " вместо " + rub(OLD.s[12]) +
    ", «Плюс» — " + rub(price("p", 12)) + ", «Семья» — " + rub(price("f", 12)) + ". С 6 января цены выше: год «Стандарт» — " + rub(NEW.s[12]) + ".";
  var box = document.getElementById("ny-promo");
  if (box) { box.querySelector(".ny-t").textContent = text; box.style.display = "flex"; }
  var note = document.getElementById("ny-note");
  if (note) { note.textContent = text; note.hidden = false; }
  var foot = document.getElementById("ny-foot");
  if (foot) foot.hidden = false;
})();
