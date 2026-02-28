import React from 'react'
import 'bootstrap/dist/js/bootstrap.bundle.min.js';


const CarouselS6 = ({ Carousel_S6_DATA }) => {
  return (
    <>
      <div className='container mt-5'>
        <div
          id="carouselExampleInterval"
          className="carousel slide"
          data-bs-ride="carousel"
        >
          <div className="carousel-inner" >

            {Carousel_S6_DATA.map((data, index) => (
              <div
                key={index}
                className={`carousel-item ${index === 0 ? 'active' : ''}`}
              >
                <div className='d-flex justify-content-evenly align-items-center flex-wrap' >

                  <div className='p-4 col-12 col-md-5'>
                    <p>{data.text}</p>
                    <img src={data.rating} alt="rating" />
                    <p>{data.paragraph}</p>

                    <p className='fw-bold mb-0'>{data.name}</p>
                    <p className='text-decoration-underline'>{data.text2}</p>
                  </div>

                  <div>
                    <img
                      src={data.img}
                      alt={data.alt}
                      className="d-block"
                    //  style={{ width: "22rem", height: "30rem" }}
                    />
                  </div>

                </div>
              </div>
            ))}

          </div>

          <button
            className="carousel-control-prev"
            type="button"
            data-bs-target="#carouselExampleInterval"
            data-bs-slide="prev"
          >
            <span className="carousel-control-prev-icon" />
          </button>

          <button
            className="carousel-control-next"
            type="button"
            data-bs-target="#carouselExampleInterval"
            data-bs-slide="next"
          >
            <span className="carousel-control-next-icon" />
          </button>
        </div>
      </div>

      <hr />
    </>
  );
};

export default CarouselS6;
