import { useState } from 'react';
import { ArrowUpRight, Search } from 'lucide-react';
import { Link, useNavigate } from 'react-router';
import { useGetPokemons } from '../services/pokemonService';
import { PokemonList } from '../components/PokemonList/PokemonList';
import { Paging } from '../components/Paging/Paging';

export function DashBoard() {
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(20);
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const { pokemonData, isLoading, error, retry } = useGetPokemons(page - 1, limit);

  function search(event) {
    event.preventDefault();
    const code = query.trim().toLowerCase().replace(/^[#№]\s*/, '').replace(/\s+/g, '-');
    if (code) navigate('/detail/' + encodeURIComponent(/^\d+$/.test(code) ? String(Number(code)) : code));
  }

  return (
    <section className="shell list-page">
      <div className="list-heading">
        <div><h1>Catálogo Pokémon</h1><p>Buscá por nombre o número para abrir su ficha.</p></div>
        <form className="search" onSubmit={search}>
          <label htmlFor="pokemon-query" className="sr-only">Nombre o número de Pokédex</label>
          <Search size={18} aria-hidden="true" />
          <input id="pokemon-query" value={query} onChange={event => setQuery(event.target.value)}
            placeholder="Ej. Charizard o 006" />
          <button type="submit" className="button">Buscar</button>
        </form>
      </div>
      <Link className="feature-link" to="/detail/6">Ver ficha de Charizard <ArrowUpRight size={18} aria-hidden="true" /></Link>
      {isLoading && <p role="status">Cargando catálogo…</p>}
      {error && <div className="empty-state"><p role="alert">{error}</p><button className="button" onClick={retry}>Intentar de nuevo</button></div>}
      {pokemonData.results.length > 0 && <>
        <PokemonList pokemons={pokemonData.results} />
        <Paging totalElements={pokemonData.count} limit={limit} page={page} onPageChange={setPage}
          onLimitChange={value => { setPage(1); setLimit(value); }} />
      </>}
    </section>
  );
}
