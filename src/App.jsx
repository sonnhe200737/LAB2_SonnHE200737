import React, { useState, useEffect } from 'react';
import Header from './components/Header.js';
import Banner from './components/Banner.js';
import MoviesList from './components/MovieList.js';
import MyTickets from './components/MyTickets.js';
import Footer from './components/Footer.js';
import { initialMovies } from './data/movies.js';
import './App.css';

function App() {
  const [movies, setMovies] = useState(initialMovies);
  const [purchasedTickets, setPurchasedTickets] = useState([]);
  const [activeFilter, setActiveFilter] = useState('ALL');

  const totalTickets = purchasedTickets.reduce(
    (total, item) => total + item.quantity,
    0
  );

  useEffect(() => {
    document.title = `CINEMA TICKET (${totalTickets}) - Nguyễn Sơn`;
  }, [totalTickets]);

  const handleBuyTicket = (selectedMovie) => {
    if (selectedMovie.availableTickets <= 0) return;

    setMovies((prevMovies) =>
      prevMovies.map((movie) =>
        movie.id === selectedMovie.id
          ? {
              ...movie,
              availableTickets: movie.availableTickets - 1,
              soldTickets: movie.soldTickets + 1
            }
          : movie
      )
    );

    setPurchasedTickets((prevTickets) => {
      const existingTicket = prevTickets.find(
        (item) => item.movieId === selectedMovie.id
      );
      if (existingTicket) {
        return prevTickets.map((item) =>
          item.movieId === selectedMovie.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [
        ...prevTickets,
        {
          movieId: selectedMovie.id,
          movieName: selectedMovie.name,
          price: selectedMovie.price,
          quantity: 1
        }
      ];
    });
  };

  return (
    <div className="d-flex flex-column min-vh-100 bg-light">
      <Header
        totalTickets={totalTickets}
        activeFilter={activeFilter}
        setActiveFilter={setActiveFilter}
      />
      <main className="flex-grow-1">
        <Banner />
        <MoviesList
          movies={movies}
          activeFilter={activeFilter}
          onBuyTicket={handleBuyTicket}
        />
        <MyTickets purchasedTickets={purchasedTickets} />
      </main>
      <Footer />
    </div>
  );
}

export default App;