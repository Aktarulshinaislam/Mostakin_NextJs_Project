import React, { useState } from 'react'

const FAQ = () => {
   const [activeIndex, setActiveIndex] = useState(null);

   const toggleFAQ = (index) => {
      setActiveIndex(activeIndex === index ? null : index);
   };

   const faqs = [
      {
         id: 1,
         question: "What is Tripco?",
         answer: "Tripco is a travel booking platform that helps you find and book amazing experiences around the world."
      },
      {
         id: 2,
         question: "How do I book a trip?",
         answer: "You can book a trip by selecting your destination, choosing your package, and completing the payment process."
      },
      {
         id: 3,
         question: "Can I cancel my booking?",
         answer: "Yes, you can cancel your booking based on our cancellation policy."
      },
      {
         id: 4,
         question: "Do you offer customer support?",
         answer: "Yes, we provide 24/7 customer support for all our customers."
      },
   ];

   return (
      <section className="max-w-3xl mx-auto px-4 py-16">
         <div className="text-center mb-10">
            <h2 className="text-3xl font-bold">Frequently Asked Questions</h2>
            <p className="text-gray-500 mt-2">
               Here are some common questions about our platform.
            </p>
         </div>

         <div className='space-y-4'>
            {
               faqs.map((faq, index) => (
                  <div key={faq.id} className=' border border-gray-200 p-4 rounded-lg shadow-lg cursor-pointer'
                     onClick={() => toggleFAQ(index)}>
                     <div className='flex justify-between items-center'>
                        <h3 className='font-medium text-lg'>{faq.question}</h3>
                        <span>{activeIndex === index ? "-" : "+"}</span>
                     </div>
                     {activeIndex === index && (
                        <p className='text-gray-600 mt-4 '>
                           {faq.answer}
                        </p>
                     )}
                  </div>
               ))
            }
         </div>
      </section>
   )
}

export default FAQ
