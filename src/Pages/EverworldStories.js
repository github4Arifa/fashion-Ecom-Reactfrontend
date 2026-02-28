import React from 'react'
import PrimarySection from '../EverworldStories_Components/PrimarySection'
import Cards from '../EverworldStories_Components/Cards'
import Brandpilar from '../EverworldStories_Components/Brandpilar'
import Section3 from '../EverworldStories_Components/Section3'
import LastSection from '../EverworldStories_Components/LastSection'


const EverworldStories = () => {

const Cards_Data=[
 
   {
    id:1,
    img:"/Everworld-images/img1.png",
    text:"How To Style Winter Whites",
    button:"Style"
  },
   {
    id:2,
    img:"/Everworld-images/img2.png",
    text:"We Won A Glossy Award",
    button:"Transparency"
  },
   {
    id:3,
    img:"/Everworld-images/img3.png",
    text:"Coordinate Your Style: Matching Outfits for Everyone",
    button:"Style"
  },
   {
    id:4,
    img:"/Everworld-images/img4.png",
    text:"Black Friday Fund 2023",
    button:"Transparency"
  },
   {
    id:5,
    img:"/Everworld-images/img5.png",
    text:"What to Wear this Season: Holiday Outfits & Ideas",
    button:"Style"
  },
   {
    id:6,
    img:"/Everworld-images/img6.png",
    text:"Thanksgiving Outfit Ideas",
    button:"Style"
  }
]


//  Section3 (OUR PROGRESS) array
const Section3_Data=[
 
   {
    id:1,
    img:"/Everworld-images/img-7.png",
    text:"How To Style Winter Whites",
    
  },
   {
    id:2,
    img:"/Everworld-images/img8.png",
    text:"We Won A Glossy Award",
   
  },
   {
    id:3,
    img:"/Everworld-images/img9.png",
    text:"Coordinate Your Style: Matching Outfits for Everyone",

  }
]



  return (
    <>
     <PrimarySection/>
     <Cards  CardsDATA={Cards_Data}/>
     <Brandpilar/>
     <Section3 Section3DATA={Section3_Data}/>
     <LastSection/>
    </>
  )
}

export default EverworldStories
