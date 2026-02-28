import React from 'react'

const SeventhSection = () => {
  return (
    <>

      <div className="container-fluid">
        <div className="row align-items-center justify-content-center g-0 text-center text-md-start">


          <div className="col-12 col-md-5 mb-4 p-4">
            <img
              src="/About-images/Section7graph.png"
              alt="Factory Illustration"
              className="img-fluid"
              style={{ maxHeight: "25rem", maxWidth:"100%" ,objectFit: "cover" }}
            />
          </div>


          <div className="col-12 col-md-6 px-4">
            <h6 className="fw-bold text-uppercase">OUR FACTORIES</h6>
            <h4 className="fw-semibold mb-3">Radically Transparent.</h4>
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


    </>
  )
}

export default SeventhSection
