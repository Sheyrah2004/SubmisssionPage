/* ============================================================
   AMUTUHAIRE SHEILLAH - Project Submission Page
   External JavaScript file
   Purpose:
     - Switch between two profile photos using the
       "Next Image" / "Previous Image" buttons.
     - Also allow clicking the photo itself to advance to the next one.
     - Update the badge label ("Photo 1" / "Photo 2") accordingly.
   ============================================================ */

(function () {
  "use strict";

  // ---- Photo configuration ----
  // Add more photos here if you ever want to extend the gallery.
  const photos = [
    { src: "images/photo1.jpg", label: "Photo 1", alt: "AMUTUHAIRE SHEILLAH - Photo 1" },
    { src: "images/photo2.jpg", label: "Photo 2", alt: "AMUTUHAIRE SHEILLAH - Photo 2" }
  ];

  let currentIndex = 0;

  // ---- DOM references ----
  const photoEl   = document.getElementById("profilePhoto");
  const badgeEl   = document.getElementById("photoBadge");
  const prevBtn   = document.getElementById("prevBtn");
  const nextBtn   = document.getElementById("nextBtn");

  // ---- Render the current photo ----
  function render() {
    if (!photoEl) return;

    const data = photos[currentIndex];

    // small fade animation while swapping
    photoEl.classList.add("swapping");

    // preload the next image, then swap
    const img = new Image();
    img.onload = function () {
      photoEl.src = data.src;
      photoEl.alt = data.alt;
      if (badgeEl) {
        badgeEl.textContent = data.label;
      }
      // bring it back
      setTimeout(function () {
        photoEl.classList.remove("swapping");
      }, 120);
    };
    img.onerror = function () {
      // fallback: just set src directly if preload fails
      photoEl.src = data.src;
      photoEl.alt = data.alt;
      if (badgeEl) {
        badgeEl.textContent = data.label;
      }
      photoEl.classList.remove("swapping");
    };
    img.src = data.src;
  }

  // ---- Public function used by the buttons (onclick in HTML) ----
  // direction =  1  -> next
  // direction = -1  -> previous
  window.changePhoto = function (direction) {
    const n = photos.length;
    currentIndex = (currentIndex + direction + n) % n;
    render();
  };

  // ---- Click the photo itself to go to the next one ----
  if (photoEl) {
    photoEl.addEventListener("click", function () {
      changePhoto(1);
    });
  }

  // ---- Keyboard arrows for accessibility ----
  document.addEventListener("keydown", function (e) {
    if (e.key === "ArrowRight") { changePhoto(1); }
    else if (e.key === "ArrowLeft") { changePhoto(-1); }
  });

  // ---- Footer year ----
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // ---- Initialise ----
  // Make sure the very first photo is shown.
  if (photoEl && photos.length > 0) {
    photoEl.src = photos[0].src;
    photoEl.alt = photos[0].alt;
    if (badgeEl) {
      badgeEl.textContent = photos[0].label;
    }
  }
})();
