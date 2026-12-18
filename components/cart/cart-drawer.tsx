"use client";

import { Fragment, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  Dialog,
  DialogPanel,
  DialogTitle,
  Transition,
  TransitionChild,
} from "@headlessui/react";
import {
  CheckCircleIcon,
  MinusIcon,
  PlusIcon,
  ShoppingBagIcon,
  TrashIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import { useCart } from "components/cart/cart-context";
import { FREE_SHIPPING_THRESHOLD } from "lib/constants";
import { formatInr } from "lib/utils";

export function CartDrawer() {
  const {
    items,
    totalQuantity,
    subtotalInr,
    shippingInr,
    totalInr,
    isOpen,
    closeCart,
    removeItem,
    updateQuantity,
    lastOrder,
    placeOrder,
    clearLastOrder,
  } = useCart();

  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [customerName, setCustomerName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("Bengaluru");
  const [paymentMethod, setPaymentMethod] = useState("UPI / Instant Pay");
  const [formError, setFormError] = useState("");

  const remainingForFreeShipping = Math.max(
    0,
    FREE_SHIPPING_THRESHOLD - subtotalInr,
  );
  const progressPct = Math.min(
    100,
    Math.round((subtotalInr / FREE_SHIPPING_THRESHOLD) * 100),
  );

  const handleCheckoutSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !email.trim() || !address.trim()) {
      setFormError("Please complete your name, email, and delivery address.");
      return;
    }
    if (!email.includes("@")) {
      setFormError("Please enter a valid email address.");
      return;
    }
    setFormError("");
    placeOrder({
      customerName,
      email,
      address,
      city: city || "India",
      paymentMethod,
    });
    setCheckoutOpen(false);
    setCustomerName("");
    setEmail("");
    setAddress("");
  };

  return (
    <>
      {/* Slide-out Cart Drawer */}
      <Transition show={isOpen} as={Fragment}>
        <Dialog onClose={closeCart} className="relative z-50">
          <TransitionChild
            as={Fragment}
            enter="transition-opacity ease-out duration-200"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="transition-opacity ease-in duration-150"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-stone-950/50 backdrop-blur-[2px]" />
          </TransitionChild>

          <div className="fixed inset-0 flex justify-end">
            <TransitionChild
              as={Fragment}
              enter="transform transition ease-out duration-250"
              enterFrom="translate-x-full"
              enterTo="translate-x-0"
              leave="transform transition ease-in duration-200"
              leaveFrom="translate-x-0"
              leaveTo="translate-x-full"
            >
              <DialogPanel className="flex h-full w-full max-w-md flex-col bg-stone-100 text-stone-900 shadow-2xl">
                <div className="flex items-center justify-between border-b border-stone-200 bg-white px-6 py-4">
                  <DialogTitle className="text-base font-bold tracking-tight text-stone-900">
                    Your Bag{" "}
                    <span className="ml-1 text-sm font-normal text-stone-500">
                      ({totalQuantity})
                    </span>
                  </DialogTitle>
                  <button
                    type="button"
                    onClick={closeCart}
                    aria-label="Close bag"
                    className="rounded-lg p-1.5 text-stone-500 transition-colors hover:bg-stone-100 hover:text-stone-900"
                  >
                    <XMarkIcon className="h-5 w-5" />
                  </button>
                </div>

                {items.length > 0 && (
                  <div className="border-b border-stone-200 bg-stone-50 px-6 py-3">
                    <p className="text-xs font-medium text-stone-600">
                      {remainingForFreeShipping === 0 ? (
                        <span className="font-semibold text-orange-700">
                          Unlocked: Free express shipping across India
                        </span>
                      ) : (
                        <>
                          Add{" "}
                          <span className="font-semibold text-stone-900">
                            {formatInr(remainingForFreeShipping)}
                          </span>{" "}
                          more for free express shipping
                        </>
                      )}
                    </p>
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-stone-200">
                      <div
                        className="h-full rounded-full bg-orange-700 transition-all duration-300"
                        style={{ width: `${progressPct}%` }}
                      />
                    </div>
                  </div>
                )}

                <div className="flex-1 overflow-y-auto px-6 py-5">
                  {items.length === 0 ? (
                    <div className="flex h-full flex-col items-center justify-center text-center">
                      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-stone-200/80 text-stone-500">
                        <ShoppingBagIcon className="h-8 w-8" />
                      </div>
                      <h3 className="mt-4 text-base font-semibold text-stone-900">
                        Your bag is empty
                      </h3>
                      <p className="mt-1 max-w-xs text-sm text-stone-500">
                        Explore desk accessories, tactile keypads, and everyday
                        carry essentials.
                      </p>
                      <button
                        type="button"
                        onClick={closeCart}
                        className="mt-6 rounded-xl bg-stone-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-orange-700"
                      >
                        Continue Shopping
                      </button>
                    </div>
                  ) : (
                    <ul className="space-y-4">
                      {items.map((item) => (
                        <li
                          key={item.variantId}
                          className="flex gap-4 rounded-2xl border border-stone-200 bg-white p-3.5"
                        >
                          <Link
                            href={`/product/${item.handle}`}
                            onClick={closeCart}
                            className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-stone-100"
                          >
                            <img
                              src={item.image}
                              alt={item.title}
                              className="h-full w-full object-cover"
                            />
                          </Link>

                          <div className="flex min-w-0 flex-1 flex-col justify-between">
                            <div className="flex items-start justify-between gap-2">
                              <div className="min-w-0">
                                <Link
                                  href={`/product/${item.handle}`}
                                  onClick={closeCart}
                                  className="block truncate text-sm font-semibold text-stone-900 hover:text-orange-700"
                                >
                                  {item.title}
                                </Link>
                                <p className="mt-0.5 flex items-center gap-1.5 text-xs text-stone-500">
                                  <span
                                    className="inline-block h-2.5 w-2.5 rounded-full border border-stone-300"
                                    style={{ backgroundColor: item.colorHex }}
                                  />
                                  {item.color} · {item.size}
                                </p>
                              </div>
                              <button
                                type="button"
                                onClick={() => removeItem(item.variantId)}
                                aria-label={`Remove ${item.title}`}
                                className="rounded-md p-1 text-stone-400 hover:bg-stone-100 hover:text-red-600"
                              >
                                <TrashIcon className="h-4 w-4" />
                              </button>
                            </div>

                            <div className="mt-3 flex items-center justify-between">
                              <div className="inline-flex items-center rounded-lg border border-stone-200 bg-stone-50">
                                <button
                                  type="button"
                                  onClick={() =>
                                    updateQuantity(item.variantId, -1)
                                  }
                                  aria-label="Decrease quantity"
                                  className="px-2 py-1 text-stone-600 hover:text-stone-900"
                                >
                                  <MinusIcon className="h-3.5 w-3.5" />
                                </button>
                                <span className="min-w-[24px] text-center text-xs font-semibold text-stone-900">
                                  {item.quantity}
                                </span>
                                <button
                                  type="button"
                                  onClick={() =>
                                    updateQuantity(item.variantId, 1)
                                  }
                                  aria-label="Increase quantity"
                                  className="px-2 py-1 text-stone-600 hover:text-stone-900"
                                >
                                  <PlusIcon className="h-3.5 w-3.5" />
                                </button>
                              </div>
                              <p className="text-sm font-bold text-stone-900">
                                {formatInr(item.priceInr * item.quantity)}
                              </p>
                            </div>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {items.length > 0 && (
                  <div className="border-t border-stone-200 bg-white px-6 py-5">
                    <dl className="space-y-2 text-sm">
                      <div className="flex justify-between text-stone-600">
                        <dt>Subtotal</dt>
                        <dd className="font-medium text-stone-900">
                          {formatInr(subtotalInr)}
                        </dd>
                      </div>
                      <div className="flex justify-between text-stone-600">
                        <dt>Shipping</dt>
                        <dd className="font-medium text-stone-900">
                          {shippingInr === 0 ? (
                            <span className="text-orange-700">Free</span>
                          ) : (
                            formatInr(shippingInr)
                          )}
                        </dd>
                      </div>
                      <div className="flex justify-between border-t border-stone-200 pt-2.5 text-base font-bold text-stone-900">
                        <dt>Total</dt>
                        <dd>{formatInr(totalInr)}</dd>
                      </div>
                    </dl>
                    <button
                      type="button"
                      onClick={() => setCheckoutOpen(true)}
                      className="mt-4 w-full rounded-xl bg-stone-900 px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-orange-700"
                    >
                      Proceed to Checkout
                    </button>
                    <p className="mt-2 text-center text-[11px] text-stone-500">
                      Demo checkout · No real payment is charged
                    </p>
                  </div>
                )}
              </DialogPanel>
            </TransitionChild>
          </div>
        </Dialog>
      </Transition>

      {/* Mock Checkout Modal */}
      <Transition show={checkoutOpen} as={Fragment}>
        <Dialog
          onClose={() => setCheckoutOpen(false)}
          className="relative z-50"
        >
          <TransitionChild
            as={Fragment}
            enter="transition-opacity ease-out duration-150"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="transition-opacity ease-in duration-100"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-stone-950/60 backdrop-blur-[2px]" />
          </TransitionChild>
          <div className="fixed inset-0 flex items-center justify-center p-4">
            <TransitionChild
              as={Fragment}
              enter="transition ease-out duration-200"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="transition ease-in duration-150"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <DialogPanel className="w-full max-w-md rounded-2xl border border-stone-200 bg-white p-6 shadow-2xl">
                <div className="flex items-center justify-between border-b border-stone-100 pb-3">
                  <DialogTitle className="text-lg font-bold text-stone-900">
                    Express Demo Checkout
                  </DialogTitle>
                  <button
                    type="button"
                    onClick={() => setCheckoutOpen(false)}
                    aria-label="Close checkout"
                    className="rounded-lg p-1 text-stone-400 hover:bg-stone-100 hover:text-stone-900"
                  >
                    <XMarkIcon className="h-5 w-5" />
                  </button>
                </div>

                <form onSubmit={handleCheckoutSubmit} className="mt-4 space-y-3.5">
                  <div>
                    <label
                      htmlFor="co-name"
                      className="mb-1 block text-xs font-semibold uppercase tracking-wide text-stone-600"
                    >
                      Full Name
                    </label>
                    <input
                      id="co-name"
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Rohan Mehta"
                      className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm text-stone-900"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="co-email"
                      className="mb-1 block text-xs font-semibold uppercase tracking-wide text-stone-600"
                    >
                      Email
                    </label>
                    <input
                      id="co-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="rohan@example.com"
                      className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm text-stone-900"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="co-address"
                      className="mb-1 block text-xs font-semibold uppercase tracking-wide text-stone-600"
                    >
                      Street Address
                    </label>
                    <input
                      id="co-address"
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="42 Indiranagar 100ft Rd"
                      className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm text-stone-900"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label
                        htmlFor="co-city"
                        className="mb-1 block text-xs font-semibold uppercase tracking-wide text-stone-600"
                      >
                        City
                      </label>
                      <input
                        id="co-city"
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm text-stone-900"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="co-pay"
                        className="mb-1 block text-xs font-semibold uppercase tracking-wide text-stone-600"
                      >
                        Payment
                      </label>
                      <select
                        id="co-pay"
                        value={paymentMethod}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                        className="w-full rounded-xl border border-stone-300 bg-white px-3 py-2.5 text-sm text-stone-900"
                      >
                        <option>UPI / Instant Pay</option>
                        <option>Credit / Debit Card</option>
                        <option>Cash on Delivery</option>
                      </select>
                    </div>
                  </div>

                  {formError && (
                    <p className="text-xs font-medium text-red-600">
                      {formError}
                    </p>
                  )}

                  <div className="flex items-center justify-between rounded-xl bg-stone-100 px-4 py-3 text-sm">
                    <span className="font-medium text-stone-600">
                      Order Total ({totalQuantity} items)
                    </span>
                    <span className="font-bold text-stone-900">
                      {formatInr(totalInr)}
                    </span>
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-xl bg-orange-700 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-orange-800"
                  >
                    Confirm Order
                  </button>
                </form>
              </DialogPanel>
            </TransitionChild>
          </div>
        </Dialog>
      </Transition>

      {/* Order Confirmation Modal */}
      <Transition show={Boolean(lastOrder)} as={Fragment}>
        <Dialog onClose={clearLastOrder} className="relative z-50">
          <TransitionChild
            as={Fragment}
            enter="transition-opacity ease-out duration-150"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="transition-opacity ease-in duration-100"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-stone-950/60 backdrop-blur-[2px]" />
          </TransitionChild>
          <div className="fixed inset-0 flex items-center justify-center p-4">
            <TransitionChild
              as={Fragment}
              enter="transition ease-out duration-200"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="transition ease-in duration-150"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <DialogPanel className="w-full max-w-md rounded-2xl border border-stone-200 bg-white p-7 text-center shadow-2xl">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-orange-50 text-orange-700">
                  <CheckCircleIcon className="h-9 w-9" />
                </div>
                <DialogTitle className="mt-4 text-2xl font-bold tracking-tight text-stone-900">
                  Order Confirmed
                </DialogTitle>
                <p className="mt-1.5 text-sm text-stone-600">
                  Thank you,{" "}
                  <span className="font-semibold text-stone-900">
                    {lastOrder?.customerName}
                  </span>
                  . Your mock order has been placed successfully.
                </p>

                {lastOrder && (
                  <dl className="mt-5 space-y-2 rounded-xl border border-stone-200 bg-stone-50 p-4 text-left text-xs">
                    <div className="flex justify-between">
                      <dt className="text-stone-500">Order Reference</dt>
                      <dd className="font-mono font-bold text-orange-700">
                        {lastOrder.orderNumber}
                      </dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-stone-500">Items</dt>
                      <dd className="font-medium text-stone-900">
                        {lastOrder.itemCount} item(s)
                      </dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-stone-500">Payment</dt>
                      <dd className="font-medium text-stone-900">
                        {lastOrder.paymentMethod}
                      </dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-stone-500">Shipping to</dt>
                      <dd className="max-w-[200px] truncate font-medium text-stone-900">
                        {lastOrder.address}, {lastOrder.city}
                      </dd>
                    </div>
                    <div className="flex justify-between border-t border-stone-200 pt-2 text-sm font-bold text-stone-900">
                      <dt>Total Paid (Mock)</dt>
                      <dd>{formatInr(lastOrder.totalInr)}</dd>
                    </div>
                  </dl>
                )}

                <button
                  type="button"
                  onClick={clearLastOrder}
                  className="mt-6 w-full rounded-xl bg-stone-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-orange-700"
                >
                  Back to Storefront
                </button>
              </DialogPanel>
            </TransitionChild>
          </div>
        </Dialog>
      </Transition>
    </>
  );
}
