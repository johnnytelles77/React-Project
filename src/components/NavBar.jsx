
import React from 'react';
import { Link } from 'react-router-dom';
import CarWidget from './CarWidget.jsx';
import Categories from './Categories.jsx';

const NavBar = () => {
  return (
    <nav className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center gap-6 px-6 py-4">
        <Link to="/" className="flex items-center gap-2 text-xl font-semibold text-slate-900">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-rose-500 text-white shadow-lg shadow-rose-200">
            A
          </span>
          Allura
        </Link>
        <div className="flex-1">
          <Categories />
        </div>
        <CarWidget />
      </div>
    </nav>
  );
};

export default NavBar;
