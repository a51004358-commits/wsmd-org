(function () {
  var toggle = document.querySelector(".menu-toggle");
  var nav = document.querySelector(".nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  document.querySelectorAll("[data-filter-group]").forEach(function (group) {
    var buttons = group.querySelectorAll("button[data-filter]");
    var items = document.querySelectorAll("[data-cats]");
    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var val = btn.getAttribute("data-filter");
        buttons.forEach(function (b) { b.setAttribute("aria-pressed", b === btn ? "true" : "false"); });
        items.forEach(function (item) {
          var cats = (item.getAttribute("data-cats") || "").split(/\s+/);
          item.hidden = val !== "all" && cats.indexOf(val) === -1;
        });
      });
    });
  });

  document.querySelectorAll("[data-tabs]").forEach(function (root) {
    var tabs = root.querySelectorAll("[role=tab]");
    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        var id = tab.getAttribute("aria-controls");
        tabs.forEach(function (t) { t.setAttribute("aria-selected", t === tab ? "true" : "false"); });
        root.querySelectorAll("[role=tabpanel]").forEach(function (panel) {
          panel.hidden = panel.id !== id;
        });
      });
    });
  });

  var main = document.getElementById("product-main");
  if (main) {
    document.querySelectorAll("[data-full]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        main.src = btn.getAttribute("data-full");
        document.querySelectorAll("[data-full]").forEach(function (b) {
          b.setAttribute("aria-current", b === btn ? "true" : "false");
        });
      });
    });
  }

  var form = document.getElementById("enquiry-form");
  if (form) {
    var params = new URLSearchParams(location.search);
    var product = params.get("product");
    if (product && form.message) {
      form.message.value = "你好，我想查詢／訂購：" + product;
    }
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = (form.name && form.name.value) || "";
      var email = (form.email && form.email.value) || "";
      var phone = (form.phone && form.phone.value) || "";
      var message = (form.message && form.message.value) || "";
      var body = "姓名：" + name + "\n電郵：" + email + "\n電話：" + phone + "\n\n" + message;
      var href = "mailto:A51004358@hotmail.com?subject=" +
        encodeURIComponent(product ? ("查詢／訂購：" + product) : "尹淑梅醫館查詢") +
        "&body=" + encodeURIComponent(body);
      window.location.href = href;
    });
  }
})();
