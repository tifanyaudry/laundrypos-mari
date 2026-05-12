"use client"

import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabase"
import Sidebar from "@/app/components/sidebar"
import toast from "react-hot-toast"


export default function PaymentsPage() {

  const [payments, setPayments] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  const [search, setSearch] = useState("")
  const [methodFilter, setMethodFilter] =
    useState("ALL")

  // =========================================
  // LOAD DATA
  // =========================================

  const loadPayments = async () => {

    setLoading(true)

    let query = supabase
      .from("payments")
      .select(`
        *,
        orders(
          id,
          invoice_no,
          customer_name,
          phone,
          total_amount,
          payment_status,
          laundry_status
        )
      `)
      .order("created_at", {
        ascending: false
      })

    if (methodFilter !== "ALL") {
      query = query.eq("method", methodFilter)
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

      filtered = filtered.filter((p) =>

        p.orders?.customer_name
          ?.toLowerCase()
          .includes(search.toLowerCase()) ||

        p.orders?.phone
          ?.toLowerCase()
          .includes(search.toLowerCase()) ||

        p.orders?.invoice_no
          ?.toLowerCase()
          .includes(search.toLowerCase())

      )

    }

    setPayments(filtered)

    setLoading(false)
  }

  useEffect(() => {
    loadPayments()
  }, [methodFilter])

  // =========================================
  // TOTAL
  // =========================================

  const totalIncome = payments.reduce(
    (sum, p) => sum + Number(p.amount || 0),
    0
  )

  // =========================================
  // METHOD COLOR
  // =========================================

  const getMethodColor = (method: string) => {

    switch (method) {

      case "CASH":
        return "bg-green-100 text-green-700"

      case "QRIS":
        return "bg-blue-100 text-blue-700"

      case "TRANSFER":
        return "bg-yellow-100 text-yellow-700"

      case "E-WALLET":
        return "bg-purple-100 text-purple-700"

      default:
        return "bg-gray-100 text-gray-700"
    }
  }

  return (
    <div className="flex min-h-screen bg-gray-100">

      {/* SIDEBAR */}
      <Sidebar />

      {/* CONTENT */}
      <div className="flex-1 p-6 space-y-6">

        {/* HEADER */}
        <div className="flex justify-between items-center">

          <div>

            <h1 className="text-3xl font-bold">
              Pembayaran
            </h1>

            <p className="text-gray-500 mt-1">
              Riwayat semua pembayaran laundry
            </p>

          </div>

        </div>

        {/* SUMMARY */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

          <div className="bg-white rounded-3xl p-5 shadow">

            <p className="text-gray-500 text-sm">
              Total Transaksi
            </p>

            <h2 className="text-3xl font-bold mt-2">
              {payments.length}
            </h2>

          </div>

          <div className="bg-white rounded-3xl p-5 shadow">

            <p className="text-gray-500 text-sm">
              Total Pemasukan
            </p>

            <h2 className="text-3xl font-bold mt-2 text-green-600">
              Rp {totalIncome.toLocaleString("id-ID")}
            </h2>

          </div>

          <div className="bg-white rounded-3xl p-5 shadow">

            <p className="text-gray-500 text-sm">
              Metode Aktif
            </p>

            <h2 className="text-3xl font-bold mt-2">
              4
            </h2>

          </div>

        </div>

        {/* FILTER */}
        <div className="bg-white p-5 rounded-3xl shadow space-y-4">

          {/* SEARCH */}
          <input
            type="text"
            placeholder="Cari nama / hp / invoice"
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

          {/* FILTER METHOD */}
          <div className="flex gap-2 flex-wrap">

            <button
              onClick={() =>
                setMethodFilter("ALL")
              }
              className={`
                px-4 py-2 rounded-xl text-sm
                ${
                  methodFilter === "ALL"
                    ? "bg-blue-600 text-white"
                    : "bg-gray-100"
                }
              `}
            >
              Semua
            </button>

            {[
              "CASH",
              "QRIS",
              "TRANSFER",
              "E-WALLET"
            ].map((method) => (

              <button
                key={method}
                onClick={() =>
                  setMethodFilter(method)
                }
                className={`
                  px-4 py-2 rounded-xl text-sm
                  ${
                    methodFilter === method
                      ? "bg-blue-600 text-white"
                      : "bg-gray-100"
                  }
                `}
              >
                {method}
              </button>

            ))}

          </div>

        </div>

        {/* TABLE */}
        {loading ? (

          <div className="bg-white rounded-3xl p-20 text-center shadow">
            Loading...
          </div>

        ) : (

          <div className="space-y-4">

            {payments.map((payment) => (

              <div
                key={payment.id}
                className="
                  bg-white
                  rounded-3xl
                  shadow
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

                  <div className="flex items-center gap-2 flex-wrap">

                    <h2 className="font-bold text-lg">
                      {payment.orders?.customer_name}
                    </h2>

                    <span
                      className={`
                        px-3 py-1 rounded-xl text-xs font-semibold
                        ${getMethodColor(payment.method)}
                      `}
                    >
                      {payment.method}
                    </span>

                  </div>

                  <p className="text-gray-500 text-sm">
                    {payment.orders?.phone}
                  </p>

                  <p className="text-gray-400 text-xs">
                    {payment.orders?.invoice_no}
                  </p>

                  <div className="flex gap-4 text-sm pt-1">

                    <p>
                      Status:
                      {" "}
                      <span className="font-semibold">
                        {payment.status}
                      </span>
                    </p>

                    <p>
                      Laundry:
                      {" "}
                      <span className="font-semibold">
                        {payment.orders?.laundry_status}
                      </span>
                    </p>

                  </div>

                  {payment.reference_no && (
                    <p className="text-xs text-gray-500">
                      Ref:
                      {" "}
                      {payment.reference_no}
                    </p>
                  )}

                  {payment.note && (
                    <p className="text-sm text-gray-600 italic">
                      {payment.note}
                    </p>
                  )}

                </div>

                {/* RIGHT */}
                <div className="text-right">

                  <h2 className="text-2xl font-bold text-green-600">
                    Rp {Number(
                      payment.amount
                    ).toLocaleString("id-ID")}
                  </h2>

                  <p className="text-xs text-gray-400 mt-1">
                    {new Date(
                      payment.created_at
                    ).toLocaleString("id-ID")}
                  </p>

                </div>

              </div>

            ))}

          </div>

        )}

      </div>

    </div>
  )
}