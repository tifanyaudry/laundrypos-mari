"use client"

import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabase"
import Sidebar from "@/app/components/sidebar"
import toast from "react-hot-toast"

const statuses = [
  "DITERIMA",
  "PROSES",
  "DICUCI",
  "DIKERINGKAN",
  "DISETRIKA",
  "SELESAI",
  "DIAMBIL"
]

export default function HistoryPage() {

  const [orders, setOrders] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState("")
  const [filter, setFilter] = useState("ALL")

  // =========================================
  // LOAD ORDERS
  // =========================================

  const loadOrders = async () => {

    setLoading(true)

    let query = supabase
      .from("orders")
      .select(`
        *,
        order_items(*)
      `)
      .order("created_at", {
        ascending: false
      })

    if (filter !== "ALL") {
      query = query.eq(
        "laundry_status",
        filter
      )
    }

    const { data, error } = await query

    if (error) {
      console.log(error)
      toast.error(error.message)
      setLoading(false)
      return
    }

    let filtered = data || []

    // SEARCH
    if (search) {
      filtered = filtered.filter((o) =>
        o.customer_name
          ?.toLowerCase()
          .includes(search.toLowerCase()) ||

        o.phone
          ?.toLowerCase()
          .includes(search.toLowerCase()) ||

        o.invoice_no
          ?.toLowerCase()
          .includes(search.toLowerCase())
      )
    }

    setOrders(filtered)

    setLoading(false)
  }

  useEffect(() => {
    loadOrders()
  }, [filter])

  // =========================================
  // UPDATE STATUS
  // =========================================

  const updateStatus = async (
    orderId: string,
    status: string
  ) => {

    const updateData: any = {
      laundry_status: status,
      updated_at: new Date()
    }

    if (status === "SELESAI") {
      updateData.finished_at = new Date()
    }

    if (status === "DIAMBIL") {
      updateData.picked_up_at = new Date()
    }

    const { error } = await supabase
      .from("orders")
      .update(updateData)
      .eq("id", orderId)

    if (error) {
      toast.error(error.message)
      return
    }

    // INSERT LOG
    await supabase
      .from("order_status_logs")
      .insert({
        order_id: orderId,
        status
      })

    toast.success("Status berhasil diupdate")

    loadOrders()
  }

  // =========================================
  // STATUS COLOR
  // =========================================

  const getStatusColor = (
    status: string
  ) => {

    switch (status) {

      case "DITERIMA":
        return "bg-gray-500"

      case "PROSES":
        return "bg-blue-500"

      case "DICUCI":
        return "bg-cyan-500"

      case "DIKERINGKAN":
        return "bg-yellow-500"

      case "DISETRIKA":
        return "bg-orange-500"

      case "SELESAI":
        return "bg-green-500"

      case "DIAMBIL":
        return "bg-purple-500"

      default:
        return "bg-gray-400"
    }
  }

  return (
    <div className="flex min-h-screen bg-gray-100">

      {/* SIDEBAR */}
      <Sidebar />

      {/* CONTENT */}
      <div className="flex-1 p-6 space-y-6">

        {/* HEADER */}
        <div>

          <h1 className="text-3xl font-bold">
            Status Laundry
          </h1>

          <p className="text-gray-500 mt-1">
            Tracking proses cucian pelanggan
          </p>

        </div>

        {/* SEARCH */}
        <div className="bg-white p-5 rounded-2xl shadow">

          <input
            type="text"
            placeholder="Cari nama / phone / invoice"
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            className="
              w-full
              border
              rounded-xl
              p-3
              outline-none
            "
          />

        </div>

        {/* FILTER */}
        <div className="flex gap-2 flex-wrap">

          <button
            onClick={() => setFilter("ALL")}
            className={`
              px-4 py-2 rounded-xl text-sm
              ${
                filter === "ALL"
                  ? "bg-blue-600 text-white"
                  : "bg-white"
              }
            `}
          >
            Semua
          </button>

          {statuses.map((status) => (

            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`
                px-4 py-2 rounded-xl text-sm
                ${
                  filter === status
                    ? "bg-blue-600 text-white"
                    : "bg-white"
                }
              `}
            >
              {status}
            </button>

          ))}

        </div>

        {/* LOADING */}
        {loading ? (

          <div className="bg-white rounded-3xl p-20 text-center shadow">
            Loading...
          </div>

        ) : (

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">

            {orders.map((order) => (

              <div
                key={order.id}
                className="
                  bg-white
                  rounded-3xl
                  shadow
                  p-5
                  space-y-4
                "
              >

                {/* TOP */}
                <div className="flex justify-between items-start">

                  <div>

                    <h2 className="text-lg font-bold">
                      {order.customer_name}
                    </h2>

                    <p className="text-sm text-gray-500">
                      {order.phone}
                    </p>

                    <p className="text-xs text-gray-400 mt-1">
                      {order.invoice_no}
                    </p>

                  </div>

                  <div
                    className={`
                      px-3 py-1 rounded-xl text-white text-sm font-semibold
                      ${getStatusColor(order.laundry_status)}
                    `}
                  >
                    {order.laundry_status}
                  </div>

                </div>

                {/* ITEMS */}
                <div className="space-y-2">

                  {order.order_items?.map((item: any) => (

                    <div
                      key={item.id}
                      className="
                        border-b
                        pb-2
                        flex
                        justify-between
                        text-sm
                      "
                    >

                      <div>

                        <p className="font-medium">
                          {item.service_name}
                        </p>

                        <p className="text-gray-500">
                          {item.qty} {item.unit}
                        </p>

                      </div>

                      <div className="font-semibold">
                        Rp {Number(
                          item.subtotal
                        ).toLocaleString("id-ID")}
                      </div>

                    </div>

                  ))}

                </div>

                {/* PAYMENT */}
                <div className="space-y-1 text-sm">

                  <div className="flex justify-between">

                    <span>Total</span>

                    <span className="font-semibold">
                      Rp {Number(
                        order.total_amount
                      ).toLocaleString("id-ID")}
                    </span>

                  </div>

                  <div className="flex justify-between">

                    <span>Status Bayar</span>

                    <span
                      className={`
                        font-semibold
                        ${
                          order.payment_status === "LUNAS"
                            ? "text-green-600"
                            : "text-yellow-600"
                        }
                      `}
                    >
                      {order.payment_status}
                    </span>

                  </div>

                </div>

                {/* STATUS BUTTON */}
                <div className="grid grid-cols-2 gap-2">

                  {statuses.map((status) => (

                    <button
                      key={status}
                      onClick={() =>
                        updateStatus(
                          order.id,
                          status
                        )
                      }
                      className={`
                        py-2 rounded-xl text-sm transition
                        ${
                          order.laundry_status === status
                            ? "bg-blue-600 text-white"
                            : "bg-gray-100 hover:bg-gray-200"
                        }
                      `}
                    >
                      {status}
                    </button>

                  ))}

                </div>

                {/* DATE */}
                <div className="border-t pt-3 text-xs text-gray-400">

                  <p>
                    Masuk:
                    {" "}
                    {new Date(
                      order.created_at
                    ).toLocaleString("id-ID")}
                  </p>

                  {order.estimated_finish && (
                    <p>
                      Estimasi:
                      {" "}
                      {new Date(
                        order.estimated_finish
                      ).toLocaleString("id-ID")}
                    </p>
                  )}

                </div>

              </div>

            ))}

          </div>

        )}

      </div>

    </div>
  )
}