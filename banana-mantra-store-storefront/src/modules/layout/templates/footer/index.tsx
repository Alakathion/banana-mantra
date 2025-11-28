import { listCategories } from "@lib/data/categories"
import { listCollections } from "@lib/data/collections"

import LocalizedClientLink from "@modules/common/components/localized-client-link"

export default async function Footer() {
  const { collections } = await listCollections({
    fields: "*products",
  })
  const productCategories = await listCategories()

  return (
    <footer className="relative border-t border-ui-border-base w-full h-full bg-[#1f2937] pt-5 pb-5">
          <div>
            <LocalizedClientLink
              href="/"
            >
                    <div className="flex flex-col items-center justify-center space-x-3">
                      <div className="flex flex-raw">
                          <img src="/banana.png" className="w-4 mr-2"/>
                          <h4 className="text-2xl font-Fredoka text-gray-800">
                              <span className="text-yellow-500 mr-2">Banana</span>
                              <span className="text-pink-500">Mantra</span>
                          </h4>
                      </div>
                      <p className="text-gray-600 mt-3 font-semibold">La banane parfaite pour une vie parfaite ✨</p>
                      <div className="flex flex-raw mt-3">
                        <p className="text-gray-600 mt-1 font-semibold">📧 Contact</p>


                        <a href="https://www.instagram.com/bananamantra?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" target="_blank">
                          <p className="text-gray-600 mt-1 font-semibold ml-5 mr-5">📱 Instagram</p>
                        </a>
                        <a href="https://www.facebook.com/foxtory" target="_blank">
                          <p className="text-gray-600 mt-1 font-semibold">🐦 Facebook </p>
                        </a>

                      </div>
                    </div>
            </LocalizedClientLink>
          </div>
    </footer>
  )
}


     // background-color: rgb(31 41 55 / var(--tw-bg-opacity, 1));1f2937