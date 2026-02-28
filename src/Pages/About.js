import React from 'react'
import FirstSection from '../ComponentsOfAbout/FirstSection'
import TextSection from '../ComponentsOfAbout/TextSection'
import ThirdSection from '../ComponentsOfAbout/ThirdSection'
import FourthSection from '../ComponentsOfAbout/FourthSection'
import FifthSection from '../ComponentsOfAbout/FifthSection'
import SixthSection from '../ComponentsOfAbout/SixthSection'
import SeventhSection from '../ComponentsOfAbout/SeventhSection'
import EighthSection from '../ComponentsOfAbout/EighthSection'
import HeaderBar from '../Common/HeaderBar'


const About = () => {

  const Sectioneight_data = [
    {
      id: 1,
      img: "/About-images/section8-img.png",
      text: "OUR PRODUCTS"
    },
    {
      id: 1,
      img: "/About-images/section8-img2.png",
      text: "OUR STORE"
    },
    {
      id: 1,
      img: "/About-images/section8-img3.png",
      text: "CAREERS"
    },
  ]

  return (
     <div>
      <HeaderBar/>
      <FirstSection/>
      <TextSection/>
      <ThirdSection/>
      <FourthSection/>
      <FifthSection/>
      <SixthSection/>
      <SeventhSection/>
      <EighthSection  SectionEighDATA={Sectioneight_data}/>
    </div>
  )
}

export default About
