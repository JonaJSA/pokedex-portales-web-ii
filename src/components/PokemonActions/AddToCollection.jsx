import { Bookmark, Check } from 'lucide-react';
import { useLocalStorage } from '../../services/localStorageServices';

export function AddToCollection({ code, name }) {
  const [collection, save] = useLocalStorage('my_collection', []);
  const isSaved = collection.some(pokemon => String(pokemon.code) === code || pokemon.name === name);

  function toggle() {
    if (isSaved) {
      save(collection.filter(pokemon => String(pokemon.code) !== code && pokemon.name !== name));
    } else {
      save([...collection, { code, name, url: 'https://pokeapi.co/api/v2/pokemon/' + code + '/' }]);
    }
  }

  return (
    <button type="button" className="button save-button" onClick={toggle} aria-pressed={isSaved}>
      {isSaved ? <Check size={18} aria-hidden="true" /> : <Bookmark size={18} aria-hidden="true" />}
      {isSaved ? 'En mi colección' : 'Guardar en mi colección'}
    </button>
  );
}
