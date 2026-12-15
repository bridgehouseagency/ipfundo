// Mobile navigation toggle
(function () {
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // Current year in footer
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Contact form: the site is static, so the form opens the visitor's
  // email app with the message filled in, addressed to the organization.
  var form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.reportValidity()) return;
      var name = form.elements["name"].value.trim();
      var email = form.elements["email"].value.trim();
      var phone = form.elements["phone"].value.trim();
      var topic = form.elements["topic"].value;
      var message = form.elements["message"].value.trim();

      var subject = "[" + topic + "] Message from " + name;
      var body =
        message +
        "\n\n---\nName: " + name +
        "\nEmail: " + email +
        (phone ? "\nPhone: " + phone : "") +
        "\nTopic: " + topic;

      window.location.href =
        "mailto:ipfundo@gmail.com?subject=" +
        encodeURIComponent(subject) +
        "&body=" +
        encodeURIComponent(body);

      var status = document.getElementById("form-status");
      if (status) {
        status.textContent =
          "Your email app should now open with your message. If it does not, please write to ipfundo@gmail.com directly.";
      }
    });
  }
})();

// Gallery: filter by program and click-to-enlarge viewer
(function () {
  var grid = document.getElementById("gallery-grid");
  if (!grid) return;
  var items = Array.prototype.slice.call(grid.querySelectorAll(".gallery-item"));
  var empty = document.getElementById("gallery-empty");
  var buttons = document.querySelectorAll(".gallery-filters button");

  function visible() {
    return items.filter(function (el) { return !el.hidden; });
  }

  function applyFilter(f) {
    items.forEach(function (el) {
      el.hidden = f !== "all" && el.getAttribute("data-program") !== f;
    });
    if (empty) {
      empty.hidden = visible().length > 0;
      empty.textContent = items.length
        ? "No photos for this program yet."
        : "Photos from our projects are coming soon.";
    }
  }

  // Hide filter buttons for programs that have no photos yet
  Array.prototype.forEach.call(buttons, function (b) {
    var f = b.getAttribute("data-filter");
    if (f !== "all" && !items.some(function (el) { return el.getAttribute("data-program") === f; })) {
      b.hidden = true;
    }
  });

  Array.prototype.forEach.call(buttons, function (b) {
    b.addEventListener("click", function () {
      Array.prototype.forEach.call(buttons, function (x) {
        x.classList.toggle("active", x === b);
        x.setAttribute("aria-pressed", x === b ? "true" : "false");
      });
      applyFilter(b.getAttribute("data-filter"));
    });
  });
  applyFilter("all");

  var lb = document.getElementById("lightbox");
  var lbImg = document.getElementById("lb-img");
  var lbCap = document.getElementById("lb-cap");
  var current = 0;
  var lastFocus = null;

  function show(i) {
    var list = visible();
    if (!list.length) return;
    current = (i + list.length) % list.length;
    var img = list[current].querySelector("img");
    var cap = list[current].querySelector("figcaption");
    lbImg.src = img.src;
    lbImg.alt = img.alt;
    lbCap.textContent = cap ? cap.textContent : "";
  }
  function open(el) {
    lastFocus = el;
    show(visible().indexOf(el));
    lb.hidden = false;
    lb.querySelector(".lb-close").focus();
  }
  function close() {
    lb.hidden = true;
    if (lastFocus) lastFocus.focus();
  }

  items.forEach(function (el) {
    el.tabIndex = 0;
    el.addEventListener("click", function () { open(el); });
    el.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(el); }
    });
  });
  lb.querySelector(".lb-close").addEventListener("click", close);
  lb.querySelector(".lb-prev").addEventListener("click", function () { show(current - 1); });
  lb.querySelector(".lb-next").addEventListener("click", function () { show(current + 1); });
  lb.addEventListener("click", function (e) { if (e.target === lb) close(); });
  document.addEventListener("keydown", function (e) {
    if (lb.hidden) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") show(current - 1);
    if (e.key === "ArrowRight") show(current + 1);
  });
})();
