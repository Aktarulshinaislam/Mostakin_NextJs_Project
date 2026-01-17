import React from 'react'
import { MdOutlineFlight } from "react-icons/md";

const AdvntureSection = () => {
  const places = [
    {
      id: 1,
      image: "./AdvntureSectionImg/img1.webp", 
      placeName: "paris",
      icon: "MdOutlineFlight",
    },
    {
      id: 2,
      image: "./AdvntureSectionImg/img2.webp",
      placeName: "new yeork",
      icon: "MdOutlineFlight",
    },
    {
      id: 3,
      image: "./AdvntureSectionImg/img3.webp",
      placeName: "seoul",
      icon: "MdOutlineFlight",
    },
    {
      id: 4,
      image: "./AdvntureSectionImg/img4.webp",
      placeName: "bali",
      icon: "MdOutlineFlight",
    },
  ]
  return (

/* heading section */
<section className='max-w-screen-2xl container mx-auto mb-20 '>
 <div className='text-center  px-4 mb-16'>
   <h1 className='text-3xl font-bold sm:text-4xl md:text-5xl mx-auto '>
    Let, s go on an adventure
   </h1>
   <p className='text-gray-500 mt-4 text-lg '>
    Find and book a great experience.
   </p>
</div>

 { /* palces section */ }
 <div className="container mx-auto px-4 py-16">
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 lg:mx-40 gap-8 ">
    {places.map((place) => (
      <div
        key={place.id}
        className="relative bg-white rounded-3xl shadow-lg overflow-hidden 
                   hover:shadow-2xl transition duration-300 cursor-pointer"
      >
        {/* image section */}
        <img
          src={place.image}
          alt={place.placeName}
          className="w-full h-64 object-cover"
        />

        {/* title section */}
        <div className="py-4">
          <h3 className="text-sm uppercase font-semibold text-center tracking-widest text-gray-600">
            {place.placeName}
          </h3>
        </div>
      </div>
    ))}
  </div>
</div>

 </section>
  )
}

export default AdvntureSection
