import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { useState, useEffect } from "react";
import {getPosts} from '../API/Api'

const PrimaryCards = ({ primarycardsDATA }) => {
    
  const [data, setData] = useState([]);

//   useEffect(() => {
//     getPosts().then((posts) => {
//       setData(posts.products);
//     });
//   }, []);

useEffect(()=>{
    async function fetchData() {
        const data= await getPosts()
        setData(data.products)
    }
   fetchData();
},[])

  return (
    <div className="container">
      <h2 className="text-center fw-light p-5">Shop by Category</h2>
      <div className="row justify-content-center">
        {data.slice(0, 6).map((item, index) => (
          <div
            className="card border-0 ms-2"
            style={{ width: "11rem", height: "16rem" }}
            key={index}
          >
            <img src={item.img} className="card-img-top" alt="..." />
            <div className="card-body">
              <p className="card-text text-center text-decoration-underline">
                {item.title}{" "}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PrimaryCards;
