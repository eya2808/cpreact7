import { useState } from "react";
import { Link } from "react-router-dom";
import "./section.css";

// Filter Component
function Filter({ onFilter }) {
  const handleTitleChange = (e) => onFilter("title", e.target.value);
  const handleRatingChange = (e) => onFilter("rating", e.target.value);

  return (
    <div className="filter">
      <input type="text" placeholder="Search by title" onChange={handleTitleChange} />
      <input type="number" placeholder="Min rating" min="0" max="5" onChange={handleRatingChange} />
    </div>
  );
}

// Main Movies Component
function Movies({ initialMovies }) {
  const [movies, setMovies] = useState(initialMovies);
  const [filters, setFilters] = useState({ title: "", rating: 0 });
  const [newMovie, setNewMovie] = useState({
    title: "",
    description: "",
    posterURL: "",
    rating: 0,
    trailer: ""
  });

  // Helper to generate unique ID for new movies
  const generateId = () => (movies.length ? movies[movies.length - 1].id + 1 : 1);

  const handleFilter = (field, value) => {
    setFilters({ ...filters, [field]: field === "rating" ? Number(value) : value });
  };

  const handleAddMovie = () => {
    if (newMovie.title && newMovie.description && newMovie.posterURL && newMovie.rating && newMovie.trailer) {
      setMovies([...movies, { ...newMovie, id: generateId() }]);
      setNewMovie({ title: "", description: "", posterURL: "", rating: 0, trailer: "" });
    } else {
      alert("Please fill all fields!");
    }
  };

  const filteredMovies = movies.filter(
    (m) =>
      m.title.toLowerCase().includes(filters.title.toLowerCase()) &&
      m.rating >= filters.rating
  );

  return (
    <div>
      <Filter onFilter={handleFilter} />

      {/* Add Movie Form */}
      <div className="add-movie">
        <input
          type="text"
          placeholder="Title"
          value={newMovie.title}
          onChange={(e) => setNewMovie({ ...newMovie, title: e.target.value })}
        />
        <input
          type="text"
          placeholder="Description"
          value={newMovie.description}
          onChange={(e) => setNewMovie({ ...newMovie, description: e.target.value })}
        />
        <input
          type="text"
          placeholder="Poster URL"
          value={newMovie.posterURL}
          onChange={(e) => setNewMovie({ ...newMovie, posterURL: e.target.value })}
        />
        <input
          type="number"
          placeholder="Rating"
          min="0"
          max="5"
          value={newMovie.rating}
          onChange={(e) => setNewMovie({ ...newMovie, rating: Number(e.target.value) })}
        />
        <input
          type="text"
          placeholder="Trailer URL (embed link)"
          value={newMovie.trailer}
          onChange={(e) => setNewMovie({ ...newMovie, trailer: e.target.value })}
        />
        <button onClick={handleAddMovie}>Add Movie</button>
      </div>

      {/* Movie Cards */}
      <div className="list">
        {filteredMovies.map((movie) => (
          <div key={movie.id} className="card">
            <img src={movie.posterURL} alt={movie.title} className="poster" />
            <h2>{movie.title}</h2>
            <p>Rating: {movie.rating} ⭐</p>
            <Link to={`/movie/${movie.id}`}>View Details</Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Movies;
