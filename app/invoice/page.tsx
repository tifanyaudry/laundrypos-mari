"use client"

export const dynamic = "force-dynamic"

import {
  Suspense,
  useEffect,
  useState
} from "react"

import { useSearchParams } from "next/navigation"

import { supabase } from "@/lib/supabase"

// =========================
// CONTENT
// =========================

function InvoiceContent() {

  const params = useSearchParams()

  const id = params.get("id")

  const [loading, setLoading] = useState(true)

  const [order, setOrder] = useState<any>(null)

  const [items, setItems] = useState<any[]>([])

  const [payments, setPayments] = useState<any[]>([])

  // =========================
  // FETCH DATA
  // =========================

  const fetchData = async () => {

    if (!id) return

    setLoading(true)

    // ORDER
    const { data: orderData } = await supabase
      .from("orders")
      .select("*")
      .eq("id", id)
      .single()

    // ITEMS
    const { data: itemsData } = await supabase
      .from("order_items")
      .select("*")
      .eq("order_id", id)

    // PAYMENTS
    const { data: paymentData } = await supabase
      .from("payments")
      .select("*")
      .eq("order_id", id)
      .order("created_at", {
        ascending: true,
      })

    setOrder(orderData)

    setItems(itemsData || [])

    setPayments(paymentData || [])

    setLoading(false)
  }

  useEffect(() => {
    fetchData()
  }, [id])

  // =========================
  // AUTO PRINT
  // =========================

  useEffect(() => {

    if (order) {

      setTimeout(() => {
        window.print()
      }, 700)

    }

  }, [order])

  // =========================
  // FORMAT
  // =========================

  const rupiah = (value: number) => {

    return new Intl.NumberFormat("id-ID")
      .format(value)

  }

  // =========================
  // LOADING
  // =========================

  if (loading) {

    return (
      <div className="p-5">
        Loading...
      </div>
    )

  }

  if (!order) {

    return (
      <div className="p-5">
        Invoice tidak ditemukan
      </div>
    )

  }

  // =========================
  // CALCULATION
  // =========================

  const total =
    Number(order.total_amount || 0)

  const paid =
    Number(order.paid_amount || 0)

  const remaining =
    Number(order.remaining_amount || 0)

  const change =
    Number(order.change_amount || 0)

  // =========================
  // WHATSAPP
  // =========================

  const sendWhatsApp = () => {

    const phone =
      order.phone
        ?.replace(/^0/, "62")
        ?.replace(/\s/g, "")

    if (!phone) {

      alert("Nomor customer tidak ada")

      return
    }

    const text = `
🧺 *MariLAUND*

Invoice:
${order.invoice_no || order.id.slice(0, 8)}

Customer:
${order.customer_name}

Status:
${order.laundry_status}

Total:
Rp ${rupiah(total)}

Dibayar:
Rp ${rupiah(paid)}

Sisa:
Rp ${rupiah(remaining)}

Terima kasih 🙏
`.trim()

    window.open(
      `https://wa.me/${phone}?text=${encodeURIComponent(text)}`,
      "_blank"
    )

  }

  return (

    <div className="flex justify-center bg-white min-h-screen">

      <div
        className="
          w-[320px]
          p-4
          text-sm
          font-mono
          text-black
        "
      >

        {/* HEADER */}
        <div className="text-center">

          <h1 className="text-lg font-bold">
            MariLAUND
          </h1>

          <p className="text-xs mt-1">
            Jl. Menteng Raya No.363
          </p>

          <p className="text-xs">
            085275387777
          </p>

        </div>

        <hr className="border-dashed my-3" />

        {/* INFO */}
        <div className="text-xs space-y-1">

          <div className="flex justify-between">

            <span>Invoice</span>

            <span>
              {order.invoice_no ||
                order.id.slice(0, 8)}
            </span>

          </div>

          <div className="flex justify-between">

            <span>Tanggal</span>

            <span>
              {new Date(
                order.created_at
              ).toLocaleString("id-ID")}
            </span>

          </div>

          <div className="flex justify-between">

            <span>Status</span>

            <span>
              {order.laundry_status}
            </span>

          </div>

          {order.estimated_finish && (

            <div className="flex justify-between">

              <span>Estimasi</span>

              <span>
                {new Date(
                  order.estimated_finish
                ).toLocaleDateString("id-ID")}
              </span>

            </div>

          )}

        </div>

        <hr className="border-dashed my-3" />

        {/* CUSTOMER */}
        <div className="text-xs space-y-1">

          <p className="font-bold">
            CUSTOMER
          </p>

          <p>{order.customer_name}</p>

          {order.phone && (
            <p>{order.phone}</p>
          )}

          {order.address && (
            <p>{order.address}</p>
          )}

        </div>

        <hr className="border-dashed my-3" />

        {/* ITEMS */}
        <div className="space-y-3">

          {items.map((item) => (

            <div key={item.id}>

              <div className="flex justify-between gap-2">

                <div>

                  <p className="font-semibold">
                    {item.service_name}
                  </p>

                  <p className="text-xs">
                    {item.qty} {item.unit}
                  </p>

                  <p className="text-xs text-gray-500">
                    {item.duration}{" "}
                    {item.duration_type}
                  </p>

                </div>

                <div className="text-right">

                  <p>
                    Rp {rupiah(item.subtotal)}
                  </p>

                  <p className="text-xs">
                    @{rupiah(item.price)}
                  </p>

                </div>

              </div>

            </div>

          ))}

        </div>

        <hr className="border-dashed my-3" />

        {/* TOTAL */}
        <div className="space-y-1 text-xs">

          <div className="flex justify-between">

            <span>Total</span>

            <span>
              Rp {rupiah(total)}
            </span>

          </div>

          <div className="flex justify-between">

            <span>Dibayar</span>

            <span>
              Rp {rupiah(paid)}
            </span>

          </div>

          <div className="flex justify-between">

            <span>Sisa</span>

            <span>
              Rp {rupiah(remaining)}
            </span>

          </div>

          <div className="flex justify-between">

            <span>Kembalian</span>

            <span>
              Rp {rupiah(change)}
            </span>

          </div>

          <div
            className={`
              flex
              justify-between
              font-bold
              ${
                order.payment_status === "LUNAS"
                  ? "text-green-600"
                  : order.payment_status === "DP"
                  ? "text-yellow-600"
                  : "text-red-500"
              }
            `}
          >

            <span>Status</span>

            <span>
              {order.payment_status}
            </span>

          </div>

        </div>

        <hr className="border-dashed my-3" />

        {/* PAYMENT */}
        <div className="text-xs space-y-2">

          <p className="font-bold">
            PEMBAYARAN
          </p>

          {payments.map((p, i) => (

            <div
              key={i}
              className="space-y-1"
            >

              <div className="flex justify-between">

                <span>
                  {p.method?.toUpperCase()}
                </span>

                <span>
                  Rp {rupiah(p.amount)}
                </span>

              </div>

              {p.reference_no && (

                <p className="text-[10px]">
                  Ref: {p.reference_no}
                </p>

              )}

            </div>

          ))}

        </div>

        {/* NOTE */}
        {order.note && (

          <>

            <hr className="border-dashed my-3" />

            <div className="text-xs">

              <p className="font-bold mb-1">
                CATATAN
              </p>

              <p>{order.note}</p>

            </div>

          </>

        )}

        <hr className="border-dashed my-3" />

        {/* ACTION */}
        <div className="mt-5 space-y-2 print:hidden">

          {/* PRINT */}
          <button
            onClick={() => window.print()}
            className="
              w-full
              bg-blue-600
              text-white
              py-3
              rounded-xl
              font-semibold
            "
          >
            🖨️ Print Struk
          </button>

          {/* WHATSAPP */}
          <button
            onClick={sendWhatsApp}
            className="
              w-full
              bg-green-600
              text-white
              py-3
              rounded-xl
              font-semibold
            "
          >
            📲 Kirim WhatsApp
          </button>

          {/* BACK */}
          <button
            onClick={() => {
              window.location.href = "/order"
            }}
            className="
              w-full
              bg-gray-200
              hover:bg-gray-300
              text-gray-800
              py-3
              rounded-xl
              font-semibold
            "
          >
            ← Kembali ke Transaksi
          </button>

        </div>

        {/* FOOTER */}
        <div className="text-center text-xs space-y-1 mt-5">

          <p>
            Terima kasih 🙏
          </p>

          <p>
            Cucian selesai akan diinfokan
          </p>

          <p className="text-[10px] text-gray-500">

            Simpan struk ini sebagai bukti
            pengambilan

          </p>

        </div>

      </div>

    </div>

  )

}

// =========================
// PAGE
// =========================

export default function InvoicePage() {

  return (

    <Suspense
      fallback={
        <div className="p-5">
          Loading...
        </div>
      }
    >

      <InvoiceContent />

    </Suspense>

  )

}