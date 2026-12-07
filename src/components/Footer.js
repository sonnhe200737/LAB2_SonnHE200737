import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { FaFilm } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-dark text-light py-4 mt-auto">
      <Container>
        <Row className="gy-3">
          <Col md={6}>
            <h5 className="fw-bold text-warning d-flex align-items-center gap-2">
              <FaFilm />
              <span>CINEMA TICKET</span>
            </h5>
            <p className="mb-1">
              <strong>Contact Information:</strong> Hoa Lac Hi-Tech Park, Thach That, Ha Noi
            </p>
            <p className="mb-0 text-secondary">
              &copy; {new Date().getFullYear()} CINEMA TICKET. All rights reserved.
            </p>
          </Col>
          <Col md={6} className="text-md-end">
            <h6 className="fw-bold text-uppercase text-info">Student Information</h6>
            <p className="mb-1">
              <strong>Student Name:</strong> Nguyễn Sơn
            </p>
            <p className="mb-1">
              <strong>Student ID:</strong> HE200737
            </p>
            <p className="mb-1">
              <strong>Class Name:</strong> SE2077
            </p>
            <p className="mb-0">
              <strong>Email Address:</strong> ngsondzai02032006@gmail.com
            </p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;