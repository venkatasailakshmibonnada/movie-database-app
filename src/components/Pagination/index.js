import './index.css'

const Pagination = props => {
  const {currentPage, onClickNext, onClickPrev} = props
  return (
    <div className='pagination-container'>
      <button type='button' className='pagination-btn' onClick={onClickPrev}>
        Prev
      </button>
      <p className='page-number'>{currentPage}</p>
      <button type='button' className='pagination-btn' onClick={onClickNext}>
        Next
      </button>
    </div>
  )
}

export default Pagination
