import { useState } from 'react';
import { ArrowLeft, ChartNoAxesColumnIncreasing, ChevronRight, CircleHelp, Flame, ImageOff, Ruler, Weight, Zap } from 'lucide-react';
import { Link, useParams } from 'react-router';
import { AddToCollection } from '../components/PokemonActions/AddToCollection';
import { pokemonNumber, prettyName, statLabels, types } from '../pokemonLabels';
import { useGetPokemon, useGetPokemonSpecies } from '../services/pokemonService';

const decimal = new Intl.NumberFormat('es-HN', { minimumFractionDigits: 1, maximumFractionDigits: 1 });

function PokemonArtwork({ pokemon, name }) {
  const [shiny, setShiny] = useState(false);
  const [failedImages, setFailedImages] = useState([]);
  const official = pokemon.sprites.other?.['official-artwork'];
  const images = shiny
    ? [official?.front_shiny, pokemon.sprites.front_shiny]
    : [official?.front_default, pokemon.sprites.front_default];
  const source = images.find(url => url && !failedImages.includes(url));
  const hasShiny = Boolean(official?.front_shiny || pokemon.sprites.front_shiny);

  return (
    <section className="artwork" aria-label="Ilustración del Pokémon">
      <div className="artwork-grid" aria-hidden="true" />
      <div className="artwork-rings" aria-hidden="true" />
      <div className="artwork-id"><span>N.º DE POKÉDEX</span><strong>{pokemonNumber(pokemon.id)}</strong></div>
      {source
        ? <img key={source} className="pokemon-art" src={source} alt={name + (shiny ? ' variocolor' : '')}
            onError={() => setFailedImages(previous => [...previous, source])} />
        : <div className="artwork-empty"><ImageOff size={34} aria-hidden="true" /> Ilustración no disponible</div>}
      {hasShiny && (
        <div className="artwork-switch" role="group" aria-label="Color de la ilustración">
          <button type="button" aria-pressed={!shiny} onClick={() => setShiny(false)}>Normal</button>
          <button type="button" aria-pressed={shiny} onClick={() => setShiny(true)}>Variocolor</button>
        </div>
      )}
    </section>
  );
}

function TypeBadge({ type }) {
  const [label, color] = types[type] ?? [prettyName(type), '#ddd7cb'];
  const Icon = type === 'fire' ? Flame : null;
  return (
    <span className="type-badge" style={{ '--type-color': color }}>
      {Icon ? <Icon size={15} aria-hidden="true" /> : <span className="type-dot" aria-hidden="true" />}
      {label}
    </span>
  );
}

function PokemonStats({ stats }) {
  const total = stats.reduce((sum, stat) => sum + stat.base_stat, 0);
  return (
    <section className="stats-panel" aria-labelledby="stats-title">
      <div className="stats-heading">
        <h2 id="stats-title"><ChartNoAxesColumnIncreasing size={20} aria-hidden="true" /> Estadísticas base</h2>
        <span className="stat-total">{total} <small>total</small></span>
      </div>
      <dl className="stats">
        {stats.map(({ base_stat: value, stat }) => (
          <div className="stat" key={stat.name}>
            <dt>{statLabels[stat.name] ?? prettyName(stat.name)}</dt>
            <dd className="stat-track" aria-hidden="true">
              <span style={{ width: Math.min(value / 255 * 100, 100) + '%' }} />
            </dd>
            <dd className="stat-value">{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function Detail() {
  const { pokecod } = useParams();
  const { pokemonData: pokemon, isLoading, error, retry } = useGetPokemon(pokecod);
  const species = useGetPokemonSpecies(pokemon?.species.url);
  const name = pokemon ? prettyName(pokemon.name) : 'Detalle';
  const genus = species?.genera.find(entry => entry.language.name === 'es')?.genus;
  const description = species?.flavor_text_entries.findLast(entry => entry.language.name === 'es')
    ?.flavor_text.replace(/\s+/g, ' ').trim();
  const accent = types[pokemon?.types[0]?.type.name]?.[1];

  return (
    <article className="shell detail" style={{ '--accent': accent }}>
      <div className="detail-bar">
        <nav aria-label="Ubicación" className="breadcrumbs">
          <Link to="/">Catálogo</Link><ChevronRight size={14} aria-hidden="true" />
          <span aria-current="page">{name}</span>
        </nav>
        <Link className="back-link" to="/"><ArrowLeft size={16} aria-hidden="true" /> Volver al catálogo</Link>
      </div>
      {isLoading && <p className="empty-state" role="status">Cargando la ficha del Pokémon…</p>}
      {error && (
        <div className="empty-state">
          <CircleHelp size={25} aria-hidden="true" />
          <p role="alert">{error}</p>
          <button className="button" onClick={retry}>Intentar de nuevo</button>
        </div>
      )}
      {pokemon && (
        <div className="detail-grid">
          <PokemonArtwork key={pokemon.id} pokemon={pokemon} name={name} />
          <div className="details">
            {genus && <p className="genus">{genus}</p>}
            <h1>{name}</h1>
            <div className="type-list" aria-label="Tipos">
              {pokemon.types.map(({ type }) => <TypeBadge key={type.name} type={type.name} />)}
            </div>
            {description && <p className="description">{description}</p>}
            <dl className="metrics">
              <div><dt><Ruler size={16} aria-hidden="true" /> Altura</dt><dd>{decimal.format(pokemon.height / 10)} <small>m</small></dd></div>
              <div><dt><Weight size={16} aria-hidden="true" /> Peso</dt><dd>{decimal.format(pokemon.weight / 10)} <small>kg</small></dd></div>
              <div><dt><Zap size={16} aria-hidden="true" /> Exp. base</dt><dd>{pokemon.base_experience ?? '—'}</dd></div>
            </dl>
            <PokemonStats stats={pokemon.stats} />
            <AddToCollection key={pokemon.id} code={String(pokemon.id)} name={pokemon.name} />
          </div>
        </div>
      )}
    </article>
  );
}
