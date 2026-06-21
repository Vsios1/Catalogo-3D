import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const { pathname } = useLocation();

  const linkClass = (path: string) =>
    `text-sm font-medium transition-colors ${
      pathname === path ? 'text-black' : 'text-gray-400 hover:text-black'
    }`;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-5 bg-white/80 backdrop-blur-sm border-b border-gray-100">
      <Link to="/" className="text-base font-semibold tracking-tight text-black">
        Catálogo 3D
      </Link>
      <div className="flex gap-8">
        <Link to="/" className={linkClass('/')}>Inicio</Link>
        <Link to="/catalog" className={linkClass('/catalog')}>Catálogo</Link>
      </div>
    </nav>
  );
}