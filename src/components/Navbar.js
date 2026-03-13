import {useState} from 'react'
import {Link, NavLink, useNavigate} from 'react-router-dom'
import './Navbar.css'

function Navbar() {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  const handleSearch = e => {
    e.preventDefault()
    const trimmed = query.trim()
    if (trimmed !== '') {
      navigate(`/search?query=${encodeURIComponent(trimmed)}`)
    }
  }

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          <span className="brand-text">MovieDB</span>
        </Link>
        <ul className="nav-links">
          <li>
            <NavLink
              to="/"
              end
              className={({isActive}) =>
                isActive ? 'nav-link active' : 'nav-link'
              }
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/top-rated"
              className={({isActive}) =>
                isActive ? 'nav-link active' : 'nav-link'
              }
            >
              TOP RATED
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/upcoming"
              className={({isActive}) =>
                isActive ? 'nav-link active' : 'nav-link'
              }
            >
              UPCOMING
            </NavLink>
          </li>
        </ul>
        <form className="search-form" onSubmit={handleSearch}>
          <input
            type="text"
            className="search-input"
            placeholder="Search"
            value={query}
            onChange={e => setQuery(e.target.value)}
          />
          <button type="submit" className="search-btn">
            Search
          </button>
        </form>
      </div>
    </nav>
  )
}

export default Navbar
