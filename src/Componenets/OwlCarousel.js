import React from "react";
import OwlCarousel from "react-owl-carousel";
import "owl.carousel/dist/assets/owl.carousel.css";
import "owl.carousel/dist/assets/owl.theme.default.css";

export default function HeroCarousel() {
  const slides = [
    {
      id: 1,
      title: "Slide One",
      description: "This is slide one description",
      image: '/Images/section5img1.png',
    },
    {
      id: 2,
      title: "Slide Two",
      description: "This is slide two description",
      image: '/Images/section8img2.png',
    },
    {
      id: 3,
      title: "Slide Three",
      description: "This is slide three description",
      image:'/Images/section8img3.png',
    },
     {
      id: 4,
      title: "Slide Three",
      description: "This is slide three description",
      image:'/Images/Section8img4.png',
    },
     {
      id: 5,
      title: "Slide Three",
      description: "This is slide three description",
      image:'/Images/section8img5.png',
    },
     {
      id: 6,
      title: "Slide Three",
      description: "This is slide three description",
      image:'/Images/section8img3.png',
    },
     {
      id: 7,
      title: "Slide Three",
      description: "This is slide three description",
      image:'/Images/section8img5.png',
    },
     {
      id: 8,
      title: "Slide Three",
      description: "This is slide three description",
      image:'/Images/section8img2.png',
    },
  ];

  const options = {
    loop: true,
    margin: 16,
    nav: true,
    dots: true,
    autoplay: true,
    autoplayTimeout: 3000,
    autoplayHoverPause: true,
    smartSpeed: 700,
    responsive: {
      0: { items: 1 },
      576: { items: 1 },
      768: { items: 2 },
      1024: { items: 3 },
      1280: { items: 4 },
    },
  };

  return (
   <>
   </>
  );
}

