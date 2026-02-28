import React from 'react'

const Store = ({StoreCardsDATA}) => {


    return (
        <>
            <div className='container justify-content-center py-5'>
                <h3 className='text-center fw-bold'>Stores</h3>
                <p className='text-center '>Find one of our 11 stores nearest you.</p>

                <div className='row gap-4 d-flex justify-content-center'>
                    {StoreCardsDATA.map((data) => (
                      <div key={data.id} className='col-md-3 col-lg-3 d-flex justify-content-center' >
                        <div className="card" style={{ width: "18rem" }}>
                            <img src={data.img} className="card-img-top" alt={data.alt} />
                            <div className="card-body">
                                <h5>{data.heading}</h5>
                                <p className="card-text">
                                   {data.text}
                                </p>
                            </div>
                        </div>
                        </div>  

                    ))}

                </div>
            </div>
        </>
    )
}

export default Store
