import {Component} from 'react'
import Header from '../Header'
import MovieItem from '../MovieItem'
import Pagination from '../Pagination'
import {
  apiStatusConstants,
  topRatedMoviesURL,
  API_KEY_PARAM,
  imageBaseURL,
} from '../../constants'
import './index.css'

class TopRated extends Component {
  state = {
    moviesList: [],
    apiStatus: apiStatusConstants.initial,
    currentPage: 1,
  }

  componentDidMount() {
    this.getMovies()
  }

  getMovies = async () => {
    const {currentPage} = this.state
    this.setState({apiStatus: apiStatusConstants.inProgress})
    const url = `${topRatedMoviesURL}?${API_KEY_PARAM}&language=en-US&page=${currentPage}`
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
    const {apiStatus, moviesList, currentPage} = this.state
    return (
      <>
        <Header />
        <div className='movies-page-container'>
          <h1 className='page-heading'>Top Rated</h1>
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

export default TopRated
