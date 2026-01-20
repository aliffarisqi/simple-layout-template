"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";

// Import Swiper & Modul yang dibutuhkan
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

// Import CSS Swiper (Wajib)
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

// Data Slide
const slides = [
  {
    id: 1,
    image: "/images/hero1.jpg",
    title: "Membangun Masa Depan Digital",
    description:
      "Kami membantu bisnis Anda bertransformasi dengan teknologi terkini yang efisien dan skalabel.",
  },
  {
    id: 2,
    image: "/images/hero2.jpg",
    title: "Inovasi Tanpa Batas",
    description:
      "Eksplorasi solusi kreatif untuk tantangan bisnis modern dengan pendekatan yang berpusat pada pengguna.",
  },
  {
    id: 3,
    image: "/images/hero3.jpg",
    title: "Mitra Teknologi Terpercaya",
    description:
      "Kolaborasi jangka panjang untuk mencapai tujuan bisnis Anda melalui pengembangan software berkualitas.",
  },
  {
    id: 4,
    image: "/images/hero4.jpg",
    title: "Terbaik dalam masalah fashion",
    description:
      "Kolaborasi jangka panjang untuk mencapai tujuan bisnis Anda melalui pengembangan software berkualitas.",
  },
];

export default function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const progressBarRef = useRef(null);

  /**
   * Fungsi ini dipanggil Swiper setiap frame selama autoplay berjalan.
   * time: sisa waktu (ms)
   * progress: persentase sisa (0 sampai 1)
   */
  const onAutoplayTimeLeft = (swiper: any, time: any, progress: number) => {
    if (!progressBarRef.current) return;

    // progress dari Swiper = sisa waktu (1 → 0)
    const percentage = Math.min(Math.max((1 - progress) * 100, 0), 100);

    progressBarRef.current.style.width = `${percentage}%`;
  };
  const activeSlide = slides[activeIndex];
  return (
    <section className="relative w-full h-150 md:h-175 bg-white text-white ">
      {/* --- LAYER 1: SWIPER (BACKGROUND IMAGE) --- */}
      <Swiper
        modules={[Autoplay, Pagination]}
        spaceBetween={0}
        slidesPerView={1}
        loop={true}
        speed={800}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        pagination={{
          el: ".custom-pagination-container", // Target container bullet kita
          clickable: true,
          bulletClass: "swiper-custom-bullet",
          bulletActiveClass: "swiper-custom-bullet-active",
        }}
        onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
        onAutoplayTimeLeft={onAutoplayTimeLeft}
        className="absolute inset-0 w-full h-full z-0"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div className="w-full h-full">
              {/* INNER: padding visual per slide */}
              <div className="relative h-full px-4 md:px-10">
                <div className="relative w-full h-full rounded-2xl overflow-hidden ">
                  <Image
                    src={slide.image}
                    alt={slide.title}
                    fill
                    className="object-cover "
                    priority={index === 0}
                  />
                  {/* Overlay Gradient Gelap supaya teks terbaca jelas */}
                  <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/40 to-transparent"></div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* --- LAYER 2: KONTEN OVERLAY (UI) --- */}
      <div className="absolute inset-0 z-10 flex flex-col justify-end pb-10 md:pb-16 pointer-events-none">
        <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8">
          {/* CONTAINER KONTEN  */}
          <div className="flex flex-col gap-6">
            {/* --- ROW 1: JUDUL & BULLETS --- */}
            <div className="flex flex-col md:flex-row justify-between items-end gap-4">
              {/* Judul (Kiri) */}
              <h2
                // key={activeIndex} mentrigger animasi fade-in ulang saat slide ganti
                key={`title-${activeIndex}`}
                className="text-3xl md:text-5xl font-bold leading-tight animate-fadeIn"
              >
                {activeSlide.title}
              </h2>

              {/* Bullets (pointer-events-auto agar tombol bisa diklik) */}
              {/* Class ini ditarget oleh Swiper pagination via prop 'el' */}
              <div className="pointer-events-auto custom-pagination-container flex gap-3 mb-2"></div>
            </div>

            {/* --- ROW 2: PROGRESS BAR --- */}
            <div className="w-full h-0.5 bg-white/30 rounded-full overflow-hidden">
              <div
                ref={progressBarRef}
                className="h-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]"
                style={{ width: "0%" }}
              ></div>
            </div>

            {/* --- ROW 3: DESKRIPSI & TOMBOL --- */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
              {/* Deskripsi (Kiri) */}
              <p
                key={`desc-${activeIndex}`}
                className="text-gray-300 text-base md:text-lg max-w-2xl leading-relaxed animate-fadeIn delay-100"
              >
                {activeSlide.description}
              </p>

              {/* Tombol (Kanan) */}
              <Link
                href="/about"
                className="pointer-events-auto group relative inline-flex items-center gap-2 px-8 py-3 bg-white text-black rounded-full font-semibold transition-transform active:scale-95 hover:bg-gray-100"
              >
                Selengkapnya
                {/* Icon panah kecil */}
                <span className="group-hover:translate-x-1 transition-transform">
                  →
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
