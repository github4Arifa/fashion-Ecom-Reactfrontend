import React from 'react'
import Store from '../StoreComponents/Store'
import HeaderBar2 from '../Common/HeaderBar2'

const Stores = () => {

const CardsArray_DATA=[
  {
    id:1,
    img:'/Stores-IMAGES/StoreImg1.png',
    alt:'store img missing',
    heading:'SEATTLE',
    text:'University Village'
  },
  {
    id:2,
    img:'/Stores-IMAGES/StoreImg2.png',
    alt:'store img missing',
    heading:'SAN FRANCISCO',
    text:'Valencia Street, San Francisco'
  },
  {
    id:3,
    img:'/Stores-IMAGES/StoreImg3.png',
    alt:'store img missing',
    heading:'PALO ALTO',
    text:'Stanford'
  },
  {
    id:4,
    img:'/Stores-IMAGES/StoreImg4.png',
    alt:'store img missing',
    heading:'LOS ANGELES',
    text:'Abbot Kinney'
  },
  {
    id:5,
    img:'/Stores-IMAGES/StoreImg5.png',
    alt:'store img missing',
    heading:'BOSTON',
    text:'Seaport'
  },
  {
    id:6,
    img:'/Stores-IMAGES/StoreImg6.png',
    alt:'store img missing',
    heading:'NEW YORK',
    text:'Prince Street, New York'
  },
  {
    id:7,
    img:'/Stores-IMAGES/StoreImg7.png',
    alt:'store img missing',
    heading:'BROOKLYN',
    text:'Williamsburg'
  },
  {
    id:8,
    img:'/Stores-IMAGES/StoreImg8.png',
    alt:'store img missing',
    heading:'KING OF PRUSSIA',
    text:'King of Prussia'
  },
  {
    id:9,
    img:'/Stores-IMAGES/StoreImg9.png',
    alt:'store img missing',
    heading:'GEORGETOWN',
    text:'Georgetown'
  }
]


  return (
    <>
    <HeaderBar2/>
    <Store  StoreCardsDATA ={CardsArray_DATA}/>
    </>
  )
}

export default Stores
