import { Focus } from 'lucide-react';
import { Link } from 'react-router';
import { NavBar } from './NavBar';

export function Header() {
  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Link className="brand" to="/">
          <span className="brand-mark"><Focus size={24} aria-hidden="true" /></span>
          <span><strong>Pokédex</strong><small>Archivo de campo</small></span>
        </Link>
        <NavBar />
      </div>
    </header>
  );
}
