
// const scroll = new LocomotiveScroll({
//     el: document.querySelector(),
//     smooth: true
// });



gsap.registerPlugin(ScrollTrigger);

const video = document.getElementById("bg-video"); // correct
const videoduration = 8;

gsap.to(video, {
  currentTime: videoduration,
  ease: "none",
  duration:1,
    delay:1,
  scrollTrigger: {
    trigger: ".scroll-spacer",
    start: "top top",
    end: "bottom bottom",
    scrub: 1,
    
  }
});
// Initialize a new Lenis instance for smooth scrolling
const lenis = new Lenis();

// Synchronize Lenis scrolling with GSAP's ScrollTrigger plugin
lenis.on('scroll', ScrollTrigger.update);

// Add Lenis's requestAnimationFrame (raf) method to GSAP's ticker
// This ensures Lenis's smooth scroll animation updates on each GSAP tick
gsap.ticker.add((time) => {
  lenis.raf(time * 1000); // Convert time from seconds to milliseconds
});

// Disable lag smoothing in GSAP to prevent any delay in scroll animations
gsap.ticker.lagSmoothing(0);
