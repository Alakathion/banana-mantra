import { listCategories } from "@lib/data/categories"
import { listCollections } from "@lib/data/collections"
import { Text, clx } from "@medusajs/ui"

import LocalizedClientLink from "@modules/common/components/localized-client-link"
import MedusaCTA from "@modules/layout/components/medusa-cta"

export default async function Footer() {
  const { collections } = await listCollections({
    fields: "*products",
  })
  const productCategories = await listCategories()

  return (
    <footer className="relative border-t border-ui-border-base w-full h-5">
          <div>
            <LocalizedClientLink
              href="/"
            >
                    <div className="flex items-center justify-center space-x-3">
                      <img src="/banana.png" className="w-4 mr-2"/>
                      <div className="flex flex-col">
                        <h4 className="text-2xl font-Fredoka text-gray-800">
                            <span className="text-yellow-500 mr-2">Banana</span>
                            <span className="text-pink-500">Mantra</span>
                        </h4>
                      </div>
                      <p className="text-gray-600 mt-1 font-semibold">Sacs Bananes Premium</p>
                    </div>
            </LocalizedClientLink>
          </div>
    </footer>
  )
}
