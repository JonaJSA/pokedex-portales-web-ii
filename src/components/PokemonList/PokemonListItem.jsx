import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router';
import { pokemonNumber, prettyName } from '../../pokemonLabels';

export function PokemonListItem({ code, name, img }) {
  return (
    <li>
      <Link className="pokemon-card" to={'/detail/' + encodeURIComponent(code)}>
        <img src={img} loading="lazy" width="72" height="72" alt="" />
        <span><small>{/^\d+$/.test(code) && pokemonNumber(code)}</small><strong>{prettyName(name)}</strong></span>
        <ChevronRight size={16} aria-hidden="true" />
      </Link>
    </li>
  );
}
