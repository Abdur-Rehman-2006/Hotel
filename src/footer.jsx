import React from "react";
import "./footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">

       
        <div className="footer-col">
          <h3 className="footer-title">Contact US</h3>

          <p className="footer-item">
            <i className="fas fa-map-marker-alt"></i> Address
          </p>
          <p className="footer-item">
            <i className="fas fa-phone"></i> +01 1234569540
          </p>
          <p className="footer-item">
            <i className="fas fa-envelope"></i> demo@gmail.com
          </p>
        </div>

     
        <div className="footer-col">
          <h3 className="footer-title">Menu Link</h3>

          <ul className="footer-links">
            <li><a href="#">Home</a></li>
            <li><a href="#">about</a></li>
            <li><a href="#">Our Room</a></li>
            <li><a href="#">Gallery</a></li>
            <li><a href="#">Blog</a></li>
            <li><a href="#">Contact Us</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h3 className="footer-title">News letter</h3>

          <input 
            type="text" 
            placeholder="Enter Email" 
            className="newsletter-input" 
          />

          <button className="subscribe-btn">SUBSCRIBE</button>

          <div className="social-icons">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-facebook-f"></i>
            </a>

            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-twitter"></i>
            </a>

            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-instagram"></i>
            </a>

            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-linkedin-in"></i>
            </a>

            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-youtube"></i>
            </a>
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        © 2025 All Rights Reserved. Design by OG-Developer
        <br />
      
      </div>
    </footer>
  );
}
