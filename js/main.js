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
