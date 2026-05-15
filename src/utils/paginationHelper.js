// Pagination helper class
export class PaginationHelper {
  static getPageRange(currentPage, totalPages, windowSize = 5) {
    const halfWindow = Math.floor(windowSize / 2);
    let startPage = Math.max(1, currentPage - halfWindow);
    let endPage = Math.min(totalPages, startPage + windowSize - 1);

    if (endPage - startPage + 1 < windowSize) {
      startPage = Math.max(1, endPage - windowSize + 1);
    }

    const pages = [];
    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }

    return {
      pages,
      hasFirst: startPage > 1,
      hasLast: endPage < totalPages,
      firstPage: 1,
      lastPage: totalPages
    };
  }

  static getTotalPages(itemCount, itemsPerPage) {
    return Math.ceil(itemCount / itemsPerPage);
  }

  static getOffset(page, itemsPerPage) {
    return (page - 1) * itemsPerPage;
  }

  static getPage(offset, itemsPerPage) {
    return Math.floor(offset / itemsPerPage) + 1;
  }

  static isValidPage(page, totalPages) {
    return page >= 1 && page <= totalPages;
  }
}
