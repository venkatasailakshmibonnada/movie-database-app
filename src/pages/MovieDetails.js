import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import Loader from '../components/Loader'
import { API_KEY, IMAGE_BASE_URL } from '../constants'
import './MovieDetails.css'

function MovieDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [movie, setMovie] = useState(null)
  const [cast, setCast] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchAll = async () => {
      setLoading(true)
      setError('')
      try {
        const [movieRes, creditsRes] = await Promise.all([
          fetch(`/tmdb/3/movie/${id}?api_key=${API_KEY}&language=en-US`),
          fetch(`/tmdb/3/movie/${id}/credits?api_key=${API_KEY}&language=en-US`),
        ])
        if (!movieRes.ok || !creditsRes.ok) throw new Error('fetch failed')
        const movieData = await movieRes.json()
        const creditsData = await creditsRes.json()
        setMovie(movieData)
        setCast((creditsData.cast || []).slice(0, 20))
      } catch (err) {
        setError('Failed to load movie details.')
      } finally {
        setLoading(false)
      }
    }
    fetchAll()
  }, [id])

  if (loading) return <div className="details-page"><Loader /></div>
  if (error) return <div className="details-page"><p className="details-error">{error}</p></div>
  if (!movie) return null

  const {
    title,
    poster_path: posterPath,
    vote_average: voteAverage,
    runtime,
    genres,
    release_date: releaseDate,
    overview,
  } = movie

  const rating = voteAverage ? Number(voteAverage).toFixed(1) : 'N/A'
  const hours = Math.floor((runtime || 0) / 60)
  const mins = (runtime || 0) % 60
  const duration = runtime ? `${hours}h ${mins}m` : 'N/A'
  const year = releaseDate ? releaseDate.slice(0, 4) : ''

  let ratingCol = '#e50914'
  if (voteAverage >= 7) { ratingCol = '#4caf50' }
  else if (voteAverage >= 5) { ratingCol = '#f5a623' }

  return (
    <div className="details-page">
      <button type="button" className="back-btn" onClick={() => navigate(-1)}>← Back</button>
      <section className="movie-details-section">
        <div className="details-poster-wrap">
          {posterPath
            ? <img className="details-poster" src={`${IMAGE_BASE_URL}${posterPath}`} alt={title} />
            : <div className="details-no-poster">🎬</div>}
        </div>
        <div className="details-info">
          <h1 className="details-title">{title}</h1>
          {year && <p className="details-year">{year}</p>}
          <div className="details-badges">
            <span className="badge badge-rating" style={{ color: ratingCol }}>⭐ {rating}</span>
            <span className="badge">{duration}</span>
            {(genres || []).slice(0, 4).map(g => (
              <span key={g.id} className="badge badge-genre">{g.name}</span>
            ))}
          </div>
          {overview && (
            <>
              <span className="field-label">Overview</span>
              <p className="details-overview">{overview}</p>
            </>
          )}
        </div>
      </section>
      {cast.length > 0 && (
        <section className="cast-section">
          <h2 className="cast-heading">Cast</h2>
          <div className="cast-grid">
            {cast.map(member => (
              <div key={member.cast_id || member.id} className="cast-card">
                {member.profile_path
                  ? <img className="cast-photo" src={`${IMAGE_BASE_URL}${member.profile_path}`} alt={member.name} loading="lazy" />
                  : <div className="cast-no-photo">👤</div>}
                <div className="cast-text">
                  <p className="cast-name">{member.name}</p>
                  <p className="cast-character">{member.character || '—'}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}

export default MovieDetails
