function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}

function applyNow() {
  alert("Application form will open soon at Roots International!");
}

function showMessage() {
  alert("Thanks for contacting Roots International. We will respond soon!");
}

function toggleMenu() {
  const nav = document.querySelector(".nav-links");
  if (nav.style.display === "flex") {
    nav.style.display = "none";
  } else {
    nav.style.display = "flex";
  }
}