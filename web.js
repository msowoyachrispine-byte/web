"use strict";

// Change the homepage background image every five seconds.
const hero = document.querySelector(".hero");

if (hero) {
  const slides = [
    "images/slide1.jpg",
    "images/slide2.jpg",
    "images/slide3.jpg"
  ];

  let currentSlide = 0;

  function showSlide() {
    const imageUrl = slides[currentSlide];

    hero.style.backgroundImage =
      `linear-gradient(rgb(0 0 0 / 35%), rgb(0 0 0 / 35%)), url("${imageUrl}")`;

    currentSlide = (currentSlide + 1) % slides.length;
  }

  showSlide();
  window.setInterval(showSlide, 5000);
}

// Highlight the navigation link for the page currently open.
const currentPage = window.location.pathname.split("/").pop() || "index.html";

document.querySelectorAll(".top-nav a").forEach((link) => {
  if (link.getAttribute("href") === currentPage) {
    link.setAttribute("aria-current", "page");
  }
});


//upload//

document.getElementById("contactForm").addEventListener("submit", function(event) {
    const fileInput = document.getElementById("file");
    const file = fileInput.files[0];

    const maxSize = 10 * 1024 * 1024; // 10 MB

    if (file && file.size > maxSize) {
        event.preventDefault();
        alert("File is too large. Please upload a file smaller than 10 MB.");
    }
});
