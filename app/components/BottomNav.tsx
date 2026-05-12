"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import {
  Home,
  ShoppingCart,
  ClipboardList,
  Users,
  BarChart3
} from "lucide-react"

export default function BottomNav() {

  const pathname = usePathname()

  const menus = [
    {
      name: "Home",
      path: "/dashboard",
      icon: Home
    },

    {
      name: "Order",
      path: "/order",
      icon: ShoppingCart
    },

    {
      name: "Riwayat",
      path: "/history",
      icon: ClipboardList
    },

    {
      name: "Pelanggan",
      path: "/customers",
      icon: Users
    },

    {
      name: "Laporan",
      path: "/laporan",
      icon: BarChart3
    }
  ]

  return (
    <div
      className="
        fixed
        bottom-0
        left-0
        right-0
        z-50
        bg-white/95
        backdrop-blur-xl
        border-t
        shadow-[0_-5px_30px_rgba(0,0,0,0.05)]
        px-2
        pb-safe
      "
    >

      <div className="grid grid-cols-5 h-[70px]">

        {menus.map((menu, i) => {

          const Icon = menu.icon

          const active =
            pathname === menu.path

          return (

            <Link
              key={i}
              href={menu.path}
              className="
                relative
                flex
                flex-col
                items-center
                justify-center
                gap-1
                transition-all
              "
            >

              {/* ACTIVE BG */}
              {active && (
                <div
                  className="
                    absolute
                    top-2
                    w-14
                    h-14
                    rounded-2xl
                    bg-blue-50
                  "
                />
              )}

              {/* ICON */}
              <div className="relative z-10">

                <Icon
                  className={`
                    w-5
                    h-5
                    transition-all
                    ${
                      active
                        ? "text-blue-600 scale-110"
                        : "text-gray-400"
                    }
                  `}
                />

              </div>

              {/* TEXT */}
              <span
                className={`
                  relative
                  z-10
                  text-[11px]
                  font-medium
                  transition-all
                  ${
                    active
                      ? "text-blue-600"
                      : "text-gray-400"
                  }
                `}
              >
                {menu.name}
              </span>

            </Link>

          )
        })}

      </div>

    </div>
  )
}