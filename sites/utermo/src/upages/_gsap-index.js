import { gsap, ScrollTrigger } from "gsap/all";
import { ScrollSmoother } from "gsap/ScrollSmoother";

gsap.registerPlugin(ScrollSmoother);
gsap.registerPlugin(ScrollTrigger);


// create the scrollSmoother before your scrollTriggers
ScrollSmoother.create({
    smooth: 1, // how long (in seconds) it takes to "catch up" to the native scroll position
    effects: false, // looks for data-speed and data-lag attributes on elements
    //smoothTouch: 0.1, // much shorter smoothing time on touch devices (default is NO smoothing on touch devices)
    normalizeScroll: false,
    ignoreMobileResize: true
});

//тоже чет к скроллу
Array.from(document.querySelectorAll('.smooth-scroll-link')).map((item, index) =>{
  item.addEventListener('click', (evt)=> {
    evt.preventDefault();
    document.querySelector(evt.target.dataset.scroll).scrollIntoView({
      behavior: 'smooth'
    });
  })
});



var panels = gsap.utils.toArray(".panel");
panels.pop(); // get rid of the last one (don't need it in the loop)

const isMobile = window.innerWidth <= 1024;

panels.forEach((panel, i) => {
  let tl = gsap.timeline({
    scrollTrigger: {
      trigger: panel,
      start: !isMobile ? "bottom bottom" : "bottom center",
      pinSpacing: false,
      pin: true,
      scrub: 0.2,
      // Важно: отключаем normalizeScroll для корректной работы пинов
      markers: false, // временно для отладки
      invalidateOnRefresh: true, // ← это фиксит сброс позиции
      anticipatePin: 1, // ← помогает предсказать пиновое поведение

    }
  });

  // Разные значения для десктопа и мобильных
  const mobileScale = isMobile ? 0.95 : 0.8;
  const mobileYPercent = isMobile ? -80 : -20;
  const mobileOpacity = isMobile ? 0.8 : 0.5;
  const mobileDuration = isMobile ? 0.1 : 0.1;

  tl.fromTo(panel, {
    //y: 0,
    yPercent: 0,
    rotate: 0,
    scale: 1,
    opacity: 1
  }, {
    //y: 0,
    scale: mobileScale,
    yPercent: mobileYPercent,
    opacity: 0.5,
    duration: 1
  }, 0)
  .to(panel, {
    opacity: 0,
    duration: mobileDuration//0.1
  });
});


var panels1 = gsap.utils.toArray(".large-logo-img");

panels1.pop(); // get rid of the last one (don't need it in the loop)
panels1.forEach((panel, i) => {
  let tl = gsap.timeline({
    scrollTrigger:{
      trigger: panel,
      start: "center +=35%",
      pinSpacing: false,
      pin: false,
      scrub: 0,
    }
  });

  tl.fromTo(panel,
    1, {
    //y: 0,
    yPercent: 0,
    //rotate:0,

    opacity:1
  }, {

    //rotateX:0,

    yPercent: 100,
    opacity:0.5
  }, 0)
  .to(panel, 0.1, {opacity:0})

});