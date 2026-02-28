import React from 'react'

const CleanerFashionComp = ({ SidebarDATA, ColorsDATA, SizeDATA, ClothingDATA, MenShirts }) => {
  return (
    <>
      <div className='container'>
        <div className='row'>
        <div className="col-3 mt-5 d-none d-sm-block">
          <div>
            <h6>249 Products</h6>
            <hr />

            <div className='py-3'>
              <h6 className='fw-bold'>Category</h6>
              <div>
                {SidebarDATA.map((data, index) => (
                  <div key={index} className='d-flex justify-content-between' >
                    <img src={data.img} alt={data.alt} style={{ width: "3rem", height: '3.5rem', padding: '2px' }} />
                    <p>{data.text}</p>
                  </div>
                ))}
              </div>
              <p>ViewMore+</p>
            </div>

            <hr />


            {/* Colors Section of SIDEBAR */}


            <div className='py-2'>
              <h6 className='fw-bold'>Colors</h6>
              <div className='row'>
                {ColorsDATA.map((data, index) => (
                  <div key={index} className='col-md-4 col-lg-3'>
                    <img src={data.img} alt={data.alt} style={{ width: "1.5rem", height: '1.5rem', padding: '2px' }} />
                    <p>{data.text}</p>
                  </div>
                ))}
              </div>
              <p>ViewMore+</p>

            </div>
            <hr />


            {/* SIZE Section of SIDEBAR */}

            <div className='py-2'>
              <h6 className='fw-bold'>Size</h6>
              <div className='row'>
                {SizeDATA.map((data, index) => (
                  <div key={index} className='col-md-4 col-lg-3'>
                    <p className='text-center'
                      style={{
                        width: "2.2rem",
                        height: '1.7rem', padding: '2px',
                        backgroundColor: '#DDDBDC'
                      }} >

                      {data.text}
                    </p>
                  </div>
                ))}
              </div>
              <p>ViewMore+</p>

            </div>

            <hr />

            <div className='py-2'>
              <h6 className='fw-bold'>Clothing</h6>
              <div className='row'>
                {ClothingDATA.map((data, index) => (
                  <div key={index} className='col-md-4 col-lg-3'>
                    <p className='text-center'
                      style={{
                        width: "2.2rem",
                        height: '1.7rem', padding: '2px',
                        backgroundColor: '#DDDBDC'
                      }} >

                      {data.text}
                    </p>
                  </div>
                ))}
              </div>
              <p>ViewMore+</p>

              <hr />

            </div>
          </div>
</div>{/* first div (Sidebar) close here */}
       

        <div className='col-12 col-md-9 py-5'>
          <h3 className='fw-bold'>Men’s Clothing & Apparel - New Arrivals</h3>
          <p>Featured</p>
          <div className='row d-flex justify-content-center'>
            {MenShirts.map((data, index) => (
              <div key={index} className="col-lg-3 col-md-4 col-sm-6 mb-2"
                style={{ width: '17rem' }}>

                <img src={data.img} alt={data.alt} style={{ width: '17rem', height: '19rem' }} />

                <div className='d-flex justify-content-between'>
                  <p>{data.text}</p>
                  <p className='text-decoration-line-through'>{data.PreviousPrice}</p>
                  <p className='fw-bold'>{data.CurrentPrice}</p>
                </div>

                <div className='d-flex gap-1'>
                    <img src={data.color1} alt={data.alt} />
                    <img src={data.color2} alt={data.alt} />
                    <img src={data.color3} alt={data.alt} />
                      <div>
                        <button type="button" href={data.pageUrl} className="btn btn-none border btn-sm">{data.btn1}</button>
                      </div>
                      <div>
                          <button type="button" className="btn btn-none border btn-sm">{data.btn2}</button>
                      </div>
                  
                </div>

              </div>
            ))}
          </div>
        </div>

 </div>{/* first row close here */}
      </div>{/* first container close here */}



    </>
  )
}

export default CleanerFashionComp
