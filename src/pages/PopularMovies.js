import { useState, useEffect } from 'react'
import MovieGrid from '../components/MovieGrid'
import Loader from '../components/Loader'
import Pagination from '../components/Pagination'
import { API_KEY } from '../constants'
import './Page.css'

function PopularMovies() {
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)

  useEffect(() => {
    const fetchMovies = async () => {
      setLoading(true)
      setError('')
      try {
        const res = await fetch(`/tmdb/3/movie/popular?api_key=${API_KEY}&language=en-US&page=${page}`)
        if (!res.ok) throw new Error('fetch failed')
        const data = await res.json()
        setMovies(data.results || [])
        setTotalPages(Math.min(data.total_pages, 500))
      } catch (err) {
        setError('Failed to load movies')
      } finally {
        setLoading(false)
      }
    }
    fetchMovies()
  }, [page])

  const handlePageChange = newPage => {
    setPage(newPage)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="page-wrapper">
      <div className="page-header">
        <h1 className="page-title">Popular Movies</h1>
        <p className="page-subtitle">What the world is watching right now</p>
      </div>
      {loading && <Loader />}
      {error && <p className="page-error">{error}</p>}
      {!loading && !error && (
        <>
          <MovieGrid movies={movies} />
          <Pagination currentPage={page} totalPages={totalPages} onPageChange={handlePageChange} />
        </>
      )}
    </div>
  )
}

export default PopularMovies
