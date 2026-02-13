import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [movies, setMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Fetch all movies on load
  useEffect(() => {
    fetch('/api/movies')
      .then((res) => res.json())
      .then((data) => setMovies(data.data))
      .catch(console.error);
  }, []);

  // Open modal for a specific movie
  const openModal = (id) => {
    fetch(`/api/movies/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setSelectedMovie(data.data);
        setIsModalOpen(true);
      })
      .catch(console.error);
  };

  // Close modal
  const closeModal = () => {
    setSelectedMovie(null);
    setIsModalOpen(false);
  };

  return (
    <div className="container">
      <h1>Movies List</h1>
      <div className="grid">
        {movies.map((movie) => (
          <div key={movie.id} className="card" onClick={() => openModal(movie.id)}>
            <h2>{movie.title}</h2>
            <p>{movie.tagline}</p>
            <p>⭐ {movie.vote_average}/10</p>
          </div>
        ))}
      </div>

      {/* Modal popup */}
      {isModalOpen && selectedMovie && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={closeModal}>
              &times;
            </button>
            <h2>{selectedMovie.title}</h2>
            <p><strong>Tagline:</strong> {selectedMovie.tagline}</p>
            <p><strong>Vote Average:</strong> {selectedMovie.vote_average}/10</p>
            <p><strong>Release Date:</strong> {new Date(selectedMovie.release_date).toLocaleDateString()}</p>
            <p><strong>Runtime:</strong> {selectedMovie.runtime} minutes</p>

            {/* Rating distribution */}
            {selectedMovie.ratings && (
              <div>
                <h3>Rating Distribution:</h3>
                <ul>
                  {Object.entries(selectedMovie.ratings).map(([rating, count]) => (
                    <li key={rating}>
                      {rating} stars: {count} votes
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
