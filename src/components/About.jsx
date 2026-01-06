import Layout from "./Layout";

const About = () => {
  return (
    <Layout>
      <section className="pt-24 pb-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

          {/* Text */}
          <div>
            <h1 className="text-4xl font-bold mb-6">About MOLLEE</h1>
            <p className="text-gray-600 mb-4">
              MOLLEE is a modern fashion brand focused on premium quality,
              minimalist design, and everyday comfort.
            </p>
            <p className="text-gray-600 mb-6">
              We believe fashion should be simple, stylish, and accessible.
              Our collections are inspired by global trends and crafted
              for confidence.
            </p>

            <button className="bg-black text-white px-6 py-3 text-sm hover:bg-gray-900 transition">
              Learn More
            </button>
          </div>

          {/* Image */}
          <div>
            <img
              src="./about.jpg"
              alt="About fashion"
              className="w-full h-[400px] object-cover rounded"
            />
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
