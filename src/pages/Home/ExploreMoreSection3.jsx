import React, { useState } from "react";

const ExploreMoreSection3 = () => {
  const [activeCategory, setActiveCategory] = useState("Popular destination");

  const destinations = [
    {
    id: 1, 
    category: "Popular destination", 
    image: "./ExploreSectionImg/img1.webp",
    title: "Amalfi Coast", 
    location: "Amalfi, Italy",
    price: "$148 / Person",
    rating: 4.9,
    },
    { 
    id: 2,
    category: "Popular destination",
    image: "./ExploreSectionImg/img3.webp",
    title: "Tanah Gajah", 
    location: "Bali, Indonesia",
    price: "$148 / Person",
    rating: 4.9,
    },
    {
    id: 3,
    category: "Islands",
    image: "./ExploreSectionImg/img6.webp",
    title: "Sorrento, Italy",
    location: "Amalfi, Italy",
    price: "$172 / Person", 
    rating: 4.9,
    },
    { 
    id: 4,
    category: "Islands",
    image: "./ExploreSectionImg/img2.webp",
    title: "Taj Mahal",
    location: "Agra, India", 
    price: "$140 / Person",
    rating: 4.8,
    }, 
    { 
    id: 5,
    category: "National parks",
    image: "./ExploreSectionImg/img4.webp",
    title: "Osaka Castle",
    location: "Osaka, Japan",
    price: "$156 / Person",
    rating: 4.7,
    },
    {
    id: 6,
    category: "Beach",
    image: "./ExploreSectionImg/img5.webp",
    title: "Cape Reinga",
    location: "Northland, New Zealand",
    price: "$164 / Person",
    rating: 4.7,
    },
    
  ];

  // Get unique categories
  const categories = ["All", ...new Set(destinations.map(dest => dest.category))];

  // Filter destinations based on selected category
  const filteredDestinations = activeCategory === "All"
    ? destinations
    : destinations.filter(dest => dest.category === activeCategory);




  return (
    <section className="max-w-7xl mx-auto px-4 py-12 ">
      
      {/* Heading */}
      <div className="text-center mb-10">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold">Explore more</h2>
        <p className="text-gray-500 mt-4 text-base">
          All-inclusive vacations and flights to over 1,500 destinations.
        </p>
      </div>

      {/* Category Buttons */}
      <div className="flex flex-wrap justify-center gap-3 mb-10">
        {
        categories.map((cat, index) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-5 py-2 rounded-full border text-sm transition
              ${activeCategory === cat
                ? "bg-blue-500 text-white border-blue-500"
                : "border-gray-300 hover:bg-blue-500 hover:text-white"
              }`}
          >
            {cat}
          </button>
        ))
        }
      </div>

      {/* Destination Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {
        filteredDestinations.map(destination => (
          <div
            key={destination.id}
            className="bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden"
          >
            {/* Image */}
            <div className="relative">
              <img
                src={destination.image}
                alt={destination.title}
                className="h-56 w-full object-cover"
              />
              {/* Rating */}
              <span className="absolute top-3 right-3 bg-white px-2 py-1 rounded-full text-sm font-semibold shadow">
                ⭐ {destination.rating}
              </span>
            </div>

            {/* Content */}
            <div className="p-4">
              <h3 className="font-semibold text-lg">{destination.title}</h3>
              <p className="text-gray-500 text-sm">{destination.location}</p>
              <p className="text-blue-600 font-semibold mt-2">{destination.price}</p>
            </div>
          </div>
        ))
        }
      </div>

      {/* Show More Button */}
      <div className="text-center mt-10">
        <button className="bg-blue-500 text-white px-6 py-2 rounded-full hover:bg-blue-600 transition">
          Show more
        </button>
      </div>

    </section>
  );
};

export default ExploreMoreSection3;
