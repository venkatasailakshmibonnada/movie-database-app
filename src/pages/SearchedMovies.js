import {useState, useEffect} from 'react'
import {useSearchParams} from 'react-router-dom'
import MovieGrid from '../components/MovieGrid'
import Loader from '../components/Loader'
import Pagination from '../components/Pagination'
import {API_KEY} from '../constants'
import './Page.css'

function SearchedMovies() {
  const [searchParams] = useSearchParams()
  const query = searchParams.get('query') || ''

  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)

  useEffect(() => {
    setPage(1)
  }, [query])

  useEffect(() => {
    if (!query) return
    const fetchMovies = async () => {
      setLoading(true)
      setError('')
      try {
        const res = await fetch(
          `/tmdb/3/search/movie?api_key=${API_KEY}&language=en-US&query=${encodeURIComponent(
            query,
          )}&page=${page}`,
        )
        if (!res.ok) throw new Error('fetch failed')
        const data = await res.json()
        setMovies(data.results || [])
        setTotalPages(Math.min(data.total_pages || 1, 500))
      } catch (err) {
        setError('Search failed. Please try again.')
      } finally {
        setLoading(false)
      }
    }
    fetchMovies()
  }, [query, page])

  const handlePageChange = newPage => {
    setPage(newPage)
    window.scrollTo({top: 0, behavior: 'smooth'})
  }

  return (
    <div className="page-wrapper">
      <div className="page-header">
        <h1 className="page-title">Search Results</h1>
        {query && (
          <p className="page-subtitle">Results for &quot;{query}&quot;</p>
        )}
      </div>
      {!query && (
        <p className="page-error">Type something in the search bar above.</p>
      )}
      {query && loading && <Loader />}
      {query && error && <p className="page-error">{error}</p>}
      {query && !loading && !error && movies.length === 0 && (
        <p className="page-error">No results found for &quot;{query}&quot;.</p>
      )}
      {query && !loading && !error && movies.length > 0 && (
        <>
          <MovieGrid movies={movies} />
          {totalPages > 1 && (
            <Pagination
              currentPage={page}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          )}
        </>
      )}
    </div>
  )
}

export default SearchedMovies
