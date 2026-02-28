import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';

const SecondaryCards = ({ SecondaryCardsDATA }) => {
    return (
        <div className='container'>
            <div className='row gap-2 justify-content-center py-5'>
                {SecondaryCardsDATA.map((data, index) => (

                    <div className="card"
                        style={{
                            width: "22rem",
                            height:"28rem",
                            backgroundImage: `url(${data.img})`,
                            backgroundSize: "cover",
                            backgroundPosition: "center",
                            backgroundRepeat: "no-repeat",
                            position: "relative",
                        }}

                        key={index}>


                        <div className="card-body text-center my-5 p-5">
                            <h2 className="card-text text-white fw-light">
                                {data.text}
                            </h2>
                            <a href="#" className="btn btn-light">
                                {data.btn}
                            </a>
                        </div>
                    </div>

                ))}

            </div>
        </div>
    )
}

export default SecondaryCards
