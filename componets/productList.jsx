"use client";

import Image from "next/image";

export default function ProductList({ data }) {
  return (
    <div className="mt-12 min-h-screen px-4 sm:px-8 md:px-12 lg:px-20 xl:px-30">
      <div className="flex flex-col items-center">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-8">
          Tech Items
        </h2>

        {/* Responsive Flexbox */}
        <div className="flex flex-wrap justify-center  gap-6 md:gap-10 ">
          {data &&
            data.map((ab, index) => (
              <div
                key={index}
                className="bg-white shadow-md hover:shadow-xl hover:-translate-y-1 hover:scale-105 transition-all duration-300 rounded-2xl flex flex-wrap flex-col items-center p-4 w-[250px]"
              >
                {/* Image */}
                <div className="bg-gray-50 rounded-xl flex items-center justify-center w-full h-[140px] sm:h-[160px] overflow-hidden mb-3">
                  <Image
                    src={`/uploads/product/images/${ab.image}`}
                    alt={ab.title}
                    width={160}
                    height={160}
                    className="object-contain"
                  />
                </div>

                {/* Product Title */}
                <div className="w-[220px]">
                    <h3 className="text-gray-800 font-medium text-center text-sm sm:text-base mb-1 line-clamp-2">
                        {ab.title.slice(0,30)}...
                    </h3>
                </div>

                {/* Rating */}
                <div className="flex items-center gap-1 text-yellow-500 text-sm mb-1">
                  <span>⭐</span>
                  <span>4.5</span>
                </div>

                {/* Price */}
                <p className="font-semibold text-gray-900 mb-2 text-sm sm:text-base">
                  ${ab.price}
                </p>

                {/* Button */}
                <button className="text-xs sm:text-sm font-semibold text-blue-600 border border-blue-600 px-4 py-1.5 rounded-full hover:bg-blue-600 hover:text-white transition-colors duration-200">
                  Buy Now
                </button>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}
