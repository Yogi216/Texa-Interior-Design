// -------------- Navbar Dropdown Section -------------- //
document.addEventListener("DOMContentLoaded", () => {
  const toggles = document.querySelectorAll("#dropdown-toggle");

  toggles.forEach((toggle) => {
    toggle.addEventListener("click", (e) => {
      e.preventDefault();

      // Close other open dropdowns
      document.querySelectorAll("#dropdown-parent").forEach((parent) => {
        if (parent !== toggle.parentElement) {
          parent.classList.remove("open");
        }
      });

      // Toggle current dropdown
      toggle.parentElement.classList.toggle("open");
    });
  });

  // Close dropdown when clicking outside
  document.addEventListener("click", (e) => {
    if (!e.target.closest("#dropdown-parent")) {
      document.querySelectorAll("#dropdown-parent").forEach((parent) => {
        parent.classList.remove("open");
      });
    }
  });
});

// -------------- Dropdown Toggle Section -------------- //
const dropdownParent = document.getElementById("dropdown-parent");
const dropdown = dropdownParent.querySelector(".dropdown");
const dropdownToggle = document.getElementById("dropdown-toggle");

dropdownToggle.addEventListener("click", (e) => {
  e.preventDefault();
  dropdown.classList.toggle("show");
});

// Close dropdown if clicked outside
document.addEventListener("click", (e) => {
  if (!dropdownParent.contains(e.target)) {
    dropdown.classList.remove("show");
  }
});

// -------------- Navbar Active Section -------------- //
document.addEventListener("DOMContentLoaded", () => {
  const navLinks = document.querySelectorAll("a");

  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      // Remove active from all
      navLinks.forEach((l) => l.classList.remove("active"));

      // Add active to clicked one
      e.target.classList.add("active");
    });
  });
});

// -------------- Navbar Register Button Section -------------- //
const buttons = document.querySelectorAll(".ripple-btn");

buttons.forEach((button) => {
  button.addEventListener("click", function (e) {
    e.preventDefault(); // stop instant navigation

    const circle = document.createElement("span");
    circle.classList.add("ripple");

    const rect = this.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);

    circle.style.width = circle.style.height = size + "px";
    circle.style.left = e.clientX - rect.left - size / 2 + "px";
    circle.style.top = e.clientY - rect.top - size / 2 + "px";

    this.appendChild(circle);

    // store href before timeout
    const link = this.getAttribute("href");

    setTimeout(() => {
      circle.remove();
      window.location.href = link; // navigate after ripple finishes
    }, 600); // same as ripple duration
  });
});

// -------------- Hero Text Section -------------- //
function typeEffect(element, text, speed = 100, callback) {
  let i = 0;
  function typing() {
    if (i < text.length) {
      element.textContent += text.charAt(i);
      i++;
      setTimeout(typing, speed);
    } else if (callback) {
      callback();
    }
  }
  typing();
}

const heroH1 = document.querySelector(".hero-content h1");
const heroP = document.querySelector(".hero-content p");

// First clear text
heroH1.textContent = "";
heroP.textContent = "";

typeEffect(heroH1, "Welcome to", 100, () => {
  typeEffect(heroP, "Texa Interior Design", 120);
});

// -------------- Hero Know More Button Section -------------- //
document
  .querySelectorAll(".hero-content button, .ripple-btn1")
  .forEach((btn) => {
    btn.addEventListener("click", function (e) {
      const ripple = document.createElement("span");
      ripple.classList.add("ripple");

      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);

      ripple.style.width = ripple.style.height = `${size}px`;
      ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
      ripple.style.top = `${e.clientY - rect.top - size / 2}px`;

      this.appendChild(ripple);

      setTimeout(() => {
        ripple.remove();
      }, 600);
    });
  });

// -------------- Scroll Reveal Effect for About Section -------------- //
const observerOptions = {
  threshold: 0.2,
};

const revealCallback = (entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("reveal");
      observer.unobserve(entry.target); // animate only once
    }
  });
};

const observer = new IntersectionObserver(revealCallback, observerOptions);

document
  .querySelectorAll("#about .phase-1, #about .phase-2, #about .about-heading")
  .forEach((el) => observer.observe(el));

// -------------- Scroll Reveal Effect for serivce Section -------------- //
// Smooth Scale-Up Reveal
const serviceCards = document.querySelectorAll(".service-img");

const scaleObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add("fade-in");
        }, index * 700); // stagger for nice wave effect
        observer.unobserve(entry.target); // animate only once
      }
    });
  },
  { threshold: 0.2 }
);

serviceCards.forEach((card) => scaleObserver.observe(card));

// -------------- Counting Animation for Facts Section -------------- //
// =======================
// Particals Animation
// =======================
const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");

function resizeCanvas() {
  canvas.width = canvas.offsetWidth;
  canvas.height = canvas.offsetHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

let particlesArray = [];
const numParticles = 80;

class Particle {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = 2;
    this.speedX = (Math.random() - 0.5) * 1.2;
    this.speedY = (Math.random() - 0.5) * 1.2;
  }
  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
    if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
  }
  draw() {
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
  }
}

function initParticles() {
  particlesArray = [];
  for (let i = 0; i < numParticles; i++) {
    particlesArray.push(new Particle());
  }
}

function connectParticles() {
  for (let a = 0; a < particlesArray.length; a++) {
    for (let b = a; b < particlesArray.length; b++) {
      let dx = particlesArray[a].x - particlesArray[b].x;
      let dy = particlesArray[a].y - particlesArray[b].y;
      let distance = Math.sqrt(dx * dx + dy * dy);
      if (distance < 120) {
        ctx.strokeStyle = "rgba(255,255,255,0.2)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
        ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
        ctx.stroke();
      }
    }
  }
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particlesArray.forEach((p) => {
    p.update();
    p.draw();
  });
  connectParticles();
  requestAnimationFrame(animateParticles);
}

initParticles();
animateParticles();

// =======================
// Counter Animation
// =======================
const counters = document.querySelectorAll(".counter");
let started = false;

function runCounter() {
  counters.forEach((counter) => {
    counter.innerText = "0";
    let target = +counter.getAttribute("data-target");
    let step = target / 200;

    function updateCounter() {
      let current = +counter.innerText;
      if (current < target) {
        counter.innerText = `${Math.ceil(current + step)}`;
        setTimeout(updateCounter, 20);
      } else {
        counter.innerText = target;
      }
    }
    updateCounter();
  });
}

// =======================
// Reveal Facts on Scroll
// =======================
window.addEventListener("scroll", () => {
  const section = document.querySelector("#facts");
  const sectionTop = section.getBoundingClientRect().top;
  const windowHeight = window.innerHeight;

  if (!started && sectionTop < windowHeight - 100) {
    runCounter();
    document.querySelectorAll(".fact").forEach((fact, index) => {
      setTimeout(() => fact.classList.add("show"), index * 200);
    });
    started = true;
  }
});

// -------------- Swiper for Testimonial Section -------------- //
var swiper = new Swiper(".mySwiper", {
  slidesPerView: 3,
  spaceBetween: 30,
  loop: true,
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
  autoplay: {
    delay: 2000,
    disableOnInteraction: false,
  },
  breakpoints: {
    0: { slidesPerView: 1 },
    768: { slidesPerView: 2 },
    1024: { slidesPerView: 3 },
  },
});

// -------------- Validation Process for Contact Section -------------- //

document.addEventListener("DOMContentLoaded", () => {
  // Validation
  const form = document.querySelector(".contact-form form");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    let isValid = true;

    const name = document.getElementById("name");
    if (name.value.trim().length < 4) {
      alert("Name must be at least 4 characters long.");
      name.focus();
      return;
    }

    const email = document.getElementById("email");
    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!email.value.match(emailPattern)) {
      alert("Please enter a valid email address.");
      email.focus();
      return;
    }

    const message = document.getElementById("message");
    if (message.value.trim().length < 10) {
      alert("Message must be at least 10 characters long.");
      message.focus();
      return;
    }

    alert("Form submitted successfully 🎉");
    form.reset();
  });

  // Reveal Contact Form
  const contactForm = document.querySelector(".contact-form");
  const formGroups = document.querySelectorAll(".form-group");
  const submitBtn = document.querySelector(".btn-submit");

  const contactObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          contactForm.classList.add("reveal");

          formGroups.forEach((group, i) => {
            setTimeout(() => {
              group.style.opacity = "1";
              group.style.transform = "translateY(0)";
            }, i * 250);
          });

          setTimeout(() => {
            submitBtn.classList.add("pulse");
            setTimeout(() => submitBtn.classList.remove("pulse"), 600);
          }, formGroups.length * 250 + 400);

          observer.unobserve(contactForm);
        }
      });
    },
    { threshold: 0.2 }
  );

  contactObserver.observe(contactForm);
});
