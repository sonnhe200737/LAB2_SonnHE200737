import React from 'react';
import { Container, Table, Alert } from 'react-bootstrap';
import { FaTicketAlt } from 'react-icons/fa';

const MyTickets = ({ purchasedTickets }) => {
  const grandTotal = purchasedTickets.reduce(
    (sum, item) => sum + item.quantity * item.price,
    0
  );

  return (
    <Container id="my-tickets" className="mb-5">
      <h3 className="fw-bold text-uppercase mb-3 d-flex align-items-center gap-2 border-bottom pb-2">
        <FaTicketAlt className="text-primary" />
        <span>My Tickets</span>
      </h3>

      {purchasedTickets.length === 0 ? (
        <Alert variant="info">
          You have not purchased any tickets yet. Select a movie above and click{' '}
          <strong>Buy Ticket</strong>!
        </Alert>
      ) : (
        <Table striped bordered hover responsive className="shadow-sm align-middle">
          <thead className="table-dark">
            <tr>
              <th>#</th>
              <th>Movie Name</th>
              <th>Number of Tickets</th>
              <th>Ticket Price</th>
              <th>Total Price</th>
            </tr>
          </thead>
          <tbody>
            {purchasedTickets.map((ticket, index) => (
              <tr key={ticket.movieId}>
                <td>{index + 1}</td>
                <td className="fw-semibold">{ticket.movieName}</td>
                <td>{ticket.quantity}</td>
                <td>{ticket.price.toLocaleString('vi-VN')} VND</td>
                <td className="fw-bold text-success">
                  {(ticket.quantity * ticket.price).toLocaleString('vi-VN')} VND
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="table-secondary fw-bold">
              <td colSpan={4} className="text-end">
                Grand Total:
              </td>
              <td className="text-danger fs-5">
                {grandTotal.toLocaleString('vi-VN')} VND
              </td>
            </tr>
          </tfoot>
        </Table>
      )}
    </Container>
  );
};

export default MyTickets;