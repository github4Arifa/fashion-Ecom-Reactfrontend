import React from 'react'

const PrimarySection = () => {
    return (
        <>
            <div className='container'>
                <div className='row py-5'>
                    <img src='/Everworld-images/Rectangle.png' alt='no-img' />
                    <div className='mt-3'>
                        <img
                            src="/Everworld-images/everworld.png"
                            alt="no-img"
                            className="img-fluid"
                            style={{ maxWidth: "250px", height: "auto" }}
                        />
                    </div>

                    <div className='mt-2'>
                        <p>We’re on a mission to clean up a dirty industry.These are the people, stories, and ideas that will help us get there.</p>
                    </div>
                </div>
            </div>
        </>
    )
}

export default PrimarySection
