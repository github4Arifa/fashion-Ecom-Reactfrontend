import React from 'react'
import 'bootstrap/dist/js/bootstrap.bundle.min.js';


function CarouselS5({ CarouselDATA }) {
  return (
    <div className='container'>

      <div
        id="carouselExampleInterval"
        className="carousel slide"
        data-bs-ride="carousel"
      >
        <div className="carousel-inner">

          {CarouselDATA.map((data, index) => (
            <div
              key={index}
              className={`carousel-item ${index === 0 ? 'active' : ''}`}
              style={{width:"50%"}}
            >
              <div className="d-flex justify-content-center">
                <img
                  src={data.img}
                  alt={data.alt}
                  className="d-block"
                />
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
          <span className="carousel-control-prev-icon " />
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


  );
}

export default CarouselS5;

