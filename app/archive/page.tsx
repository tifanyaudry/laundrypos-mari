"use client"

import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabase"
import Sidebar from "@/app/components/sidebar"
import toast from "react-hot-toast"

export default function ArchivePage() {

  const [orders, setOrders] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  const [search, setSearch] = useState("")

  // =========================================
  // LOAD DATA
  // =========================================

  const loadOrders = async () => {

    setLoading(true)

    const { data, error } = await supabase
      .from("orders")
      .select(`
        *,
        order_items(*),
        payments(*)
      `)
      .in("laundry_status", [
        "SELESAI",
        "DIAMBIL"
      ])
      .order("created_at", {
        ascending: false
      })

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
  }, [])

  // =========================================
  // DELETE ORDER
  // =========================================

  const deleteOrder = async (
    id: string
  ) => {

    const confirmDelete = confirm(
      "Hapus order ini?"
    )

    if (!confirmDelete) return

    const { error } = await supabase
      .from("orders")
      .delete()
      .eq("id", id)

    if (error) {
      toast.error(error.message)
      return
    }

    toast.success("Order berhasil dihapus")

    loadOrders()
  }

  // =========================================
  // FORMAT RUPIAH
  // =========================================

  const rupiah = (value: number) => {
    return Number(value).toLocaleString("id-ID")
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
            Arsip Laundry
          </h1>

          <p className="text-gray-500 mt-1">
            Riwayat laundry selesai & diambil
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

        {/* CONTENT */}
        {loading ? (

          <div className="bg-white rounded-3xl shadow p-20 text-center">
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
                      ${
                        order.laundry_status === "SELESAI"
                          ? "bg-green-500"
                          : "bg-purple-500"
                      }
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
                        Rp {rupiah(item.subtotal)}
                      </div>

                    </div>

                  ))}

                </div>

                {/* PAYMENT */}
                <div className="space-y-1 text-sm">

                  <div className="flex justify-between">

                    <span>Total</span>

                    <span className="font-semibold">
                      Rp {rupiah(order.total_amount)}
                    </span>

                  </div>

                  <div className="flex justify-between">

                    <span>Dibayar</span>

                    <span className="font-semibold text-blue-600">
                      Rp {rupiah(order.paid_amount)}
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

                {/* PAYMENT HISTORY */}
                <div className="space-y-2">

                  <h3 className="text-sm font-semibold">
                    Riwayat Pembayaran
                  </h3>

                  {order.payments?.map((pay: any) => (

                    <div
                      key={pay.id}
                      className="
                        bg-gray-50
                        rounded-xl
                        p-3
                        text-sm
                      "
                    >

                      <div className="flex justify-between">

                        <span>
                          {pay.method}
                        </span>

                        <span className="font-semibold">
                          Rp {rupiah(pay.amount)}
                        </span>

                      </div>

                    </div>

                  ))}

                </div>

                {/* DATE */}
                <div className="border-t pt-3 text-xs text-gray-400 space-y-1">

                  <p>
                    Masuk:
                    {" "}
                    {new Date(
                      order.created_at
                    ).toLocaleString("id-ID")}
                  </p>

                  {order.finished_at && (
                    <p>
                      Selesai:
                      {" "}
                      {new Date(
                        order.finished_at
                      ).toLocaleString("id-ID")}
                    </p>
                  )}

                  {order.picked_up_at && (
                    <p>
                      Diambil:
                      {" "}
                      {new Date(
                        order.picked_up_at
                      ).toLocaleString("id-ID")}
                    </p>
                  )}

                </div>

                {/* ACTION */}
                <div className="grid grid-cols-2 gap-2">

                  <button
                    onClick={() =>
                      window.open(
                        `/invoice?id=${order.id}`,
                        "_blank"
                      )
                    }
                    className="
                      py-2
                      rounded-xl
                      bg-blue-600
                      text-white
                      text-sm
                    "
                  >
                    Invoice
                  </button>

                  <button
                    onClick={() =>
                      deleteOrder(order.id)
                    }
                    className="
                      py-2
                      rounded-xl
                      bg-red-500
                      text-white
                      text-sm
                    "
                  >
                    Hapus
                  </button>

                </div>

              </div>

            ))}

          </div>

        )}

      </div>

    </div>
  )
}