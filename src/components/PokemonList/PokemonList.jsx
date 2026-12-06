import { getPokemonImg } from '../../services/pokemonService';
import { PokemonListItem } from './PokemonListItem';

export function PokemonList({ pokemons }) {
  return (
    <ul className="pokemon-list">
      {pokemons.map(pokemon => {
        const [code, img] = getPokemonImg(pokemon.url);
        return <PokemonListItem key={code} code={code} name={pokemon.name} img={img} />;
      })}
    </ul>
  );
}
