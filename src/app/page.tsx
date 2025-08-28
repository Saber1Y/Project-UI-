import Image from "next/image";
import { AnimatedTestimonials } from "@/components/ui/animated-testimonials";
import React from "react";
import { BentoGridThirdDemo } from "@/components/ui/bento-grid-demo";
import { ProductCard } from "@/components/ui/card-demo";
import { ShopNowButton } from "@/components/ui/shop-now";
import HeroImage from "@/components/ui/hero-image";

export function AnimatedTestimonialsDemo() {
  const testimonials = [
    {
      quote:
        "After 6 weeks of daily use my hair feels noticeably thicker — I even see new baby hairs along my part.",
      name: "Amina S.",
      designation: "Recovered Thinner Hair",
      src: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=3560&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      quote:
        "The roll-on applicator is so easy and mess-free. My hair fall has reduced significantly.",
      name: "David O.",
      designation: "Busy Dad",
      src: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=3540&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      quote:
        "Lovely rosemary scent and my scalp feels nourished. Less breakage and stronger strands.",
      name: "Fatima K.",
      designation: "Hair Stylist",
      src: "https://images.unsplash.com/photo-1623582854588-d60de57fa33f?q=80&w=3540&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      quote:
        "My receding hairline has visibly filled in after two months — I couldn’t be happier.",
      name: "Chinedu N.",
      designation: "Engineer",
      src: "https://images.unsplash.com/photo-1636041293178-808a6762ab39?q=80&w=3464&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      quote:
        "Perfect for my fine hair — more volume and confidence without any sticky residue.",
      name: "Grace L.",
      designation: "Teacher",
      src: "https://images.unsplash.com/photo-1624561172888-ac93c696e10c?q=80&w=2592&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      quote:
        "Affordable and effective. I recommend this serum to clients looking for natural growth support.",
      name: "Maria P.",
      designation: "Salon Owner",
      src: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=3560&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
  ];
  return <AnimatedTestimonials testimonials={testimonials} />;
}

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className=" text-green-600 py-20">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 mb-8 md:mb-0">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Unlock Thicker, Stronger Hair with Rosemary Power
            </h1>
            <p className="text-xl mb-8">
              Stimulate follicles, prevent hair fall, and achieve beautiful hair
              for all types.
            </p>

            {/* New expanded hero content: benefits, quick features, and trust notes */}
            <div className="mt-4 text-gray-700">
              <p className="mb-4">
                Our lightweight 25ml roll‑on is formulated to be gentle on
                sensitive scalps while delivering concentrated rosemary extract
                to the follicles. Use daily for targeted nourishment and visible
                improvement in strength and volume.
              </p>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-gray-600 mt-2">
                <li className="flex items-start gap-3">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 text-emerald-500 flex-shrink-0"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-7.364 7.364a1 1 0 01-1.414 0L3.293 8.727a1 1 0 011.414-1.414l3.293 3.293 6.657-6.657a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span>
                    Easy, mess-free roll-on applicator for targeted use
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 text-emerald-500 flex-shrink-0"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-7.364 7.364a1 1 0 01-1.414 0L3.293 8.727a1 1 0 011.414-1.414l3.293 3.293 6.657-6.657a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span>
                    Gentle, botanical formula safe for colored or treated hair
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 text-emerald-500 flex-shrink-0"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-7.364 7.364a1 1 0 01-1.414 0L3.293 8.727a1 1 0 011.414-1.414l3.293 3.293 6.657-6.657a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span>No greasy residue — fast-absorbing for day use</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 text-emerald-500 flex-shrink-0"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-7.364 7.364a1 1 0 01-1.414 0L3.293 8.727a1 1 0 011.414-1.414l3.293 3.293 6.657-6.657a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span>
                    Travel-friendly 25ml size — perfect for on-the-go care
                  </span>
                </li>
              </ul>

              <div className="mt-6 flex items-center gap-4 text-sm text-gray-500">
                <span>
                  Clinically-inspired formulation • Cruelty-free • 30-day money
                  back
                </span>
              </div>
            </div>

            <div className="mt-8">
              <ShopNowButton />
            </div>
          </div>
          <div className="md:w-1/2 text-center">
            <HeroImage
              src="/image.png"
              alt="Be Bodywise Rosemary Hair Growth Serum Bottle"
              width={400}
              height={600}
              className="inline-block rounded-lg shadow-lg mx-auto cursor-pointer"
            />
          </div>
        </div>
      </section>

      {/* Product Description */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-green-600 mb-8 text-center md:text-left">
            Why Choose Be Bodywise Rosemary Hair Growth Serum?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
            {/* Left: BentoGrid (features / benefits) */}
            <div className="md:col-span-2">
              <BentoGridThirdDemo />
            </div>

            {/* Right: Sticky Product Card */}
            <aside className="md:col-span-1">
              <div className="sticky top-24">
                <ProductCard />
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Testimonials (Animated Testimonials from Aceternity UI) */}
      <section className="py-20 bg-green-50">
        <div className="container mx-auto px-4 text-center text-green-600">
          <h2 className="text-3xl font-bold text-green-600 mb-12">
            What Our Customers Say
          </h2>
          <AnimatedTestimonialsDemo />
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-green-600 text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <p>&copy; 2025 Be Bodywise. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
