"use client"

import { useEffect, useMemo, useState } from "react"
import { supabase } from "@/lib/supabase"
import Sidebar from "@/app/components/sidebar"

import {
  Search,
  Eye,
  Wallet,
  WashingMachine,
  Receipt,
  Clock3,
  CheckCircle2,
  AlertCircle
} from "lucide-react"

export default function HistoryPage() {

  const [orders, setOrders] = useState<any[]>([])
  const [search, setSearch] = useState("")
  const [loading, setLoading] = useState(true)

  // =========================
  // FETCH
  // =========================

  const fetchOrders = async () => {

    setLoading(true)

    const { data, error } = await supabase
      .from("orders")
      .select("*")
      .order("created_at", { ascending: false })

    if (!error && data) {
      setOrders(data)
    }

    setLoading(false)
  }

  useEffect(() => {
    fetchOrders()
  }, [])

  // =========================
  // FILTER
  // =========================

  const filtered = useMemo(() => {

    return orders.filter((item) => {

      const keyword = search.toLowerCase()

      return (
        item.customer_name
          ?.toLowerCase()
          .includes(keyword) ||

        item.phone
          ?.toLowerCase()
          .includes(keyword) ||

        item.invoice_no
          ?.toLowerCase()
          .includes(keyword)
      )
    })

  }, [orders, search])

  // =========================
  // SUMMARY
  // =========================

  const totalOrders = orders.length

  const totalRevenue = orders.reduce(
    (sum, item) =>
      sum + Number(item.total_amount || 0),
    0
  )

  const totalBelumLunas = orders.filter(
    (i) => i.payment_status !== "LUNAS"
  ).length

  const totalSelesai = orders.filter(
    (i) => i.laundry_status === "SELESAI"
  ).length

  // =========================
  // STATUS COLOR
  // =========================

  const paymentColor = (status: string) => {

    switch (status) {

      case "LUNAS":
        return "bg-green-100 text-green-700"

      case "DP":
        return "bg-yellow-100 text-yellow-700"

      default:
        return "bg-red-100 text-red-700"
    }
  }

  const laundryColor = (status: string) => {

    switch (status) {

      case "DITERIMA":
        return "bg-gray-100 text-gray-700"

      case "PROSES":
        return "bg-yellow-100 text-yellow-700"

      case "DICUCI":
        return "bg-blue-100 text-blue-700"

      case "DIKERINGKAN":
        return "bg-cyan-100 text-cyan-700"

      case "DISETRIKA":
        return "bg-purple-100 text-purple-700"

      case "SELESAI":
        return "bg-green-100 text-green-700"

      case "DIAMBIL":
        return "bg-emerald-100 text-emerald-700"

      default:
        return "bg-gray-100 text-gray-700"
    }
  }

  // =========================
  // FORMAT
  // =========================

  const rupiah = (value: number) => {
    return new Intl.NumberFormat("id-ID")
      .format(value)
  }

  return (
    <div className="flex min-h-screen bg-gray-100">

      <Sidebar />

      <div className="flex-1 p-6 space-y-6">

        {/* HEADER */}
        <div className="bg-white rounded-3xl shadow-sm p-6">

          <div className="flex justify-between items-center">

            <div>

              <h1 className="text-3xl font-bold text-gray-800">
                Riwayat Order
              </h1>

              <p className="text-gray-500 mt-1">
                Semua transaksi laundry pelanggan
              </p>

            </div>

          </div>

        </div>

        {/* SUMMARY */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">

          <div className="bg-white rounded-2xl p-5 shadow-sm">
            <div className="flex items-center justify-between">

              <div>
                <p className="text-sm text-gray-500">
                  Total Order
                </p>

                <h2 className="text-2xl font-bold mt-1">
                  {totalOrders}
                </h2>
              </div>

              <Receipt className="text-blue-600" />

            </div>
          </div>

          <div className="bg-white rounded-2xl p-5 shadow-sm">
            <div className="flex items-center justify-between">

              <div>
                <p className="text-sm text-gray-500">
                  Pendapatan
                </p>

                <h2 className="text-2xl font-bold mt-1 text-blue-600">
                  Rp {rupiah(totalRevenue)}
                </h2>
              </div>

              <Wallet className="text-green-600" />

            </div>
          </div>

          <div className="bg-white rounded-2xl p-5 shadow-sm">
            <div className="flex items-center justify-between">

              <div>
                <p className="text-sm text-gray-500">
                  Belum Lunas
                </p>

                <h2 className="text-2xl font-bold mt-1 text-red-500">
                  {totalBelumLunas}
                </h2>
              </div>

              <AlertCircle className="text-red-500" />

            </div>
          </div>

          <div className="bg-white rounded-2xl p-5 shadow-sm">
            <div className="flex items-center justify-between">

              <div>
                <p className="text-sm text-gray-500">
                  Laundry Selesai
                </p>

                <h2 className="text-2xl font-bold mt-1 text-green-600">
                  {totalSelesai}
                </h2>
              </div>

              <CheckCircle2 className="text-green-600" />

            </div>
          </div>

        </div>

        {/* SEARCH */}
        <div className="bg-white rounded-3xl shadow-sm p-4">

          <div className="flex items-center gap-3 border rounded-2xl px-4 py-3">

            <Search size={18} className="text-gray-400" />

            <input
              type="text"
              placeholder="Cari nama / no hp / invoice..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
              className="w-full outline-none bg-transparent"
            />

          </div>

        </div>

        {/* LIST */}
        <div className="space-y-4">

          {loading && (
            <div className="bg-white rounded-3xl p-10 text-center shadow-sm">
              Loading...
            </div>
          )}

          {!loading && filtered.length === 0 && (
            <div className="bg-white rounded-3xl p-10 text-center text-gray-400 shadow-sm">
              Belum ada order
            </div>
          )}

          {!loading && filtered.map((item) => {

            const sisa =
              Number(item.remaining_amount || 0)

            return (

              <div
                key={item.id}
                className="
                  bg-white
                  rounded-3xl
                  shadow-sm
                  p-5
                  hover:shadow-md
                  transition
                "
              >

                <div className="flex flex-col lg:flex-row lg:justify-between gap-5">

                  {/* LEFT */}
                  <div className="space-y-4">

                    <div>

                      <div className="flex items-center gap-2 flex-wrap">

                        <h2 className="font-bold text-xl text-gray-800">
                          {item.customer_name}
                        </h2>

                        {item.invoice_no && (
                          <div className="
                            px-3
                            py-1
                            rounded-full
                            bg-blue-50
                            text-blue-600
                            text-xs
                            font-semibold
                          ">
                            {item.invoice_no}
                          </div>
                        )}

                      </div>

                      <p className="text-sm text-gray-500 mt-1">
                        {item.phone}
                      </p>

                    </div>

                    {/* STATUS */}
                    <div className="flex gap-2 flex-wrap">

                      {/* PAYMENT */}
                      <div
                        className={`
                          px-3
                          py-1
                          rounded-full
                          text-xs
                          font-semibold
                          ${paymentColor(item.payment_status)}
                        `}
                      >
                        <div className="flex items-center gap-1">

                          <Wallet size={12} />

                          {item.payment_status}

                        </div>
                      </div>

                      {/* LAUNDRY */}
                      <div
                        className={`
                          px-3
                          py-1
                          rounded-full
                          text-xs
                          font-semibold
                          ${laundryColor(item.laundry_status)}
                        `}
                      >
                        <div className="flex items-center gap-1">

                          <WashingMachine size={12} />

                          {item.laundry_status}

                        </div>
                      </div>

                    </div>

                    {/* DATE */}
                    <div className="flex items-center gap-2 text-sm text-gray-500">

                      <Clock3 size={15} />

                      {new Date(
                        item.created_at
                      ).toLocaleString("id-ID")}

                    </div>

                  </div>

                  {/* RIGHT */}
                  <div className="lg:text-right space-y-3">

                    <div>

                      <p className="text-sm text-gray-400">
                        Total
                      </p>

                      <h2 className="text-2xl font-bold text-blue-600">
                        Rp {rupiah(item.total_amount)}
                      </h2>

                    </div>

                    <div className="text-sm space-y-1">

                      <p className="text-gray-500">

                        Dibayar:

                        <span className="font-semibold text-gray-800 ml-2">
                          Rp {rupiah(item.paid_amount)}
                        </span>

                      </p>

                      <p className="text-red-500 font-semibold">

                        Sisa:

                        <span className="ml-2">
                          Rp {rupiah(sisa)}
                        </span>

                      </p>

                    </div>

                    {/* BUTTON */}
                    <button
                      onClick={() =>
                        window.location.href =
                        `/order-detail?id=${item.id}`
                      }
                      className="
                        bg-blue-600
                        hover:bg-blue-700
                        transition
                        text-white
                        px-5
                        py-2.5
                        rounded-2xl
                        text-sm
                        flex
                        items-center
                        gap-2
                      "
                    >
                      <Eye size={16} />

                      Detail

                    </button>

                  </div>

                </div>

              </div>
            )
          })}

        </div>

      </div>

    </div>
  )
}