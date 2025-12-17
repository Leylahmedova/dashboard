
type Props = {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
};
import * as React from 'react'; 

export default React.memo( function Pagination({ currentPage, totalPages, onPageChange }: Props) {
  const getPageNumbers = () => {
    let start = Math.max(currentPage - 1, 1);
    let end = Math.min(start + 2, totalPages);

    if (totalPages <= 3) {
      start = 1;
      end = totalPages;
    } else if (end - start < 2) {
      start = Math.max(end - 2, 1);
    }

    const pages = [];
    for (let i = start; i <= end; i++) {
      pages.push(i);
    }
    return pages;
  };

  const pages = getPageNumbers();

  return (
    <div className="pagination">
      <button onClick={() => onPageChange(currentPage - 1)} disabled={currentPage === 1}>
        <img src="/p.jpg" alt="" />
      </button>

      {pages.map((page) => (
        <div
          key={page}
          onClick={() => onPageChange(page)}
          className={currentPage === page ? 'active' : ''}
        >
          {page}
        </div>
      ))}

      <button onClick={() => onPageChange(currentPage + 1)} disabled={currentPage === totalPages}>
         <img src="/n.jpg" alt="" />
      </button>
    </div>
  );
}
)