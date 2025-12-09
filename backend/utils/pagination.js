export function buildPagination(page = 1, limit = 10, maxLimit = 100) {
    const pageNum = Math.max(1, parseInt(page) || 1);
    const limitNum = Math.min(Math.max(1, parseInt(limit) || 10), maxLimit);
    const offset = (pageNum - 1) * limitNum;

    return {
        limit: limitNum,
        offset: offset,
        page: pageNum
    };
}

export function buildPaginationResponse(data, total, page, limit) {
    const totalPages = Math.ceil(total / limit);

    return {
        data,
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