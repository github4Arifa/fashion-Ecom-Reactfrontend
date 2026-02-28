import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSquareFacebook, faSquareTwitter, faInstagram } from '@fortawesome/free-brands-svg-icons';


const Section2 = () => {
  return (
    <>
    <div className='container py-5'>
       <div>
          <img src='/Women-images/RectangleS2.png' alt='misssingggg' className='img-fluid' />
       </div>

        <div className='row col-12 d-flex justify-content-between py-4'>
            <div className='col-3'>
              <FontAwesomeIcon icon={faSquareTwitter} />
              <FontAwesomeIcon icon={faSquareFacebook} />
              <FontAwesomeIcon icon={faInstagram} />
            </div>

            <div className='col-9'>
              <h4>
                In a season dominated by dark hues, redefine your winter wardrobe with the timeless elegance of winter
               whites. Whether top-to-toe white outfits, tonal mixing-and-matching, or a key white piece (or two), give 
               your style a breath of fresh air with this list of winter white closet essentials.
              </h4>
            </div>
        </div>
    </div>
      
    </>
  )
}

export default Section2
