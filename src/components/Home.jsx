import React from "react";
import Layout from "./Layout";
import FeaturedProducts from "./FeaturedProducts";
import Service from "./Service";

const Home = () => {
  return (
    <Layout>
      <section className="relative w-full min-h-screen pt-16">
        
        {/* Banner Image */}
        <img
          src="./banner.jpg"
          alt="Fashion Banner"
          className="w-full h-[90vh] object-cover"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/20"></div>

        {/* Text Content */}
        <div className="absolute inset-0 flex items-center">
          <div className="max-w-7xl mx-auto px-6">
            <div className="max-w-xl text-white">
              <p className="uppercase tracking-widest text-sm mb-3">
                New Collection
              </p>

              <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
                Discover Your <br /> New Style
              </h1>

              <p className="text-sm md:text-base text-gray-200 mb-8">
                Upgrade your wardrobe with our latest fashion trends.
                Premium quality, modern design, everyday comfort.
              </p>

              <button className="bg-black text-white px-8 py-3 text-sm font-medium hover:bg-gray-900 transition">
                Shop Now
              </button>
            </div>
          </div>
        </div>
      </section>
      <FeaturedProducts />
      <Service />
    </Layout>
  );
};

export default Home;
