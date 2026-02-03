gsap.registerPlugin(ScrollTrigger);

gsap.to("#hero", {
    opacity: 1,
    y: 0,
    duration: 1.5,
    ease: "power3.out"
});

let tl = gsap.timeline({
    scrollTrigger: {
        trigger: ".story-container",
        start: "top top",
        end: "bottom bottom",
        scrub: 1,
        pin: ".sticky-wrapper"
    }
});

tl.to(".slide-1", { opacity: 1, scale: 1, duration: 2 })
  .to(".slide-1", { opacity: 0, scale: 1.1, duration: 2, delay: 1 })
  .to(".slide-2", { opacity: 1, scale: 1, duration: 2 })
  .to(".slide-2", { opacity: 0, scale: 1.1, duration: 2, delay: 1 })
  .to(".slide-3", { opacity: 1, scale: 1, duration: 2 })
  .to(".slide-3", { opacity: 0, scale: 1.1, duration: 2, delay: 1 });