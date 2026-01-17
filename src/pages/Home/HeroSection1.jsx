import React from 'react'

const HeroSection = () => {
    return (
        <div>
            <div className="container mx-auto px-4 py-6 md:py-12">

                {/* Hero Wrapper */}
                <div className="relative">

                    {/* Image */}
                    <img src="./HeroImg/heroimg.jpg" alt="hero" loading="lazy" className=" w-full h-[300px] sm:h-[400px] md:h-[450px]
                     lg:h-[600px] object-cover rounded-4xl"
                     
                    />
                    {/* Text */}

                    <h1 className="absolute inset-0 z-0 flex flex-col items-center leading-relaxed
                        justify-center text-3xl md:text-5xl font-bold text-white text-center mb-20 shadow-lg mx-8">
                        Explore the whole world
                        <span className="block leading-sung">
                        and enjoy its beauty
                        </span>
                    </h1>
                    

                    </div>
                </div>
            </div>
    )
}

export default HeroSection
