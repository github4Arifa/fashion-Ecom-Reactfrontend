import React from 'react'
import Herosection from '../Componenets/Herosection'
import PrimaryCards from '../Componenets/PrimaryCards'
import SecondaryCards from '../Componenets/SecondaryCards'
import Section4 from '../Componenets/Section4'
import CarouselS5 from '../Componenets/CarouselS5'
import CarouselS6 from '../Componenets/CarouselS6'
import DuoCardsS7 from '../Componenets/DuoCardsS7'
import CarouselS8 from '../Componenets/CarouselS8'
import ShippingSectrion from '../Componenets/ShippingSectrion'
import HeaderBar from '../Common/HeaderBar'
import "owl.carousel/dist/assets/owl.carousel.css";
import "owl.carousel/dist/assets/owl.theme.default.css";




const Mens = () => {

  const PrimaryCards_Data=[
    {
      id:1,
      img:'/Images/section2img1(1).png',
      text:'SHIRTS'
    },
    {
      id:2,
      img:'/Images/section5img2.png',
      text:'PANTS'
    },
    {
      id:3,
      img:'/Images/section2img3.png',
      text:'TEES'
    },
    {
      id:4,
      img:'/Images/section2img4.png',
      text:'DENIM'
    },
    {
      id:5,
      img:'/Images/section2img5.png',
      text:'SWEATERS'
    },
     {
      id:5,
      img:'/Images/outwear.png',
      text:'OUTWEAR'
    }
  ]


  //  Seconday Cards(TRIO) array
  const SecondaryCards_Data=[
    {
      id:1,
      text:'New Arrivals',
      btn:'SHOP THE LATEST',
      img:'/Images/Section3img.png'
    },
     {
      id:1,
      text:'Best-Sellers',
      btn:'SHOP YOUR FAVOURITES',
      img:'/Images/section3img2.png'
    },
     {
      id:1,
      text:'The Holiday Outfit',
      btn:'SHOP OCCASIONS',
      img:'/Images/section3img3.png'
    }

  ]

  //  Carousel section 5 array
  const carouselData=[
    {
      id:1,
      img:'/Images/section5img1.png',
      alt:'No img'
    },
     {
      id:2,
      img:'/Images/section5img2.png',
      alt:'No img'
    },
     {
      id:3,
      img:'/Images/section5img3.png',
      alt:'No img'
    },
     {
      id:4,
      img:'/Images/section5img4.png',
      alt:'No img'
    },
     {
      id:5,
      img:'/Images/section2img5.png',
      alt:'No img'
    },
  ]



  //  Carousel section 6 array
  const Carousel6_Data=[
    {
      id:6,
      text:"People Are Talking",
      rating:'/Images/ratingStars.png',
      paragraph:"Love this shirt! Fits perfectly and the fabric is thick without being stiff.",
      name:"-- JonSnSF,",
      text2:"The Heavyweight Overshirt",
      img:'/Images/section6-img.png',
      alt:'No img'
    },
     {
      id:7,
      text:"People Are Talking",
      rating:'/Images/ratingStars.png',
      paragraph:"Love this shirt! Fits perfectly and the fabric is thick without being stiff.",
      img:'/Images/section3img3.png',
      alt:'No img'
    },
     {
      id:8,
      text:"People Are Talking",
      rating:'/Images/ratingStars.png',
      paragraph:"Love this shirt! Fits perfectly and the fabric is thick without being stiff.",
      img:'/Images/section3img2.png',
      alt:'No img'
    },
  ]


//  CarouseL section 8 array

  const CarouselS8_Data=[
    {
      id:1,
      img:'/Images/section5img1.png',
      alt:'No img'
    },
     {
      id:2,
      img:'/Images/section8img2.png',
      alt:'No img'
    },
     {
      id:3,
      img:'/Images/section8img3.png',
      alt:'No img'
    },
     {
      id:4,
      img:'/Images/Section8img4.png',
      alt:'No img'
    },
     {
      id:5,
      img:'/Images/section8img5.png',
      alt:'No img'
    },
    {
      id:3,
      img:'/Images/section8img3.png',
      alt:'No img'
    },
    {
      id:5,
      img:'/Images/section8img5.png',
      alt:'No img'
    },
    {
      id:2,
      img:'/Images/section8img2.png',
      alt:'No img'
    }
  ]



  return (
    <>
   <div>
    <HeaderBar/>
    <Herosection/>
    <PrimaryCards primarycardsDATA={PrimaryCards_Data}/>
    <SecondaryCards SecondaryCardsDATA={ SecondaryCards_Data}/>
    <Section4/>
    <CarouselS5 CarouselDATA={carouselData}/>
    <CarouselS6 Carousel_S6_DATA={Carousel6_Data}/>
    <DuoCardsS7 />
    <CarouselS8 carouselS8DATA={CarouselS8_Data} options={options}/>
    <OwlCarousel/>
    <ShippingSectrion/>
   </div>
    </>
  )
}

export default Mens
