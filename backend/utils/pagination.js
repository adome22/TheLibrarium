export function buildPagination(page = 1, limit = 10, maxLimit = 100) {
    // Makes sure the page is atleast.
    const pageNum = Math.max(1, parseInt(page) || 1);

    // Limits the amount of items per page. 
    const limitNum = Math.min(Math.max(1, parseInt(limit) || 10), maxLimit);

    // Offset for how many rows to skip in SQL
    const offset = (pageNum - 1) * limitNum;

    // Returns an object with these values.
    return {
        limit: limitNum,
        offset: offset,
        page: pageNum
    };
}

export function buildPaginationResponse(data, total, page, limit) {
    // Rounding up ensures that total_pages covers all items
    // If the last page is not full
    const totalPages = Math.ceil(total / limit);

    return {
        data, // current page items
        pagination: {
            current_page: page,
            total_pages: totalPages,
            total_items: parseInt(total),
            has_next: page < totalPages,
            has_prev: page > 1,
            limit: limit
        }
    }
}