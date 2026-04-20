import React from "react";
import "./Footer.scss";
import { BsGithub, BsLinkedin, BsTwitter, BsYoutube } from "react-icons/bs";
import logo from "../../assets/wave solution logo.webp";
import { FaInstagram } from "react-icons/fa";
import { SlSocialFacebook } from "react-icons/sl";
import { SlSocialGoogle } from "react-icons/sl";
import { Helmet } from "react-helmet";

const Footer = () => {
  <Helmet>
    <title>Wave Solutions | Web Development & Digital Services</title>
    <meta
      name="description"
      content="Wave Solutions offers professional web development, digital marketing, and custom software services for businesses."
    />
    <meta
      name="keywords"
      content="Wave Solutions, web development, digital marketing, software company"
    />
  </Helmet>;

  return (
    <>
      <footer className="footer_parent">
        <div class="overlay_img"></div>
        <div className="footer_cont">
          <div className="footer_brand">
            <div className="brand_logo">
              <img src={logo} alt="Wave Solutions" />
              <div>
                <p>
                  Making work feel like play. The delightfully simple platform
                  trusted by 2,000+ teams worldwide. Lorem ipsum dolor sit amet,
                  consectetur adipisicing elit. Aperiam, iure.
                </p>
              </div>
            </div>
          </div>

          <div className="footer_links">
            <div className="link_col">
              <h4>Pages</h4>
              <a href="/about">About Us</a>
              <a href="/projects">Projects</a>
              <a href="/services">Services</a>
              <a href="/clients">Clients</a>
              <a href="/blog">Blog</a>
            </div>

            <div className="link_col">
              <h4>Support</h4>
              <a href="/privacy">Privacy and Policy</a>
              <a href="/terms">Terms and Conditions</a>
            </div>

            <div className="link_col">
              <h4>Social Icons</h4>
              <div class="social_icons_grp">
                <a href="#" aria-label="Instagram">
                  <FaInstagram />
                </a>
                <a href="#" aria-label="GitHub">
                  <SlSocialFacebook />
                </a>
                <a href="#" aria-label="LinkedIn">
                  <SlSocialGoogle />
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>

      <div className="after_footer parent">
        <div className="cont">
          <p>© 2026 Wave Solutions. All rights reserved.</p>
        </div>
      </div>
    </>
  );
};

export default Footer;
