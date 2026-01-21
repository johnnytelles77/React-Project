import { Link } from "react-router-dom";

export const Item = ({ product }) => {
  return (
      <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
        <div className="relative">
          <img
            src={`${product.img}`}
            alt={`Imagen de ${product.title}`}
            className="h-44 w-full object-cover"
          />
          <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-slate-700 shadow-sm">
            {product.availability}
          </span>
        </div>
        <div className="flex flex-1 flex-col gap-3 p-5">
          <div className="flex items-start justify-between gap-3">
            <h2 className="text-lg font-semibold text-slate-900">{product.title}</h2>
            <span className="text-lg font-semibold text-rose-500">${product.price}</span>
          </div>
          <p className="text-sm text-slate-500">{product.description}</p>
          <div className="flex flex-wrap gap-2 text-xs text-slate-500">
            <span className="rounded-full bg-slate-100 px-3 py-1">Ubicación: {product.location}</span>
            <span className="rounded-full bg-slate-100 px-3 py-1">Distancia: {product.distance} mi</span>
          </div>
          <div className="mt-auto flex items-center justify-between text-sm">
            <span className="text-slate-500">{product.numReviews} reseñas</span>
            <Link
              to={`/product/${product.id}`}
              className="inline-flex items-center gap-2 rounded-full bg-rose-500 px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-rose-600"
            >
              Ver detalle
            </Link>
          </div>
        </div>
      </article>
  );
};


