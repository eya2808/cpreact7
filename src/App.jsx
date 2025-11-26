import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./nav";
import Movies from "./Movies";
import MovieDetail from "./MovieDetail";

function App() {
  const initialMovies = [
    {
      id: 1,
      title: "Inception",
      description: "A mind-bending thriller",
      posterURL: "https://via.placeholder.com/150",
      rating: 5,
      trailer: "https://www.youtube.com/embed/YoHD9XEInc0"
    },
    {
      id: 2,
      title: "The Dark Knight",
      description: "Gotham's hero fights crime",
      posterURL: "https://via.placeholder.com/150",
      rating: 4,
      trailer: "https://www.youtube.com/embed/EXeTwQWrcwY"
    },
  ];

  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Movies initialMovies={initialMovies} />} />
        <Route path="/movie/:id" element={<MovieDetail movies={initialMovies} />} />
      </Routes>
    </Router>
  );
}

export default App;
