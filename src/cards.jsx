import React from 'react'
import Card from 'react-bootstrap/Card';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import './card.css';
import Footer from './footer';
export default function Cards() {
  return (
    <div className="room-section" style={{backgroundColor: '#ebebebff'}}>
      <h1 className="room-heading">
        <span className="red-line">'</span> OUR ROOMS <span className="red-line">'</span>
      </h1>
      <p className="room-subtitle">Lorem Ipsum available, but the majority have suffered</p>
      <Row xs={1} md={3} className="g-9">

        <Col>
          <Card className="room-card">
            <Card.Img variant="top" src="https://themewagon.github.io/keto/images/room1.jpg" />
            <Card.Body>
              <Card.Title className="room-title">Bed Room</Card.Title>
              <Card.Text className="room-text">
                If you are going to use a passage of Lorem Ipsum, you need to be sure there
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>

        <Col>
          <Card className="room-card">
            <Card.Img variant="top" src="https://themewagon.github.io/keto/images/room2.jpg" />
            <Card.Body>
              <Card.Title className="room-title">Bed Room</Card.Title>
              <Card.Text className="room-text">
                This card has supporting text below as a natural lead-in to additional content.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>

        <Col>
          <Card className="room-card">
            <Card.Img variant="top" src="https://themewagon.github.io/keto/images/room3.jpg" />
            <Card.Body>
              <Card.Title className="room-title">Bed Room</Card.Title>
              <Card.Text className="room-text">
                This is a wider card with supporting text to show equal height action.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>

        <Col>
          <Card className="room-card">
            <Card.Img variant="top" src="https://themewagon.github.io/keto/images/room4.jpg" />
            <Card.Body>
              <Card.Title className="room-title">Bed Room</Card.Title>
              <Card.Text className="room-text">
                This is a wider card with supporting text as a natural lead-in to content.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>

        <Col>
          <Card className="room-card">
            <Card.Img variant="top" src="https://themewagon.github.io/keto/images/room5.jpg" />
            <Card.Body>
              <Card.Title className="room-title">Bed Room</Card.Title>
              <Card.Text className="room-text">
                This card has supporting text below as a natural lead-in.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>

        <Col>
          <Card className="room-card">
            <Card.Img variant="top" src="https://themewagon.github.io/keto/images/room6.jpg" />
            <Card.Body>
              <Card.Title className="room-title">Bed Room</Card.Title>
              <Card.Text className="room-text">
                This is a wider card with supporting text below as content.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>

      </Row>
    
    </div>
  );
}
