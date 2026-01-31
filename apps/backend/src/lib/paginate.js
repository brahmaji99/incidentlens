export function clamp(n, min, max) {
  return Math.max(min, Math.min(max, n));
}

export function paginate(array, page = 1, pageSize = 20) {
  const total = array.length;
  const pages = Math.max(1, Math.ceil(total / pageSize));
  const start = (page - 1) * pageSize;
  const end = start + pageSize;
  return { rows: array.slice(start, end), meta: { total, page, pages, pageSize } };
}