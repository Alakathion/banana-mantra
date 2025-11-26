'use client'
import { Github } from "@medusajs/icons"
import { Button, Heading } from "@medusajs/ui"
import { Swiper,SwiperSlide } from "swiper/react"
import { Autoplay } from 'swiper/modules'
import 'swiper/css'
import "swiper/css/autoplay"


const PRODUCT_LIMIT = 12

type PaginatedProductsParams = {
  limit: number
  collection_id?: string[]
  category_id?: string[]
  id?: string[]
  order?: string
}

const Hero = () => {


    const queryParams: PaginatedProductsParams = {
      limit: 12,
    }


  return (
    <div className="w-full border-b border-ui-border-base relative bg-ui-bg-subtle">

      <section className="retro-gradient min-h-screen flex items-center justify-center relative">

          
          <div className="container mx-auto px-6 text-center relative z-10">

              <div className="bg-white bg-opacity-95 rounded-3xl p-12 retro-shadow max-w-2xl mx-auto mb-12">
                  
                  <img src="/banana.png" className="w-20 animate-bounce m-auto "/>
                  <h2 className="text-4xl font-Fredoka text-gray-800 mb-4">
                      <span className="text-yellow-500 mr-2">Banana</span>
                      <span className="text-pink-500">Mantra</span>
                  </h2>
                  <p className="text-xl text-gray-600 font-semibold">
                      Collection Premium de Sacs Bananes
                  </p>
              </div>

              <Swiper
                className="bg-white bg-opacity-90 rounded-2xl p-6 retro-shadow mb-8 h-48"
                slidesPerView={3}
                onSlideChange={() => console.log('slide change')}
                onSwiper={(swiper) => console.log(swiper)}
                modules={[Autoplay]}
                autoplay={{
                  delay: 2000,
                  disableOnInteraction: false,
                }}
              >
                <SwiperSlide className="flex-shrink-0 w-48 h-48 bg-yellow-400 rounded-2xl flex items-center justify-center text-6xl">👜</SwiperSlide>
                <SwiperSlide className="flex-shrink-0 w-48 h-48 bg-pink-400 rounded-2xl flex items-center justify-center text-6xl">🎒</SwiperSlide>
                <SwiperSlide className="flex-shrink-0 w-48 h-48 bg-blue-400 rounded-2xl flex items-center justify-center text-6xl">👝</SwiperSlide>
                <SwiperSlide className="flex-shrink-0 w-48 h-48 bg-green-400 rounded-2xl flex items-center justify-center text-6xl">🛍️</SwiperSlide>
                <SwiperSlide className="flex-shrink-0 w-48 h-48 bg-purple-400 rounded-2xl flex items-center justify-center text-6xl">🎪</SwiperSlide>
                <SwiperSlide className="flex-shrink-0 w-48 h-48 bg-orange-400 rounded-2xl flex items-center justify-center text-6xl">👜</SwiperSlide>
                <SwiperSlide className="flex-shrink-0 w-48 h-48 bg-red-400 rounded-2xl flex items-center justify-center text-6xl">🎒</SwiperSlide>
              </Swiper>
            </div>
      </section>
    </div>
  )
}

export default Hero
