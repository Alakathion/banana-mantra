import { Suspense } from "react"

import { listRegions } from "@lib/data/regions"
import { StoreRegion } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import CartButton from "@modules/layout/components/cart-button"
import SideMenu from "@modules/layout/components/side-menu"

const MenuItems = {
  Home: "/",
  NosBananes: "/store",
  APropos: "/account",
  Contacts: "/cart",
}

export default async function Nav() {
  const regions = await listRegions().then((regions: StoreRegion[]) => regions)

  return (
    <div className="sticky top-0 inset-x-0 z-50 group">
      <header className="relative h-40 mx-auto border-b duration-200 bg-white border-ui-border-base">
        <nav className="content-container txt-xsmall-plus text-ui-fg-subtle flex items-center justify-between w-full h-1/3 text-small-regular">

          <div className="flex items-center gap-x-6 h-full flex-1 basis-0 justify-start">
            
                    <a href="https://www.instagram.com/bananamantra?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" target="_blank" className="text-pink-500 hover:text-pink-600 text-2xl transition-colors">
                      <img src="/insta.png" className="w-10 mr-2"/>
                    </a>
                    <a href="https://www.facebook.com/foxtory" target="_blank" className="text-blue-500 hover:text-blue-600 text-2xl transition-colors">
                      <img src="/facebook.png" className="w-10 mr-2"/>
                    </a>

          </div>
          <div className="flex items-center gap-x-6 h-full flex-1 basis-0 justify-center">
            {Object.entries(MenuItems).map(([name, href]) => {
                          return (
                              <LocalizedClientLink
                                key={name}
                                href={href}
                                className="text-xl leading-10 hover:text-ui-fg-disabled font-semibold mx-auto"
                                data-testid={`${name.toLowerCase()}-link`}
                              >
                                {name}
                              </LocalizedClientLink>
                          )
              })}
          </div>
          <div className="flex items-center gap-x-6 h-full flex-1 basis-0 justify-end">
            <Suspense
              fallback={
                <LocalizedClientLink
                  className="hover:text-ui-fg-base flex gap-2"
                  href="/cart"
                  data-testid="nav-cart-link"
                >
                  Panier (0)
                </LocalizedClientLink>
              }
            >
              <CartButton />
            </Suspense>
          </div>

        </nav>

          
        <div className="content-container txt-xsmall-plus text-ui-fg-subtle flex items-center justify-between w-screen h-2/3 text-small-regular border-t border-gray-200">

            <div className="flex items-center mx-auto h-full">
              <LocalizedClientLink
                href="/"
                className="txt-compact-xlarge-plus hover:text-ui-fg-base flex items-center"
                data-testid="nav-store-link"
              >
                <div className="text-center py-6">
                    <div className="flex items-center justify-center space-x-3">
                      <img src="/banana.png" className="w-10 mr-2"/>
                      <div className="flex flex-col">
                        <h1 className="text-4xl font-Fredoka text-gray-800">
                            <span className="text-yellow-500 mr-2">Banana</span>
                            <span className="text-pink-500">Mantra</span>
                        </h1>
                        <p className="text-gray-600 mt-2 font-semibold">Sacs Bananes Premium</p>
                      </div>
                    </div>
                </div>
              </LocalizedClientLink>
            </div>
          </div>
      </header>
    </div>
  )
}
