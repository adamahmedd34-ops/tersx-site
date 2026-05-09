export default function TersXWebsite() {
  const products = [
    { name: 'Bike Tires', price: '$25' },
    { name: 'Brake Pads', price: '$15' },
    { name: 'Chains', price: '$18' },
    { name: 'Pedals', price: '$22' },
  ];

  return (
    <div className="min-h-screen bg-black text-white font-sans">
      {/* Hero Section */}
      <section className="text-center py-20 px-6 bg-gradient-to-b from-red-600 to-black">
        <h1 className="text-6xl font-extrabold mb-4">TersX</h1>
        <p className="text-xl mb-6">Premium Bike Parts & Accessories</p>
        <button className="bg-white text-black px-6 py-3 rounded-2xl font-bold hover:scale-105 transition">
          Shop Now
        </button>
      </section>

      {/* About */}
      <section className="py-16 px-6 max-w-5xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-4">About Us</h2>
        <p className="text-gray-300 text-lg">
          TersX provides high-quality bicycle spare parts with modern designs,
          strong performance, and fast delivery.
        </p>
      </section>

      {/* Products */}
      <section className="py-16 px-6 bg-zinc-900">
        <h2 className="text-4xl font-bold text-center mb-10">Our Products</h2>

        <div className="grid md:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {products.map((product, index) => (
            <div
              key={index}
              className="bg-black border border-red-500 rounded-3xl p-6 shadow-lg hover:scale-105 transition"
            >
              <div className="h-40 bg-zinc-800 rounded-2xl mb-4 flex items-center justify-center text-gray-400">
                Product Image
              </div>
              <h3 className="text-2xl font-bold mb-2">{product.name}</h3>
              <p className="text-red-400 text-lg mb-4">{product.price}</p>
              <button className="w-full bg-red-600 py-2 rounded-xl font-bold hover:bg-red-700 transition">
                Buy Now
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section className="py-16 px-6 text-center">
        <h2 className="text-4xl font-bold mb-6">Contact Us</h2>
        <p className="text-gray-300 mb-4">Order now through WhatsApp</p>

        <a
          href="https://wa.me/201000000000"
          target="_blank"
          className="inline-block bg-green-500 text-black px-8 py-3 rounded-2xl font-bold hover:scale-105 transition"
        >
          WhatsApp
        </a>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-800 text-center py-6 text-gray-500">
        © 2026 TersX - All Rights Reserved
      </footer>
    </div>
  );
}
