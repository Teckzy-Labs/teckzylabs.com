(function ($) {
    ("use strict");
    // Detect mobile device (Do not remove!!!)
    var isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Nokia|Opera Mini/i.test(navigator.userAgent) ? true : false;
    if (isMobile) {
        $("body").addClass("is-mobile");
    }

    // var tl = gsap.timeline();
    // var $pageAppear = $(".appear");
    // if ($pageAppear.length) {
    //     tl.from(
    //         $pageAppear,
    //         {
    //             duration: 2,
    //             y: 40,
    //             autoAlpha: 0,
    //             stagger: 0.3,
    //             ease: Expo.easeOut,
    //             clearProps: "all"
    //         },
    //         1.5
    //     );
    // }


    //GSAP scrollTrigger

    // Image parallax
    // ===============
    // var imageParallax = document.querySelectorAll(".parallax-image");
    // if (imageParallax.length > 0) {
    //     $(".parallax-image").each(function () {
    //         // Add wrap <div>.
    //         $(this).wrap('<div class="parallax-image-wrap"><div class="parallax-image-inner"></div></div>');
    //         // Add overflow hidden.
    //         $(".parallax-image-wrap").css({ overflow: "hidden" });

    //         var $animImageParallax = $(this);
    //         var $aipWrap = $animImageParallax.parents(".parallax-image-wrap");
    //         var $aipInner = $aipWrap.find(".parallax-image-inner");

    //         let tl_ImageParallax = gsap.timeline({
    //             scrollTrigger: {
    //                 trigger: $aipWrap,
    //                 start: "top bottom",
    //                 end: "bottom top",
    //                 scrub: true,
    //                 onEnter: () => animImgParallaxRefresh()
    //             }
    //         });
    //         tl_ImageParallax.to($animImageParallax, { yPercent: 30, ease: "none" });

    //         function animImgParallaxRefresh() {
    //             tl_ImageParallax.scrollTrigger.refresh();
    //         }

    //         // Zoom in
    //         let tl_aipZoomIn = gsap.timeline({
    //             scrollTrigger: {
    //                 trigger: $aipWrap,
    //                 start: "top 99%",
    //             }
    //         });
    //         tl_aipZoomIn.from($aipInner, { duration: 1.5, autoAlpha: 0, scale: 1.2, ease: Power2.easeOut, clearProps: "all" });
    //     });
    // }

    // SHOW IMAGE WHEN HOVER DIV
    // const imageHoverShow = gsap.utils.toArray(".image-show-item");
    // imageHoverShow.forEach((target) => {
    //     const image = target.querySelector(".project__img");

    //     const tlImageShow = gsap.timeline();
    //     tlImageShow
    //         .fromTo(
    //             image,
    //             {
    //                 autoAlpha: 0,
    //                 duration: 1,
    //                 clipPath: "polygon(0 0, 100% 0, 100% 0, 0 0)"
    //             },
    //             {
    //                 autoAlpha: 1,
    //                 clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)"
    //             },
    //             ">-0.5"
    //         )
    //         .pause();

    //     target.anim = tlImageShow.play().reversed(true);
    //     target.addEventListener("mouseenter", animateImg);
    //     target.addEventListener("mouseleave", animateImg);
    //     target.addEventListener("mousemove", (e) => {
    //         let xpos = e.offsetX;
    //         let ypos = e.offsetY;
    //         const tlImageShow = gsap.timeline();
    //         tlImageShow.to(image, { x: xpos, y: ypos });
    //     });
    // });

    // function animateImg() {
    //     this.anim.reversed(!this.anim.reversed());
    // }
    // ScrollTrigger.refresh();

    //growup-image
    // var imageZoomIn = $(".img-zoom-in");
    // if (imageZoomIn.length > 0) {
    //     gsap.from(imageZoomIn, 2, {
    //         scale: 0,
    //         ease: "power3.inOut",
    //         delay: 0
    //     });
    // }

    //image mark
    // var imageMark = $(".image-mark");
    // if (imageMark.length > 0) {
    //     gsap.from(imageMark, 2, {
    //         width: "100%",
    //         ease: "power3.inOut",
    //         delay: 0.5
    //     });
    // }

    //image mark
    // if(!isMobile) {
    //     let imageMarkScroll = document.querySelectorAll(".image-mark-scroll");
    //     imageMarkScroll.forEach((imageMarkScroll) => {
    //         gsap.to(imageMarkScroll, {
    //             width: 0,
    //             ease: "power3.inOut",
    //             duration: 1,
    //             scrollTrigger: {
    //                 trigger: imageMarkScroll,
    //                 start: "top 90%",
    //             }
    //         });
    //     });
    // } else {
    //     $(".image-mark-scroll").remove();
    // }


    //Horizontal Scroll
    // if(!isMobile) {
    //     let horizontalItem = document.querySelectorAll(".horizontal-item");
    //     let sectionsRail = document.querySelectorAll(".horizontal-rail");

    //     sectionsRail.forEach((sectionsRail) => {
    //         gsap.to(sectionsRail, {
    //             xPercent: -100 * (horizontalItem.length - 1),
    //             ease: 'none',
    //             scrollTrigger: {
    //                 trigger: ".horizontal-wrap",
    //                 pin: ".horizontal-wrap",
    //                 scrub: true,
    //                 start: "top top",
    //                 end: () => `+=${sectionsRail.offsetWidth}`,
    //             }
    //         });
    //     });
    // }
    //END
})(jQuery);
