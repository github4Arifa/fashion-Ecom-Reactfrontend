import React from 'react'

const Cards = ({ CardsDATA }) => {
  return (

   <div className="container my-3">
  <h1 className="mb-4 ms-5">The Latest</h1>

  <div className="row g-4">
    {CardsDATA.map((data, index) => (
      <div
        className="col-12 col-sm-6 col-lg-4 d-flex justify-content-center"
        key={index}
      >
        <div className="card" style={{ width: "18rem" }}>
          <img src={data.img} className="card-img-top" alt="img" />
          <div className="card-body text-center">
            <p className="card-text">{data.text}</p>
            <a href="#" className="btn btn-outline-dark rounded-pill">
              {data.button || "Go somewhere"}
            </a>
          </div>
        </div>
      </div>
    ))}
  </div>

  <div className="text-center mt-4">
    <button type="button" className="btn btn-dark">
      Load More Articles
    </button>
  </div>
</div>

  )
}

export default Cards
