document.addEventListener("DOMContentLoaded", () => {
  const hamburger = document.getElementById("hamburger");
  const navMenu = document.getElementById("nav-menu");
  const navLinks = document.querySelectorAll(".nav-link");
  const navbar = document.getElementById("navbar");
  const backToTop = document.getElementById("back-to-top");
  const contactForm = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");

  if (hamburger && navMenu) {
    hamburger.addEventListener("click", () => {
      hamburger.classList.toggle("open");
      navMenu.classList.toggle("open");
    });
  }

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (hamburger && navMenu) {
        hamburger.classList.remove("open");
        navMenu.classList.remove("open");
      }
    });
  });

  window.addEventListener("scroll", () => {
    if (navbar) {
      if (window.scrollY > 30) {
        navbar.style.boxShadow = "0 2px 8px rgba(20, 20, 20, 0.06)";
      } else {
        navbar.style.boxShadow = "none";
      }
    }

    if (backToTop) {
      if (window.scrollY > 350) {
        backToTop.style.display = "flex";
      } else {
        backToTop.style.display = "none";
      }
    }

    const sections = document.querySelectorAll("main section[id]");
    const scrollPosition = window.scrollY + 100;

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute("id");

      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        navLinks.forEach((link) => {
          link.classList.remove("active");
          if (link.getAttribute("href") === `#${sectionId}`) {
            link.classList.add("active");
          }
        });
      }
    });
  });

  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    });
  }

  if (contactForm) {
    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const subjectInput = document.getElementById("subject");
    const messageInput = document.getElementById("message");

    const nameError = document.getElementById("name-error");
    const emailError = document.getElementById("email-error");
    const subjectError = document.getElementById("subject-error");
    const messageError = document.getElementById("message-error");

    const validateEmail = (email) => {
      const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return re.test(String(email).toLowerCase());
    };

    const clearErrors = () => {
      if (nameError) nameError.textContent = "";
      if (emailError) emailError.textContent = "";
      if (subjectError) subjectError.textContent = "";
      if (messageError) messageError.textContent = "";
      if (formStatus) {
        formStatus.textContent = "";
        formStatus.className = "form-status";
      }
    };

    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      clearErrors();

      let isValid = true;

      if (!nameInput.value.trim()) {
        nameError.textContent = "Please enter your name.";
        isValid = false;
      } else if (nameInput.value.trim().length < 2) {
        nameError.textContent = "Name must be at least 2 characters.";
        isValid = false;
      }

      if (!emailInput.value.trim()) {
        emailError.textContent = "Please enter your email.";
        isValid = false;
      } else if (!validateEmail(emailInput.value.trim())) {
        emailError.textContent = "Please enter a valid email address.";
        isValid = false;
      }

      if (!subjectInput.value.trim()) {
        subjectError.textContent = "Please enter a subject.";
        isValid = false;
      }

      if (!messageInput.value.trim()) {
        messageError.textContent = "Please enter your message.";
        isValid = false;
      } else if (messageInput.value.trim().length < 10) {
        messageError.textContent = "Message must be at least 10 characters.";
        isValid = false;
      }

      if (isValid) {
        const submitBtn = document.getElementById("submit-btn");
        const originalContent = submitBtn.innerHTML;

        submitBtn.disabled = true;
        submitBtn.innerHTML = "<span>Sending...</span>";

        setTimeout(() => {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalContent;

          formStatus.textContent = "Message received. Thank you for reaching out!";
          formStatus.className = "form-status success";

          contactForm.reset();

          setTimeout(() => {
            if (formStatus) {
              formStatus.textContent = "";
              formStatus.className = "form-status";
            }
          }, 5000);
        }, 600);
      }
    });
  }
});