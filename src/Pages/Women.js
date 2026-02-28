import React from 'react'
import HeaderBar2 from '../Common/HeaderBar2'
import WomenHerosection from '../ComponenetsOfWOMEN/WomenHerosection'
import Section2 from '../ComponenetsOfWOMEN/Section2'
import SingleIMG3 from '../ComponenetsOfWOMEN/SingleIMG3'
import WomenTextSection from '../ComponenetsOfWOMEN/WomenTextSection'
import TextImgSection from '../ComponenetsOfWOMEN/TextImgSection'
import WomenSectionCarousel from '../ComponenetsOfWOMEN/WomenSectionCarousel'
import LastwomenSection from '../ComponenetsOfWOMEN/LastwomenSection'
import { useState, useEffect } from 'react'
// import {getPosts} from './../API/Api'


const Women = () => {





  const WomenCarousel_DATA=[
    {
      id:1,
      img:'/Women-images/carousel1.png',
      alt:'no carousel img',
      text:'The Cashmere Boxy Crew Sweater',
       price:'$100'
    },
     {
      id:2,
      img:'/Women-images/carousel2.png',
      alt:'no carousel img',
      text:'The Corduroy Wide-Leg Pant',
      price:'$200'
    },
     {
      id:3,
      img:'/Women-images/carousel3.png',
      alt:'no carousel img',
      text:'The Organic Cotton Chunky Beanie',
       price:'$180'
    },
     {
      id:4,
      img:'/Women-images/Single-img5.png',
      alt:'no carousel img',
      text:'The Chelsea Boot',
       price:'$100'
    },
     {
      id:5,
      img:'/Women-images/Single-img.png',
      alt:'no carousel img',
      text:'The Re:Down@Puffer',
      price:'$400'
    }
  ]



  const LastSection_Data=[
    {
      id:1,
      img:'/Women-images/lastS-IMG1.png',
      alt:'no imgg',
      text:'How To Style Winter Whites',
      btn:'style'
    },
    {
      id:2,
      img:'/Women-images/LastS-IMG2.png',
      alt:'no imgg',
      text:'We Won A Glossy Award',
       btn:'Transparency'
    },
    {
      id:3,
      img:'/Women-images/LastS-IMG3.png',
      alt:'no imgg',
      text:'Coordinate Your Style: Matching Outfits for Everyone',
       btn:'style'
    }
  ]

  return (
    <>
      <HeaderBar2/>
      <WomenHerosection/>
      <Section2/>
      <SingleIMG3/>
      <WomenTextSection/>
      <TextImgSection/>
      <WomenSectionCarousel WomenSectionCarouselDATA={WomenCarousel_DATA}/>
      <LastwomenSection WomenLastSectionDATA={LastSection_Data}/>
      
    </>
  )
}

export default Women
