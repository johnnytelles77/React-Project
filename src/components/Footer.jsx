import React from 'react';

const Footer = () => {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-12 text-sm text-slate-600 md:grid-cols-4">
        <div>
          <h4 className="text-base font-semibold text-slate-900">Contacto</h4>
          <ul className="mt-4 space-y-2">
            <li><a href="#" className="transition hover:text-rose-500">Preguntas frecuentes</a></li>
            <li><a href="#" className="transition hover:text-rose-500">Soporte al cliente</a></li>
            <li><a href="#" className="transition hover:text-rose-500">Envíos y devoluciones</a></li>
            <li><a href="#" className="transition hover:text-rose-500">Contáctanos</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-base font-semibold text-slate-900">Información</h4>
          <ul className="mt-4 space-y-2">
            <li><a href="#" className="transition hover:text-rose-500">Acerca de nosotros</a></li>
            <li><a href="#" className="transition hover:text-rose-500">Política de privacidad</a></li>
            <li><a href="#" className="transition hover:text-rose-500">Términos y condiciones</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-base font-semibold text-slate-900">Síguenos</h4>
          <ul className="mt-4 space-y-2">
            <li><a href="#" className="transition hover:text-rose-500">Facebook</a></li>
            <li><a href="#" className="transition hover:text-rose-500">Instagram</a></li>
            <li><a href="#" className="transition hover:text-rose-500">Twitter</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-base font-semibold text-slate-900">Newsletter</h4>
          <p className="mt-4 text-slate-500">Recibe lanzamientos y tips de belleza cada semana.</p>
          <form className="mt-4 flex flex-col gap-3">
            <input
              type="email"
              placeholder="Tu correo electrónico"
              className="w-full rounded-xl border border-slate-200 px-4 py-2 text-sm text-slate-700 focus:border-rose-300 focus:outline-none focus:ring-2 focus:ring-rose-100"
            />
            <button
              type="submit"
              className="rounded-xl bg-rose-500 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-rose-600"
            >
              Suscribirse
            </button>
          </form>
        </div>
      </div>
      <div className="border-t border-slate-200 py-6 text-center text-xs text-slate-500">
        © 2024 Allura. Belleza consciente y curada.
      </div>
    </footer>
  );
}

export default Footer;
