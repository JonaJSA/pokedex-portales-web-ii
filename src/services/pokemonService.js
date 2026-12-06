import { useEffect, useState } from 'react';

const api = 'https://pokeapi.co/api/v2/';
const sprites = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/';

async function getPokemonApi(path, signal) {
  const response = await fetch(api + path, { signal });
  if (!response.ok) {
    const message = response.status === 404
      ? 'No encontré ese Pokémon. Revisá el nombre o número y probá de nuevo.'
      : 'PokéAPI no respondió correctamente. Volvé a intentar en un momento.';
    throw new Error(message);
  }
  return response.json();
}

function usePokemonApi(path) {
  const [result, setResult] = useState(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!path) return;
    const controller = new AbortController();
    const { signal } = controller;

    getPokemonApi(path, signal)
      .then(data => setResult({ path, attempt, data, error: null }))
      .catch(error => {
        if (signal.aborted) return;
        const message = error instanceof TypeError
          ? 'No se pudo conectar con PokéAPI. Revisá tu conexión e intentá de nuevo.'
          : error.message;
        setResult({ path, attempt, data: null, error: message });
      });

    return () => controller.abort();
  }, [path, attempt]);

  const current = result?.path === path && result.attempt === attempt ? result : null;
  return {
    data: current?.data,
    error: current?.error,
    isLoading: Boolean(path && !current),
    retry: () => setAttempt(value => value + 1),
  };
}

export function useGetPokemons(page = 0, limit = 20) {
  const { data, ...status } = usePokemonApi('pokemon/?limit=' + limit + '&offset=' + limit * page);
  return { pokemonData: data ?? { count: 0, results: [] }, ...status };
}

export function useGetPokemon(pokemonCod) {
  const { data, ...status } = usePokemonApi('pokemon/' + encodeURIComponent(pokemonCod) + '/');
  return { pokemonData: data, ...status };
}

export function useGetPokemonSpecies(speciesUrl) {
  const path = speciesUrl?.startsWith(api) ? speciesUrl.slice(api.length) : null;
  return usePokemonApi(path).data;
}

export function getPokemonImg(url) {
  const code = url.split('/').filter(Boolean).at(-1);
  return [code, sprites + code + '.png'];
}
