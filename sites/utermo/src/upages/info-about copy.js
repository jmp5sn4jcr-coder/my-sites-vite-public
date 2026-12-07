import './tw.css';

import './info-about.css';


import { gsap, ScrollTrigger } from "gsap/all";
gsap.registerPlugin(ScrollTrigger);


let black = '#0A0A0A';
let offWhite = '#EDEEE9';

// saveStyles is used because GSAP writes inline CSS for styling.
// If we resize our browser, we want the styling of each viewport-based animation to be saved.
ScrollTrigger.saveStyles(".first, .second, .cta, .container");

ScrollTrigger.matchMedia({
  // the mobile animations are the same as the desktop, except the font colors are different
  // the scrub is delayed by 1s with relation to the scrollbar (scrub: 1)
  // the animation starts a bit earlier
  "(max-width: 768px)": function() {

    let mobileTL = gsap.timeline({
      scrollTrigger: {
        trigger: ".marquee",
        start: "-100% bottom",
        scrub: 1,
      }
    });

    mobileTL.to(".first", {duration: 2, xPercent: -20, color: offWhite})
            .to(".second", {duration: 2, xPercent: 40, color: offWhite},"<")
            .to(".container", {duration: 0.5, backgroundColor: black},"<")

  },

  // The tablet and desktop animations have a delay of 7s on scrubs (scrub: 2).
  "(min-width: 769px)": function() {

    function scene1() {
      let tl = gsap.timeline({
        scrollTrigger: {
          trigger: ".marquee",
          start: self => self.,
         /* onEnter: (self) => {
            let a = self.getTween();
            console.log('enter', a)
            a.pause();
          },
          onLeave: (self) => {
            let a = self;
            console.log('leave', a)
            a.play();
          },*/
          onLeaveBack: (self) => {
            self.endAnimation();
          },
        },
        repeat: -1,
        duration: 10,
      });

      tl.to(".first", { xPercent: -50})
        .to(".second", { xPercent: 50}, '-=100%')

      return tl;
    }


      function scene2() {
        let tl = gsap.timeline({
          scrollTrigger: {
            trigger: ".marquee",
            start: "top top",
            onToggle: (self) => {
              let a = self.getTween();
              a.pause();
            }
          }
        });

      //  tl.to(".first", {duration: 10, xPercent: -50})
        //  .to(".second", {duration: 10, xPercent: 50}, '-=100%')

        return tl;
      }

    //let master =
    gsap.timeline()
      .add(scene1())
      //.add(scene2(), '<') // overlap slightly



  }
});


