import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Star } from "lucide-react";
import Loading from "./Loading";
import Layout from "./Layout";

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  const fetchProduct = async () => {
    try {
      const res = await fetch(`https://fakestoreapi.com/products/${id}`);
      const data = await res.json();
      setProduct(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchProduct();
  }, []);

  if (!product) {
    return <Loading />;
  }

  return (
    <Layout>
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="border rounded p-6">
            <img
              src={product.image}
              alt={product.title}
              className="w-full h-96 object-contain"
            />
          </div>

          <div>
            <h1 className="text-2xl font-bold mb-4">{product.title}</h1>

            <p className="text-gray-600 mb-4">{product.description}</p>

            <div className="flex items-center gap-2 mb-4">
              <div className="flex">
                {[...Array(5)].map((_, index) => (
                  <Star
                    key={index}
                    size={18}
                    className={
                      index < Math.round(product.rating.rate)
                        ? "text-yellow-500 fill-yellow-500"
                        : "text-gray-300"
                    }
                  />
                ))}
              </div>

              <span className="text-sm text-gray-600">
                ({product.rating.rate} / 5)
              </span>

              <span className="text-sm text-gray-500">
                • {product.rating.count} reviews
              </span>
            </div>

            <p className="text-2xl font-semibold mb-6">${product.price}</p>

            <button className="bg-black text-white px-6 py-3 rounded hover:bg-gray-800 transition">
              Add to Cart
            </button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default ProductDetails;
