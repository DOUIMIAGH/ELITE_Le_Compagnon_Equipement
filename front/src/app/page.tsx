"use client";

import { useState } from "react";
import Formulaire from "../components/formulaire";
import Modal from 'react-modal';
import { Product, Review } from "../utils/types";
import ReactStars from 'react-stars'
import { Stars } from "../components/Stars";

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [modalProduct, setModalProduct] = useState<number|null>(null);
  const [compareList, setCompareList] = useState<Product[]>([]);
  const [isComparing, setIsComparing] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const handleCategorySubmit = async (
    category: string,
    prixMin: number,
    prixMax: number
  ) => {
    if (!category) return;

    setLoading(true);
    setError("");
    setProducts([]);

    try {
      const response = await fetch(
        `http://127.0.0.1/api/products?cat=${category}`
      );

      setCompareList([]);
      setHasSearched(true);

      if (!response.ok) {
        throw new Error("Erreur lors du chargement des produits");
      }

      const data = await response.json();

      const filtered = (data.member as Product[]).filter((p) => {
        const price = Number(p.price);
        if (Number.isNaN(price)) return false;
        return price >= prixMin && price <= prixMax;
      });

      filtered.forEach((p) => {
        const urls = p.reviews.map(url => `http://localhost${url}`)
        Promise.all(urls.map(url => fetch(url)))
          .then(responses => Promise.all(responses.map(res => res.json())))
          .then(data => {
            p.reviews = data;
            p.note = data.reduce((acc, {rating}) => acc + rating, 0) / (data.length || 1);
          })
          .then(() => {
            setProducts(old => [...old.filter(prod => prod.id !== p.id), p]);
          });
      })

      setProducts(filtered);
    } catch (err: unknown) {
      setError("Erreur lors du chargement des produits");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col md:flex-row gap-10">
      {/* FORMULAIRE */}
      <div className="w-full md:w-2/6">
        <Formulaire onSubmitCategory={handleCategorySubmit} />
      </div>

      {/* PRODUITS */}
      <div className="w-full md:w-3/6">
        {loading && <p className="font-semibold">Chargement...</p>}
        {error && <p className="text-red-500 font-semibold">{error}</p>}

    {compareList.length > 0 && (
      <div>
        <h3 className="mt-5 mb-6 text-2xl font-bold" style={{ color: "#3743ba" }}>
          Produits comparables
        </h3>

        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 cursor-pointer">
          {compareList.map(({id, name, image}: Product) => (
            <div key={id}
              className="bg-white rounded-3xl shadow-2xl border border-gray-100 p-4 relative">
              <button onClick={() => setCompareList((old) => old.filter(p => p.id != id))}
                className="absolute bottom-1 right-3 text-gray-500 hover:text-gray-800 text-2xl font-bold focus:outline-none">
                &times;
              </button>
              <img src={image} alt={name}
                className="w-full h-48 object-cover rounded-3xl" />
              <div className="mt-4">
                <h5 className="text-md font-semibold">{name}</h5>
              </div>
            </div>
          ))}
        </div>
        {compareList.length >= 2 && (
          <button className="w-full rounded-xl py-3 font-semibold text-white transition mt-6 hover:opacity-80 cursor-pointer"
          onClick={() => setIsComparing(true)}
          style={{ backgroundColor: "#3743ba" }}>
            Comparer
          </button>
        )}
      </div>
    )}

    <Modal onRequestClose={() => setIsComparing(false)} shouldCloseOnOverlayClick={true}
        isOpen={isComparing} ariaHideApp={false} style={{
        overlay: {
          zIndex: 1000,
          background: "rgba(0, 0, 0, 0.5)",
        },
        content: {
          background: "transparent",
          border: "none",
          boxShadow: "none",
          padding: 0,
          justifySelf: "center",
        }
      }} >
        <div className="bg-white rounded-3xl shadow-2xl border border-gray-100 p-4 relative flex flex-row">
          <button onClick={() => setIsComparing(false)} className="absolute top-3 right-3 text-gray-500 hover:text-gray-800 text-2xl font-bold focus:outline-none">
            &times;
          </button>
          {compareList.map(({id, name, image, price, note, descr, stock, cat}: Product) => (
            <div key={id} className="mr-4">
              <img src={image} alt={name}
                className="w-full h-48 object-cover rounded-3xl" />
              <div className="mt-4">
                <h3 className="text-lg font-semibold">{name}</h3>
                <table className="table-auto w-full text-sm text-gray-800">
                  <tbody className="divide-y divide-gray-200">
                    <tr>
                      <td className="font-semibold py-2 px-3">Description:</td>
                      <td className="py-2 px-3" style={{textWrap: "wrap", maxWidth: "20vw"}}>{descr}</td>
                    </tr>
                    <tr>
                      <td className="font-semibold py-2 px-3">Catégorie:</td>
                      <td className="py-2 px-3">{cat}</td>
                    </tr>
                    <tr>
                      <td className="font-semibold py-2 px-3">Prix:</td>
                      <td className="py-2 px-3">{price}€</td>
                    </tr>
                    <tr>
                      <td className="font-semibold py-2 px-3">Stock:</td>
                      <td className="py-2 px-3">{stock}</td>
                    </tr>
                    <tr>
                      <td className="font-semibold py-2 px-3">Note:</td>
                      <td className="py-2 px-3">{note?.toPrecision(2)}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
    </Modal>

    {!hasSearched ? (
      <div className="flex items-center justify-center h-[60vh]">
            <h3 className="text-2xl font-bold text-gray-700 text-center">
            Commencez votre recherche pour trouver ce dont vous avez besoin!
          </h3>
        </div>
    ) :products.length > 0 ?(

          <div>
  {/* Titre section */}
  <h3 className="mt-5 mb-6 text-2xl font-bold" style={{ color: "#3743ba" }}>
    Produits recommandés
  </h3>

  <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 cursor-pointer">
    {products.map((product: Product) => (
      <>
      <Modal onRequestClose={() => setModalProduct(null)} shouldCloseOnOverlayClick={true}
        isOpen={modalProduct === product.id} ariaHideApp={false} style={{
        overlay: {
          zIndex: 1000,
          background: "rgba(0, 0, 0, 0.5)",
        },
        content: {
          background: "transparent",
          border: "none",
          boxShadow: "none",
          padding: 0,
          maxWidth: "600px",
          width: "80vw",
          justifySelf: "center",
        }
      }} >
        <button onClick={() => setModalProduct(null)}
          className="absolute top-3 right-3 text-gray-500 hover:text-gray-800 text-2xl font-bold focus:outline-none"
        >
          &times;
        </button>
        <div className="bg-white rounded-xl shadow-sm hover:shadow-lg transition duration-300 overflow-hidden">
          {/* Image */}
          <div className="bg-gray-50 flex justify-center items-center p-4">
            <img
              src={`http://127.0.0.1${product.image}`}
              alt={product.name}
              className="h-52 object-contain"
            />
          </div>

          <div className="p-4">
            {/* Nom produit */}
            <h4 className="font-semibold text-md text-gray-900 line-clamp-2">
              {product.name}
            </h4>

            {/* Couleurs (optionnel si tu as data) */}
            <p className="text-sm text-gray-500 mt-1">
              3 couleurs
            </p>

            {/* Prix */}
            <div className="mt-3">
              <span className="text-lg font-semibold text-gray-900">
                {product.price} €
              </span>
            </div>
          </div>
          <div className="p-4 bg-gray-30 extra rounded-b-xl">
            <h4 className="font-semibold text-md text-gray-900 line-clamp-2">
              Avis
            </h4>
            {(product.reviews as Review[]).map(({comment, rating}) => (
              <div className="mb-4">
                <h6 className="font-semibold text-md text-gray-900 line-clamp-2">
                  {comment}
                </h6>
                <Stars count={1} rating={rating} />
              </div>
            ))}
          </div>
        </div>
      </Modal>
      <a
        key={product.id}
        onClick={() => setModalProduct(product.id)}
        className="bg-white rounded-xl shadow-sm hover:shadow-lg transition duration-300 overflow-hidden"
      >
        {/* Image */}
        <div className="bg-gray-50 flex justify-center items-center p-4">
          <img
            src={`http://127.0.0.1:8000${product.image}`}
            alt={product.name}
            className="h-52 object-contain"
          />
        </div>

        <div className="p-4 relative">
          {/* Nom produit */}
          <h4 className="font-semibold text-md text-gray-900 line-clamp-2">
            {product.name}
          </h4>

          {/* Rating (exemple statique) */}
          <Stars count={product.reviews.length} rating={product.note || 0} />

          {/* Couleurs (optionnel si tu as data) */}
          <p className="text-sm text-gray-500 mt-1">
            3 couleurs
          </p>

          {/* Prix */}
          <div className="mt-3">
            <span className="bg-yellow-400 text-black font-bold px-3 py-1 rounded">
              {product.price} €
            </span>
          </div>

          {/* Stock */}
          <p className="text-sm text-gray-500 mt-2">
            Stock : {product.stock}
          </p>

          {!compareList.includes(product) && (
            <button onClick={(e) => {e.preventDefault; e.stopPropagation(); setCompareList((old) => [...old, product])}}
              style={{color: "#3743ba"}}
              className="absolute bottom-1 right-3 hover:text-gray-800 text-2xl focus:outline-none">
              +
            </button>
          )}
        </div>
      </a>
      </>
    ))}
  </div>
</div>

        ):(
          <div className="flex items-center justify-center">
            <h3 className="text-2xl font-bold text-gray-700 text-center">
              Désolé, aucun article ne correspond à votre recherche !
            </h3>
          </div>
        )}
      </div>
    </div>
  );
}
