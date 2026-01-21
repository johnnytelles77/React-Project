
import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faStarHalfStroke, faHandSparkles, faHome } from '@fortawesome/free-solid-svg-icons';
import { Link } from 'react-router-dom';

const Categories = () => {
  return (
    <ul className="flex flex-wrap items-center gap-3 text-sm font-medium text-slate-600">
      <li>
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-full border border-transparent px-3 py-1.5 transition hover:border-slate-200 hover:bg-slate-100"
        >
          <FontAwesomeIcon icon={faHome} />
          Inicio
        </Link>
      </li>
      <li>
        <Link
          to="/category/makeup"
          className="inline-flex items-center gap-2 rounded-full border border-transparent px-3 py-1.5 transition hover:border-slate-200 hover:bg-slate-100"
        >
          <FontAwesomeIcon icon={faStarHalfStroke} />
          Makeup
        </Link>
      </li>
      <li>
        <Link
          to="/category/nails"
          className="inline-flex items-center gap-2 rounded-full border border-transparent px-3 py-1.5 transition hover:border-slate-200 hover:bg-slate-100"
        >
          <FontAwesomeIcon icon={faHandSparkles} />
          Nails
        </Link>
      </li>
    </ul>
  );
};

export default Categories;
