import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import MovieCard from './MovieCard.js';

const MoviesList = ({ movies, activeFilter, onBuyTicket }) => {
  const filteredMovies =
    activeFilter === 'ALL'
      ? movies
      : movies.filter((movie) => movie.status === activeFilter);

  return (
    <Container id="movies" className="mb-5">
      <div className="d-flex justify-content-between align-items-center mb-4 border-bottom pb-2">
        <h3 className="fw-bold text-uppercase mb-0">
          {activeFilter === 'ALL' ? 'NOW SHOWING & MOVIES' : activeFilter}
        </h3>
        <span className="text-muted">Showing {filteredMovies.length} movies</span>
      </div>

      <Row xs={1} md={2} lg={3} className="g-4">
        {filteredMovies.map((movie) => (
          <Col key={movie.id}>
            <MovieCard movie={movie} onBuyTicket={onBuyTicket} />
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default MoviesList;