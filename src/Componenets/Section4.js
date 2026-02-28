import React from 'react'

const Section4 = () => {
    return (
        <div className='container p-5 '>
            <div className='row justify-content-center'>
                <div className="card section4-img"
                    style={{
                        width: "67rem",
                        height:"15rem",
                        backgroundImage:'url(/Images/section4.png)',
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                        backgroundRepeat: "no-repeat",
                        position: "relative",
                    }}>

                    <div className="card-body text-white text-center p-5">
                        <h3 className="card-title">We’re on a Mission To Clean Up the Industry</h3>
                        <p className="card-text">
                            Read about our progress in our latest Impact Report.
                        </p>
                        <a href="#" className="btn btn-light">
                            LEARN MORE
                        </a>
                    </div>
                </div>

            </div>
        </div>
    )
}

export default Section4
