"use client"

import Image from "next/image"
import PlaceholderImage from "@modules/common/icons/placeholder-image"
import { HttpTypes } from "@medusajs/types"
import { Swiper, SwiperSlide } from "swiper/react"
import { Autoplay } from "swiper/modules"
import "swiper/css"
import "swiper/css/autoplay"

type ProductSliderProps = {
  products: HttpTypes.StoreProduct[]
}

const ProductSlider = ({ products }: ProductSliderProps) => {
  return (
    <Swiper
      className="bg-white bg-opacity-90 rounded-2xl p-6 retro-shadow mb-8 h-48"
      slidesPerView={3}
      modules={[Autoplay]}
      autoplay={{
        delay: 2000,
        disableOnInteraction: false,
      }}
    >
      {products.map((product) => (
        <SwiperSlide
          key={product.id}
          className="flex-shrink-0 w-48 h-48 bg-yellow-100 rounded-2xl flex flex-col items-center justify-center p-4"
        >
          <ImageOrPlaceholder image = { product.thumbnail ? product.thumbnail : undefined } size="square"/>
          <p className="text-sm font-semibold text-gray-700 text-center line-clamp-2">
            {product.title}
          </p>
        </SwiperSlide>
      ))}
    </Swiper>
  )
}

type ThumbnailProps = {
  thumbnail?: string | null
  images?: any[] | null
  size?: "small" | "medium" | "large" | "full" | "square"
  isFeatured?: boolean
  className?: string
  "data-testid"?: string
}

const ImageOrPlaceholder = ({
  image,
  size,
}: Pick<ThumbnailProps, "size"> & { image?: string }) => {
  return image ? (
    <Image
      src={image}
      alt="Thumbnail"
      className="absolute inset-0 object-cover object-center rounded-t-xl"
      draggable={false}
      quality={50}
      sizes="square"
      fill
    />
  ) : (
    <div className="w-full h-full absolute inset-0 flex items-center justify-center rounded-t-xl">
      <PlaceholderImage size={size === "small" ? 16 : 24} />
    </div>
  )
}


export default ProductSlider