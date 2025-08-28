"use client";

import { animate, motion } from "motion/react";
import React, { useEffect } from "react";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useCartStore } from "@/store/cart-store";

export const Card = ({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) => {
  return (
    <div
      className={cn(
        "max-w-sm w-full mx-auto p-6 rounded-xl border border-[rgba(0,0,0,0.04)] bg-white shadow-lg group",
        className
      )}
    >
      {children}
    </div>
  );
};

export const CardTitle = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <h3 className={cn("text-lg font-semibold text-gray-800 py-2", className)}>
      {children}
    </h3>
  );
};

export const CardDescription = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <p
      className={cn("text-sm font-normal text-neutral-600 max-w-sm", className)}
    >
      {children}
    </p>
  );
};

export const CardSkeletonContainer = ({
  className,
  children,
  showGradient = true,
}: {
  className?: string;
  children: React.ReactNode;
  showGradient?: boolean;
}) => {
  return (
    <div
      className={cn(
        "h-[14rem] md:h-[18rem] rounded-xl overflow-hidden relative",
        className,
        showGradient && "bg-neutral-100"
      )}
    >
      {children}
    </div>
  );
};

// Small helper to animate tiny float on the product image
const useFloatImage = (selector = ".product-float") => {
  useEffect(() => {
    // Call animate with explicit arguments to satisfy TypeScript rather than spreading an array
    animate(
      selector,
      { transform: ["translateY(0px)", "translateY(-6px)", "translateY(0px)"] },
      { duration: 1.8, repeat: Infinity, repeatDelay: 0.6 }
    );
  }, [selector]);
};

export const ProductCard = () => {
  useFloatImage();
  const router = useRouter();
  const { addItem } = useCartStore();

  const product = {
    id: "be-bodywise-rosemary-serum",
    name: "Be Bodywise Rosemary Hair Growth Serum",
    price: 19.99,
    imgUrl: "/image.png",
    quantity: 1,
  };

  const handleBuyNow = () => {
    addItem(product);
    router.push("/checkout");
  };

  const handleAddToCart = () => {
    addItem(product);
  };

  return (
    <Card>
      <CardSkeletonContainer>
        <div className="w-full h-full flex items-center justify-center bg-gradient-to-b from-emerald-50 to-white">
          <motion.div
            className="product-float"
            style={{ willChange: "transform" }}
          >
            <Image
              src="/image.png"
              alt="Be Bodywise Rosemary Hair Growth Serum"
              width={280}
              height={320}
              quality={90}
              className="object-contain h-56 w-56 mx-auto"
            />
          </motion.div>
        </div>
      </CardSkeletonContainer>

      <CardTitle>Be Bodywise Rosemary Hair Growth Serum</CardTitle>
      <CardDescription>
        25ml roll‑on serum — nourishes scalp, reduces fall, and supports new
        growth.
      </CardDescription>

      <div className="mt-3 flex items-center justify-between">
        <div className="flex items-center text-amber-400 space-x-0.5">
          {Array.from({ length: 4 }).map((_, i) => (
            <svg
              key={i}
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.965a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.37 2.45a1 1 0 00-.364 1.118l1.287 3.966c.3.92-.755 1.688-1.54 1.118l-3.37-2.45a1 1 0 00-1.176 0l-3.37 2.45c-.785.57-1.84-.198-1.54-1.118l1.287-3.966a1 1 0 00-.364-1.118L2.063 9.392c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69l1.286-3.965z" />
            </svg>
          ))}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-4 w-4 text-gray-300"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.965a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.37 2.45a1 1 0 00-.364 1.118l1.287 3.966c.3.92-.755 1.688-1.54 1.118l-3.37-2.45a1 1 0 00-1.176 0l-3.37 2.45c-.785.57-1.84-.198-1.54-1.118l1.287-3.966a1 1 0 00-.364-1.118L2.063 9.392c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69l1.286-3.965z" />
          </svg>
          <span className="text-sm text-gray-500 ml-3">4.8 • 1.2k reviews</span>
        </div>
      </div>

      <div className="mt-4 flex flex-col sm:flex-row gap-3">
        <button
          onClick={handleBuyNow}
          aria-label="Buy now and go to checkout"
          className="flex-1 inline-flex items-center justify-center bg-green-600 text-white font-semibold py-3 rounded-lg shadow hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-300 transition"
        >
          <span className="motion-safe:transform motion-safe:transition-transform motion-safe:duration-150 hover:scale-101">
            Buy Now — $19.99
          </span>
        </button>
        <button
          onClick={handleAddToCart}
          aria-label="Add to cart"
          className="flex-1 inline-flex items-center justify-center border border-gray-200 text-gray-700 py-3 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-green-200 transition"
        >
          Add to Cart
        </button>
      </div>

      <div className="mt-4 text-sm text-gray-500 space-y-2">
        <div className="flex items-center gap-2">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-4 w-4 text-gray-400"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.5"
              d="M12 11c1.657 0 3-1.343 3-3S13.657 5 12 5s-3 1.343-3 3 1.343 3 3 3z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.5"
              d="M19.4 15a7 7 0 10-14.8 0A7 7 0 0012 22a7 7 0 007.4-7z"
            />
          </svg>
          <span>Secure checkout</span>
        </div>
        <div className="flex items-center gap-2">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-4 w-4 text-gray-400"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.5"
              d="M3 7h2l1 9a2 2 0 002 2h8a2 2 0 002-2l1-9h2"
            />
            <circle cx="10" cy="20" r="1" />
            <circle cx="18" cy="20" r="1" />
          </svg>
          <span>Free shipping (3-5 days)</span>
        </div>
        <div className="flex items-center gap-2">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-4 w-4 text-gray-400"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.5"
              d="M12 8v4l3 3"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.5"
              d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <span>30-day money back guarantee</span>
        </div>
        <div className="flex items-center gap-2">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-4 w-4 text-green-500"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.5"
              d="M5 13l4 4L19 7"
            />
          </svg>
          <span>Verified purchase</span>
        </div>
      </div>
    </Card>
  );
};
