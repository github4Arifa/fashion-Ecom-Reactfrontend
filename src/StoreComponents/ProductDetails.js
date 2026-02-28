import React from 'react'

const ProductDetails = ({ ProductdetailIMAGES }) => {
    return (
        <>

            <div className='container d-flex justify-content-between'>

                {/* SHIRTS IMAGES */}
                <div className='col-8 py-5'>
                    <div className='row gap-1'>
                        {ProductdetailIMAGES.map((data, index) => (
                            <div key={index} className="col-lg-3 col-md-4 col-sm-6 "
                                style={{ width: '21rem' }}>

                                <img src={data.img} alt={data.alt} style={{ width: '21rem', height: '26rem' }} />
                            </div>
                        ))}
                    </div>
                </div>



                {/* right sidebar */}
                <div className='row col-4 mt-5 d-none d-sm-block'>

                    <div>
                        <p style={{ color: "#8f8f8fff" }}>Men / Outerwear - Jackets & Coats</p>

                        <div className='d-flex justify-content-between gap-1'>
                            <h4>The ReWool® Oversized Shirt Jacket</h4>
                            <h4 className='text-decoration-line-through fw-light'
                                style={{ color: "#8f8f8fff" }} >
                                $238</h4>
                            <h4>$167</h4>
                        </div>

                        <div className='d-flex gap-2'>
                            <div>
                                 <img src='/Images/ratingStars.png' alt='no rating' className='img-fluid' /> 
                            </div>
                            <p style={{ color: "#8f8f8fff" }}>5.0 (2 Reviews)</p>
                        </div>
                        <hr />
                        {/* 1st section of sidebar end */}

                        <div className='d-flex gap-3 text-center'>
                            <div>
                                <p>Color</p>
                                <img src='/Outwear-Images/BlueColor.png' alt='missing Bluecolor' />
                            </div>

                            <div>
                                <p>Black/Olive</p>
                                <img src='/Outwear-Images/BrownClor.png' alt='missing Browncolor' />
                            </div>
                        </div>

                        <div className='d-flex justify-content-between mb-0'>
                            <h5>Size</h5>
                            <button type="button" className="btn btn-link">Size Guide</button>
                        </div>

                        <div>
                            <div className='d-flex justify-content-between p-1 gap-1 flex-wrap'>
                                 <div style={{ backgroundColor: '#DDDBDC',width:"3rem", height:"2rem",textAlign:"center"}}>XS</div>
                                <div style={{ backgroundColor: '#DDDBDC',width:"3rem", height:"2rem",textAlign:"center"}}>S</div>
                                <div style={{ backgroundColor: '#DDDBDC',width:"3rem", height:"2rem",textAlign:"center"}}>M</div>
                                <div style={{ backgroundColor: '#DDDBDC',width:"3rem", height:"2rem",textAlign:"center"}}>Xl</div>
                                <div style={{ backgroundColor: '#DDDBDC',width:"3rem", height:"2rem",textAlign:"center"}}>XXl</div>
                            </div>
                            <button type="button" className="btn btn-dark w-100">AD TO BAG</button>
                        </div>
                        <hr />
                        {/* 2st section of sidebar end */}


                        <div className='d-flex gap-3'> {/* shipping */}
                            <div>
                                <img src='/Outwear-Images/Shipping.png' alt='no img' />
                            </div>
                            <div>
                                <h6>Free Shipping</h6>
                                <div className='d-flex'>
                                    <p>On all U.S. orders over $100 </p>
                                    <button type="button" className="btn btn-link">Learn more</button>
                                </div>
                            </div>
                        </div>


                        <div className='d-flex gap-3'> {/* Return parcel */}
                            <div>
                                <img src='/Outwear-Images/ReturnParcel.png' alt='no img' />
                            </div>
                            <div>
                                <h6>Easy Returns</h6>
                                <div className='d-flex'>
                                    <p>Extended returns through January 31.</p>
                                    <button type="button" className="btn btn-link"> Returns Details.</button>
                                </div>
                            </div>
                        </div>


                        <div className='d-flex gap-3'> {/* send a gift */}
                            <div>
                                <img src='/Outwear-Images/Gift.png' alt='no img' />
                            </div>
                            <div>
                                <h6>Send It As A Gift</h6>

                                <div className='d-flex'>
                                    <p>Add a free personalized note during checkout.</p>
                                    <button type="button" className="btn btn-link">Learn more</button>
                                </div>
                            </div>
                        </div>
                        <hr />


                        {/* Text section */}
                        <div >
                            <h5>Part shirt, part jacket, all style.</h5>
                            <p>Meet your new chilly weather staple. The ReWool® Oversized Shirt Jacket has all the classic shirt detailing—collar,
                                cuffs with buttons, and a shirttail hem, along with two front chest flap pockets and on-seam pockets. The sleeves are
                                fully lined for added warmth and it’s made with a GRS-certified recycled Italian Wool and GRS-certified recycled nylon
                                blend. Think cozy, comfy, and oh-so easy to layer. With the goal of increasing the use of recycled materials and reducing
                                the harmful impacts of production, the Global Recycled Standard (GRS) sets requirements for third-party certification
                                of recycled input in products—including chain of custody, social and environmental practices, and chemical restrictions.</p>

                            <div className='d-flex justify-content-between'>
                                <h5>Model</h5>
                                <p>Model is 6′2″, wearing a size M</p>
                            </div>
                            <hr />
                            <div className='d-flex justify-content-between'>
                                <h5>Fit</h5>
                                <p className='text-center'>Questions about fit?
                                    Contact Us
                                    Size Guide</p>
                            </div>
                            <hr />
                        </div>


                        {/* last section of sidebar */}
                        <div>
                            <h5>Sustainability</h5>
                            <img src='/Outwear-Images/Sustainability.png' alt='no img' className='img-fluid' />
                        </div>

                    </div>
                </div>

            </div>{/* first container close here */}

        </>
    )
}

export default ProductDetails
