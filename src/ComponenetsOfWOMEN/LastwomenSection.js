import React from 'react'
import {useState, useEffect} from "react";
import {getPosts} from '../API/Api'


const LastwomenSection = ({WomenLastSectionDATA}) => {

   const[data, setData]= useState([]);
  
  useEffect(()=>{
      getPosts().then((posts) => {
        setData(posts.products);
      });
  },[])
  return (
    <>
      <div className='container'>
                <div className='row p-5' >
                   
                    <div className='d-flex justify-content-center gap-4 flex-wrap'>

                        {data.slice(0,3).map((item,index)=>(
                        <div className="card" style={{ width: "18rem" }} key={index}>
                            <img src={item.img} className="card-img-top" alt={item.category} />
                            <div className="card-body">
                                <p className="card-text">
                                   {item.description}
                                </p>
                                <button type="button" class="btn btn-none border rounded-pill">{data.btn}</button>
                            </div>
                        </div>
                        ))}

                    </div>

                </div>

            </div>
    </>
  )
}

export default LastwomenSection
