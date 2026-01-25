import React from "react";
import { useParams, Link } from "react-router-dom";

const BlogDetail = () => {
  const { id } = useParams();

  // Only show detailed sections for blog with ID = 3 (Top 10 Road Trips)
  if (id === "3") {
    return (
      <div className="p-6 max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold mb-6 text-center">
          Top 10 Road Trips in Urban Area
        </h1>

        {/* Table of Contents */}
        <div className="bg-gray-100 p-4 rounded-lg mb-6 shadow">
          <h2 className="text-xl font-semibold mb-2">📑 Table of Contents</h2>
          <ol className="list-decimal list-inside text-blue-600 space-y-1">
            <li><a href="#rara">Rara Lake Road Trip</a></li>
            <li><a href="#tilicho">Tilicho Lake Trip by Road</a></li>
            <li><a href="#mustang">Upper Mustang Overland Journey</a></li>
            <li><a href="#chitwan">Kathmandu to Chitwan National Park</a></li>
            <li><a href="#lumbini">Kathmandu to Lumbini Road Trip</a></li>
            <li><a href="#pharping">Day Trip: Kathmandu to Pharping</a></li>
            <li><a href="#gorkha">Pokhara to Gorkha via Bandipur</a></li>
            <li><a href="#bp">Scenic Drive along BP Highway</a></li>
            <li><a href="#everest">Everest Base Camp Road Trip</a></li>
            <li><a href="#bardia">Kathmandu to Bardia National Park</a></li>
          </ol>
        </div>

        {/* Trip Sections */}
        {/* Sections 1–10 (as you already have) */}
        {/* Rara */}
        <section id="rara" className="mb-8">
          <h2 className="text-2xl font-semibold mb-2">1. Rara Lake Road Trip</h2>
          <p className="text-gray-700 mb-2">✨ Trip Introduction: A breathtaking drive through far-west Nepal to the stunning Rara Lake.</p>
          <p className="text-gray-700 mb-2">📍 Places You Will Visit: Jumla, Mugu, Rara National Park.</p>
          <p className="text-gray-700">⭐ Highlights: Stunning blue lake, serene environment, rich biodiversity.</p>
        </section>

        {/* Tilicho */}
        <section id="tilicho" className="mb-8">
          <h2 className="text-2xl font-semibold mb-2">2. Tilicho Lake Trip by Road</h2>
          <p className="text-gray-700 mb-2">✨ Trip Introduction: Adventurous journey towards one of the highest lakes in the world.</p>
          <p className="text-gray-700 mb-2">📍 Places You Will Visit: Manang, Khangsar Village, Tilicho Base Camp.</p>
          <p className="text-gray-700">⭐ Highlights: Scenic Himalayas, thrilling road paths, pristine Tilicho Lake.</p>
        </section>

        {/* Mustang */}
        <section id="mustang" className="mb-8">
          <h2 className="text-2xl font-semibold mb-2">3. Upper Mustang Overland Journey</h2>
          <p className="text-gray-700 mb-2">✨ Trip Introduction: Explore the ancient Kingdom of Mustang with rich Tibetan culture.</p>
          <p className="text-gray-700 mb-2">📍 Places You Will Visit: Lo Manthang, Jomsom, Kagbeni.</p>
          <p className="text-gray-700 mb-2">⭐ Highlights: Unique Tibetan culture, desert landscapes, remote monasteries.</p>
          <p className="text-gray-700">⚡ Two Options Available: Jeep tour or trekking route through Mustang.</p>
        </section>

        {/* Chitwan */}
        <section id="chitwan" className="mb-8">
          <h2 className="text-2xl font-semibold mb-2">4. Kathmandu to Chitwan National Park</h2>
          <p className="text-gray-700 mb-2">✨ Trip Introduction: Perfect combination of city drive and wildlife adventure.</p>
          <p className="text-gray-700 mb-2">📍 Places You Will Visit: Chitwan National Park, Sauraha, Rapti River.</p>
          <p className="text-gray-700">⭐ Highlights: Jungle safari, elephant rides, bird watching, Tharu culture.</p>
        </section>

        {/* Lumbini */}
        <section id="lumbini" className="mb-8">
          <h2 className="text-2xl font-semibold mb-2">5. Kathmandu to Lumbini Road Trip</h2>
          <p className="text-gray-700 mb-2">✨ Trip Introduction: Spiritual journey to the birthplace of Buddha.</p>
          <p className="text-gray-700 mb-2">📍 Places You Will Visit: Lumbini, Maya Devi Temple, Ashokan Pillar.</p>
          <p className="text-gray-700">⭐ Highlights: Peaceful pilgrimage, UNESCO heritage sites, tranquil gardens.</p>
        </section>

        {/* Pharping */}
        <section id="pharping" className="mb-8">
          <h2 className="text-2xl font-semibold mb-2">6. Day Trip: Kathmandu to Pharping (~19 km)</h2>
          <p className="text-gray-700 mb-2">✨ Trip Introduction: Short excursion for spiritual and scenic exploration.</p>
          <p className="text-gray-700 mb-2">📍 Places You Will Visit: Pharping Monastery, Yanglesho Cave.</p>
          <p className="text-gray-700">⭐ Highlights: Meditation centers, scenic hills, cultural heritage.</p>
        </section>

        {/* Gorkha */}
        <section id="gorkha" className="mb-8">
          <h2 className="text-2xl font-semibold mb-2">7. Pokhara to Gorkha via Bandipur (Approx. 130 km, 2-day trip)</h2>
          <p className="text-gray-700 mb-2">✨ Trip Introduction: Scenic 2-day drive with historical sites.</p>
          <p className="text-gray-700 mb-2">📍 Places You Will Visit: Bandipur, Gorkha Durbar, Pokhara.</p>
          <p className="text-gray-700">⭐ Highlights: Mountain views, historical palaces, local culture.</p>
        </section>

        {/* BP Highway */}
        <section id="bp" className="mb-8">
          <h2 className="text-2xl font-semibold mb-2">8. Scenic Drive along BP Highway (Banepa – Sindhuli – Bardibas)</h2>
          <p className="text-gray-700 mb-2">✨ Trip Introduction: Smooth drive through scenic landscapes of central Nepal.</p>
          <p className="text-gray-700 mb-2">📍 Places You Will Visit: Banepa, Sindhuli, Bardibas.</p>
          <p className="text-gray-700">⭐ Highlights: River valleys, hill towns, lush greenery.</p>
        </section>

        {/* Everest */}
        <section id="everest" className="mb-8">
          <h2 className="text-2xl font-semibold mb-2">9. Everest Base Camp Road Trip Via Jiri or Phaplu</h2>
          <p className="text-gray-700 mb-2">✨ Trip Introduction: Journey to the base of the world’s tallest mountain.</p>
          <p className="text-gray-700 mb-2">📍 Places You Will Visit: Jiri, Lukla, Namche Bazaar, Everest Base Camp.</p>
          <p className="text-gray-700">⭐ Highlights: Himalayan views, Sherpa culture, trekking adventure.</p>
        </section>

        {/* Bardia */}
        <section id="bardia" className="mb-8">
          <h2 className="text-2xl font-semibold mb-2">10. Kathmandu to Bardia National Park Road Trip</h2>
          <p className="text-gray-700 mb-2">✨ Trip Introduction: Wildlife-focused road trip to western Nepal.</p>
          <p className="text-gray-700 mb-2">📍 Places You Will Visit: Bardia National Park, Thakurdwara.</p>
          <p className="text-gray-700">⭐ Highlights: Jungle safari, river wildlife, peaceful wilderness.</p>
        </section>

        <div className="mt-10 text-center">
          <Link
            to="/blogs"
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
          >
            ← Back to Blog List
          </Link>
        </div>
      </div>
    );
  }

  // Fallback for other blogs
  return (
    <div className="p-6 text-center">
      <h2 className="text-2xl font-bold">Blog Details Not Available</h2>
      <Link to="/blogs" className="text-blue-600 hover:underline mt-4 inline-block">
        ← Back to Blogs
      </Link>
    </div>
  );
};

export default BlogDetail;
