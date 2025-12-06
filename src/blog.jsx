
import React from 'react';
import { Card, CardGroup, Container } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import './blog.css';
import Footer from './footer';

export default function Blog() {
  return (
    <div className="blog-section">
      <br></br>
      <Container>
        <h1 className="about-heading text-center" style={{color:'white'}}>
          <span className="red-line">'</span> ABOUT US <span className="red-line">'</span>
        </h1>
        <p className="about-text text-center">
          Lorem Ipsum available, but the majority have suffered
        </p>
        <CardGroup className="blog-cards">
          <Card className="blog-card">
            <Card.Img variant="top" src="https://themewagon.github.io/keto/images/blog1.jpg" />
            <Card.Body>
              <Card.Title style={{ fontFamily: 'cursive', textAlign: 'center', fontSize: '28px',   fontWeight: 'bold', color: '#000'     }}>Bed Room</Card.Title>
              <Card.Subtitle style={{fontFamily:'cursive',textAlign:'center',color:'red', fontWeight: 'bold'}}>The standard chunk</Card.Subtitle>
              <Card.Text>
                This card has supporting text below as a natural lead-in to
                additional content.
              </Card.Text>
            </Card.Body>
          </Card>

          <Card className="blog-card">
            <Card.Img variant="top" src="https://themewagon.github.io/keto/images/blog2.jpg" />
            <Card.Body>
              <Card.Title style={{ fontFamily: 'cursive', textAlign: 'center', fontSize: '28px',   fontWeight: 'bold', color: '#000'     }}>Bed Room</Card.Title>
              <Card.Subtitle style={{fontFamily:'cursive',textAlign:'center',color:'red', fontWeight: 'bold'}}>The standard chunk</Card.Subtitle>
              <Card.Text>
                This card has supporting text below as a natural lead-in to
                additional content.
              </Card.Text>
            </Card.Body>
          
          </Card>

          <Card className="blog-card">
            <Card.Img variant="top" src="https://themewagon.github.io/keto/images/blog3.jpg" />
            <Card.Body>
             <Card.Title style={{ fontFamily: 'cursive', textAlign: 'center', fontSize: '28px',   fontWeight: 'bold', color: '#000'     }}>Bed Room</Card.Title>
              <Card.Subtitle style={{fontFamily:'cursive',textAlign:'center',color:'red', fontWeight: 'bold'}}>The standard chunk</Card.Subtitle>
               <Card.Text>
                This card has supporting text below as a natural lead-in to
                additional content.
              </Card.Text>
            </Card.Body>
          </Card>
        </CardGroup>
      </Container>
   
    </div>
  );
}
