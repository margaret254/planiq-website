"use client";

import { useState } from "react";

export default function Page() {
  const [menuOpen, setMenuOpen] = useState(false);

  const properties = [
    {
      title: "Luxury Apartment",
      price: "12,000,000",
      loc: "Westlands",
      img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c"
    },
    {
      title: "Modern Villa",
      price: "25,000,000",
      loc: "Karen",
      img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c"
    },
    {
      title: "Studio Apartment",
      price: "8,500,000",
      loc: "Kilimani",
      img: "https://images.unsplash.com/photo-1600566752355-35792bedcfea"
    }
  ];

  const offplan = [
    {
      title: "Emerald Heights",
      img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c"
    },
    {
      title: "Skyline Residency",
      img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c"
    },
    {
      title: "Oak Modern Villas",
      img: "https://images.unsplash.com/photo-1600566752355-35792bedcfea"
    }
  ];

  return (
    <div className="font-sans pt-24 bg-white">

      {/* TOP BAR */}
      <div className="fixed top-0 w-full bg-teal-600 text-white text-sm z-50">
        <div className="max-w-7xl mx-auto flex justify-between px-4 py-2">
          <span>📞 +254 700 000 000</span>
          <span className="hidden md:block">✉ info@planiq.co.ke</span>
        </div>
      </div>

      {/* NAVBAR */}
      <nav className="fixed top-10 w-full bg-white border-b z-40">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-4 py-4">

          <img src="/images/planiq-logo.jpg" className="h-12" />

          <button
            className="md:hidden text-xl"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            ☰
          </button>

          <div className={`${menuOpen ? "block" : "hidden"} md:flex gap-6 items-center absolute md:static top-16 left-0 w-full md:w-auto bg-white p-4 md:p-0 shadow md:shadow-none`}>

            <a href="#">Home</a>
            <a href="#offplan">Off-Plan</a>
            <a href="#about">About</a>
            <a href="#properties">Properties</a>
            <a href="#contact">Contact</a>

            <a
              href="#diaspora"
              className="bg-teal-600 text-white px-4 py-2 rounded hover:bg-teal-500"
            >
              Diaspora
            </a>

          </div>

        </div>
      </nav>

      {/* HERO */}
      <section className="relative h-[90vh] flex items-center justify-center text-white">

        <video autoPlay loop muted className="absolute w-full h-full object-cover">
          <source src="/videos/hero.mp4" />
        </video>

        <div className="absolute inset-0 bg-black/50"></div>

        <div className="relative text-center px-4 w-full max-w-5xl">

          <h1 className="text-4xl md:text-5xl font-bold">
            Find Your Dream Property in Nairobi
          </h1>

          <p className="mt-3 text-gray-200">
            Premium homes, off-plan projects & investment opportunities
          </p>

          {/* SEARCH */}
          <div className="mt-8 bg-white text-black rounded-xl shadow-lg p-4 grid grid-cols-1 md:grid-cols-4 gap-3">

            <input className="border p-2 rounded" placeholder="Location" />

            <select className="border p-2 rounded">
              <option>All Types</option>
              <option>Apartment</option>
              <option>Villa</option>
              <option>Townhouse</option>
            </select>

            <input className="border p-2 rounded" placeholder="Max Price" />

            <button className="bg-teal-600 text-white p-2 rounded">
              Search
            </button>

          </div>

        </div>
      </section>

      {/* OFFPLAN SLIDER */}
      <section id="offplan" className="py-20 max-w-7xl mx-auto px-4">

        <h2 className="text-3xl font-bold mb-6">Off-Plan Projects</h2>

        <div className="flex gap-6 overflow-x-auto snap-x snap-mandatory">

          {offplan.map((item, i) => (
            <div key={i} className="min-w-[300px] snap-start bg-white shadow-lg rounded overflow-hidden">

              <img
                src={item.img}
                className="h-48 w-full object-cover"
              />

              <div className="p-4">
                <h3 className="font-bold">{item.title}</h3>
                <p className="text-gray-500">Nairobi</p>

                <span className="inline-block mt-3 bg-red-500 text-white text-xs px-3 py-1 rounded">
                  FOR SALE
                </span>
              </div>

            </div>
          ))}

        </div>
      </section>

      {/* ABOUT (MOVED HERE ✔) */}
      <section id="about" className="py-20 max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-10">

        <img
          src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c"
          className="rounded-lg"
        />

        <div>
          <h2 className="text-3xl font-bold mb-4">About Planiq</h2>

          <p className="text-gray-600 mb-3">
            We connect investors and homeowners with premium real estate opportunities in Nairobi,
            ensuring transparency and trusted listings across all developments.
          </p>

          <p className="text-gray-600">
            Our platform is designed for both local and diaspora investors seeking secure,
            high-return property investments in Kenya’s fast-growing real estate market.
          </p>
        </div>

      </section>

      {/* PROPERTIES */}
      <section id="properties" className="py-20 max-w-7xl mx-auto px-4">

        <h2 className="text-3xl font-bold mb-6">Featured Properties</h2>

        <div className="grid md:grid-cols-3 gap-6">

          {properties.map((p, i) => (
            <div key={i} className="shadow-lg rounded overflow-hidden">

              <img src={p.img} className="h-52 w-full object-cover" />

              <div className="p-4">

                <h3 className="font-bold">{p.title}</h3>
                <p className="text-teal-600 font-semibold">
                  KSh {p.price}
                </p>
                <p className="text-gray-500">{p.loc}</p>

                <a
                  href={`https://wa.me/254700000000?text=Hello, I am interested in ${p.title}`}
                  target="_blank"
                  className="inline-block mt-3 bg-green-500 text-white px-3 py-1 rounded text-sm"
                >
                  WhatsApp Inquiry
                </a>

              </div>

            </div>
          ))}

        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-20 max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-10">

        <div>
          <h2 className="text-3xl font-bold mb-4">Contact Us</h2>

          <input className="border p-2 w-full mb-3" placeholder="Name" />
          <input className="border p-2 w-full mb-3" placeholder="Email" />
          <textarea className="border p-2 w-full mb-3" rows={4} placeholder="Message" />

          <button className="bg-teal-600 text-white px-4 py-2 rounded">
            Send Message
          </button>
        </div>

        <div className="relative rounded overflow-hidden shadow-lg">

          <img
            src="https://images.unsplash.com/photo-1501594907352-04cda38ebc29"
            className="absolute w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-black/60"></div>

          <div className="relative p-6 text-white">

            <h3 className="font-bold text-lg">Planiq Office</h3>
            <p>Nairobi CBD</p>
            <p>Near Parliament Buildings</p>
            <p>info@planiq.co.ke</p>

          </div>

        </div>

      </section>

      {/* FOOTER */}
      <footer className="bg-gray-900 text-white text-center p-6">
        © 2026 Planiq
      </footer>

      {/* WHATSAPP FLOAT */}
      <a
        href="https://wa.me/254700000000"
        className="fixed bottom-5 right-5 bg-green-500 text-white p-4 rounded-full text-xl shadow-lg"
      >
        💬
      </a>

    </div>
  );
}
