"use client"

import { useEffect, useMemo, useState } from "react"
import Sidebar from "@/app/components/sidebar"
import { supabase } from "@/lib/supabase"

import {
  TrendingUp,
  TrendingDown,
  Wallet,
  Calendar,
  CreditCard,
  Landmark,
  QrCode,
  Coins,
  Plus,
  Trash2
} from "lucide-react"

export default function RevenueReportPage() {

  const [orders, setOrders] = useState<any[]>([])
  const [payments, setPayments] = useState<any[]>([])
  const [expenses, setExpenses] = useState<any[]>([])

  const [loading, setLoading] = useState(true)

  // =========================================
  // EXPENSE FORM
  // =========================================

  const [title, setTitle] = useState("")
  const [category, setCategory] = useState("Operasional")
  const [amount, setAmount] = useState(0)
  const [paymentMethod, setPaymentMethod] =
    useState("CASH")
  const [note, setNote] = useState("")

  const today = new Date()

  const [startDate, setStartDate] = useState(
    today.toISOString().split("T")[0]
  )

  const [endDate, setEndDate] = useState(
    today.toISOString().split("T")[0]
  )

  // =========================================
  // LOAD DATA
  // =========================================

  const loadData = async () => {

    setLoading(true)

    const { data: orderData } = await supabase
      .from("orders")
      .select("*")
      .order("created_at", {
        ascending: false
      })

    const { data: paymentData } = await supabase
      .from("payments")
      .select("*")
      .order("created_at", {
        ascending: false
      })

    const { data: expenseData } = await supabase
      .from("expenses")
      .select("*")
      .order("created_at", {
        ascending: false
      })

    setOrders(orderData || [])
    setPayments(paymentData || [])
    setExpenses(expenseData || [])

    setLoading(false)
  }

  useEffect(() => {
    loadData()
  }, [])

  // =========================================
  // SAVE EXPENSE
  // =========================================

  const saveExpense = async () => {

    if (!title)
      return alert("Nama pengeluaran wajib diisi")

    if (amount <= 0)
      return alert("Nominal tidak valid")

    await supabase
      .from("expenses")
      .insert({
        title,
        category,
        amount,
        payment_method: paymentMethod,
        note
      })

    setTitle("")
    setCategory("Operasional")
    setAmount(0)
    setPaymentMethod("CASH")
    setNote("")

    loadData()
  }

  // =========================================
  // DELETE EXPENSE
  // =========================================

  const deleteExpense = async (
    id: string
  ) => {

    const ok = confirm(
      "Hapus pengeluaran ini?"
    )

    if (!ok) return

    await supabase
      .from("expenses")
      .delete()
      .eq("id", id)

    loadData()
  }

  // =========================================
  // DATE FILTER
  // =========================================

  const isBetweenDate = (
    date: string
  ) => {

    const d = new Date(date)

    const start = new Date(startDate)
    start.setHours(0, 0, 0, 0)

    const end = new Date(endDate)
    end.setHours(23, 59, 59, 999)

    return d >= start && d <= end
  }

  const filteredOrders = useMemo(() => {
    return orders.filter((o) =>
      isBetweenDate(o.created_at)
    )
  }, [orders, startDate, endDate])

  const filteredPayments = useMemo(() => {
    return payments.filter((p) =>
      isBetweenDate(p.created_at)
    )
  }, [payments, startDate, endDate])

  const filteredExpenses = useMemo(() => {
    return expenses.filter((e) =>
      isBetweenDate(e.created_at)
    )
  }, [expenses, startDate, endDate])

  // =========================================
  // SUMMARY
  // =========================================

  const grossIncome = filteredOrders.reduce(
    (sum, o) =>
      sum + Number(o.total_amount),
    0
  )

  const totalPaid = filteredOrders.reduce(
    (sum, o) =>
      sum + Number(o.paid_amount),
    0
  )

  const totalRemaining = filteredOrders.reduce(
    (sum, o) =>
      sum + Number(o.remaining_amount),
    0
  )

  const totalExpense = filteredExpenses.reduce(
    (sum, e) =>
      sum + Number(e.amount),
    0
  )

  const netIncome =
    totalPaid - totalExpense

  // =========================================
  // PAYMENT METHOD
  // =========================================

  const cashIncome = filteredPayments
    .filter((p) => p.method === "cash")
    .reduce(
      (sum, p) => sum + Number(p.amount),
      0
    )

  const qrisIncome = filteredPayments
    .filter((p) => p.method === "qris")
    .reduce(
      (sum, p) => sum + Number(p.amount),
      0
    )

  const transferIncome = filteredPayments
    .filter((p) => p.method === "transfer")
    .reduce(
      (sum, p) => sum + Number(p.amount),
      0
    )

  const ewalletIncome = filteredPayments
    .filter((p) => p.method === "e-wallet")
    .reduce(
      (sum, p) => sum + Number(p.amount),
      0
    )

  // =========================================
  // MONTHLY SUMMARY
  // =========================================

  const currentYear = new Date().getFullYear()

  const monthlySummary = Array.from(
    { length: 12 },
    (_, i) => {

      const month = i + 1

      const monthOrders = orders.filter((o) => {

        const d = new Date(o.created_at)

        return (
          d.getMonth() + 1 === month &&
          d.getFullYear() === currentYear
        )
      })

      const omzet = monthOrders.reduce(
        (sum, o) =>
          sum + Number(o.total_amount),
        0
      )

      const paid = monthOrders.reduce(
        (sum, o) =>
          sum + Number(o.paid_amount),
        0
      )

      return {
        month,
        omzet,
        paid
      }
    }
  )

  // =========================================
  // FORMAT
  // =========================================

  const rupiah = (n: number) =>
    new Intl.NumberFormat("id-ID")
      .format(n)

  // =========================================
  // QUICK FILTER
  // =========================================

  const setToday = () => {

    const now = new Date()
      .toISOString()
      .split("T")[0]

    setStartDate(now)
    setEndDate(now)
  }

  const set7Days = () => {

    const end = new Date()

    const start = new Date()
    start.setDate(start.getDate() - 6)

    setStartDate(
      start.toISOString().split("T")[0]
    )

    setEndDate(
      end.toISOString().split("T")[0]
    )
  }

  const set1Month = () => {

    const end = new Date()

    const start = new Date()
    start.setMonth(start.getMonth() - 1)

    setStartDate(
      start.toISOString().split("T")[0]
    )

    setEndDate(
      end.toISOString().split("T")[0]
    )
  }

  const set6Month = () => {

    const end = new Date()

    const start = new Date()
    start.setMonth(start.getMonth() - 6)

    setStartDate(
      start.toISOString().split("T")[0]
    )

    setEndDate(
      end.toISOString().split("T")[0]
    )
  }

  return (
    <div className="flex min-h-screen bg-gray-100">

      <Sidebar />

      <div className="flex-1 p-6 space-y-6">

        {/* HEADER */}
        <div>

          <h1 className="text-4xl font-bold">
            Pendapatan Usaha
          </h1>

          <p className="text-gray-500 mt-2">
            Ringkasan pendapatan dan monitoring keuangan laundry.
          </p>

        </div>

        {/* FILTER */}
        <div className="flex gap-3 flex-wrap">

          <button
            onClick={setToday}
            className="bg-white px-5 py-3 rounded-2xl shadow"
          >
            Hari ini
          </button>

          <button
            onClick={set7Days}
            className="bg-white px-5 py-3 rounded-2xl shadow"
          >
            7 hari
          </button>

          <button
            onClick={set1Month}
            className="bg-white px-5 py-3 rounded-2xl shadow"
          >
            1 bulan
          </button>

          <button
            onClick={set6Month}
            className="bg-white px-5 py-3 rounded-2xl shadow"
          >
            6 bulan
          </button>

        </div>

        {/* DATE PICKER */}
        <div className="flex gap-3 flex-wrap items-center">

          <div className="bg-white rounded-2xl px-4 py-3 shadow flex items-center gap-3">

            <Calendar size={18} />

            <input
              type="date"
              value={startDate}
              onChange={(e) =>
                setStartDate(e.target.value)
              }
              className="outline-none"
            />

          </div>

          <span>-</span>

          <div className="bg-white rounded-2xl px-4 py-3 shadow flex items-center gap-3">

            <Calendar size={18} />

            <input
              type="date"
              value={endDate}
              onChange={(e) =>
                setEndDate(e.target.value)
              }
              className="outline-none"
            />

          </div>

        </div>

        {/* FORM INPUT PENGELUARAN */}
        <div className="bg-white rounded-3xl shadow p-6 space-y-4">

          <div className="flex items-center gap-3">

            <Plus className="text-red-500" />

            <h2 className="text-2xl font-bold">
              Tambah Pengeluaran
            </h2>

          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            <input
              type="text"
              value={title}
              onChange={(e) =>
                setTitle(e.target.value)
              }
              placeholder="Nama pengeluaran"
              className="border rounded-2xl p-4"
            />

            <input
              type="number"
              value={amount}
              onChange={(e) =>
                setAmount(Number(e.target.value))
              }
              placeholder="Nominal"
              className="border rounded-2xl p-4"
            />

            <select
              value={category}
              onChange={(e) =>
                setCategory(e.target.value)
              }
              className="border rounded-2xl p-4"
            >
              <option>Operasional</option>
              <option>Listrik</option>
              <option>Air</option>
              <option>Sabun</option>
              <option>Parfum</option>
              <option>Gaji</option>
              <option>Bensin</option>
              <option>Maintenance</option>
              <option>Lainnya</option>
            </select>

            <select
              value={paymentMethod}
              onChange={(e) =>
                setPaymentMethod(e.target.value)
              }
              className="border rounded-2xl p-4"
            >
              <option value="CASH">
                CASH
              </option>

              <option value="QRIS">
                QRIS
              </option>

              <option value="TRANSFER">
                TRANSFER
              </option>

              <option value="E-WALLET">
                E-WALLET
              </option>
            </select>

          </div>

          <textarea
            value={note}
            onChange={(e) =>
              setNote(e.target.value)
            }
            placeholder="Catatan"
            className="border rounded-2xl p-4 w-full"
          />

          <button
            onClick={saveExpense}
            className="
              bg-red-500
              hover:bg-red-600
              text-white
              px-6 py-4
              rounded-2xl
              font-semibold
            "
          >
            Simpan Pengeluaran
          </button>

        </div>

        {loading ? (

          <div className="bg-white rounded-3xl p-20 text-center shadow">
            Loading...
          </div>

        ) : (

          <>
            {/* SUMMARY */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">

              <div className="bg-green-600 text-white rounded-3xl p-6 shadow">

                <div className="flex items-center gap-3">
                  <TrendingUp />

                  <p className="text-lg font-semibold">
                    Pendapatan Kotor
                  </p>
                </div>

                <h2 className="text-4xl font-bold mt-5">
                  Rp {rupiah(grossIncome)}
                </h2>

              </div>

              <div className="bg-blue-600 text-white rounded-3xl p-6 shadow">

                <div className="flex items-center gap-3">
                  <Wallet />

                  <p className="text-lg font-semibold">
                    Pendapatan Bersih
                  </p>
                </div>

                <h2 className="text-4xl font-bold mt-5">
                  Rp {rupiah(netIncome)}
                </h2>

              </div>

              <div className="bg-yellow-500 text-white rounded-3xl p-6 shadow">

                <div className="flex items-center gap-3">
                  <Coins />

                  <p className="text-lg font-semibold">
                    Piutang
                  </p>
                </div>

                <h2 className="text-4xl font-bold mt-5">
                  Rp {rupiah(totalRemaining)}
                </h2>

              </div>

              <div className="bg-red-500 text-white rounded-3xl p-6 shadow">

                <div className="flex items-center gap-3">
                  <TrendingDown />

                  <p className="text-lg font-semibold">
                    Pengeluaran
                  </p>
                </div>

                <h2 className="text-4xl font-bold mt-5">
                  Rp {rupiah(totalExpense)}
                </h2>

              </div>

            </div>

            {/* PAYMENT METHOD */}
            <div className="bg-white rounded-3xl shadow overflow-hidden">

              <div className="bg-green-50 p-6 border-b">

                <h2 className="text-3xl font-bold text-green-700">
                  Pendapatan Berdasarkan Metode Pembayaran
                </h2>

              </div>

              <div className="p-6 space-y-5">

                <div className="flex justify-between items-center">

                  <div className="flex items-center gap-3">
                    <Wallet className="text-green-600" />

                    <p className="text-lg">
                      Pembayaran Tunai
                    </p>
                  </div>

                  <p className="font-bold text-2xl">
                    Rp {rupiah(cashIncome)}
                  </p>

                </div>

                <div className="flex justify-between items-center">

                  <div className="flex items-center gap-3">
                    <QrCode className="text-blue-600" />

                    <p className="text-lg">
                      Pembayaran QRIS
                    </p>
                  </div>

                  <p className="font-bold text-2xl">
                    Rp {rupiah(qrisIncome)}
                  </p>

                </div>

                <div className="flex justify-between items-center">

                  <div className="flex items-center gap-3">
                    <Landmark className="text-purple-600" />

                    <p className="text-lg">
                      Pembayaran Transfer Bank
                    </p>
                  </div>

                  <p className="font-bold text-2xl">
                    Rp {rupiah(transferIncome)}
                  </p>

                </div>

                <div className="flex justify-between items-center">

                  <div className="flex items-center gap-3">
                    <CreditCard className="text-orange-600" />

                    <p className="text-lg">
                      Pembayaran E-Wallet
                    </p>
                  </div>

                  <p className="font-bold text-2xl">
                    Rp {rupiah(ewalletIncome)}
                  </p>

                </div>

              </div>

            </div>

            {/* RIWAYAT PENGELUARAN */}
            <div className="bg-white rounded-3xl shadow p-6">

              <h2 className="text-3xl font-bold mb-6">
                Riwayat Pengeluaran
              </h2>

              <div className="space-y-4">

                {filteredExpenses.map((e) => (

                  <div
                    key={e.id}
                    className="
                      border rounded-2xl p-5
                      flex justify-between items-center
                    "
                  >

                    <div>

                      <p className="font-semibold text-lg">
                        {e.title}
                      </p>

                      <div className="flex gap-2 mt-2 flex-wrap">

                        <span className="
                          bg-red-100
                          text-red-600
                          text-xs
                          px-3 py-1
                          rounded-xl
                        ">
                          {e.category}
                        </span>

                        <span className="
                          bg-blue-100
                          text-blue-600
                          text-xs
                          px-3 py-1
                          rounded-xl
                        ">
                          {e.payment_method}
                        </span>

                      </div>

                      <p className="text-sm text-gray-500 mt-2">
                        {new Date(
                          e.created_at
                        ).toLocaleString("id-ID")}
                      </p>

                    </div>

                    <div className="text-right">

                      <p className="text-2xl font-bold text-red-500">
                        Rp {rupiah(e.amount)}
                      </p>

                      <button
                        onClick={() =>
                          deleteExpense(e.id)
                        }
                        className="
                          mt-3
                          text-red-500
                          hover:text-red-700
                        "
                      >
                        <Trash2 size={18} />
                      </button>

                    </div>

                  </div>

                ))}

              </div>

            </div>

            {/* AKUMULASI */}
            <div className="bg-white rounded-3xl shadow p-6">

              <h2 className="text-3xl font-bold mb-6">
                Akumulasi Pendapatan Tahun {currentYear}
              </h2>

              <div className="overflow-x-auto">

                <table className="w-full">

                  <thead>

                    <tr className="border-b text-left">

                      <th className="py-4">
                        Bulan
                      </th>

                      <th>
                        Pendapatan Kotor
                      </th>

                      <th>
                        Uang Masuk
                      </th>

                    </tr>

                  </thead>

                  <tbody>

                    {monthlySummary.map((m) => (

                      <tr
                        key={m.month}
                        className="border-b hover:bg-gray-50"
                      >

                        <td className="py-4 font-medium">

                          {[
                            "Jan",
                            "Feb",
                            "Mar",
                            "Apr",
                            "Mei",
                            "Jun",
                            "Jul",
                            "Agu",
                            "Sep",
                            "Okt",
                            "Nov",
                            "Des"
                          ][m.month - 1]}

                        </td>

                        <td>
                          Rp {rupiah(m.omzet)}
                        </td>

                        <td>
                          Rp {rupiah(m.paid)}
                        </td>

                      </tr>

                    ))}

                  </tbody>

                </table>

              </div>

            </div>

          </>
        )}

      </div>

    </div>
  )
}