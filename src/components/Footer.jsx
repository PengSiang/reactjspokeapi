import React from "react";

const Footer = () => {
  return (
    <div className="container-fluid">
      <footer className="row mx-auto tm-footer">
        <div className="col-md-6 px-0">
          Copyright 2021 Astro Motion Company Limited. All rights reserved.
        </div>
        <div className="col-md-6 px-0 tm-footer-right">
          Designed by{" "}
          <a
            rel="sponsored"
            href="https://templatemo.com"
            target="_blank"
            className="tm-link-white"
          >
            TemplateMo
          </a>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
