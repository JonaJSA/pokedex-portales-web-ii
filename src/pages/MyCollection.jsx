import { Link } from 'react-router';
import { PokemonList } from '../components/PokemonList/PokemonList';
import { useLocalStorage } from '../services/localStorageServices';

export function MyCollection() {
  const [pokemonData] = useLocalStorage('my_collection', []);
  return (
    <section className="shell list-page">
      <h1>Mi colección</h1>
      {pokemonData.length > 0
        ? <PokemonList pokemons={pokemonData} />
        : <div className="empty-state">
            <p>Guardá Pokémon desde sus fichas para encontrarlos aquí.</p>
            <Link className="button" to="/">Explorar catálogo</Link>
          </div>}
    </section>
  );
}
