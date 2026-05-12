"use client"

import { useEffect, useState } from "react"
import Link from "next/link"

import Sidebar from "@/app/components/sidebar"

import {
  Menu,
  Search,
  PackageCheck,
  Clock3,
  CheckCircle2,
  Eye
} from "lucide-react"

import { supabase } from "@/lib/supabase"

type Order = {
  id: string

  invoice_no: string

  customer_name: string

  phone: string

  laundry_status: string

  payment_status: string

  total_amount: number

  remaining_amount: number

  created_at: string
}

export default function SearchPage() {

  const [open, setOpen] = useState(false)

  const [orders, setOrders] = useState<Order[]>([])

  const [search, setSearch] = useState("")

  const [loading, setLoading] = useState(true)

  // =========================================
  // FETCH
  // =========================================

  const fetchOrders = async () => {

    setLoading(true)

    const { data, error } = await supabase
      .from("orders")
      .select("*")
      .order("created_at", {
        ascending: false
      })

    if (!error) {
      setOrders(data || [])
    }

    setLoading(false)
  }

  useEffect(() => {
    fetchOrders()
  }, [])

  // =========================================
  // FILTER
  // =========================================

  const filtered = orders.filter((o) => {

    const keyword = search.toLowerCase()

    return (
      o.customer_name
        ?.toLowerCase()
        .includes(keyword) ||

      o.phone
        ?.toLowerCase()
        .includes(keyword) ||

      o.invoice_no
        ?.toLowerCase()
        .includes(keyword)
    )
  })

  // =========================================
  // AMBIL CUCIAN
  // =========================================

  const handleAmbil = async (
    id: string
  ) => {

    if (
      !confirm(
        "Cucian sudah diambil customer?"
      )
    ) return

    await supabase
      .from("orders")
      .update({
        laundry_status: "DIAMBIL",
        picked_up_at: new Date()
      })
      .eq("id", id)

    fetchOrders()
  }

  // =========================================
  // STATUS COLOR
  // =========================================

  const getStatusClass = (
    status: string
  ) => {

    switch (status) {

      case "DITERIMA":
        return "bg-gray-100 text-gray-600"

      case "PROSES":
        return "bg-yellow-100 text-yellow-700"

      case "DICUCI":
        return "bg-cyan-100 text-cyan-700"

      case "DIKERINGKAN":
        return "bg-orange-100 text-orange-700"

      case "DISETRIKA":
        return "bg-purple-100 text-purple-700"

      case "SELESAI":
        return "bg-green-100 text-green-700"

      case "DIAMBIL":
        return "bg-blue-100 text-blue-700"

      default:
        return "bg-gray-100 text-gray-600"
    }
  }

  return (
    <div className="flex min-h-screen bg-gray-100">

      {/* SIDEBAR */}
      <Sidebar open={open} />

      {/* MOBILE OVERLAY */}
      {open && (
        <div
          className="
            fixed
            inset-0
            bg-black/30
            z-40
            md:hidden
          "
          onClick={() => setOpen(false)}
        />
      )}

      {/* CONTENT */}
      <div className="flex-1">

        {/* HEADER */}
        <div
          className="
            bg-white
            border-b
            px-6
            py-4
            flex
            items-center
            justify-between
          "
        >

          <div className="flex items-center gap-3">

            <button
              onClick={() => setOpen(true)}
              className="md:hidden"
            >
              <Menu />
            </button>

            <div>

              <h1 className="text-xl font-bold">
                Cari / Ambil Cucian
              </h1>

              <p className="text-sm text-gray-500">
                Tracking laundry customer
              </p>

            </div>

          </div>

        </div>

        {/* BODY */}
        <div className="p-6 space-y-6">

          {/* SEARCH */}
          <div
            className="
              bg-white
              rounded-2xl
              shadow-sm
              p-4
              flex
              items-center
              gap-3
            "
          >

            <Search
              size={18}
              className="text-gray-400"
            />

            <input
              placeholder="
                Cari nama, no hp, invoice...
              "
              className="
                w-full
                outline-none
                text-sm
              "
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
            />

          </div>

          {/* LIST */}
          <div
            className="
              bg-white
              rounded-2xl
              shadow-sm
              p-6
            "
          >

            {/* LOADING */}
            {loading ? (

              <div className="py-20 text-center">

                <Clock3
                  className="
                    mx-auto
                    mb-3
                    text-gray-400
                  "
                />

                <p className="text-gray-400">
                  Loading data...
                </p>

              </div>

            ) : filtered.length === 0 ? (

              <div className="py-20 text-center">

                <PackageCheck
                  className="
                    mx-auto
                    mb-3
                    text-gray-300
                  "
                  size={40}
                />

                <p className="text-gray-400">
                  Data tidak ditemukan
                </p>

              </div>

            ) : (

              <div className="space-y-4">

                {filtered.map((o) => (

                  <div
                    key={o.id}
                    className="
                      border
                      rounded-2xl
                      p-5
                      flex
                      flex-col
                      md:flex-row
                      md:items-center
                      md:justify-between
                      gap-4
                    "
                  >

                    {/* LEFT */}
                    <div className="space-y-1">

                      <div className="flex items-center gap-2">

                        <p className="font-bold text-lg">
                          {o.customer_name}
                        </p>

                        <span
                          className={`
                            text-xs
                            px-2
                            py-1
                            rounded-full
                            ${getStatusClass(
                              o.laundry_status
                            )}
                          `}
                        >
                          {o.laundry_status}
                        </span>

                      </div>

                      <p className="text-sm text-gray-500">
                        {o.phone}
                      </p>

                      <p className="text-sm text-gray-400">
                        {o.invoice_no}
                      </p>

                      <div className="flex gap-4 pt-2">

                        <p className="text-sm">
                          Total:
                          <span className="font-semibold ml-1">
                            Rp {Number(
                              o.total_amount
                            ).toLocaleString()}
                          </span>
                        </p>

                        <p className="text-sm">
                          Sisa:
                          <span
                            className="
                              font-semibold
                              text-red-500
                              ml-1
                            "
                          >
                            Rp {Number(
                              o.remaining_amount
                            ).toLocaleString()}
                          </span>
                        </p>

                      </div>

                    </div>

                    {/* RIGHT */}
                    <div
                      className="
                        flex
                        flex-wrap
                        items-center
                        gap-2
                      "
                    >

                      {/* DETAIL */}
                      <Link
                        href={`/order-detail?id=${o.id}`}
                        className="
                          px-4
                          py-2
                          rounded-xl
                          bg-gray-100
                          hover:bg-gray-200
                          text-sm
                          flex
                          items-center
                          gap-2
                        "
                      >
                        <Eye size={16} />
                        Detail
                      </Link>

                      {/* AMBIL */}
                      {o.laundry_status !==
                        "DIAMBIL" && (

                        <button
                          onClick={() =>
                            handleAmbil(o.id)
                          }
                          className="
                            px-4
                            py-2
                            rounded-xl
                            bg-blue-600
                            hover:bg-blue-700
                            text-white
                            text-sm
                            flex
                            items-center
                            gap-2
                          "
                        >
                          <CheckCircle2 size={16} />
                          Ambil
                        </button>

                      )}

                    </div>

                  </div>

                ))}

              </div>

            )}

          </div>

        </div>

      </div>

    </div>
  )
}