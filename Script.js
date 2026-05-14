/* ===============================
   STACKLY SIMPLE AUTH SYSTEM
   LOGIN EMAIL + NAME DISPLAY FIX
================================= */

/* FORM ELEMENTS */
const loginBtn = document.getElementById("loginBtn");
const signupBtn = document.getElementById("signupBtn");

const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");

const switchToSignup = document.getElementById("switchToSignup");
const switchToLogin = document.getElementById("switchToLogin");

/* INPUTS */
const loginEmail = loginForm.querySelector('input[type="email"]');
const loginPassword = loginForm.querySelector('input[type="password"]');
const loginRole = document.getElementById("loginRole");

const signupName = document.getElementById("signupName");
const signupEmail = document.getElementById("signupEmail");
const signupPassword = document.getElementById("signupPassword");
const signupConfirm = document.getElementById("signupConfirm");
const signupRole = document.getElementById("signupRole");

/* ===============================
   MESSAGE BOXES
================================= */
const signupMsg = document.createElement("p");
signupMsg.style.marginTop = "10px";
signupMsg.style.color = "#00ffcc";
signupForm.appendChild(signupMsg);

const loginMsg = document.createElement("p");
loginMsg.style.marginTop = "10px";
loginMsg.style.color = "#00ffcc";
loginForm.appendChild(loginMsg);

/* ===============================
   SWITCH FORMS
================================= */
function showLogin() {
  loginForm.classList.add("active");
  signupForm.classList.remove("active");
  loginBtn.classList.add("active");
  signupBtn.classList.remove("active");
}

function showSignup() {
  signupForm.classList.add("active");
  loginForm.classList.remove("active");
  signupBtn.classList.add("active");
  loginBtn.classList.remove("active");
}

loginBtn.addEventListener("click", showLogin);
signupBtn.addEventListener("click", showSignup);

switchToSignup.addEventListener("click", showSignup);
switchToLogin.addEventListener("click", showLogin);

/* ===============================
   SIGNUP
================================= */
signupForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = signupName.value.trim();
  const email = signupEmail.value.trim();
  const password = signupPassword.value;
  const confirm = signupConfirm.value;
  const role = signupRole.value;

  if (!name || !email || !password || !confirm || !role) {
    signupMsg.textContent = "Please fill all fields";
    signupMsg.style.color = "orange";
    return;
  }

  if (password !== confirm) {
    signupMsg.textContent = "❌ Password does not match";
    signupMsg.style.color = "red";
    return;
  }

  /* STORE USER DATA */
  const user = {
    name,
    email,
    password,
    role
  };

  localStorage.setItem(email, JSON.stringify(user));

  signupMsg.style.color = "lightgreen";
  signupMsg.textContent = "Account created successfully ✔";

  setTimeout(() => {
    signupForm.reset();
    signupMsg.textContent = "";
    showLogin();
  }, 1000);
});

/* ===============================
   LOGIN
================================= */
/* ===============================
   CUSTOMER LOGIN REDIRECT FIX
   STORE EMAIL + DISPLAY IN CUSTOMER PAGE
================================= */
/* ===============================
   SIMPLE LOGIN WITHOUT VALIDATION
   ROLE BASED REDIRECT ONLY
================================= */

loginForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const email = loginEmail.value.trim();
  const role = loginRole.value;

  /* BASIC CHECK */
  if (!email || !role) {
    loginMsg.style.color = "orange";
    loginMsg.textContent = "Please enter email and select role";
    return;
  }

  /* OPTIONAL NAME FROM SIGNUP STORAGE */
  let storedUser = JSON.parse(localStorage.getItem(email));

  let userName = storedUser?.name || email.split("@")[0];

  /* STORE LOGIN INFO */
  localStorage.setItem("loggedInEmail", email);
  localStorage.setItem("loggedInName", userName);
  localStorage.setItem("loggedInRole", role);

  loginMsg.style.color = "lightgreen";
  loginMsg.textContent = "Logging in...";

  /* ROLE REDIRECT */
  setTimeout(() => {

    if (role === "customer") {
      window.location.href = "./customer.html";
    } 
    else if (role === "admin") {
      window.location.href = "./admin.html";
    }

  }, 800);
});


/* ===============================
   CUSTOMER PAGE DISPLAY
   ADD IN customer.js
================================= */
window.addEventListener("load", () => {

  const emailBox = document.getElementById("userEmail");
  const userNameBox = document.querySelector(".topbar-left h1");

  const loggedInEmail =
    localStorage.getItem("loggedInEmail") || "guest@stackly.com";

  const loggedInName =
    localStorage.getItem("loggedInName") || "Guest User";

  /* DISPLAY EMAIL */
  if (emailBox) {
    emailBox.textContent = loggedInEmail;
  }

  /* DISPLAY USER NAME */
  if (userNameBox) {
    userNameBox.textContent = `Welcome, ${loggedInName}`;
  }

});

const elements = document.querySelectorAll(".reveal");

function reveal() {
  const trigger = window.innerHeight * 0.85;

  elements.forEach(el => {
    const top = el.getBoundingClientRect().top;

    if (top < trigger) {
      el.classList.add("active");
    }
  });
}

window.addEventListener("scroll", reveal);
window.addEventListener("load", reveal);

// ===============================
// PASSWORD EYE TOGGLE
// ===============================
const toggleEyes = document.querySelectorAll(".toggle-eye");

toggleEyes.forEach(eye => {
  eye.addEventListener("click", () => {
    const input = eye.parentElement.querySelector("input");

    if (input.type === "password") {
      input.type = "text";
      eye.classList.remove("fa-eye");
      eye.classList.add("fa-eye-slash");
    } else {
      input.type = "password";
      eye.classList.remove("fa-eye-slash");
      eye.classList.add("fa-eye");
    }
  });
});
