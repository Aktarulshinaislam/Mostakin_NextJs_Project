import React from "react";

const HeroOverlay = () => {
  const places = [
    {
      id: 1,
      bgimage: "./PlaceSectionImg/place1.webp",
      title: "SC. Mindanao",
      placename: "Mindanao, Philippines",
    },
    {
      id: 2,
      bgimage: "./PlaceSectionImg/place2.webp",
      title: "Disneyland Tokyo",
      placename: "Tokyo, Japan",
    },
    {
      id: 3,
      bgimage: "./PlaceSectionImg/place3.webp",
      title: "Thousand Island",
      placename: "Java, Indonesia",
    },
    {
      id: 4,
      bgimage: "./PlaceSectionImg/place4.webp",
      title: "Basilica Santo",
      placename: "Venice, Italy",
    },
  ];

  return (
    <>
      {/* ================= Section 1 ================= */}
      <section className="max-w-screen-2xl mx-auto px-4 py-16">
        {/* Heading */}
        <div className="text-center mb-12">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold">
            Popular Place
          </h1>
          <p className="mt-4 text-gray-500 text-lg mx-auto">
            Find and write about your experiences around the world.
          </p>
        </div>

        {/* Places Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-screen-xl mx-auto">
          {
          places.map((place) => (
            <div
              key={place.id}
              className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl 
              transition duration-300 flex flex-col"
            >
              {/* Image */}
              <div className="h-48 sm:h-56 lg:h-48 overflow-hidden">
                <img
                  src={place.bgimage}
                  alt={place.title}
                  className="w-full h-full object-cover transition duration-300"
                />
              </div>

              {/* Content */}
              <div className="p-4 flex flex-col justify-between flex-grow">
                <div>
                  <p className="text-lg font-semibold">{place.title}</p>
                  <p className="text-gray-500 text-sm mt-1">
                    {place.placename}
                  </p>
                </div>
              </div>
            </div>
          ))
          }
        </div>
      </section>

      {/* ================= Section 2 ================= */}
      <section className="bg-white py-16 ">
        <div className="max-w-screen-xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center  ">
          {/* Left Content */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
              Travel to make sweet memories
            </h2>

            <p className="text-gray-500 mb-10 text-base">
              Find trips that fit a flexible lifestyle.
            </p>

            {/* List */}
            <div className="space-y-8">
              <div className="flex gap-4">
                <span className="text-teal-500 font-bold">01</span>
                <div>
                  <h4 className="text-xl font-semibold text-gray-800">
                    Find trips that fit your freedom
                  </h4>
                  <p className="text-gray-500 text-base">
                    Traveling offers freedom and flexibility.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <span className="text-purple-400 font-bold">02</span>
                <div>
                  <h4 className="font-semibold text-gray-800 text-xl">
                    Get back to nature by travel
                  </h4>
                  <p className="text-gray-500 text-base">
                    Explore Mother Nature’s limitless corners.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <span className="text-green-400 font-bold">03</span>
                <div>
                  <h4 className="font-semibold text-gray-800 text-xl">
                    Reignite those travel tastebuds
                  </h4>
                  <p className="text-gray-500 text-base">
                    Discover delicious food across the world.
                  </p>
                </div>
              </div>
            </div>

            <button className="mt-10 px-6 py-3 bg-blue-500 text-white rounded-full hover:bg-blue-700 transition">
              Start your explore
            </button>
          </div>

          {/* Right Image */}
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
              alt="travel"
              className="rounded-3xl w-full"
            />

            <div className="absolute top-6 left-6 bg-white px-4 py-2 rounded-full shadow text-sm hidden md:flex">
              👤 Kamelia Diana ⭐ 4.9
            </div>

            <div className="absolute bottom-10 right-6 bg-white px-4 py-2 rounded-full shadow text-sm hidden md:flex">
              👤 Joe Zelman ⭐ 4.7
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default HeroOverlay;
