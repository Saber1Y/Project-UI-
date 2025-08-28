"use client";

import React from "react";
import { useCartStore } from "@/store/cart-store";
import { useRouter } from "next/navigation";

type Product = {
  id: string;
  name: string;
  price: number;
  imgUrl?: string;
  quantity?: number;
};

export function AddToCartButton({ product }: { product: Product }) {
  const { addItem } = useCartStore();
  return (
    <button
      onClick={() => addItem({ ...product, quantity: product.quantity ?? 1 })}
      aria-label={`Add ${product.name} to cart`}
      className="flex-1 inline-flex items-center justify-center border border-gray-200 text-gray-700 py-3 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-green-200 transition"
    >
      Add to Cart
    </button>
  );
}

export function BuyNowButton({ product }: { product: Product }) {
  const { addItem } = useCartStore();
  const router = useRouter();

  const handle = () => {
    addItem({ ...product, quantity: product.quantity ?? 1 });
    router.push("/checkout");
  };

  return (
    <button
      onClick={handle}
      aria-label={`Buy ${product.name} now and go to checkout`}
      className="flex-1 inline-flex items-center justify-center bg-green-600 text-white font-semibold py-3 rounded-lg shadow hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-300 transition"
    >
      <span className="motion-safe:transform motion-safe:transition-transform motion-safe:duration-150 hover:scale-101">
        Buy Now — ${product.price}
      </span>
    </button>
  );
}
