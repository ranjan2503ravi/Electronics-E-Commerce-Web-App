import axios from "axios";
import React, { useEffect, useState } from "react";
import Loader from "./Loader";

const ProductsList = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("https://fakestoreapi.com/products");
        setProducts(res.data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  return loading ? (
    <Loader />
  ) : (
    <div className="px-6 md:px-10 py-10">
      <h2 className="text-3xl font-bold mb-8 text-gray-800">
        Our Products
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-xl shadow-md hover:shadow-lg transition p-4 flex flex-col"
          >
            <div className="h-48 flex items-center justify-center mb-4">
              <img
                src={item.image}
                alt={item.title}
                className="h-full object-contain"
              />
            </div>

            <h3 className="text-sm font-semibold text-gray-800 line-clamp-2 mb-2">
              {item.title}
            </h3>

            <p className="text-gray-500 text-sm line-clamp-2 mb-3">
              {item.description}
            </p>

            <div className="mt-auto flex justify-between items-center">
              <span className="text-lg font-bold text-blue-600">
                ₹{item.price}
              </span>
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition">
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductsList;
