"use client";
import React, { useState } from "react";
import Link from "next/link";
import {
  FaFacebookF,
  FaInstagram,
  FaWhatsapp,
  FaYoutube,
} from "react-icons/fa";
import { IoArrowForwardSharp } from "react-icons/io5";
import Image from "next/image";

const NewsletterFooter = () => {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle newsletter subscription here
    console.log("Subscribing email:", email);
    setEmail("");
  };

  return (
    <footer className="w-full">
      {/* Newsletter Section */}
      <div className="w-full bg-[#2b614f] py-8">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between">
          <p className="text-white text-sm md:text-base mb-4 md:mb-0">
            We'll keep you posted on new products and great launches
          </p>
          <form onSubmit={handleSubscribe} className="flex w-full md:w-auto">
            <input
              type="email"
              placeholder="Email Address"
              className="px-4 py-2 w-full md:w-64 outline-none text-sm"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button
              type="submit"
              className="bg-[#2b614f] border-[#2b614f] border p-2 flex items-center justify-center hover:opacity-90 transition-opacity"
            >
              <IoArrowForwardSharp className="text-white" />
            </button>
          </form>
        </div>
      </div>

      {/* Footer Links Section */}
      <div className="w-full bg-white py-10">
        <div className="container mx-auto px-4 grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4 uppercase text-sm">
              Quick Links
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/"
                  className="text-gray-600 hover:text-[#2b614f] text-sm"
                >
                  HOME
                </Link>
              </li>
              <li>
                <Link
                  href="/products"
                  className="text-gray-600 hover:text-[#2b614f] text-sm"
                >
                  PRODUCTS
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="text-gray-600 hover:text-[#2b614f] text-sm"
                >
                  SERVICES
                </Link>
              </li>
              <li>
                <Link
                  href="/skincare-hyderabad"
                  className="text-gray-600 hover:text-[#2b614f] text-sm"
                >
                  SKINCARE IN HYDERABAD
                </Link>
              </li>
              <li>
                <Link
                  href="https://skincare.leafwater.in/"
                  className="text-gray-600 hover:text-[#2b614f] text-sm"
                >
                  MY SKINCARE
                </Link>
              </li>
              <li>
                <Link
                  href="/member-ship"
                  className="text-gray-600 hover:text-[#2b614f] text-sm"
                >
                  MEMBERSHIP
                </Link>
              </li>
            </ul>
          </div>

          {/* Help */}
          <div>
            <h3 className="font-semibold mb-4 uppercase text-sm">Help</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/Faqs"
                  className="text-gray-600 hover:text-[#2b614f] text-sm"
                >
                  FAQs
                </Link>
              </li>
              <li>
                <Link
                  href="/shippingAndDelivery"
                  className="text-gray-600 hover:text-[#2b614f] text-sm"
                >
                  SHIPPING
                </Link>
              </li>
              <li>
                <Link
                  href="/return-refund"
                  className="text-gray-600 hover:text-[#2b614f] text-sm"
                >
                  RETURNS
                </Link>
              </li>
              <li>
                <Link
                  href="/aboutus"
                  className="text-gray-600 hover:text-[#2b614f] text-sm"
                >
                  ABOUT US
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-semibold mb-4 uppercase text-sm">Legal</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/termsAndConditions"
                  className="text-gray-600 hover:text-[#2b614f] text-sm"
                >
                  TERMS OF SERVICE
                </Link>
              </li>
              <li>
                <Link
                  href="/privacyPolicy"
                  className="text-gray-600 hover:text-[#2b614f] text-sm"
                >
                  PRIVACY POLICY
                </Link>
              </li>
              <li>
                <Link
                  href="/return-refund"
                  className="text-gray-600 hover:text-[#2b614f] text-sm"
                >
                  RETURNS POLICY
                </Link>
              </li>
              <li>
                <Link
                  href="/contactUs"
                  className="text-gray-600 hover:text-[#2b614f] text-sm"
                >
                  CONTACT US
                </Link>
              </li>
            </ul>
          </div>

          {/* Reach Out */}
          <div>
            <h3 className="font-semibold mb-4 uppercase text-sm">Reach Out</h3>
            <p className="text-gray-600 text-sm mb-4">CONTACT US</p>
            <div className="flex space-x-4">
              <Link
                href="https://www.facebook.com/people/LEAF-WATER/61564112849210/"
                target="_blank"
                aria-label="Facebook"
              >
                <FaFacebookF className="text-gray-700 hover:text-[#2b614f] text-xl" />
              </Link>
              <Link
                href="https://www.instagram.com/leafwater.skincare/?igsh=MTViMm9qY25tZHRhZQ%3D%3D#"
                target="_blank"
                aria-label="Instagram"
              >
                <FaInstagram className="text-gray-700 hover:text-[#2b614f] text-xl" />
              </Link>
              <Link
                href="https://www.youtube.com/@leafwaterskincare"
                target="_blank"
                aria-label="WhatsApp"
              >
                <FaYoutube className="text-gray-700 hover:text-[#2b614f] text-xl" />
              </Link>
            </div>
          </div>
        </div>
        <div className="mt-9 border-t pt-5">
            <p className="text-[14px] w-full text-center">
              {" "}
              SF 201, Second Floor, Road Number 55, Opp. Peddamma gudi Entrance,
              Jubilee Hills, Hyderabad - 500033
            </p>
            <p className="text-[13px] mt-2 w-full text-center text-gray-600">
              © 2026 BeautyPod. All rights reserved.
            </p>
          </div>
      </div>
    </footer>
  );
};

export default NewsletterFooter;
