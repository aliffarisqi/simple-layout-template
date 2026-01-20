"use client"; // Wajib karena kita pakai useState (interaksi klik)

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, ChevronDown, CircleArrowRight } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Data menu agar kodenya lebih rapi
  const menus = [
    { title: "Promo", path: "/about" },
    {
      title: "Atasan",
      path: "/about",
      submenu: [
        { title: "Jaket", path: "/about" },
        { title: "Kemeja", path: "/about" },
        { title: "Scraft", path: "/about" },
      ],
    },

    {
      title: "Model",
      path: "#",
      submenu: [
        { title: "Model 1", path: "/Model-1" },
        { title: "Model 2", path: "/Model-2" },
      ],
    },
    { title: "Live", path: "/faq" },
    { title: "Women & Man", path: "/about" },
    { title: "Kontak", path: "/kontak" },
  ];

  return (
    <nav
      className={`
    sticky top-0 z-50 ${scrolled ? "bg-white/90 backdrop-blur" : "bg-white"} transition-all duration-300
    ${scrolled ? "border-b border-gray-200 shadow-sky-100" : "border-b border-transparent shadow-none"}
  `}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* --- BAGIAN KIRI: LOGO --- */}
          <div className="shrink-0 flex items-center">
            {/* Ganti src dengan path logomu, misal: '/images/logo.png' */}
            <Link href="/">
              <Image
                src="/logo.png"
                alt="Logo"
                width={50}
                height={50}
                className="cursor-pointer"
              />
            </Link>
          </div>

          {/* --- BAGIAN KANAN: MENU DESKTOP --- */}
          {/* 'hidden md:flex' sembunyi di mobile, muncul (flex) di layar medium ke atas */}
          <div className="hidden md:flex space-x-2 items-center">
            {menus.map((item, index) => (
              <div key={index} className="relative group">
                <Link
                  href={item.path}
                  className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium flex items-center gap-1 transition-colors"
                >
                  {item.title}
                  {item.submenu && <ChevronDown size={16} />}
                </Link>

                {/* Dropdown Logic (Desktop) */}
                {item.submenu && (
                  <div className="absolute left-0 mt-0 w-48 bg-white border rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                    <div className="py-1">
                      {item.submenu.map((subItem, subIndex) => (
                        <Link
                          key={subIndex}
                          href={subItem.path}
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        >
                          {subItem.title}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
            <div className="flex gap-2 bg-sky-700 px-4 py-1 rounded-full justify-center items-center text-white hover:bg-sky-800 cursor-pointer transition-colors">
              <span className="text-sm">Ayo Cheekout</span>
              <CircleArrowRight size={18} />
            </div>
          </div>

          {/* --- BAGIAN KANAN: HAMBURGER BUTTON (MOBILE) --- */}
          {/* 'flex md:hidden' muncul di mobile, sembunyi di desktop */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsOpen(true)}
              className="text-gray-700 hover:text-blue-600 focus:outline-none"
            >
              <Menu size={28} />
            </button>
          </div>
        </div>
      </div>

      {/* --- MOBILE SIDEBAR --- */}
      {/* Overlay Background (Hitam transparan di belakang) */}
      <div
        className={`fixed inset-0 bg-gray-700 bg-opacity-50 z-40 transition-opacity duration-300 ${isOpen ? "opacity-100 visible" : "opacity-0 invisible"}`}
        onClick={() => setIsOpen(false)}
      ></div>

      {/* Sidebar Content */}
      <div
        className={`fixed top-0 right-0 h-full w-[80%] bg-white z-50 shadow-xl transform transition-transform duration-300 ease-in-out ${isOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="p-5 flex flex-col h-full">
          {/* Tombol Close */}
          <div className="flex justify-end mb-8">
            <button onClick={() => setIsOpen(false)} className="text-gray-700">
              <X size={28} />
            </button>
          </div>

          {/* Menu Mobile Vertikal */}
          <div className="flex flex-col space-y-4">
            {menus.map((item, index) => (
              <div key={index}>
                <Link
                  href={item.path}
                  className="text-lg font-medium text-gray-800 block"
                  onClick={() => !item.submenu && setIsOpen(false)} // Tutup sidebar jika bukan dropdown
                >
                  {item.title}
                </Link>

                {/* Submenu Mobile (Langsung ditampilkan di bawahnya agar simpel) */}
                {item.submenu && (
                  <div className="ml-4 mt-2 border-l-2 border-gray-200 pl-4 flex flex-col space-y-2">
                    {item.submenu.map((subItem, subIndex) => (
                      <Link
                        key={subIndex}
                        href={subItem.path}
                        className="text-gray-600 text-base"
                        onClick={() => setIsOpen(false)}
                      >
                        {subItem.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}
