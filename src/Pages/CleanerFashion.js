import React from 'react'
import CleanerFashionComp from '../StoreComponents/CleanerFashionComp'
import HeaderBar2 from '../Common/HeaderBar2'

const CleanerFashion = () => {


    const SidebarDataArray = [
        {
            id: 1,
            img: '/CleanerFaashion-Images/FashionImg3.png',
            alt: 'missing img',
            text: 'The Cloud Relaxed Cardigan',
            url: '/Pages/Mens.js'
        },
        {
            id: 2,
            img: '/CleanerFaashion-Images/FashionImg8.png',
            alt: 'missing img',
            text: 'The Organic Cotton Long-Sleeve Turtleneck',
            url: '/Pages/Mens.js'
        },
        {
            id: 3,
            img: '/CleanerFaashion-Images/Fashionimg6.png',
            alt: 'missing img',
            text: 'The Wool Flannel Pant',
            url: '/Pages/Mens.js'
        },
        {
            id: 4,
            img: '/CleanerFaashion-Images/FashionImg8.png',
            alt: 'missing img',
            text: 'The Cloud Relaxed Cardigan',
            url: '/Pages/Mens.js'
        },
    ]


    //   Colors data Array
    const ColorsArray = [
        {
            id: 1,
            img: '/CleanerFaashion-Images/GreenCOLOR.png',
            alt: 'missing img',
            text: 'Green',
            url: '/Pages/Mens.js'
        },
        {
            id: 2,
            img: '/CleanerFaashion-Images/YellowCOLOR.png',
            alt: 'missing img',
            text: 'Yellow',
            url: '/Pages/Mens.js'
        },
        {
            id: 3,
            img: '/CleanerFaashion-Images/TanColor.png',
            alt: 'missing img',
            text: 'Tan',
            url: '/Pages/Mens.js'
        },
        {
            id: 4,
            img: '/CleanerFaashion-Images/WhiteCOLOR.png',
            alt: 'missing img',
            text: 'White',
            url: '/Pages/Mens.js'
        },
        {
            id: 4,
            img: '/CleanerFaashion-Images/RedCOLOR.png',
            alt: 'missing img',
            text: 'Red',
            url: '/Pages/Mens.js'
        },
        {
            id: 4,
            img: '/CleanerFaashion-Images/PinkCOLOR.png',
            alt: 'missing img',
            text: 'Pink',
            url: '/Pages/Mens.js'
        },
    ]



    //   SIZE data Array
    const waistArray = [
        {
            id: 1,
            text: '36',
            url: '/Pages/Mens.js'
        },
        {
            id: 2,
            text: '38',
            url: '/Pages/Mens.js'
        },
        {
            id: 3,
            text: '40',
            url: '/Pages/Mens.js'
        },
        {
            id: 4,
            text: '42',
            url: '/Pages/Mens.js'
        },
        {
            id: 5,
            text: '44',
            url: '/Pages/Mens.js'
        },
        {
            id: 6,
            text: '46',
            url: '/Pages/Mens.js'
        },
    ]

    const Clothing_Array = [
        {
            id: 1,
            text: 'xs',
            url: '/Pages/Mens.js'
        },
        {
            id: 2,
            text: 'S',
            url: '/Pages/Mens.js'
        },
        {
            id: 3,
            text: 'M',
            url: '/Pages/Mens.js'
        },
        {
            id: 4,
            text: 'Xl',
            url: '/Pages/Mens.js'
        },
        {
            id: 5,
            text: 'XXl',
            url: '/Pages/Mens.js'
        },
        {
            id: 6,
            text: 'XXXl',
            url: '/Pages/Mens.js'
        },
    ]




    const MensShirtsArray = [
        {
            id: 1,
            img: '/CleanerFaashion-Images/FashionImg1.png',
            alt: 'missing img',
            text: 'The Cloud Relaxed Cardigan',
            PreviousPrice: '$100',
            CurrentPrice: '$90',
            color1: '/CleanerFaashion-Images/SelectedColor.png',
            color2: '/CleanerFaashion-Images/GreenCOLOR.png',
            color3: '/CleanerFaashion-Images/BrownCOLOR.png',
            btn1: '',
            btn2:'',
             pageUrl:''
        },
        {
            id: 2,
            img: '/CleanerFaashion-Images/FashionImg2.png',
            alt: 'missing img',
            text: 'The Organic Cotton Long-Sleeve Turtleneck',
            PreviousPrice: '$170',
            CurrentPrice: '$160',
            color1: '/CleanerFaashion-Images/SelectedColor.png',
            color2: '/CleanerFaashion-Images/GreenCOLOR.png',
            color3: '/CleanerFaashion-Images/BrownCOLOR.png',
            btn1: 'ORGANIC COTTON',
            btn2:'',
             pageUrl:''

        },
        {
            id: 3,
            img: '/CleanerFaashion-Images/FashionImg3.png',
            alt: 'missing img',
            text: 'The Wool Flannel Pant',
            PreviousPrice: '$80',
            CurrentPrice: '$70',
            color1: '/CleanerFaashion-Images/SelectedColor.png',
            color2: '/CleanerFaashion-Images/GreenCOLOR.png',
            color3: '/CleanerFaashion-Images/BrownCOLOR.png',
            btn1: 'RENWED MATERIALS',
            btn2: 'CLEANER CHEMISTRY',
             pageUrl:''

        },
        {
            id: 4,
            img: '/CleanerFaashion-Images/FashionImg4.png',
            alt: 'missing img',
            text: 'The Cloud Relaxed Cardigan',
            PreviousPrice: '$200',
            CurrentPrice: '$180',
            color1: '/CleanerFaashion-Images/SelectedColor.png',
            color2: '/CleanerFaashion-Images/GreenCOLOR.png',
            color3: '/CleanerFaashion-Images/BrownCOLOR.png',
            btn1: '',
            btn2:'',
             pageUrl:''

        },
        {
            id: 5,
            img: '/CleanerFaashion-Images/FashionImg5.png',
            alt: 'missing img',
            text: 'The Cloud Relaxed Cardigan',
            PreviousPrice: '$200',
            CurrentPrice: '$180',
             color1: '/CleanerFaashion-Images/SelectedColor.png',
            color2: '/CleanerFaashion-Images/GreenCOLOR.png',
            color3: '/CleanerFaashion-Images/BrownCOLOR.png',
            btn1: 'ORGANIC COTTON',
            btn2: '',
             pageUrl:''
        },
        {
            id: 6,
            img: '/CleanerFaashion-Images/Fashionimg6.png',
            alt: 'missing img',
            text: 'The Cloud Relaxed Cardigan',
            PreviousPrice: '$200',
            CurrentPrice: '$180',
            color1: '/CleanerFaashion-Images/SelectedColor.png',
            color2: '/CleanerFaashion-Images/GreenCOLOR.png',
            color3: '/CleanerFaashion-Images/BrownCOLOR.png',
            btn1: 'RENWED MATERIALS',
            btn2: 'CLEANER CHEMISTRY',
             pageUrl:''
        },
        {
            id: 7,
            img: '/CleanerFaashion-Images/FashionImg7.png',
            alt: 'missing img',
            text: 'The Cloud Relaxed Cardigan',
            PreviousPrice: '$200',
            CurrentPrice: '$180',
            color1: '/CleanerFaashion-Images/SelectedColor.png',
            color2: '/CleanerFaashion-Images/GreenCOLOR.png',
            color3: '/CleanerFaashion-Images/BrownCOLOR.png',
            btn: '',
             pageUrl:''
        },
        {
            id: 8,
            img: '/CleanerFaashion-Images/FashionImg8.png',
            alt: 'missing img',
            text: 'The Cloud Relaxed Cardigan',
            PreviousPrice: '$200',
            CurrentPrice: '$180',
            color1: '/CleanerFaashion-Images/SelectedColor.png',
            color2: '/CleanerFaashion-Images/GreenCOLOR.png',
            color3: '/CleanerFaashion-Images/BrownCOLOR.png',
            btn1: 'ORGANIC COTTON',
            btn2:'',
            pageUrl:''
        },
        {
            id: 8,
            img: '/CleanerFaashion-Images/FashionImg9.png',
            alt: 'missing img',
            text: 'The Cloud Relaxed Cardigan',
            PreviousPrice: '$200',
            CurrentPrice: '$180',
            color1: '/CleanerFaashion-Images/SelectedColor.png',
            color2: '/CleanerFaashion-Images/GreenCOLOR.png',
            color3: '/CleanerFaashion-Images/BrownCOLOR.png',
            btn1: 'RENWED MATERIALS',
            btn2: 'CLEANER CHEMISTRY',
            pageUrl:''
        }
    ]



    return (
        <>
            <div>
                <HeaderBar2/>
                <CleanerFashionComp SidebarDATA={SidebarDataArray} ColorsDATA={ColorsArray} SizeDATA={waistArray}
                    ClothingDATA={Clothing_Array} MenShirts={MensShirtsArray} />
            </div>

        </>
    )
}

export default CleanerFashion
