import Header from '../Header'
import './index.css'

const NotFound = () => (
  <>
    <Header />
    <div className='not-found-container'>
      <h1 className='not-found-heading'>404</h1>
      <p className='not-found-text'>Page Not Found</p>
    </div>
  </>
)

export default NotFound
