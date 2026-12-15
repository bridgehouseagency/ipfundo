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

  // Contact form: messages are delivered to ipfundo@gmail.com through
  // FormSubmit (https://formsubmit.co), a free form-to-email service.
  // If sending fails, the visitor can fall back to their own email app.
  var ORG_EMAIL = "ipfundo@gmail.com";
  var FORM_ENDPOINT = "https://formsubmit.co/ajax/" + ORG_EMAIL;

  var form = document.getElementById("contact-form");
  if (form) {
    var status = document.getElementById("form-status");
    var button = form.querySelector('button[type="submit"]');

    function setStatus(text, kind) {
      status.textContent = text;
      status.className = "form-note" + (kind ? " " + kind : "");
    }

    function mailtoLink(subject, body) {
      return "mailto:" + ORG_EMAIL + "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.reportValidity()) return;
      // Hidden field that only spam bots fill in
      if (form.elements["_honey"] && form.elements["_honey"].value) return;

      var name = form.elements["name"].value.trim();
      var email = form.elements["email"].value.trim();
      var phone = form.elements["phone"].value.trim();
      var topic = form.elements["topic"].value;
      var message = form.elements["message"].value.trim();
      var subject = "[Website] " + topic + " from " + name;

      button.disabled = true;
      button.textContent = "Sending...";
      setStatus("Sending your message...", "");

      var body = message + "\n\n---\nName: " + name + "\nEmail: " + email +
        (phone ? "\nPhone: " + phone : "") + "\nTopic: " + topic;

      function showError(text) {
        status.className = "form-note error";
        status.textContent = text + " You can also email us at " + ORG_EMAIL + " or ";
        var a = document.createElement("a");
        a.href = mailtoLink(subject, body);
        a.textContent = "open your message in your email app";
        status.appendChild(a);
        status.appendChild(document.createTextNode("."));
      }

      // The form service only accepts messages from a real website address,
      // not from a page opened as a file on a computer.
      if (location.protocol === "file:") {
        showError("The form can only send messages from the live website, not from a file opened on this computer.");
        button.disabled = false;
        button.textContent = "Send Message";
        return;
      }

      fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: name,
          email: email,
          phone: phone || "Not given",
          topic: topic,
          message: message,
          _subject: subject,
          _replyto: email,
          _template: "table",
          _captcha: "false"
        })
      })
        .then(
          function (res) {
            return res.json().then(
              function (data) { return { ok: res.ok, data: data || {} }; },
              function () { return { ok: res.ok, data: {} }; }
            );
          },
          function () { return { network: true }; }
        )
        .then(function (r) {
          var msg = String((r.data && r.data.message) || "");
          if (r.network) {
            showError("Sorry, we could not connect to the message service. Please check your internet connection and try again.");
          } else if (r.ok && String(r.data.success) === "true") {
            form.reset();
            setStatus("Thank you, " + name + ". Your message has been sent to IPFUNDO IWACU. We will reply to " + email + " as soon as we can.", "success");
          } else if (/activat/i.test(msg)) {
            // First use of the form: FormSubmit emails an activation link
            // to the organization instead of delivering this message.
            showError("This form is being set up and your message was not delivered yet. An activation email has been sent to " + ORG_EMAIL + ": click “Activate Form” in it, then send your message again.");
          } else {
            showError("Sorry, your message could not be sent right now" + (msg ? " (" + msg + ")" : "") + ".");
          }
        })
        .then(function () {
          button.disabled = false;
          button.textContent = "Send Message";
        });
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
