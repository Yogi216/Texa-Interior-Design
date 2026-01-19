document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("registerForm");
  const button = document.querySelector(".register-btn");
  const text = button.querySelector(".btn-text");
  const loader = button.querySelector(".loader");

  // Utility: add error span dynamically
  function getErrorElement(input) {
    let err = input.parentElement.querySelector(".error");
    if (!err) {
      err = document.createElement("div");
      err.className = "error";
      err.style.color = "red";
      err.style.fontSize = "13px";
      err.style.marginTop = "4px";
      input.parentElement.appendChild(err);
    }
    return err;
  }

  function showError(input, msg) {
    const err = getErrorElement(input);
    err.textContent = msg;
    input.classList.add("invalid");
  }

  function clearError(input) {
    const err = getErrorElement(input);
    err.textContent = "";
    input.classList.remove("invalid");
  }

  // Validation rules
  function validateFirstName() {
    const el = document.getElementById("firstName");
    if (el.value.trim().length < 4) {
      showError(el, "First Name must be at least 4 characters.");
      return false;
    }
    clearError(el);
    return true;
  }

  function validateLastName() {
    const el = document.getElementById("lastName");
    if (el.value.trim().length < 4) {
      showError(el, "Last Name must be at least 4 characters.");
      return false;
    }
    clearError(el);
    return true;
  }

  function validateAge() {
    const el = document.getElementById("age");
    const v = Number(el.value.trim());
    if (!v || v < 10 || v > 100) {
      showError(el, "Age must be between 10 and 100.");
      return false;
    }
    clearError(el);
    return true;
  }

  function validateEmail() {
    const el = document.getElementById("email");
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!re.test(el.value.trim())) {
      showError(el, "Please enter a valid email address.");
      return false;
    }
    clearError(el);
    return true;
  }

  function validateGender() {
    const el = document.getElementById("gender");
    if (el.value === "") {
      showError(el, "Please select a gender.");
      return false;
    }
    clearError(el);
    return true;
  }

  function validateCategory() {
    const el = document.getElementById("category");
    if (el.value === "") {
      showError(el, "Please select a category.");
      return false;
    }
    clearError(el);
    return true;
  }

  function validatePhone() {
    const el = document.getElementById("phone");
    if (!/^\d{10}$/.test(el.value.trim())) {
      showError(el, "Phone number must be 10 digits.");
      return false;
    }
    clearError(el);
    return true;
  }

  function validateLocation() {
    const el = document.getElementById("location");
    if (el.value.trim().length < 4) {
      showError(el, "Location must be at least 6 characters.");
      return false;
    }
    clearError(el);
    return true;
  }

  // Attach blur listeners
  document
    .getElementById("firstName")
    .addEventListener("blur", validateFirstName);
  document
    .getElementById("lastName")
    .addEventListener("blur", validateLastName);
  document.getElementById("age").addEventListener("blur", validateAge);
  document.getElementById("email").addEventListener("blur", validateEmail);
  document.getElementById("gender").addEventListener("blur", validateGender);
  document
    .getElementById("category")
    .addEventListener("blur", validateCategory);
  document.getElementById("phone").addEventListener("blur", validatePhone);
  document
    .getElementById("location")
    .addEventListener("blur", validateLocation);

  // Final validation on button click
  button.addEventListener("click", function (e) {
    e.preventDefault();

    button.classList.add("processing");
    text.textContent = "Processing...";
    loader.style.display = "inline-block";

    setTimeout(() => {
      const allValid =
        validateFirstName() &&
        validateLastName() &&
        validateAge() &&
        validateEmail() &&
        validateGender() &&
        validateCategory() &&
        validatePhone() &&
        validateLocation();

      loader.style.display = "none";
      button.classList.remove("processing");

      if (!allValid) {
        text.textContent = "Register Now";
        const firstInvalid = form.querySelector(".invalid");
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      // Success animation
      button.classList.add("success");
      text.textContent = "Success ✅";
      setTimeout(() => {
        text.textContent = "Register Now";
        button.classList.remove("success");
        form.reset();
        // clear all error messages
        form.querySelectorAll(".error").forEach((el) => (el.textContent = ""));
      }, 1000);
    }, 1000);
  });

  // Prevent default form submit (Enter key)
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    button.click();
  });
});

//------------ Background Animations ------------//
const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];
let mouse = { x: null, y: null, radius: 100 };

class Particle {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random() * 3 + 1;
    this.speedX = Math.random() * 1 - 0.5;
    this.speedY = Math.random() * 1 - 0.5;
    this.color = "rgba(255, 107, 107, 0.7)";
  }

  update() {
    this.x += this.speedX;
    this.y += this.speedY;

    // Bounce off edges
    if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
    if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;

    // Interaction with mouse
    let dx = mouse.x - this.x;
    let dy = mouse.y - this.y;
    let distance = Math.sqrt(dx * dx + dy * dy);

    if (distance < mouse.radius) {
      this.x -= dx / 10;
      this.y -= dy / 10;
      this.color = "rgba(255, 200, 0, 0.9)";
      this.size = Math.min(this.size + 0.2, 6);
    } else {
      this.color = "rgba(255, 107, 107, 0.7)";
      this.size = Math.max(this.size - 0.05, 2);
    }
  }

  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.fill();
  }
}

// Create particles
function init() {
  particles = [];
  for (let i = 0; i < 100; i++) {
    particles.push(new Particle());
  }
}

// Draw lines between close particles
function connect() {
  for (let a = 0; a < particles.length; a++) {
    for (let b = a; b < particles.length; b++) {
      let dx = particles[a].x - particles[b].x;
      let dy = particles[a].y - particles[b].y;
      let distance = Math.sqrt(dx * dx + dy * dy);

      if (distance < 120) {
        ctx.beginPath();
        ctx.strokeStyle = "rgba(255, 107, 107, 0.2)";
        ctx.lineWidth = 1;
        ctx.moveTo(particles[a].x, particles[a].y);
        ctx.lineTo(particles[b].x, particles[b].y);
        ctx.stroke();
      }
    }
  }
}

// Animate everything
function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach((p) => {
    p.update();
    p.draw();
  });
  connect();
  requestAnimationFrame(animate);
}

// Start
init();
animate();

// Mouse tracking
canvas.addEventListener("mousemove", (e) => {
  mouse.x = e.x;
  mouse.y = e.y;
});

canvas.addEventListener("mouseleave", () => {
  mouse.x = null;
  mouse.y = null;
});

// Blast effect on click
canvas.addEventListener("click", (e) => {
  mouse.x = e.x;
  mouse.y = e.y;
  mouse.radius = 200;
  setTimeout(() => (mouse.radius = 100), 300);
});

// Resize fix
window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  init();
});
