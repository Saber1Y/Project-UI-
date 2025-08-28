"use client";

import React, { useState } from "react";
import {
  FaPaypal,
  FaApplePay,
  FaGooglePay,
  FaTrash,
  FaChevronDown,
} from "react-icons/fa";
import { SiVisa, SiMastercard, SiAmericanexpress } from "react-icons/si";
import { useCartStore } from "@/store/cart-store";
import Image from "next/image";
import { useSelectorContext } from "@/context/Selector";
import ConversionRateInfo from "@/components/ConversionInfo";
import { toast } from "react-hot-toast";

const CheckoutPage = () => {
  const [selectedPayment, setSelectedPayment] = useState("");
  const [promoCode, setPromoCode] = useState("");
  const [serviceFee, setServiceFee] = useState("");
  const [promoError, setPromoError] = useState("");
  const [serviceError, setErrorService] = useState("");
  const [promoSuccess, setPromoSuccess] = useState("");
  const [serviceSuccess, setServiceSuccess] = useState("");
  const [continueMessage, setContinueMessage] = useState("");

  const { items, updateQuantity, removeItem } = useCartStore();

  const total = items.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  const { formatNumber } = useSelectorContext();

  const paymentMethods = [
    {
      id: "card",
      name: "Card",
      fee: "11.56",
      icons: [SiVisa, SiMastercard],
      type: "card",
    },
    {
      id: "googlepay",
      name: "Google Pay",
      fee: "11.56",
      icons: [FaGooglePay],
      type: "digital",
    },
    {
      id: "paypal",
      name: "PayPal",
      fee: "4.62",
      icons: [FaPaypal],
      type: "digital",
    },
    {
      id: "applepay",
      name: "Apple Pay",
      fee: "11.56",
      icons: [FaApplePay],
      type: "digital",
    },
  ];

  // compute selected payment fee and total including fee
  const selectedMethod = paymentMethods.find((m) => m.id === selectedPayment);
  const selectedFee = selectedMethod ? Number(selectedMethod.fee) : 0;
  const totalWithFee = total + selectedFee;

  const handleApplyPromo = (promoCode: string) => {
    if (!promoCode.trim() || promoCode.length < 5) {
      setPromoError("Please input Promo Code");
      setPromoSuccess("");
      return;
    }

    if (promoCode !== "DDFAEP") {
      setPromoError("Wrong Promo Code");
      setPromoSuccess("");
      return;
    } else {
      setPromoSuccess("Promo applied");
    }

    setPromoError("");
    console.log("Submiting promo code", promoCode);
  };

  const handleApplyService = (serviceFee: string) => {
    if (!serviceFee.trim()) {
      setErrorService("Please input Service Fee");
      setServiceSuccess("");
      return;
    }

    // validate numeric service fee (must be a number)
    if (isNaN(Number(serviceFee))) {
      setErrorService("Service fee must be a number");
      setServiceSuccess("");
      return;
    } else {
      setServiceSuccess("Service fee applied");
    }

    setErrorService("");
    console.log("Submitting ServiceCode", serviceFee);
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <h1 className="text-2xl font-bold mb-6">Checkout</h1>

            {/* Gift Card Redemption */}
            <div className="rounded-lg p-6 border-2 bg-white">
              <div className="flex items-center gap-3">
                <input
                  type="radio"
                  name="payment"
                  value="giftcard"
                  checked={selectedPayment === "giftcard"}
                  onChange={(e) => setSelectedPayment(e.target.value)}
                  className="w-5 h-5 text-green-600"
                  aria-label="Redeem gift card"
                />
                <div className="w-8 h-8 bg-green-600 rounded flex items-center justify-center text-white font-bold">
                  R
                </div>
                <span className="text-lg font-semibold">
                  Redeem a Gift Card
                </span>
              </div>
            </div>

            {/* Payment Methods */}
            <div className="space-y-3">
              <h2 className="text-lg font-semibold text-green-600 mb-4">
                CARDS & WALLETS
              </h2>

              {paymentMethods.map((method) => (
                <div
                  key={method.id}
                  className={`rounded-lg p-6 transition-all duration-200 cursor-pointer ${
                    selectedPayment === method.id
                      ? "border-green-600 bg-white"
                      : "border-gray-200 bg-white"
                  }`}
                  onClick={() => setSelectedPayment(method.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ")
                      setSelectedPayment(method.id);
                  }}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="payment"
                        value={method.id}
                        checked={selectedPayment === method.id}
                        onChange={() => {}}
                        className="w-5 h-5 text-green-600"
                        aria-label={`Select ${method.name}`}
                      />
                      <span className="text-lg font-medium">{method.name}</span>
                      <span className="text-gray-400 text-sm">
                        {formatNumber(Number(method.fee))} fee
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      {method.icons.map((Icon, index) => (
                        <div
                          key={index}
                          className="w-12 h-10 bg-white rounded flex items-center justify-center"
                        >
                          <Icon className="text-gray-900 text-xs" />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Card Details Form */}
            {/* {selectedPayment === "card" && (
              <div className="rounded-lg p-6 space-y-4">
                <h3 className="text-lg font-semibold mb-4">Card Details</h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Card Number</label>
                    <input
                      type="text"
                      placeholder="1234 5678 9012 3456"
                      className="w-full px-4 py-3 border-white bg-white dark:bg-accentColor dark:border-accentColor border rounded-lg "
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Cardholder Name</label>
                    <input
                      type="text"
                      placeholder="John Doe"
                      className="w-full px-4 py-3 border-white bg-white dark:bg-accentColor dark:border-accentColor"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Expiry Date</label>
                    <input
                      type="text"
                      placeholder="MM/YY"
                      className="w-full px-4 py-3 border-white bg-white dark:bg-accentColor dark:border-accentColor"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">CVV</label>
                    <input
                      type="text"
                      placeholder="123"
                      className="w-full px-4 py-3 border-white bg-white dark:bg-accentColor dark:border-accentColor"
                    />
                  </div>
                </div>
              </div>
            )} */}
          </div>

          <div className="md:col-span-2 border-none bg-white rounded-lg p-6 h-fit">
            <h2 className="text-xl font-bold mb-6">Summary</h2>

            {/* Cart Items */}
            <div className="space-y-4 mb-6">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <Image
                      src={item.imgUrl || "/placeholder.png"}
                      width={60}
                      height={40}
                      alt={item.name}
                    />
                    <div>
                      <p className="font-medium">{item.name}</p>
                      <p className="text-gray-500 text-md font-light">
                        {item.quantity} &times; {formatNumber(item.price)} value
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <button className="text-gray-400 hover:text-red-500 transition-colors">
                      <FaTrash
                        className="text-sm "
                        onClick={() => removeItem(item.id)}
                      />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Pricing */}
            <div className="space-y-3 mb-6">
              <div className="text-right">
                <span className="text-2xl font-bold">
                  {formatNumber(totalWithFee)}
                </span>
              </div>

              <div>
                <button className="text-gray-700 text-sm hover:text-gray-900 transition-colors focus:outline-none">
                  {selectedPayment === "card"
                    ? "Enter Service Fee"
                    : "Enter a Promo Code"}
                </button>

                <div className="relative mt-2">
                  <input
                    id="promo-input"
                    type="text"
                    value={selectedPayment === "card" ? serviceFee : promoCode}
                    onChange={(e) =>
                      selectedPayment === "card"
                        ? setServiceFee(e.target.value)
                        : setPromoCode(e.target.value)
                    }
                    placeholder={
                      selectedPayment === "card" ? "Service fee" : "Promo code"
                    }
                    className="w-full px-3 py-3 pr-16 bg-white border border-gray-200 rounded text-sm focus:outline-none focus:ring-2 focus:ring-green-200"
                    aria-label={
                      selectedPayment === "card"
                        ? "Service fee input"
                        : "Promo code input"
                    }
                  />

                  <button
                    onClick={() =>
                      selectedPayment === "card"
                        ? handleApplyService(serviceFee)
                        : handleApplyPromo(promoCode)
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-700"
                    aria-label="Apply promo or service code"
                  >
                    Apply
                  </button>
                </div>

                {selectedPayment === "card" && serviceError && (
                  <p className="text-xs text-red-500 mt-1">{serviceError}</p>
                )}
                {selectedPayment === "card" && serviceSuccess && (
                  <p className="text-xs text-green-600 mt-1">
                    {serviceSuccess}
                  </p>
                )}

                {selectedPayment !== "card" && promoError && (
                  <p className="text-xs text-red-500 mt-1">{promoError}</p>
                )}
                {selectedPayment !== "card" && promoSuccess && (
                  <p className="text-xs text-green-600 mt-1">{promoSuccess}</p>
                )}
              </div>
            </div>

            {/* Total */}
            <div className="border-t border-gray-200 pt-4 mb-6">
              <div className="flex justify-between items-center text-lg font-bold">
                <span>Total</span>
                <span>{formatNumber(totalWithFee)}</span>
              </div>
              <div className="text-sm text-gray-500">
                Includes payment fee: {formatNumber(selectedFee)}
              </div>
              <div className="text-sm text-gray-500 mt-1">
                Paying with {selectedPayment || "—"}
              </div>
            </div>

            {/* Continue Button */}
            <div className="relative">
              <button
                className="w-full bg-green-600 hover:bg-green-700 text-white text-md font-semibold py-2 rounded-full transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-green-300"
                disabled={!selectedPayment}
                onClick={() => {
                  toast("Coming soon — payment flow not implemented.");
                }}
                aria-disabled={!selectedPayment}
                aria-label="Continue to payment"
              >
                Continue
              </button>
              {!selectedPayment && (
                <p className="mt-2 text-xs text-gray-500">
                  Choose a payment method to continue
                </p>
              )}
            </div>

            <div aria-live="polite" className="sr-only">
              {continueMessage}
            </div>

            {/* Currency Note */}
            <p className="text-xs text-gray-400 mt-4 flex items-center gap-1">
              <span className="w-3 h-3 border border-gray-400 rounded-full flex items-center justify-center">
                <span className="w-1 h-1 bg-gray-400 rounded-full"></span>
              </span>
              <ConversionRateInfo />
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
