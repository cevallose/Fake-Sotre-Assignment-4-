import AddProductForm from "./AddProductForm";
"use client";

import { useEffect, useState } from "react";

export default function Home() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("https://fakestoreapi.com/products")
            .then((res) => res.json())
            .then((data) => {
                setProducts(data);
                setLoading(false);
            })
            .catch((err) => console.error("Error fetching products:", err));
    }, []);

    if (loading)
        return (
            <div className="text-center mt-10 text-xl font-semibold text-gray-700">
                Loading products...
            </div>
        );

    return (
        <main className="p-8 bg-gray-50 min-h-screen text-gray-800">
            <h1 className="text-3xl font-bold text-center text-blue-900 mb-8">
                🛍️ Fake Store Products
            </h1>

            {/* --- Table --- */}
            <div className="overflow-x-auto bg-white shadow-md rounded-lg">
                <table className="w-full border-collapse">
                    <thead className="bg-gray-800 text-white">
                        <tr>
                            <th className="px-4 py-2">ID</th>
                            <th className="px-4 py-2 text-left">Title</th>
                            <th className="px-4 py-2 text-left">Category</th>
                            <th className="px-4 py-2 text-left">Price ($)</th>
                            <th className="px-4 py-2 text-left">Rating</th>
                            <th className="px-4 py-2 text-left">Stock</th>
                            <th className="px-4 py-2 text-left">Image</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map((p) => (
                            <tr
                                key={p.id}
                                className="border-b hover:bg-gray-100 transition-colors"
                            >
                                <td className="px-4 py-2 text-center">{p.id}</td>
                                <td className="px-4 py-2">{p.title}</td>
                                <td className="px-4 py-2">{p.category}</td>
                                <td className="px-4 py-2">${p.price.toFixed(2)}</td>
                                <td className="px-4 py-2">{p.rating?.rate} ⭐</td>
                                <td className="px-4 py-2">{p.rating?.count}</td>
                                <td className="px-4 py-2">
                                    <img
                                        src={p.image}
                                        alt={p.title}
                                        className="w-12 h-12 object-contain"
                                    />
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* --- Product Cards --- */}
            <h2 className="text-2xl font-semibold text-center text-blue-900 mt-14 mb-6">
                Product Cards
            </h2>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {products.map((p) => (
                    <div
                        key={p.id}
                        className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow p-4 flex flex-col items-center"
                    >
                        <img
                            src={p.image}
                            alt={p.title}
                            className="w-32 h-32 object-contain mb-4"
                        />
                        <h3 className="text-md font-semibold text-center text-gray-800 mb-2">
                            {p.title}
                        </h3>
                        <p className="text-sm text-gray-500 mb-1">
                            <strong>Category:</strong> {p.category}
                        </p>
                        <p className="text-green-600 font-bold mb-1">${p.price}</p>
                        <p className="text-yellow-500">⭐ {p.rating?.rate}</p>
                    </div>
                ))}
            </div>
        </main>
    );
}
