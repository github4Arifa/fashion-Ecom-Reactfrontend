import React from 'react'
import 'bootstrap/dist/js/bootstrap.bundle.min.js';


const CarouselS8 = ({ carouselS8DATA,options }) => {
  return (
    // <div className="container p-2 mt-5">

    //   <div className='text-center'>
    //     <h2>Everlane On You</h2>
    //     <p>Share your latest look with #EverlaneOnYou for a chance to be featured.</p>
    //     <p className='text-decoration-underline'>Add Your Photo</p>
    //   </div>

    //   <div
    //     id="changed"
    //     className="carousel slide"
    //     data-bs-ride="carousel"
        
    //   >
    //     <div className="carousel-inner">

    //       {carouselS8DATA.map((data, index) => (
    //         <div
    //           key={index}
    //           className={`carousel-item ${index === 0 ? 'active' : ''}`}
    //           style={{ width: "15rem", height: "17rem" }}
    //         >
    //           <div className="d-flex justify-content-center">
    //             <img
    //               src={data.img}
    //               alt={data.alt}
    //               className="d-block"
                  
    //             />
    //           </div>
    //         </div>
    //       ))}

    //     </div>

    //     <button
    //       className="carousel-control-prev"
    //       type="button"
    //       data-bs-target="#changed"
    //       data-bs-slide="prev"
    //     >
    //       <span className="carousel-control-prev-icon" />
    //     </button>

    //     <button
    //       className="carousel-control-next"
    //       type="button"
    //       data-bs-target="#changed"
    //       data-bs-slide="next"
    //     >
    //       <span className="carousel-control-next-icon" />
    //     </button>
    //   </div>

    // </div>





    <div className="container p-2 mt-5">

       <div className='text-center'>
        <h2>Everlane On You</h2>
        <p>Share your latest look with #EverlaneOnYou for a chance to be featured.</p>
         <p className='text-decoration-underline'>Add Your Photo</p>
        </div>

          <div style={{ width: "100%" }}>
      <OwlCarousel className="owl-theme" {...options}>
        {carouselS8DATA.map((item) => (
          <div key={item.id} className="item">
            <div style={item.card}>
              <img src={item.image} alt={item.title} style={item.image} />
             
            </div>
          </div>
        ))}
      </OwlCarousel>
    </div>
    </div>


  );
};

export default CarouselS8;

