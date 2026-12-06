export const statLabels = {
  hp: 'PS',
  attack: 'Ataque',
  defense: 'Defensa',
  'special-attack': 'At. especial',
  'special-defense': 'Def. especial',
  speed: 'Velocidad',
};

export const types = {
  normal: ['Normal', '#d2c5af'], fire: ['Fuego', '#ffab69'],
  water: ['Agua', '#8dd4ff'], electric: ['Eléctrico', '#ffd571'],
  grass: ['Planta', '#b5df8f'], ice: ['Hielo', '#a6e7e5'],
  fighting: ['Lucha', '#f69e91'], poison: ['Veneno', '#dcacfb'],
  ground: ['Tierra', '#e5bd8b'], flying: ['Volador', '#bdceff'],
  psychic: ['Psíquico', '#ffa0c4'], bug: ['Bicho', '#c7dc82'],
  rock: ['Roca', '#d8cb8c'], ghost: ['Fantasma', '#bfb2ff'],
  dragon: ['Dragón', '#bdacff'], dark: ['Siniestro', '#c6b8b6'],
  steel: ['Acero', '#bccad7'], fairy: ['Hada', '#f4beda'],
};

export function prettyName(name) {
  return name.split('-').map(part => part.charAt(0).toUpperCase() + part.slice(1)).join(' ');
}

export function pokemonNumber(id) {
  return '#' + String(id).padStart(3, '0');
}
