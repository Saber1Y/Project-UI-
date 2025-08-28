"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { useCartStore } from "@/store/cart-store";

export const ShopNowButton = ({ className = "" }: { className?: string }) => {
  const router = useRouter();
  const { addItem } = useCartStore();

  const product = {
    id: "be-bodywise-rosemary-serum",
    name: "Be Bodywise Rosemary Hair Growth Serum",
    price: 19.99,
    imgUrl: "/image.png",
    quantity: 1,
  };

  const handleShopNow = () => {
    addItem(product);
    router.push("/checkout");
  };

  return (
    <button
      onClick={handleShopNow}
      className={
        "bg-green-500 text-white font-bold py-3 px-8 rounded-lg transition duration-300 cursor-pointer " +
        className
      }
    >
      Shop Now
    </button>
  );
};
