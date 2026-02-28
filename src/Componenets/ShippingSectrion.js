import React from 'react'

const ShippingSectrion = () => {
  return (
    <div className='container'>
        <div className='row'>
            <div className='d-flex justify-content-center gap-5 p-5 mt-5 flex-wrap'>
                 <div className='text-center'>
                    <img src='/Images/delivery.png' alt=''/>
                    <h4>Complimentary Shipping</h4>
                    <p>Enjoy free shipping on U.S. orders over $100.</p>
                    <span>$100</span>
                 </div>

                 <div className='text-center'>
                    <img src='/Images/image (11).png' alt=''/>
                    <h4>Consciously Crafted</h4>
                    <p>Designed with you and the planet in mind.</p>
                    <span>$100</span>
                 </div>

                 <div  className='text-center'>
                    <img src='/Images/Location.png' alt=''/>
                    <h4>Come Say Hi</h4>
                    <p>We have 11 stores across the U.S.</p>
                    <span>$100</span>
                 </div>
            </div>

        </div>
      
    </div>
  )
}

export default ShippingSectrion
