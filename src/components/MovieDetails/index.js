import {Component} from 'react'
import Header from '../Header'
import {API_KEY_PARAM, imageBaseURL} from '../../constants'
import './index.css'

class MovieDetails extends Component {
  state = {
    movieDetails: null,
    apiStatus: 'INITIAL',
  }

  componentDidMount() {
    this.getMovieDetails()
  }

  getMovieDetails = async () => {
    this.setState({apiStatus: 'IN_PROGRESS'})
    const {match} = this.props
    const {id} = match.params
    const url = `https://api.themoviedb.org/3/movie/${id}?${API_KEY_PARAM}&language=en-US`
    const response = await fetch(url)
    const data = await response.json()
    if (response.ok) {
      this.setState({
        movieDetails: {
          id: data.id,
          title: data.title,
          posterPath: `${imageBaseURL}${data.poster_path}`,
          backdropPath: `https://image.tmdb.org/t/p/original${data.backdrop_path}`,
          overview: data.overview,
          voteAverage: data.vote_average,
          runtime: data.runtime,
          releaseDate: data.release_date,
          genres: data.genres,
        },
        apiStatus: 'SUCCESS',
      })
    } else {
      this.setState({apiStatus: 'FAILURE'})
    }
  }

  render() {
    const {movieDetails, apiStatus} = this.state
    return (
      <>
        <Header />
        <div className='movie-details-container'>
          {apiStatus === 'SUCCESS' && movieDetails && (
            <>
              <div
                className='movie-backdrop'
                style={{backgroundImage: `url(${movieDetails.backdropPath})`}}
              >
                <div className='backdrop-overlay'>
                  <h1 className='movie-detail-title'>{movieDetails.title}</h1>
                  <p className='movie-rating-detail'>
                    Rating: {movieDetails.voteAverage}
                  </p>
                </div>
              </div>
              <div className='movie-info-section'>
                <p className='movie-overview'>{movieDetails.overview}</p>
              </div>
            </>
          )}
          {apiStatus === 'IN_PROGRESS' && (
            <div className='loader-container'>
              <div className='loader' />
            </div>
          )}
          {apiStatus === 'FAILURE' && (
            <p className='error-text'>
              Something went wrong. Please try again.
            </p>
          )}
        </div>
      </>
    )
  }
}

export default MovieDetails
