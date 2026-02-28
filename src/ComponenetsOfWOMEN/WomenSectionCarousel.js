import React from 'react'
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import {useState, useEffect} from "react";
import {getPosts} from '../API/Api'

const WomenSectionCarousel = ({ WomenSectionCarouselDATA }) => {

 const[data, setData]= useState([]);
  
  useEffect(()=>{
      getPosts().then((posts) => {
        setData(posts.products);
      });
  },[])


    return (
        <>
            <div className="container text-center">
                <div className="row py-5">
                    <div
                        id="carouselExampleInterval"
                        className="carousel slide p-5"
                        data-bs-ride="carousel"
                    >
                        <div className="carousel-inner">
                            {data.slice(0,5).map((item, index) => (
                                <div
                                    key={index}
                                    className={`carousel-item ${index === 0 ? "active" : ""}`}
                                    data-bs-interval="10000"
                                    style={{ width: "18rem" }}
                                >
                                    <img
                                        src={item.img}
                                        className="d-block w-100"
                                        alt={item.alt}
                                    />
                                    <div className="d-flex justify-content-between me-3 mt-2">
                                        <h6 className="mb-0">{item.title}</h6>
                                        <p className="mb-0">{item.price}</p>
                                    </div>
                                </div>
                                
                            ))}
                        </div>
                              

                        <button
                            className="carousel-control-prev carousel-dark"
                            type="button"
                            data-bs-target="#carouselExampleInterval"
                            data-bs-slide="prev"
                        >
                            <span className="carousel-control-prev-icon" aria-hidden="true" />
                            <span className="visually-hidden">Previous</span>
                        </button>
                        <button
                            className="carousel-control-next carousel-dark"
                            type="button"
                            data-bs-target="#carouselExampleInterval"
                            data-bs-slide="next"
                        >
                            <span className="carousel-control-next-icon" aria-hidden="true" />
                            <span className="visually-hidden">Next</span>
                        </button>
                    </div>

                            
                </div>
                              <div>
                                 <button type="button" class="btn btn-dark">SHOP NOW</button>
                              </div>
            </div>

        </>
    )
}

export default WomenSectionCarousel
