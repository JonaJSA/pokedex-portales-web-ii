export function Paging({ totalElements, limit, page, onPageChange, onLimitChange }) {
  const totalPages = Math.ceil(totalElements / limit);
  return (
    <nav className="paging" aria-label="Paginación del catálogo">
      <label>Por página
        <select value={limit} onChange={event => onLimitChange(Number(event.target.value))}>
          {[10, 20, 50, 100].map(size => <option key={size} value={size}>{size}</option>)}
        </select>
      </label>
      <span>Página {page} de {totalPages}</span>
      <div className="paging-buttons">
        <button className="button" disabled={page <= 1} onClick={() => onPageChange(page - 1)}>Anterior</button>
        <button className="button" disabled={page >= totalPages} onClick={() => onPageChange(page + 1)}>Siguiente</button>
      </div>
    </nav>
  );
}
