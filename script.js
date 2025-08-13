// JS for Sliders and Mobile Menu

document.addEventListener("DOMContentLoaded", () => {
  // Mobile menu functionality
  const mobileMenuButton = document.getElementById("mobile-menu-button");
  const mobileMenu = document.getElementById("mobile-menu");
  mobileMenuButton.addEventListener("click", () => {
    mobileMenu.classList.toggle("hidden");
  });
  document.querySelectorAll(".mobile-nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.classList.add("hidden");
    });
  });

  // Testimonial Slider
  const testimonialTrack = document.getElementById("testimonial-slider-track");
  const testimonialPrev = document.getElementById("testimonial-prev");
  const testimonialNext = document.getElementById("testimonial-next");
  let testimonialIndex = 0;

  testimonialNext.addEventListener("click", () => {
    if (testimonialIndex < testimonialTrack.children.length - 1) {
      testimonialIndex++;
    } else {
      testimonialIndex = 0; // Loop back to the start
    }
    updateTestimonialSlider();
  });

  testimonialPrev.addEventListener("click", () => {
    if (testimonialIndex > 0) {
      testimonialIndex--;
    } else {
      testimonialIndex = testimonialTrack.children.length - 1; // Loop to the end
    }
    updateTestimonialSlider();
  });

  function updateTestimonialSlider() {
    const itemWidth = testimonialTrack.children[0].clientWidth;
    testimonialTrack.style.transform = `translateX(-${
      testimonialIndex * itemWidth
    }px)`;
  }

  // Video Slider
  const videoTrack = document.getElementById("video-slider-track");
  const videoPrev = document.getElementById("video-prev");
  const videoNext = document.getElementById("video-next");
  let videoIndex = 0;

  videoNext.addEventListener("click", () => {
    let itemsVisible = 1;
    if (window.innerWidth >= 1024) itemsVisible = 4;
    else if (window.innerWidth >= 768) itemsVisible = 2;

    if (videoIndex < videoTrack.children.length - itemsVisible) {
      videoIndex++;
    } else {
      videoIndex = 0; // Loop back to the start
    }
    updateVideoSlider();
  });

  videoPrev.addEventListener("click", () => {
    let itemsVisible = 1;
    if (window.innerWidth >= 1024) itemsVisible = 4;
    else if (window.innerWidth >= 768) itemsVisible = 2;

    if (videoIndex > 0) {
      videoIndex--;
    } else {
      videoIndex = videoTrack.children.length - itemsVisible; // Loop to the end
    }
    updateVideoSlider();
  });

  // Function to update video slider position based on window size
  function updateVideoSlider() {
    let slideWidth = 0;
    if (window.innerWidth >= 1024) {
      slideWidth = videoTrack.children[0].clientWidth; // Full width of one card
    } else if (window.innerWidth >= 768) {
      slideWidth = videoTrack.children[0].clientWidth;
    } else {
      slideWidth = videoTrack.children[0].clientWidth;
    }
    videoTrack.style.transform = `translateX(-${videoIndex * slideWidth}px)`;
  }

  // Update sliders on window resize
  window.addEventListener("resize", () => {
    updateTestimonialSlider();
    updateVideoSlider();
  });
});
