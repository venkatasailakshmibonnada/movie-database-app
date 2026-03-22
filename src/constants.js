export const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

const API_KEY = '3e7a59c927e704de1fa21e7ffe4c0ffd'

export const getPopularMoviesURL = `https://api.themoviedb.org/3/movie/popular`
export const topRatedMoviesURL = `https://api.themoviedb.org/3/movie/top_rated`
export const upcomingMoviesURL = `https://api.themoviedb.org/3/movie/upcoming`
export const searchMoviesURL = `https://api.themoviedb.org/3/search/movie`
export const imageBaseURL = 'https://image.tmdb.org/t/p/w500'
export const API_KEY_PARAM = `api_key=${API_KEY}`
