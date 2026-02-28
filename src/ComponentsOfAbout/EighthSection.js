import React from 'react'

const EighthSection = ({SectionEighDATA}) => {
    return (
        <>
            <div className='coantainer py-4'>
                  <h3 className='text-center'>More to Explore</h3>
                    <div className='d-flex justify-content-center gap-3 flex-wrap'>

                        {SectionEighDATA.map((data,index)=>(
                        <div className="card" style={{ width: "18rem" }} key={index}>
                            <img src={data.img} className="card-img-top" alt="..." />
                            <div className="card-body">
                                <p className="card-text">
                                   {data.text}
                                </p>
                            </div>
                        </div>
                        ))}

                    </div>
            </div>

        </>
    )
}

export default EighthSection
