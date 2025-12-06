import React from "react";
import Carousel from "react-bootstrap/Carousel";
import BookingCalendar from "./calendar";
import About from "./About";
import { Card } from "react-bootstrap";
import Cards from "./Cards";
import Gallery from "./Gallery";
import Blog from "./Blog";
import Contact from "./Contact";
import Footer from "./footer";

export default function Home() {
  return (
    <div className="w-full relative">
      <Carousel interval={1500}>
        <Carousel.Item className="relative">
          <img
            className="d-block w-100"
            src="https://themewagon.github.io/keto/images/banner1.jpg"
         
          />
          <div className="position-absolute top-0 start-0 w-100 h-100 bg-dark bg-opacity-25"></div>
          <div className="position-absolute top-50 start-0 translate-middle-y ms-4 z-20">
            <BookingCalendar />
          </div>
        </Carousel.Item>
        <Carousel.Item className="relative">
          <img
            className="d-block w-100"
            src="https://themewagon.github.io/keto/images/banner2.jpg"
            
          />
          <div className="position-absolute top-0 start-0 w-100 h-100 bg-dark bg-opacity-25"></div>
          <div className="position-absolute top-50 start-0 translate-middle-y ms-4 z-20">
            <BookingCalendar />
          </div>
        </Carousel.Item>
        <Carousel.Item className="relative">
          <img
            className="d-block w-100"
            src="https://themewagon.github.io/keto/images/banner3.jpg"
         
          />
          <div className="position-absolute top-0 start-0 w-100 h-100 bg-dark bg-opacity-25"></div>
          <div className="position-absolute top-50 start-0 translate-middle-y ms-4 z-20">
            <BookingCalendar />
          </div>
        </Carousel.Item>
      </Carousel>
      <About />
      <Cards />
      <Gallery />
      <Blog />
      <Contact />
 
    </div>
    
  );
}
