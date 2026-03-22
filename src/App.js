import {Switch, Route} from 'react-router-dom'
import Home from './components/Home'
import Popular from './components/Popular'
import TopRated from './components/TopRated'
import Upcoming from './components/Upcoming'
import MovieDetails from './components/MovieDetails'
import NotFound from './components/NotFound'
import './App.css'

const App = () => (
  <Switch>
    <Route exact path='/' component={Home} />
    <Route exact path='/popular' component={Popular} />
    <Route exact path='/top-rated' component={TopRated} />
    <Route exact path='/upcoming' component={Upcoming} />
    <Route exact path='/movies/:id' component={MovieDetails} />
    <Route component={NotFound} />
  </Switch>
)

export default App
