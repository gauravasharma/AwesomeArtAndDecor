
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Carousel from 'react-bootstrap/Carousel';
import homepage from '../Images/homepage.PNG'
import Card from 'react-bootstrap/Card';
import mission from '../Images/mission.jpg'
import values from '../Images/values.jpg'
import culture from '../Images/culture.jpg'
import Stack from 'react-bootstrap/Stack';
import React from 'react'
import { Link } from 'react-router-dom';
import ReactPlayer from 'react-player'
import BirdArt from '../Images/BirdArt.jpg';
import Acquarium from '../Images/Acquarium.jpg';
import './Home.css';

export default function Home() {
    const bestSellers = [
        { src: Acquarium, alt: 'Aquarium-themed painting' },
        { src: BirdArt, alt: 'Colourful stacked birds painting' },
    ];
     return (
         <Container fluid className="home-container">
            <Row className="main-row">
                <Col xs={12} lg={8} className="left-column">
                    <Row className="hero-section">
                        <Col>
                            <Carousel className="hero-carousel" interval={4000}>
                                <Carousel.Item>
                                    <img className="d-block w-100 hero-image" src={homepage} alt="Featured handcrafted artwork" />
                                </Carousel.Item>
                                <Carousel.Item>
                                    <img className="d-block w-100 hero-image" src={BirdArt} alt="Colourful stacked birds painting" />
                                </Carousel.Item>
                                <Carousel.Item>
                                    <img className="d-block w-100 hero-image" src={Acquarium} alt="Aquarium-themed painting" />
                                </Carousel.Item>
                            </Carousel>
                        </Col>
                    </Row>
                    <Row className="cards-section">
                        <Col>
                            <Row className="cards-row">
                                <Col xs={12} md={4} className="card-col">
                                    <Card className="info-card">
                                        <Card.Img variant="top" src={mission} className="card-image" loading="lazy" alt="" />
                                        <Card.Body>
                                            <Card.Title>Mission</Card.Title>
                                            <Card.Text className="card-text">
                                                "To offer wide range of handcrafted products."
                                            </Card.Text>
                                            <Card.Link as={Link} to="/about" className="card-link">Read more</Card.Link>
                                        </Card.Body>
                                    </Card>
                                </Col>
                                <Col xs={12} md={4} className="card-col">
                                    <Card className="info-card">
                                        <Card.Img variant="top" src={values} className="card-image" loading="lazy" alt="" />
                                        <Card.Body>
                                            <Card.Title>Values</Card.Title>
                                            <Card.Text className="card-text">
                                                Be passionate and determined, and Pursue growth and learning.
                                            </Card.Text>
                                            <Card.Link as={Link} to="/about" className="card-link">Read more</Card.Link>
                                        </Card.Body>
                                    </Card>
                                </Col>
                                <Col xs={12} md={4} className="card-col">
                                    <Card className="info-card">
                                        <Card.Img variant="top" src={culture} className="card-image" loading="lazy" alt="" />
                                        <Card.Body>
                                            <Card.Title>Culture</Card.Title>
                                            <Card.Text className="card-text">
                                                Customer-centric approach, integrity, innovation and celebrating success.
                                            </Card.Text>
                                            <Card.Link as={Link} to="/about" className="card-link">Read more</Card.Link>
                                        </Card.Body>
                                    </Card>
                                </Col>
                            </Row>
                        </Col>
                    </Row>
                </Col>
                <Col xs={12} lg={4} className="right-column">
                    <Stack className="sidebar-stack">
                        <div className="journey-section">
                            <Card className="section-card">
                                <Card.Body>
                                    <Card.Title>My Journey</Card.Title>
                                </Card.Body>
                            </Card>
                            <div className="video-container">
                                <ReactPlayer url='https://www.youtube.com/shorts/XcRveXEUvEo' width='100%' height='100%' className="react-player" controls />
                            </div>
                        </div>
                        <div className="bestsellers-section">
                            <Card className="section-card">
                                <Card.Body>
                                    <Card.Title>Best Sellers</Card.Title>
                                </Card.Body>
                            </Card>
                            <div className="photo-album-container">
                                <div className="bestseller-grid">
                                    {bestSellers.map((p) => (
                                        <Link to="/gallery" key={p.alt} className="bestseller-item">
                                            <img src={p.src} alt={p.alt} loading="lazy" />
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </Stack>
                </Col>
            </Row>
         </Container>
     );
}