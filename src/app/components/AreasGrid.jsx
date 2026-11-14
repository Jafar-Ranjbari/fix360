'use client';

import Link from 'next/link';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/autoplay';
import 'swiper/css/navigation';

import { servicesData } from './../data/areas';

export default function AreasGrid() {
  return (
    <div className="w-full py-8">
      <div className="container mx-auto px-4 relative group">

        <Swiper
          dir="ltr"
          modules={[Autoplay, Navigation]}
          loop={true}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          navigation={{
            nextEl: '.swiper-button-next-custom',
            prevEl: '.swiper-button-prev-custom',
          }}
          breakpoints={{
            0: { slidesPerView: 1.15, spaceBetween: 12 },
            500: { slidesPerView: 1.8, spaceBetween: 16 },
            768: { slidesPerView: 2.5, spaceBetween: 20 },
            1024: { slidesPerView: 3, spaceBetween: 24 },
          }}
          className="pb-6"
        >
          {servicesData.map((item, index) => (
            <SwiperSlide key={index}>
              <Link href={item.href} className="block h-full">
                <div className="h-full bg-white rounded-[24px] p-5 shadow-sm border border-slate-100 transition-all duration-300 hover:shadow-md hover:-translate-y-1 relative overflow-hidden group/card flex flex-col">

                  <div className="absolute -top-10 -left-10 w-32 h-32 bg-blue-50 rounded-full blur-3xl opacity-50 group-hover/card:bg-blue-100 transition-colors duration-500" />

                  <div className="flex items-center gap-3 mb-4 relative z-10">
                    <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
                      📍
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 font-medium bg-slate-50 px-2 py-0.5 rounded-full">Reitti</span>
                      <h3 className="text-slate-800 font-bold text-sm mt-1">{item.title}</h3>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 mb-5 mt-auto relative z-10">
                    <div className="bg-slate-50 rounded-xl p-2.5 text-center">
                      <span className="block text-[10px] text-slate-400 mb-1">Matka</span>
                      <span className="text-xs font-bold text-slate-700">{item.distance || '---'} km</span>
                    </div>
                    <div className="bg-slate-50 rounded-xl p-2.5 text-center">
                      <span className="block text-[10px] text-slate-400 mb-1">Saapumisaika</span>
                      <span className="text-xs font-bold text-slate-700">{item.duration || '---'}</span>
                    </div>
                  </div>

                  <div className="w-full bg-green-400 text-white font-bold text-xs py-3 rounded-xl text-center relative z-10 transition-colors group-hover/card:bg-green-700">
                    Katso tiedot →
                  </div>

                </div>
              </Link>
            </SwiperSlide>
          ))}
        </Swiper>

        <button className="swiper-button-prev-custom absolute top-1/2 -translate-y-1/2 left-0 z-10 w-10 h-10 flex items-center justify-center rounded-full bg-green-600 text-white shadow-lg -translate-x-1/2 md:-translate-x-4 hover:bg-green-700 transition-colors cursor-pointer opacity-100 disabled:opacity-50 disabled:cursor-not-allowed">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
          </svg>
        </button>

        <button className="swiper-button-next-custom absolute top-1/2 -translate-y-1/2 right-0 z-10 w-10 h-10 flex items-center justify-center rounded-full bg-green-600 text-white shadow-lg translate-x-1/2 md:translate-x-4 hover:bg-green-700 transition-colors cursor-pointer opacity-100 disabled:opacity-50 disabled:cursor-not-allowed">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
          </svg>
        </button>

      </div>
    </div>
  );
}
