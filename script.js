
// ==================================
// PACKARDS INTERNATIONAL
// Unwrapping the Joy — 2026
// ==================================

// Photo collection
const totalPhotos = 25;

const photos = Array.from(
    { length: totalPhotos },
    (_, i) => `photos/${i + 1}.jpg`
);

// Starting photograph
let currentIndex = 0;

// Carousel elements
const image = document.getElementById("carousel-image");
const counter = document.getElementById("photo-counter");
const prevButton = document.getElementById("prev");
const nextButton = document.getElementById("next");

// Display photograph
function showPhoto(index) {

    currentIndex =
        (index + photos.length) % photos.length;

    image.src = photos[currentIndex];

    image.alt =
        `Christmas gift exchange photo ${currentIndex + 1}`;

    counter.textContent =
        `${currentIndex + 1} of ${photos.length}`;
}

// Previous photograph
function previousPhoto() {
    showPhoto(currentIndex - 1);
}

// Next photograph
function nextPhoto() {
    showPhoto(currentIndex + 1);
}

// Button navigation
prevButton.addEventListener("click", previousPhoto);
nextButton.addEventListener("click", nextPhoto);

// Keyboard navigation
document.addEventListener("keydown", (event) => {

    if (event.key === "ArrowLeft") {
        previousPhoto();
    }

    if (event.key === "ArrowRight") {
        nextPhoto();
    }
});

// Mobile swipe navigation
let touchStartX = 0;
let touchEndX = 0;

image.addEventListener("touchstart", (event) => {
    touchStartX = event.changedTouches[0].screenX;
}, { passive: true });

image.addEventListener("touchend", (event) => {

    touchEndX = event.changedTouches[0].screenX;

    const swipeDistance = touchStartX - touchEndX;

    if (swipeDistance > 50) {
        nextPhoto();
    }

    if (swipeDistance < -50) {
        previousPhoto();
    }

}, { passive: true });

// Initialize carousel
showPhoto(0);
