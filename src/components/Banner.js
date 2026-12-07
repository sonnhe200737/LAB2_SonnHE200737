import React from 'react';
import { Carousel } from 'react-bootstrap';
import banner1 from '../assets/lab2_datas/banner1.jpg';
import banner2 from '../assets/lab2_datas/banner2.jpg';
import banner3 from '../assets/lab2_datas/banner3.jpg';

const Banner = () => {
  const slides = [
    {
      id: 1,
      title: 'DISCOVER YOUR MOVIE',
      description: 'Enjoy the latest movies and exciting cinema experiences.',
      image: banner1
    },
    {
      id: 2,
      title: 'SPECIAL MOVIE TICKET',
      description: 'Get special offers when booking your favorite movie tickets.',
      image: banner2
    },
    {
      id: 3,
      title: 'BOOK YOUR TICKETS NOW',
      description: 'Choose your favorite movie and book your tickets today.',
      image: banner3
    }
  ];

  return (
    <Carousel fade interval={3000} controls indicators className="mb-5">
      {slides.map((slide) => (
        <Carousel.Item key={slide.id}>
          <div style={{ height: '420px', overflow: 'hidden', position: 'relative' }}>
            <img
              className="d-block w-100 h-100"
              src={slide.image}
              alt={slide.title}
              style={{ objectFit: 'cover', filter: 'brightness(0.55)' }}
            />
          </div>
          <Carousel.Caption className="pb-4">
            <h2 className="fw-bold display-6 text-uppercase">{slide.title}</h2>
            <p className="fs-5">{slide.description}</p>
          </Carousel.Caption>
        </Carousel.Item>
      ))}
    </Carousel>
  );
};

export default Banner;