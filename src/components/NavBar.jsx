import React from "react";

const NavBar = () => {
  return (
    <div>
      <div className="container-fluid">
        <div className="row">
          <div className="col-xs-12">
            <div className="cd-slider-nav">
              <nav className="navbar navbar-expand-lg" id="tm-nav">
                <a className="navbar-brand" href="/#">
                  Astro Motion - Poke API
                </a>
                <button
                  className="navbar-toggler"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#navbar-supported-content"
                  aria-controls="navbarResponsive"
                  aria-expanded="false"
                  aria-label="Toggle navigation"
                >
                  <span className="navbar-toggler-icon"></span>
                </button>
                <div
                  className="collapse navbar-collapse"
                  id="navbar-supported-content"
                >
                  <ul className="navbar-nav mb-2 mb-lg-0">
                    <li className="nav-item">
                      <a
                        className="nav-link"
                        aria-current="page"
                        href="/#"
                        data-no="1"
                      >
                        Home
                      </a>
                      <div className="circle"></div>
                    </li>
                    <li className="nav-item">
                      <a className="nav-link" href="/#gallery" data-no="2">
                        Gallery
                      </a>
                      <div className="circle"></div>
                    </li>
                    <li className="nav-item">
                      <a className="nav-link" href="/#about" data-no="3">
                        About
                      </a>
                      <div className="circle"></div>
                    </li>
                    <li className="nav-item">
                      <a className="nav-link" href="/#game" data-no="4">
                        Pokemon Game
                      </a>
                      <div className="circle"></div>
                    </li>
                    <li className="nav-item">
                      <a className="nav-link" href="/#snake" data-no="5">
                        Snake
                      </a>
                      <div className="circle"></div>
                    </li>
                  </ul>
                </div>
              </nav>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NavBar;
