import {withRouter} from 'react-router-dom'
import './index.css'

const MovieItem = props => {
  const {movieData, history} = props
  const {id, title, posterPath, voteAverage} = movieData

  const onClickViewDetails = () => {
    history.push(`/movies/${id}`)
  }

  return (
    <li className='movie-item'>
      <img src={posterPath} alt={title} className='movie-poster' />
      <h2 className='movie-title'>{title}</h2>
      <p className='movie-rating'>{voteAverage}</p>
      <button
        type='button'
        className='view-details-btn'
        onClick={onClickViewDetails}
      >
        View Details
      </button>
    </li>
  )
}

export default withRouter(MovieItem)
