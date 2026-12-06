import { Outlet } from 'react-router';
import { Header } from '../components/Header';
import { Main } from '../components/Main';

export function Layout() {
  return (
    <>
      <Header />
      <Main><Outlet /></Main>
      <footer className="site-footer shell">
        <span>Jonathan Santamaría Ávila · Portales Web II</span>
        <a href="https://pokeapi.co/">Datos e ilustraciones de PokéAPI</a>
      </footer>
    </>
  );
}
