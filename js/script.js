// Pilih elemen
const navbarNav = document.querySelector(".navbar-nav");
const menuIcon = document.querySelector("#menu-icon");

// KETIKA HAMBURGER MENU DIKLIK
menuIcon.onclick = (e) => {
  e.preventDefault(); // Mencegah scroll melompat ke atas
  navbarNav.classList.toggle("active");
};

// KLIK DI LUAR SIDE BAR UNTUK MENGHILANGKAN NAV
document.addEventListener("click", function (e) {
  if (!menuIcon.contains(e.target) && !navbarNav.contains(e.target)) {
    navbarNav.classList.remove("active");
  }
});