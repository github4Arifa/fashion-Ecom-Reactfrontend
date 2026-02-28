import React from 'react'
import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMagnifyingGlass, faUser, faCartShopping, faArrowRight } from '@fortawesome/free-solid-svg-icons';


const Header = () => {



  const [activeDropdown, setActiveDropdown] = useState(null);


  return (
    <>
      <div className='bg-dark '>
        <div className='container text-white bg-dark text-wrap d-flex justify-content-around align-items-center p-1'>
          <div className='flex-grow-1  text-center'>

            <p className='mb-0'>Get early access on launches and offers.
              <a className='text-secondary text-decoration-underline'> Sign up for texts
                <FontAwesomeIcon icon={faArrowRight} />
                </a>

            </p>

          </div>
          <div className='text-end d-flex '>
            <div><img src='/Images/usFlag.png' alt='no img' /></div>
            <div><p className='mb-0'> USD </p></div>
          </div>
        </div>
      </div>




      {/* <nav className="navbar navbar-expand-lg navbar-light bg-none py-0 flex-wrap ">
        <div className="container position-relative d-flex align-items-center justify-content-between">
          <div className="d-flex align-items-center">
            <button
              className="navbar-toggler border-0"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarSupportedContent"
              aria-controls="navbarSupportedContent"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-icon"></span>
            </button>

            <div className="collapse navbar-collapse" id="navbarSupportedContent">
              <ul className="navbar-nav ms-3 mb-2 mb-lg-0">
              
                <li className="nav-item">
                  <a className="nav-link  active" href="/Men"
                    onMouseEnter={() => setActiveDropdown('men')}
                    onMouseLeave={() => setActiveDropdown(null)}
                  >Men</a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="/About"
                    onMouseEnter={() => setActiveDropdown('about')}
                    onMouseLeave={() => setActiveDropdown(null)}
                  >About</a>
                </li>

                 <li className="nav-item">
                  <a className="nav-link" href="/"
                    onMouseEnter={() => setActiveDropdown('women')}
                    onMouseLeave={() => setActiveDropdown(null)}
                  >Women</a>
                </li>

                <li className="nav-item">
                  <a className="nav-link" href="/EverworldStories">Everworld Stories</a>
                </li>
              </ul>
            </div>
          </div>

          <div className="end-50 translate-middle-x">
            <img
              src="/Images/Logo.png"
              alt="Logo"
            />
          </div>

          <div className="d-flex gap-3">
            <FontAwesomeIcon icon={faMagnifyingGlass} />
            <FontAwesomeIcon icon={faUser} />
            <FontAwesomeIcon icon={faCartShopping} />
          </div>
        </div>
      </nav>
 */}



 <nav className="navbar navbar-expand-lg navbar-light bg-white">
                <div className="container">
                    <button
                        className="navbar-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#navbarSupportedContent"
                        aria-controls="navbarSupportedContent"
                        aria-expanded="false"
                        aria-label="Toggle navigation"
                    >
                        <span className="navbar-toggler-icon" />
                    </button>

                    <div className="collapse navbar-collapse w-50" id="navbarSupportedContent">
                        <ul className="navbar-nav mb-0 mb-lg-0">
                            <li className="nav-item">
                                <a className="nav-link active" aria-current="page" href="/"
                                 onMouseEnter={() => setActiveDropdown('women')}
                                 onMouseLeave={() => setActiveDropdown(null)}
                                >
                                    Women
                                </a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link" href="/Men"
                                 onMouseEnter={() => setActiveDropdown('men')}
                                 onMouseLeave={() => setActiveDropdown(null)}
                                >
                                   Men
                                </a>
                            </li>
                             <li className="nav-item">
                                <a className="nav-link" href="/About"
                                 onMouseEnter={() => setActiveDropdown('about')}
                                 onMouseLeave={() => setActiveDropdown(null)}
                                >
                                   About
                                </a>
                            </li>
                             <li className="nav-item">
                                <a className="nav-link" href="/EverworldStories">
                                   Everworld Stories
                                </a>
                            </li>
                           
                        </ul>
                    </div>
                
                    <div className='w-25 mx-auto'>
                        <a className="navbar-brand fw-bold" href="/">
                            Everworld
                        </a>
                    </div>

                    <div className='w-25 ms-5'>
                        <div className="collapse navbar-collapse w-50" id="navbarSupportedContent">
                        <ul className="navbar-nav mb-0">
                           <li className="nav-item">
                                <a className="nav-link active" href="/">
                                     <FontAwesomeIcon icon={faMagnifyingGlass} />
                                </a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link" aria-current="page" href="/">
                                   <FontAwesomeIcon icon={faUser} />
                                </a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link" href="/">
                                    <FontAwesomeIcon icon={faCartShopping} />
                                </a>
                            </li>
                        </ul>
                    </div>
                    </div>
                    
                </div>    
            </nav>
            <hr />




      {/* Dropdown  */}
      {activeDropdown && (
        <div
          className="position-absolute w-100 bg-white shadow-sm"
          style={{
            top: '100px', // adjust based on navbar height
            left: 0,
            zIndex: 999,
            padding: '20px',
          }}
          onMouseEnter={() => setActiveDropdown(activeDropdown)} // keep it open
          onMouseLeave={() => setActiveDropdown(null)} // close when leaving
        >

          {/* womens section dropdown */}
          {activeDropdown === 'women' && (
            <div className="container">
              <h5>Women's Collection</h5>
              <div className=' d-flex '>
                <div>
                  <h5 className='fw-normal'>HIGHLIGHTS</h5>
                  <button className="btn w-100 text-start">Shop The New Arrivals</button>
                  <button className="btn w-100 text-start">The Gift Guid For Women</button>
                  <button className="btn w-100 text-start">New Bottoms</button>
                  <button className="btn w-100 text-start">T-shirt Bundles</button>
                  <button className="btn w-100 text-start">New Tops</button>
                  <button className="btn w-100 text-start text-danger">Under $100</button>

                </div>

                <div>
                  <h5 className='fw-normal'>FEATURED SHOPS</h5>
                  <button className="btn w-100 text-start">The Holiday Outfitt</button>
                  <button className="btn w-100 text-start">Giftable Sweaters</button>
                  <button className="btn w-100 text-start">Uniform & Capsule</button>
                  <button className="btn w-100 text-start">The performance Chin Shop</button>
                  <button className="btn w-100 text-start">Top Rated Womens clothing</button>

                </div>
              </div>

            </div>
          )}

          {/* men section dropdown */}

          {activeDropdown === 'men' && (
            <div className="container">
              <h5>Men’s Collection</h5>

              <div className=' d-flex '>
                <div>
                  <h5 className='fw-normal'>HIGHLIGHTS</h5>
                  <button className="btn w-100 text-start">Shop The New Arrivals</button>
                  <button className="btn w-100 text-start">The Gift Guid For Women</button>
                  <button className="btn w-100 text-start">New Bottoms</button>
                  <button className="btn w-100 text-start">T-shirt Bundles</button>
                  <button className="btn w-100 text-start">New Tops</button>
                  <button className="btn w-100 text-start text-danger">Under $100</button>

                </div>

                <div>
                  <h5 className='fw-normal'>FEATURED SHOPS</h5>
                  <button className="btn w-100 text-start">The Holiday Outfitt</button>
                  <button className="btn w-100 text-start">Giftable Sweaters</button>
                  <button className="btn w-100 text-start">Uniform & Capsule</button>
                  <button className="btn w-100 text-start">The performance Chin Shop</button>
                  <button className="btn w-100 text-start">Top Rated Men's clothing</button>

                </div>
              </div>


            </div>
          )}

          {/* About section dropdown */}

          {activeDropdown === 'about' && (
            <div className="container">
              <h5>About Us</h5>
              <p>Learn more about our story and sustainability efforts.</p>
            </div>
          )}
        </div>
      )}



      {/* Search bar opens up on click */}

    </>

  )
}

export default Header
