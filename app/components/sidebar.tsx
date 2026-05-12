"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import InstallPWA from "./InstallPWA"
import { supabase } from "@/lib/supabase"

import {
  ShoppingCart,
  Search,
  FileText,
  Settings,
  Users,
  Receipt,
  Package,
  ShieldCheck,
  LogOut,
  LayoutDashboard,
  Wallet,
  Bell,
  Clock3,
  BarChart3,
  Archive,
  Sparkles
} from "lucide-react"

type Props = {
  open?: boolean
}

export default function Sidebar({
  open
}: Props) {

  const pathname = usePathname()

  const router = useRouter()

  // =========================================
  // ROLE
  // =========================================

  const [role, setRole] =
    useState("")

  // =========================================
  // LOAD ROLE
  // =========================================

  useEffect(() => {

    const loadRole = async () => {

      const {
        data: { user }
      } = await supabase.auth.getUser()

      if (!user?.id) return

      const { data } = await supabase
        .from("users_profile")
        .select("role")
        .eq("id", user.id)
        .single()

      setRole(data?.role || "")
    }

    loadRole()

  }, [])

  // =========================================
  // OWNER MENU
  // =========================================

  const ownerMenus = [

    // DASHBOARD
    {
      section: "MAIN",
      items: [
        {
          name: "Dashboard",
          path: "/dashboard",
          icon: LayoutDashboard
        },
        {
          name: "Transaksi",
          path: "/order",
          icon: ShoppingCart
        },
        {
          name: "Cari / Ambil",
          path: "/search",
          icon: Search
        },
      ]
    },

    // ORDER
    {
      section: "TRANSAKSI",
      items: [
        {
          name: "Riwayat Order",
          path: "/history",
          icon: Receipt
        },
        {
          name: "Status Laundry",
          path: "/status",
          icon: Clock3
        },
        {
          name: "Pembayaran",
          path: "/payments",
          icon: Wallet
        },
      ]
    },

    // CUSTOMER
    {
      section: "CUSTOMER",
      items: [
        {
          name: "Pelanggan",
          path: "/customers",
          icon: Users
        },
        {
          name: "Notifikasi",
          path: "/notifications",
          icon: Bell
        },
      ]
    },

    // PRODUCT
    {
      section: "LAYANAN",
      items: [
        {
          name: "Produk / Layanan",
          path: "/produk",
          icon: Package
        },
        {
          name: "Arsip",
          path: "/archive",
          icon: Archive
        },
      ]
    },

    // REPORT
    {
      section: "LAPORAN",
      items: [
        {
          name: "Laporan",
          path: "/expenses",
          icon: FileText
        },
              ]
    },

    // SYSTEM
    {
      section: "SYSTEM",
      items: [
        {
          name: "Hak Akses",
          path: "/roles",
          icon: ShieldCheck
        },
        {
          name: "Pengaturan",
          path: "/settings",
          icon: Settings
        },
      ]
    }

  ]

  // =========================================
  // CASHIER MENU
  // =========================================

  const cashierMenus = [

    {
      section: "TRANSAKSI",
      items: [
        {
          name: "Transaksi",
          path: "/order",
          icon: ShoppingCart
        },
        {
          name: "Cari / Ambil",
          path: "/search",
          icon: Search
        },
        {
          name: "Riwayat Order",
          path: "/history",
          icon: Receipt
        },
        {
          name: "Status Laundry",
          path: "/status",
          icon: Clock3
        },
        {
          name: "Pembayaran",
          path: "/payments",
          icon: Wallet
        },
      ]
    }

  ]

  // =========================================
  // FINAL MENU
  // =========================================

  const menus =
    role === "pemilik"
      ? ownerMenus
      : cashierMenus

  // =========================================
  // LOGOUT
  // =========================================

  const handleLogout = async () => {

    const ok = confirm(
      "Logout sekarang?"
    )

    if (!ok) return

    await supabase.auth.signOut()

    router.push("/login")
  }

  return (
    <aside
      className={`
        fixed
        md:static
        top-0
        left-0
        z-50
        h-screen
        w-72
        bg-white
        border-r
        shadow-sm
        transition-transform
        duration-300
        overflow-y-auto

        ${open
          ? "translate-x-0"
          : "-translate-x-full md:translate-x-0"
        }
      `}
    >

      {/* LOGO */}
      <div className="p-6 border-b bg-gradient-to-r from-blue-600 to-blue-500">

        <div className="flex items-center gap-3">

          <div
            className="
              w-12
              h-12
              rounded-2xl
              bg-white/20
              flex
              items-center
              justify-center
              text-white
            "
          >
            <Sparkles size={22} />
          </div>

          <div>

            <h1 className="text-white font-bold text-xl">
              MariLaundPOS
            </h1>

            <p className="text-blue-100 text-sm">
              Laundry Management
            </p>

          </div>

        </div>

      </div>

      {/* MENU */}
      <div className="p-4 space-y-6">

        {menus.map((group, index) => (

          <div key={index}>

            {/* SECTION */}
            <p
              className="
                text-xs
                font-bold
                text-gray-400
                mb-3
                px-3
              "
            >
              {group.section}
            </p>

            {/* ITEMS */}
            <div className="space-y-1">

              {group.items.map((menu, i) => {

                const Icon = menu.icon

                const active =
                  pathname === menu.path

                return (
                  <Link
                    key={i}
                    href={menu.path}
                    className={`
                      flex
                      items-center
                      gap-3
                      px-4
                      py-3
                      rounded-2xl
                      transition-all
                      duration-200
                      text-sm
                      font-medium

                      ${
                        active
                          ? `
                            bg-blue-600
                            text-white
                            shadow-md
                          `
                          : `
                            text-gray-600
                            hover:bg-gray-100
                          `
                      }
                    `}
                  >

                    <Icon size={19} />

                    <span>
                      {menu.name}
                    </span>

                  </Link>
                )
              })}

            </div>

          </div>

        ))}

      </div>

        <InstallPWA />

      {/* FOOTER */}
      <div className="p-4 border-t mt-5">

        <button
          onClick={handleLogout}
          className="
            w-full
            flex
            items-center
            gap-3
            px-4
            py-3
            rounded-2xl
            text-red-500
            hover:bg-red-50
            transition
            text-sm
            font-medium
          "
        >
          <LogOut size={18} />

          Logout
        </button>

      </div>

    </aside>
  )
}