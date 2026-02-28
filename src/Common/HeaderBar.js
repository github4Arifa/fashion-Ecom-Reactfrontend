import React from 'react'

const HeaderBar = () => {
  return (
    <>
    <ul className="container navbar-nav flex-wrap mb-lg-0 flex-row mb-2 mb-lg-0 gap-3 justify-content-center">
        <li className="nav-item">
          <a className="nav-link active" aria-current="page" href="#">
            Holiday Gifting
          </a>
        </li>

        <li className="nav-item">
          <a className="nav-link active" aria-current="page" href="#">
            New Arrivals
          </a>
        </li>

        <li className="nav-item">
          <a className="nav-link active" aria-current="page" href="#">
            Best Sellers
          </a>
        </li>

        <li className="nav-item">
          <a className="nav-link active" aria-current="page" href="#">
            Clothing
          </a>
        </li>

        <li className="nav-item">
          <a className="nav-link active" aria-current="page" href="#">
            Tops & Sweaters
          </a>
        </li>

        <li className="nav-item">
          <a className="nav-link active" aria-current="page" href="#">
            Pants & Jeans
          </a>
        </li>

        <li className="nav-item">
          <a className="nav-link active" aria-current="page" href="/Men/Outwear">
            Outerwear
          </a>
        </li>

        <li className="nav-item">
          <a className="nav-link active" aria-current="page" href="#">
            Shops & Bags
          </a>
        </li>
        <li className="nav-item">
          <a className="nav-link active text-danger" aria-current="page" href="#">
            Sale
          </a>
        </li>

      </ul>

    </>
    
  )
}

export default HeaderBar
