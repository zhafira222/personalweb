"use client";

import { HiOutlineMenu } from "react-icons/hi";
import Link from "next/link";

function Navbar() {
  return (
    <div className="container mx-auto flex justify-between items-center py-2 px-4">
      <img
        src="/logofuschia.png"
        alt="logo"
        className="w-[140px] h-[30px] md:h-[40px] md:w-[186px]"
      />

      {/* Navigasi utama */}
      <div className="hidden md:flex gap-6 text-gray-800 font-medium">
        <Link href="#home" className="hover:text-fuchsia-600 transition">
          Home
        </Link>
        <Link href="#portfolio" className="hover:text-fuchsia-600 transition">
          Portfolio
        </Link>
        <Link href="#about" className="hover:text-fuchsia-600 transition">
          About Me
        </Link>
        <Link href="#testimonials" className="hover:text-fuchsia-600 transition">
          Testimonials
        </Link>
      </div>

      {/* Tombol Contact Me */}
      <Link
        href="#contact"
        className="hidden md:block border border-amber-50 bg-fuchsia-600 px-8 py-4 text-amber-50 rounded-md hover:bg-fuchsia-700 transition"
      >
        Contact Me
      </Link>

      <HiOutlineMenu className="block md:hidden text-2xl cursor-pointer" />
    </div>
  );
}

export default Navbar;
