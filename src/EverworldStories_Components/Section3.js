import React from 'react'

const Section3 = ({Section3DATA}) => {
  return (
    <>
     <div className="container my-3 p-3">
  <h1 className="mb-4 ms-5">Our Progress</h1>

  <div className="row g-1">
    {Section3DATA.map((data, index) => (
      <div
        className="col-12 col-sm-6 col-lg-4 d-flex justify-content-center"
        key={index}
      >
        <div className="card" style={{ width: "20rem" }}>
          <img src={data.img} className="card-img-top" alt="img" />
          <div className="card-body text-center">
            <p className="card-text">{data.text}</p>
          </div>
        </div>
      </div>
    ))}
  </div>

  <div className="text-center mt-4">
  </div>
</div>

      
    </>
  )
}

export default Section3
