import React, { useState, useEffect } from "react";

const API_KEY = "YOUR_API_KEY_HERE"; // Replace with your OMDb API key

function App() {
  const [query, setQuery] = useState("Batman");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchMovies = async (searchTerm) => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch(
        `https://www.omdbapi.com/?apikey=${API_KEY}&s=${searchTerm.trim()}`
      );
      const data = await res.json();

      if (data.Response === "True") {
        setMovies(data.Search);
      } else {
        setError(data.Error || "No movies found.");
        setMovies([]);
      }
    } catch (err) {
      setError("Failed to fetch data.");
      setMovies([]);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchMovies(query);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim() === "") {
      setError("Please enter a movie title.");
      return;
    }
    fetchMovies(query);
  };

  return (
    <div className="app">
      <style>{`
        .app {
          font-family: 'Arial', sans-serif;
          background: #f4f4f4;
          min-height: 100vh;
          padding: 2rem;
          text-align: center;
        }

        h1 {
          color: #333;
        }

        form {
          margin: 1rem auto 2rem;
          display: flex;
          justify-content: center;
          gap: 0.5rem;
          flex-wrap: wrap;
        }

        input {
          padding: 0.6rem;
          font-size: 1rem;
          border-radius: 6px;
          border: 1px solid #ccc;
          width: 250px;
        }

        button {
          padding: 0.6rem 1rem;
          font-size: 1rem;
          background-color: #007bff;
          color: white;
          border: none;
          border-radius: 6px;
          cursor: pointer;
        }

        .movies {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 1.5rem;
          margin-top: 2rem;
        }

        .movie-card {
          background: white;
          padding: 1rem;
          border-radius: 10px;
          box-shadow: 0 4px 12px rgba(0,0,0,0.1);
          text-align: left;
        }

        .movie-card img {
          width: 100%;
          height: 320px;
          object-fit: cover;
          border-radius: 8px;
          margin-bottom: 0.8rem;
        }

        .error {
          color: red;
          font-weight: bold;
          margin-top: 1rem;
        }

        .loading {
          font-size: 1.2rem;
          margin-top: 2rem;
        }

        @media (max-width: 500px) {
          input {
            width: 100%;
          }

          .movie-card img {
            height: auto;
          }
        }
      `}</style>

      <h1>🎬 Movie Search App</h1>
      <form onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Search movies..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>

      {loading && <div className="loading">Loading movies...</div>}
      {error && <div className="error">⚠️ {error}</div>}

      <div className="movies">
        {movies.map((movie) => (
          <div className="movie-card" key={movie.imdbID}>
            <img
              src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/300x450?text=No+Image"}
              alt={movie.Title}
            />
            <h3>{movie.Title}</h3>
            <p><strong>Year:</strong> {movie.Year}</p>
            <p><strong>Type:</strong> {movie.Type}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
