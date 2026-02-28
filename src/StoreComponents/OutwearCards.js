import React from "react";

const OutwearCards = () => {
  return (
    <>
      <div className="container py-5">
        <h3>Recomended products</h3>
        <div className="row d-flex justify-content-center gap-3">
          <div className="card" style={{ width: "16rem" }}>
            <img
              src="/Outwear-Images/Recomendedpro.png"
              className="card-img-top"
              alt="card img"
            />
            <div className="card-body d-flex">
              <p className="card-text">
                The Waffle Long-Sleeve Crew
              </p>
              <p>$230</p>
            </div>
          </div>

          <div className="card" style={{ width: "16rem" }}>
            <img
              src="/Outwear-Images/Recomendedpro1.png"
              className="card-img-top"
              alt="no img"
            />
            <div className="card-body">
              <p className="card-text">
                The Waffle Long-Sleeve Crew
              </p>
              <p>$230</p>
            </div>
          </div>

          <div className="card" style={{ width: "16rem" }}>
            <img
              src="/Outwear-Images/Recomendedpro2.png"
              className="card-img-top"
              alt="no img"
            />
            <div className="card-body">
              <p className="card-text">
                The Waffle Long-Sleeve Crew
              </p>
              <p>$230</p>
            </div>
          </div>

          <div className="card" style={{ width: "16rem" }}>
            <img
              src="/Outwear-Images/Recomendedpro3.png"
              className="card-img-top"
              alt="no img"
            />
            <div className="card-body">
              <p className="card-text">
                The Waffle Long-Sleeve Crew
              </p>
              <p>$230</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default OutwearCards;
