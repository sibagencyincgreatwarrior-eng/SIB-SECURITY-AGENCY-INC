export default function SIBSecurityWebsite() {
  return (
    <div className="min-h-screen bg-gray-950 text-white font-sans">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-r from-gray-900 via-black to-gray-800">
        <div className="max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="uppercase tracking-[0.3em] text-yellow-400 text-sm mb-4">
              SIB Security Agency Inc.
            </p>

            <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
              Reliable Security Services You Can Trust
            </h1>

            <p className="text-lg text-gray-300 mb-6">
              With <span className="text-yellow-400 font-semibold">24 Years of Experience</span>, we provide professional security guards and protection services for businesses, offices, warehouses, schools, and residential properties.
            </p>

            <div className="space-y-2 text-gray-300 mb-8">
              <p><span className="text-yellow-400">Landline:</span> 7954-6062</p>
              <p><span className="text-yellow-400">Mobile:</span> 09993097886</p>
              <p><span className="text-yellow-400">Email:</span> sibagencyinc.greatwarrior@gmail.com / sib_greatwarrior@yahoo.com</p>
              <p><span className="text-yellow-400">Address:</span> 157 Scout Fuentebella St., Brgy. Sacred Heart, Quezon City</p>
            </div>

            <button className="bg-yellow-500 hover:bg-yellow-400 text-black px-6 py-3 rounded-2xl font-semibold">
              Request Quotation
            </button>
          </div>

          <div>
            <img
              src="https://images.unsplash.com/photo-1516321497487-e288fb19713f?q=80&w=1200&auto=format&fit=crop"
              className="rounded-3xl shadow-2xl"
              alt="Security Guards"
            />
          </div>
        </div>
      </section>

      {/* About */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <img
              src="https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?q=80&w=1200&auto=format&fit=crop"
              className="rounded-3xl shadow-xl"
              alt="About"
            />
          </div>

          <div>
            <h2 className="text-4xl font-bold mb-6">About Our Agency</h2>
            <p className="text-gray-300 mb-4">
              SIB Security Agency Inc. is committed to providing trusted and professional security services tailored to client needs.
            </p>
            <p className="text-gray-300 mb-4">
              We ensure highly trained security personnel for maximum safety and protection.
            </p>

            <div className="grid grid-cols-2 gap-4 mt-6">
              <div className="bg-gray-900 p-6 rounded-2xl border border-gray-800">
                <h3 className="text-3xl text-yellow-400 font-bold">24 Years</h3>
                <p className="text-gray-400">Experience</p>
              </div>
              <div className="bg-gray-900 p-6 rounded-2xl border border-gray-800">
                <h3 className="text-3xl text-yellow-400 font-bold">24/7</h3>
                <p className="text-gray-400">Protection</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-gray-900 py-20 px-6">
        <div className="max-w-7xl mx-auto text-center mb-12">
          <h2 className="text-4xl font-bold">Our Services</h2>
          <p className="text-gray-400 mt-3">Complete security solutions for all industries</p>
        </div>

        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8">
          {["Security Guard Services","Office & Warehouse Security","Event & VIP Security","24/7 Monitoring","Customized Security Plans","Industrial Protection"].map((item,i)=> (
            <div key={i} className="bg-black p-8 rounded-3xl border border-gray-800">
              <h3 className="text-yellow-400 text-xl font-semibold mb-3">{item}</h3>
              <p className="text-gray-300">Professional and reliable protection services tailored to your needs.</p>
            </div>
          ))}
        </div>
      </section>

      {/* Inquiry Form */}
      <section className="py-20 px-6 bg-gray-950">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-10">Inquiry Form</h2>

          <form className="grid md:grid-cols-2 gap-6 bg-black p-8 rounded-3xl border border-gray-800">
            <input className="p-3 rounded-xl bg-gray-900" placeholder="Full Name" />
            <input className="p-3 rounded-xl bg-gray-900" placeholder="Company Name" />
            <input className="p-3 rounded-xl bg-gray-900" placeholder="Email" />
            <input className="p-3 rounded-xl bg-gray-900" placeholder="Contact Number" />

            <select className="md:col-span-2 p-3 rounded-xl bg-gray-900">
              <option>Security Guard Services</option>
              <option>Office Security</option>
              <option>Warehouse Security</option>
              <option>Event Security</option>
            </select>

            <textarea className="md:col-span-2 p-3 rounded-xl bg-gray-900" rows="5" placeholder="Message"></textarea>

            <button className="md:col-span-2 bg-yellow-500 text-black font-bold py-3 rounded-2xl">
              Submit Inquiry
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-center py-8 border-t border-gray-800">
        <p className="text-gray-500">© 2026 SIB Security Agency Inc. All Rights Reserved</p>
      </footer>
    </div>
  );
}
