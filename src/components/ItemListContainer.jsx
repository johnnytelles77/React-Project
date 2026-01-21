import React, { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ItemList } from './ItemList.jsx';
import { getProducts } from '../firebase/firebase.js';

export const ItemListContainer = () => {
    const [products, setProducts] = useState([]);
    const { cid } = useParams();

    useEffect(() => {
        getProducts()
            .then(prods => {
                // Si no hay una categoría especificada, muestra todos los productos
                if (!cid) {
                    setProducts(prods);
                } else {
                    // Filtrar productos según la categoría especificada
                    const filteredProducts = prods.filter(prod => prod.category === cid);
                    setProducts(filteredProducts);
                }
            })
            .catch((error) => console.log(error))
    }, [cid]);

    return (
        <main>
            <section className="bg-gradient-to-r from-rose-50 via-white to-sky-50">
                <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-12 lg:grid-cols-[1.2fr_0.8fr] lg:py-16">
                    <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-rose-400">
                            Belleza curada
                        </p>
                        <h1 className="mt-3 text-4xl font-bold text-slate-900 lg:text-5xl">
                            Diseña un ritual moderno con productos esenciales y elegantes.
                        </h1>
                        <p className="mt-4 max-w-xl text-base text-slate-600">
                            Descubre colecciones seleccionadas para realzar tu estilo diario con acabados premium, tonos vibrantes y
                            un servicio pensado para ti.
                        </p>
                        <div className="mt-6 flex flex-wrap gap-3">
                            <Link
                                to="/category/makeup"
                                className="rounded-full bg-slate-900 px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800"
                            >
                                Explorar Makeup
                            </Link>
                            <Link
                                to="/category/nails"
                                className="rounded-full border border-slate-200 bg-white px-5 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-rose-200 hover:text-rose-500"
                            >
                                Ver Nails
                            </Link>
                        </div>
                        <div className="mt-8 flex flex-wrap gap-6 text-sm text-slate-500">
                            <span className="flex items-center gap-2">
                                <span className="h-2 w-2 rounded-full bg-rose-400" />
                                Envío rápido y seguro
                            </span>
                            <span className="flex items-center gap-2">
                                <span className="h-2 w-2 rounded-full bg-sky-400" />
                                Atención personalizada
                            </span>
                            <span className="flex items-center gap-2">
                                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                                Pagos protegidos
                            </span>
                        </div>
                    </div>
                    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                        <h2 className="text-lg font-semibold text-slate-900">Lo más pedido esta semana</h2>
                        <p className="mt-2 text-sm text-slate-500">
                            Tendencias en cuidado, maquillaje y uñas. Inspírate en las selecciones que aman nuestras clientas.
                        </p>
                        <div className="mt-6 space-y-4">
                            <div className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3">
                                <div>
                                    <p className="text-sm font-semibold text-slate-900">Acabados glow</p>
                                    <p className="text-xs text-slate-500">Makeup luminoso</p>
                                </div>
                                <span className="text-xs font-semibold text-rose-500">+32%</span>
                            </div>
                            <div className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3">
                                <div>
                                    <p className="text-sm font-semibold text-slate-900">Manicure minimal</p>
                                    <p className="text-xs text-slate-500">Nails esenciales</p>
                                </div>
                                <span className="text-xs font-semibold text-rose-500">+21%</span>
                            </div>
                            <div className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3">
                                <div>
                                    <p className="text-sm font-semibold text-slate-900">Fragancias suaves</p>
                                    <p className="text-xs text-slate-500">Rutina diaria</p>
                                </div>
                                <span className="text-xs font-semibold text-rose-500">+18%</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section className="mx-auto max-w-6xl px-6 py-12">
                <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
                    <div>
                        <h2 className="text-2xl font-semibold text-slate-900">Colección destacada</h2>
                        <p className="mt-2 text-sm text-slate-500">Seleccionamos lo mejor para una experiencia premium.</p>
                    </div>
                    <span className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                        {cid ? `Categoría: ${cid}` : 'Todos los productos'}
                    </span>
                </div>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    <ItemList products={products} plantilla="Item" />
                </div>
            </section>
        </main>
    );
};


export default ItemListContainer;
