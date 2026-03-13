import './Pagination.css'

function Pagination({currentPage, totalPages, onPageChange}) {
  const MAX_VISIBLE = 5
  const half = Math.floor(MAX_VISIBLE / 2)
  let start = Math.max(1, currentPage - half)
  const end = Math.min(totalPages, start + MAX_VISIBLE - 1)

  if (end - start < MAX_VISIBLE - 1) {
    start = Math.max(1, end - MAX_VISIBLE + 1)
  }

  const pages = []
  for (let i = start; i <= end; i += 1) {
    pages.push(i)
  }

  const goTo = page => {
    if (page < 1 || page > totalPages) return
    onPageChange(page)
  }

  return (
    <div className="pagination" role="navigation" aria-label="Pagination">
      <button
        type="button"
        className="pg-btn pg-arrow"
        onClick={() => goTo(currentPage - 1)}
        disabled={currentPage === 1}
        aria-label="Previous page"
      >
        ‹
      </button>
      {start > 1 && (
        <>
          <button type="button" className="pg-btn" onClick={() => goTo(1)}>
            1
          </button>
          {start > 2 && <span className="pg-ellipsis">…</span>}
        </>
      )}
      {pages.map(p => (
        <button
          key={p}
          type="button"
          className={`pg-btn ${p === currentPage ? 'pg-active' : ''}`}
          onClick={() => goTo(p)}
          aria-current={p === currentPage ? 'page' : undefined}
        >
          {p}
        </button>
      ))}
      {end < totalPages && (
        <>
          {end < totalPages - 1 && <span className="pg-ellipsis">…</span>}
          <button
            type="button"
            className="pg-btn"
            onClick={() => goTo(totalPages)}
          >
            {totalPages}
          </button>
        </>
      )}
      <button
        type="button"
        className="pg-btn pg-arrow"
        onClick={() => goTo(currentPage + 1)}
        disabled={currentPage === totalPages}
        aria-label="Next page"
      >
        ›
      </button>
    </div>
  )
}

export default Pagination
