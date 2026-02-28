import React from 'react'
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

const DuoCardsS7 = () => {
    return (
        <>
        <div className='container'>
            <div className='row'>

            <div className='d-flex justify-content-center gap-5 p-5 flex-wrap'>
                {/* right side card */}
                <div className='rightcard'>
                      
                      <h4 className='fw-light text-center'>Our Holiday Gift Picks</h4>

                    <div className="card" style={{ width: "20rem" }}>
                        <img src="/Images/section7img1.png" className="card-img-top"
                         alt="right-img missing" style={{width:"20rem",height:"20rem"}} />
                        <div className="card-body">
                            <p className="card-text">
                               The best presents for everyone on your list.
                            </p>

                            <button type="button" className="btn btn-link">Link</button>
                        </div>
                    </div>
                </div>
           
           {/* left side card */}

                <div className='rightcard'>
                      
                      <h4 className='fw-light text-center'>Our Holiday Gift Picks</h4>

                    <div className="card" style={{ width: "20rem" }}>
                        <img src="/Images/section7img2.png" className="card-img-top"
                         alt="left-img missing" style={{width:"20rem",height:"20rem"}}  />

                        <div className="card-body">
                            <p className="card-text">
                               The best presents for everyone on your list.
                            </p>

                            <button type="button" class="btn btn-link">Link</button>
                        </div>
                    </div>
                </div>

               
               </div>
            </div>
        </div>

        <hr/>

        </>
    )
}

export default DuoCardsS7
