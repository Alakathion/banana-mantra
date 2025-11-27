
import { listProducts } from "@lib/data/products"
import ProductSlider from "./product-slider"


type PaginatedProductsParams = {
  limit: number
  collection_id?: string[]
  category_id?: string[]
  id?: string[]
  order?: string
}


const Hero = async (
  {countryCode} : {countryCode: string} ) => {
  const queryParams: PaginatedProductsParams = {
    limit: 12,
  }

  const {
    response: { products },
  } = await listProducts({
    countryCode: countryCode,
    queryParams,
  })
    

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
            
            <ProductSlider products={products} />
            </div>
      </section>
    </div>
  )
}

export default Hero
