import { Grid2X2, Bookmark } from 'lucide-react';
import { NavLink, useMatch } from 'react-router';

export function NavBar() {
  const isDetail = useMatch('/detail/:pokecod');

  return (
    <nav className="site-nav" aria-label="Navegación principal">
      <NavLink to="/" end className={isDetail ? 'active' : undefined}>
        <Grid2X2 size={16} aria-hidden="true" /> Catálogo
      </NavLink>
      <NavLink to="/my-collection">
        <Bookmark size={16} aria-hidden="true" /> Mi colección
      </NavLink>
    </nav>
  );
}
