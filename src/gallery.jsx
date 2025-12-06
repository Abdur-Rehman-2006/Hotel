import React from 'react';
import { Card, Row, Col, Container } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import './gallery.css'; 
import Footer from './footer';

export default function Gallery() {
  const images = [
    "https://themewagon.github.io/keto/images/gallery1.jpg",
    "https://themewagon.github.io/keto/images/gallery2.jpg",
    "https://themewagon.github.io/keto/images/gallery3.jpg",
    "https://themewagon.github.io/keto/images/gallery4.jpg",
    "https://themewagon.github.io/keto/images/gallery5.jpg",
    "https://themewagon.github.io/keto/images/gallery6.jpg",
    "https://themewagon.github.io/keto/images/gallery7.jpg",
    "https://themewagon.github.io/keto/images/gallery8.jpg"
  ];

  return (
    <Container>
      <h1 className="gallery-heading text-center my-5">
        <span className="red-line">'</span> OUR ROOMS <span className="red-line">'</span>
      </h1>
      <Row>
        {images.map((img, index) => (
          <Col key={index} xs={12} sm={6} md={4} lg={3} className="mb-4">
            <Card className="gallery-card">
              <Card.Img variant="top" src={img} className="gallery-img" />
            </Card>
          </Col>
        ))}
      </Row>
      
    </Container>
  );
}
