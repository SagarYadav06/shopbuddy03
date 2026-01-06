import React, { useEffect, useState } from "react";
import { Heart, ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";

const FeaturedProducts = () => {
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState("women's clothing");

  const fetchProduct = async () => {
    try {
      const res = await fetch("https://fakestoreapi.com/products");
      const data = await res.json();
      setProducts(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchProduct();
  }, []);

  const filteredProducts = products.filter(
    (item) => item.category === category
  );

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold mb-3">
            Featured Products
          </h2>
          <p className="text-gray-600 text-sm mb-6">
            Discover our handpicked premium collection
          </p>

          <div className="flex justify-center gap-6 text-sm font-medium">
            {[
              "women's clothing",
              "men's clothing",
              "jewelery",
              "electronics",
            ].map((cat) => (
              <span
                key={cat}
                onClick={() => setCategory(cat)}
                className={`cursor-pointer capitalize border-b-2 ${
                  category === cat
                    ? "border-black text-black"
                    : "border-transparent text-gray-500"
                }`}
              >
                {cat}
              </span>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {filteredProducts.map((item) => (
            <div
              key={item.id}
              className="group border rounded overflow-hidden hover:shadow-lg transition"
            >
              <div className="relative">
                <Link to={`/details/product/${item.id}`}>
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-72 object-contain p-4"
                  />
                </Link>

                <div className="absolute top-3 right-3 flex flex-col gap-3 opacity-0 group-hover:opacity-100 transition">
                  <button className="bg-white p-2 rounded-full shadow">
                    <Heart size={18} />
                  </button>
                  <button className="bg-white p-2 rounded-full shadow">
                    <ShoppingBag size={18} />
                  </button>
                </div>
              </div>

              <div className="p-4 text-center">
                <h3 className="text-sm font-medium mb-1">{item.title}</h3>
                <p className="text-sm text-gray-600 font-semibold">
                  ${item.price}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
