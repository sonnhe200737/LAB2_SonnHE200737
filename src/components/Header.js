import React from 'react';
import { Navbar, Nav, Container } from 'react-bootstrap';
import { FaFilm, FaTicketAlt } from 'react-icons/fa';

const Header = ({ totalTickets, activeFilter, setActiveFilter }) => {
  return (
    <Navbar bg="dark" variant="dark" expand="lg" sticky="top" className="shadow-sm">
      <Container>
        <Navbar.Brand
          href="#home"
          onClick={() => setActiveFilter('ALL')}
          className="fw-bold d-flex align-items-center gap-2"
        >
          <FaFilm className="text-warning" size={24} />
          <span>CINEMA TICKET: Nguyễn Sơn CINEMA</span>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto align-items-lg-center gap-2">
            <Nav.Link
              href="#movies"
              active={activeFilter === 'ALL'}
              onClick={() => setActiveFilter('ALL')}
            >
              Home
            </Nav.Link>
            <Nav.Link
              href="#movies"
              active={activeFilter === 'ALL'}
              onClick={() => setActiveFilter('ALL')}
            >
              Movies
            </Nav.Link>
            <Nav.Link
              href="#movies"
              active={activeFilter === 'NOW SHOWING'}
              onClick={() => setActiveFilter('NOW SHOWING')}
            >
              Now Showing
            </Nav.Link>
            <Nav.Link
              href="#movies"
              active={activeFilter === 'COMING SOON'}
              onClick={() => setActiveFilter('COMING SOON')}
            >
              Coming Soon
            </Nav.Link>
            <Nav.Link
              href="#my-tickets"
              className="d-flex align-items-center gap-1 fw-semibold text-warning"
            >
              <FaTicketAlt />
              <span>My Tickets ({totalTickets})</span>
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Header;