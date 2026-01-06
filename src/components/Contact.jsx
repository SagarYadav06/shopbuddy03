import Layout from "./Layout";

const Contact = () => {
  return (
    <Layout>
      <section className="pt-24 pb-20 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <h1 className="text-4xl font-bold mb-10 text-center">
            Contact Us
          </h1>

          <form className="bg-gray-50 p-8 rounded shadow-sm space-y-6">

            <div>
              <label className="block text-sm mb-2">Name</label>
              <input
                type="text"
                className="w-full border px-4 py-2 focus:outline-none focus:border-black"
                placeholder="Your Name"
              />
            </div>

            <div>
              <label className="block text-sm mb-2">Email</label>
              <input
                type="email"
                className="w-full border px-4 py-2 focus:outline-none focus:border-black"
                placeholder="Your Email"
              />
            </div>

            <div>
              <label className="block text-sm mb-2">Message</label>
              <textarea
                rows="4"
                className="w-full border px-4 py-2 focus:outline-none focus:border-black"
                placeholder="Your Message"
              ></textarea>
            </div>

            <button className="bg-black text-white px-6 py-3 text-sm hover:bg-gray-900 transition">
              Send Message
            </button>

          </form>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
