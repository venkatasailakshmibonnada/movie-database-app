import {Link} from 'react-router-dom'
import './index.css'

const Header = () => (
  <nav className='nav-header'>
    <div className='blog-container'>
      <Link to='/' className='nav-logo-link'>
        <h1 className='nav-heading'>movieDB</h1>
      </Link>
      <ul className='nav-links'>
        <li>
          <Link to='/popular' className='nav-link'>
            Popular
          </Link>
        </li>
        <li>
          <Link to='/top-rated' className='nav-link'>
            Top Rated
          </Link>
        </li>
        <li>
          <Link to='/upcoming' className='nav-link'>
            Upcoming
          </Link>
        </li>
      </ul>
    </div>
  </nav>
)

export default Header
