// app/components/TestimonialCarousel.tsx
"use client";
import Slider from "react-slick"
import Image from "next/image";
import { useRef } from "react";

export interface Review {
  id: string,
  name: string;
  photo: string;
  text: string;
}

export function TestimonialCarousel({reviews}: {reviews: Review[]}) {
  const sliderRef = useRef<Slider>(null);

  const settings = {
    dots: true,
    infinite: true,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    arrows: false,
    adaptiveHeight: true,
    pauseOnHover: true,
    responsive: [
      { breakpoint: 768, settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <div className="glass p-6 rounded-xl shadow-lg max-w-xl mx-auto">
      <Slider ref={sliderRef} {...settings}>
        {reviews.map((r) => (
          <div key={r.id} className="px-4">
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-white">
                <Image src={r.photo} alt={r.name} width={96} height={96} className="object-cover" priority />
              </div>
              <p className="italic text-lg">“{r.text}”</p>
              <p className="font-semibold mt-2">— {r.name}</p>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
}
