import MovieCard from './MovieCard'
import './MovieGrid.css'

function MovieGrid({movies}) {
  if (!movies || movies.length === 0) {
    return (
      <div className="grid-empty">
        <span>🎬</span>
        <p>No movies found.</p>
      </div>
    )
  }
  return (
    <div className="movie-grid">
      {movies.map(movie => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  )
}

export default MovieGrid
