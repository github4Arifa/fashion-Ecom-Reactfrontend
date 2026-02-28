import React from 'react'

const Reviews = () => {
  return (
    <>
    <div className='container text-center py-5'>
        <h3>Reviews</h3>
       <div className='py-2'>
         <img src='/Outwear-Images/Overallrating.png' alt='no rating' className='img-fluid' />
       </div>
       
       <div className='py-4'>
         <img src='/Outwear-Images/Filter.png' alt='no filter' className='img-fluid'/>
       </div>

        <div className='py-5 d-flex justify-content-center'>
         <img src='/Outwear-Images/Reviews.png' alt='no reviews' className='img-fluid'/>
       </div>


       <div>
        <h3>Transparent Pricing</h3>
        <p>We publish what it costs us to make every one of our products. There are a lot of costs we can't neatly account for - like
         design, fittings, wear testing, rent on office and retail space - but we believe you deserve to know what goes into making
          the products you love.</p>
        <img src='/Outwear-Images/TransparentPricing.png' alt='no images' className='img-fluid'/>
       </div>
    </div>


      
    </>
  )
}

export default Reviews
