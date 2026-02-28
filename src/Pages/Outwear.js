import React from 'react'
import ProductDetails from '../StoreComponents/ProductDetails'
import HeaderBar2 from '../Common/HeaderBar2'
import Reviews from '../StoreComponents/Reviews'
import OutwearCards from '../StoreComponents/OutwearCards'

const Outwear = () => {

const MensShirtDetails= [
        {
            id: 1,
            img: '/Outwear-Images/shirtImg1.png',
            alt: 'missing img',
            text: 'The Cloud Relaxed Cardigan',
             pageUrl:''
        },
        {
            id: 2,
            img: '/Outwear-Images/shirtImg2.png',
            alt: 'missing img',
            text: 'The Organic Cotton Long-Sleeve Turtleneck',
             pageUrl:''

        },
        {
            id: 3,
            img: '/Outwear-Images/Shirtimg3.png',
            alt: 'missing img',
            text: 'The Wool Flannel Pant',
             pageUrl:''

        },
        {
            id: 4,
            img: '/Outwear-Images/shirtImg4.png',
            alt: 'missing img',
            text: 'The Cloud Relaxed Cardigan',
             pageUrl:''

        },
        {
            id: 5,
            img: '/Outwear-Images/shirtImg5.png',
            alt: 'missing img',
            text: 'The Cloud Relaxed Cardigan',
             pageUrl:''
        },
        {
            id: 6,
            img: '/Outwear-Images/shirtImg6.png',
            alt: 'missing img',
            text: 'The Cloud Relaxed Cardigan',
             pageUrl:''
        },
    ]



  return (
    <div>
      <HeaderBar2/>
      <ProductDetails  ProductdetailIMAGES={MensShirtDetails}/>
      <OutwearCards/>
      <Reviews/>
    </div>
  )
}

export default Outwear
