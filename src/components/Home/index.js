import {Component} from 'react'
import Header from '../Header'
import MovieItem from '../MovieItem'
import Pagination from '../Pagination'
import {
  apiStatusConstants,
  getPopularMoviesURL,
  searchMoviesURL,
  API_KEY_PARAM,
  imageBaseURL,
} from '../../constants'
import './index.css'

class Home extends Component {
  state = {
    moviesList: [],
    searchInput: '',
    apiStatus: apiStatusConstants.initial,
    currentPage: 1,
  }

  componentDidMount() {
    this.getMovies()
  }

  getMovies = async () => {
    const {currentPage} = this.state
    this.setState({apiStatus: apiStatusConstants.inProgress})
    const url = `${getPopularMoviesURL}?${API_KEY_PARAM}&language=en-US&page=${currentPage}`
    const response = await fetch(url)
    const data = await response.json()
    if (response.ok) {
      this.setState({
        moviesList: data.results.map(each => ({
          id: each.id,
          title: each.title,
          posterPath: `${imageBaseURL}${each.poster_path}`,
          voteAverage: each.vote_average,
        })),
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  onChangeSearch = event => {
    this.setState({searchInput: event.target.value})
  }

  onClickSearch = async () => {
    const {searchInput} = this.state
    this.setState({apiStatus: apiStatusConstants.inProgress})
    const url = `${searchMoviesURL}?${API_KEY_PARAM}&language=en-US&query=${searchInput}&page=1`
    const response = await fetch(url)
    const data = await response.json()
    if (response.ok) {
      this.setState({
        moviesList: data.results.map(each => ({
          id: each.id,
          title: each.title,
          posterPath: `${imageBaseURL}${each.poster_path}`,
          voteAverage: each.vote_average,
        })),
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  onClickNext = () => {
    this.setState(
      prevState => ({currentPage: prevState.currentPage + 1}),
      this.getMovies,
    )
  }

  onClickPrev = () => {
    const {currentPage} = this.state
    if (currentPage > 1) {
      this.setState(
        prevState => ({currentPage: prevState.currentPage - 1}),
        this.getMovies,
      )
    }
  }

  render() {
    const {moviesList, searchInput, apiStatus, currentPage} = this.state
    return (
      <>
        <Header />
        <div className='home-container'>
          <div className='search-container'>
            <input
              type='text'
              className='search-input'
              placeholder='Search movies...'
              value={searchInput}
              onChange={this.onChangeSearch}
            />
            <button
              type='button'
              className='search-btn'
              onClick={this.onClickSearch}
            >
              Search
            </button>
          </div>
          <Pagination
            currentPage={currentPage}
            onClickNext={this.onClickNext}
            onClickPrev={this.onClickPrev}
          />
          {apiStatus === apiStatusConstants.success && (
            <ul className='movies-list'>
              {moviesList.map(each => (
                <MovieItem key={each.id} movieData={each} />
              ))}
            </ul>
          )}
        </div>
      </>
    )
  }
}

export default Home
