import React from "react";
import Title from "./Title";
import { testimonials } from "../assets/assets";
import StarRating from "./StarRating";

const Testimonoial = () => {
  return (
    <div
      className="flex flex-col items-center px-6 md:px116
     lg:px-24 bg-slate-50 pt-20 pb-30"
    >
      <Title
        title="What our guests say"
        subTitle="Discover why discerning travelers consistently choose QuickStay for their exclusoive and luxurious accommodatio around the world."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 items-center r gap-6 mt-20 ">
        {testimonials.map((testimonial) => (
          <div
            key={testimonial.id}
            className="bg-white p-6 rounded-xl shadow max-w-xs"
          >
            <div className="flex items-center gap-3">
              <img
                className="w-12 h-12 rounded-full"
                src={testimonial.image}
                alt={testimonial.name}
              />
              <div>
                <p className="font-playfair text-xl">{testimonial.name}</p>
                <p className="text-gray-500">{testimonial.address}</p>
              </div>
            </div>
            <div className="flex items-center gap-1 mt-4 ">
              <StarRating /> Rating {testimonial.rating}
            </div>
            <p className="text-gray-500 max-w-90 mt-4">
              "{testimonial.review}"
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Testimonoial;
