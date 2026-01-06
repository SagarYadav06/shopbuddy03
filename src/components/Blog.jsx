import Layout from "./Layout";

const Blog = () => {
  return (
    <Layout>
      <section className="pt-24 pb-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="text-4xl font-bold mb-10 text-center">
            Fashion Blog
          </h1>

          <div className="grid md:grid-cols-3 gap-8">

            {/* Blog Card */}
            {[1, 2, 3].map((item) => (
              <div key={item} className="bg-white shadow-sm rounded overflow-hidden">
                <img
                  src="./blog.jpg"
                  alt="Blog"
                  className="w-full h-56 object-cover"
                />
                <div className="p-5">
                  <p className="text-xs text-gray-400 mb-2">
                    Fashion • Trends
                  </p>
                  <h3 className="font-semibold text-lg mb-3">
                    Top Fashion Trends of 2026
                  </h3>
                  <p className="text-sm text-gray-600 mb-4">
                    Discover what's trending this season and how to style it
                    effortlessly.
                  </p>
                  <button className="text-sm font-medium hover:underline">
                    Read More →
                  </button>
                </div>
              </div>
            ))}

          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Blog;
