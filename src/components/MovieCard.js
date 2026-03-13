import { useNavigate } from 'react-router-dom'
import { IMAGE_BASE_URL } from '../constants'
import './MovieCard.css'

function MovieCard({ movie }) {
  const navigate = useNavigate()
  const { id, title, poster_path: posterPath, vote_average: voteAverage } = movie

  const rating = voteAverage ? Number(voteAverage).toFixed(1) : 'N/A'

  let ratingColor = '#e50914'
  if (voteAverage >= 7) {
    ratingColor = '#4caf50'
  } else if (voteAverage >= 5) {
    ratingColor = '#f5a623'
  }

  return (
    <div className="movie-card" onClick={() => navigate(`/movie/${id}`)}>
      <div className="card-poster">
        {posterPath ? (
          <img src={`${IMAGE_BASE_URL}${posterPath}`} alt={title} loading="lazy" />
        ) : (
          <div className="card-no-image">
            <span>🎬</span>
            <p>No Image</p>
          </div>
        )}
        <div className="card-rating" style={{ color: ratingColor }}>
          ⭐ {rating}
        </div>
      </div>
      <div className="card-body">
        <h3 className="card-title">{title}</h3>
        <button
          type="button"
          className="view-details-btn"
          onClick={e => { e.stopPropagation(); navigate(`/movie/${id}`) }}
        >
          View Details
        </button>
      </div>
    </div>
  )
}

export default MovieCard
