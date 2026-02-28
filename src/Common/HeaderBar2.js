import React from 'react'


const HeaderBar2 = () => {





  return (
    <>
        <ul className="container navbar-nav flex-wrap mb-lg-0 flex-row mb-2 mb-lg-0 gap-3 justify-content-center">
        <li className="nav-item">
          <a className="nav-link active" aria-current="page" href="/About">
           About
          </a>
        </li>

        <li className="nav-item">
          <a className="nav-link active" aria-current="page" href="/Stores" >
            Stores
          </a>
        </li>

        <li className="nav-item">
          <a className="nav-link active" aria-current="page" href="#">
           Factories
          </a>
        </li>

        <li className="nav-item">
          <a className="nav-link active" aria-current="page" href="#">
           Environmental Initiatives
          </a>
        </li>

        <li className="nav-item">
          <a className="nav-link active" aria-current="page" href="#">
            Our Carbon Commitment
          </a>
        </li>

        <li className="nav-item">
          <a className="nav-link active" aria-current="page" href="#">
            Annual Impact Report
          </a>
        </li>

        <li className="nav-item">
          <a className="nav-link active" aria-current="page" href="/CleanerFashion">
           Cleaner Fashion
          </a>
        </li>

      </ul>
    </>
  )
}

export default HeaderBar2
