"use client";

import { useCartStore } from "@/store/cart-store";
import Image from "next/image";
import { IoMdAdd, IoMdRemove } from "react-icons/io";
import { FaTimes } from "react-icons/fa";
import Link from "next/link";
import { useEffect, useRef } from "react";

const CartFlyout = () => {
  const { items, isOpen, toggleCartModal, updateQuantity, removeItem } =
    useCartStore();

  const flyoutRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const node = flyoutRef.current;

    const handlePointerDown = (event: PointerEvent) => {
      if (node && !node.contains(event.target as Node)) {
        toggleCartModal();
      }
    };

    const stopPropagation = (event: Event) => {
      event.stopPropagation();
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        toggleCartModal();
      }
    };

    if (isOpen) {
      document.addEventListener("pointerdown", handlePointerDown);
      document.addEventListener("keydown", handleKeyDown);
      node?.addEventListener("pointerdown", stopPropagation);
    }

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
      node?.removeEventListener("pointerdown", stopPropagation);
    };
  }, [isOpen, toggleCartModal]);

  const total = items.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  if (!isOpen) return null;

  return (
    <div
      ref={flyoutRef}
      className="absolute top-16 right-4 w-[350px] bg-white text-black rounded-2xl shadow-2xl z-[9999] p-4"
    >
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold">Your Cart</h3>
        <button onClick={toggleCartModal}>
          <FaTimes className="text-xl" />
        </button>
      </div>

      {items.length === 0 ? (
        <>
          <p className="text-center text-gray-400">
            Looks like you haven&apos;t added anything to your cart yet
          </p>
          <button
            className="mt-4 w-full py-2 bg-emerald-600 text-white rounded-full"
            onClick={toggleCartModal}
          >
            Browse Products
          </button>
        </>
      ) : (
        <>
          <div
            className="space-y-4 max-h-64 overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {items.map((item) => (
              <div
                key={item.id}
                className="flex justify-between items-center bg-gray-100 p-3 rounded-lg"
              >
                <div className="flex items-center gap-2">
                  {item.imgUrl && (
                    <Image
                      src={item.imgUrl}
                      alt={item.name}
                      width={40}
                      height={40}
                      className="rounded"
                    />
                  )}
                  <div>
                    <p className="font-semibold text-sm">{item.name}</p>
                    <p className="text-xs text-gray-500">
                      ${item.price.toFixed(2)}
                    </p>
                    <p>
                      {item.phoneNumber && (
                        <span className="font-light text-xs">
                          {item.phoneNumber}
                        </span>
                      )}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    className="bg-gray-200 p-1 rounded-full"
                    onClick={() =>
                      item.quantity === 1
                        ? removeItem(item.id)
                        : updateQuantity(item.id, item.quantity - 1)
                    }
                  >
                    <IoMdRemove />
                  </button>
                  <span className="px-2">{item.quantity}</span>
                  <button
                    className="bg-gray-200 p-1 rounded-full"
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  >
                    <IoMdAdd />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="py-4 border-t border-gray-200 mt-4">
            <div className="flex justify-between text-lg font-semibold">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>

            <div className="mt-4 flex gap-2">
              <button
                className="flex-1 py-2 bg-gray-200 rounded-full"
                onClick={toggleCartModal}
              >
                Keep Shopping
              </button>
              <Link
                href="/checkout"
                className="flex-1 py-2 bg-emerald-600 hover:bg-emerald-700 rounded-full text-center text-white"
              >
                Checkout
              </Link>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default CartFlyout;
