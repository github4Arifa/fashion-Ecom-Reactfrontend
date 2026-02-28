import React from 'react'

const ThirdSection = () => {
  return (
    //  style={{backgroundColor:"#e6ded8"}}
    <>
     
<div className='container-fluid'>
        <div className='row g-0' style={{backgroundColor:"#e6ded8"}}>

           <div className='col-md-6'>
             <img src='/About-images/ThirdSection-img.png' alt='noimg' className='img-fluid' />
          </div>

           <div className='col-md-6 d-flex justify-content-center align-items-center px-5' >
            <div className=''>
              <h6>OUR FACTORIES</h6>
               <h3>Radically Transparent.</h3>
             <p>
                 We spend months finding the best factories around the world—the same ones
                that produce your favorite designer labels. We visit them often and build
               strong personal relationships with the owners. Each factory is given a
                compliance audit to evaluate factors like fair wages, reasonable hours,
                and environment. Our goal? A score of 90 or above for every factory.
              </p>
            </div>
           </div>

        </div>
      </div>


    </>

  )
}

export default ThirdSection
