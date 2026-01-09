let currentIndex = 0;
const track = document.getElementById('sliderTrack');
const totalSlides = track.children.length;

setInterval(() => {
  currentIndex = (currentIndex + 1) % totalSlides;
  track.style.transform = `translateX(-${currentIndex * 100}%)`;
}, 4000); // Slide every 4 seconds