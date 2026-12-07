import React from 'react';
import { Card, Button, Badge } from 'react-bootstrap';
import { FaTicketAlt } from 'react-icons/fa';

const MovieCard = ({ movie, onBuyTicket }) => {
  const isOutOfStock = movie.availableTickets === 0;

  return (
    <Card className="h-100 shadow-sm border-0">
      <div style={{ height: '240px', overflow: 'hidden' }}>
        <Card.Img
          variant="top"
          src={movie.image}
          alt={movie.name}
          className="h-100 w-100"
          style={{ objectFit: 'cover' }}
        />
      </div>
      <Card.Body className="d-flex flex-column">
        <div className="d-flex justify-content-between align-items-start mb-2">
          <Card.Title className="fw-bold mb-0">{movie.name}</Card.Title>
          {isOutOfStock ? (
            <Badge bg="danger">OUT OF STOCK</Badge>
          ) : (
            <Badge bg="success">AVAILABLE</Badge>
          )}
        </div>

        <Card.Text className="text-muted small mb-2">
          <strong>Genre:</strong> {movie.genre}
        </Card.Text>

        <Card.Text className="mb-1">
          <strong>Ticket Price:</strong>{' '}
          <span className="text-primary fw-bold">
            {movie.price.toLocaleString('vi-VN')} VND
          </span>
        </Card.Text>

        <Card.Text className="mb-1">
          <strong>Available Tickets:</strong> {movie.availableTickets}
        </Card.Text>

        <Card.Text className="mb-3">
          <strong>Sold Tickets:</strong> {movie.soldTickets}
        </Card.Text>

        <Button
          variant={isOutOfStock ? 'secondary' : 'primary'}
          className="mt-auto w-100 d-flex align-items-center justify-content-center gap-2 fw-semibold"
          disabled={isOutOfStock}
          onClick={() => onBuyTicket(movie)}
        >
          <FaTicketAlt />
          <span>{isOutOfStock ? 'OUT OF STOCK' : 'Buy Ticket'}</span>
        </Button>
      </Card.Body>
    </Card>
  );
};

export default MovieCard;