// Small bits of interactivity for the portfolio.
// Kept simple on purpose — no frameworks needed for this.

document.addEventListener("DOMContentLoaded", function () {
  // Set the current year in the footer automatically
  var yearSpan = document.getElementById("year");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // Mobile nav toggle
  var navToggle = document.getElementById("navToggle");
  var navLinks = document.getElementById("navLinks");

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", function () {
      var isOpen = navLinks.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", isOpen);
    });

    // Close the menu after clicking a link (mobile)
    navLinks.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navLinks.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Contact form submission with Formspree
  var contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();

      var formStatus = document.getElementById("formStatus");
      var submitBtn = contactForm.querySelector('button[type="submit"]');
      var originalBtnText = submitBtn.textContent;

      // Show sending status
      formStatus.textContent = "Sending...";
      formStatus.className = "form-status";
      submitBtn.disabled = true;
      submitBtn.textContent = "Sending...";

      var formData = new FormData(contactForm);
      var formAction = contactForm.action;

      fetch(formAction, {
        method: "POST",
        body: formData,
        headers: {
          "Accept": "application/json"
        }
      })
        .then(function (response) {
          if (response.ok) {
            return response.json();
          }
          throw new Error("Form submission failed");
        })
        .then(function (data) {
          // On success, replace form with confirmation message
          contactForm.innerHTML = "<p class='form-status success'>Thanks! I'll get back to you soon.</p>";
        })
        .catch(function (error) {
          // On failure, show error message and re-enable form
          formStatus.textContent = "Something went wrong. Please try again.";
          formStatus.className = "form-status error";
          submitBtn.disabled = false;
          submitBtn.textContent = originalBtnText;
        });
    });
  }

  // Scroll spy - highlight active nav link on scroll
  var sections = document.querySelectorAll("section[id]");
  var navLinksList = document.querySelectorAll(".nav-links a");

  function highlightNavLink() {
    var scrollPosition = window.scrollY + 100;

    sections.forEach(function (section) {
      var sectionTop = section.offsetTop;
      var sectionHeight = section.offsetHeight;
      var sectionId = section.getAttribute("id");

      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        navLinksList.forEach(function (link) {
          link.classList.remove("active");
          if (link.getAttribute("href") === "#" + sectionId) {
            link.classList.add("active");
          }
        });
      }
    });
  }

  window.addEventListener("scroll", highlightNavLink);
  highlightNavLink(); // Initial call
});
