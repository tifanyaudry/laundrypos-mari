"use client"

import {
  TrendingUp,
  TrendingDown,
  Wallet,
  AlertTriangle,
  CircleDollarSign
} from "lucide-react"

type Props = {
  grossIncome: number
  netIncome: number
  totalExpense: number
  totalRemaining: number
}

export default function ExpenseAnalytics({
  grossIncome,
  netIncome,
  totalExpense,
  totalRemaining
}: Props) {

  // =========================================
  // ANALYSIS
  // =========================================

  const expensePercent =
    grossIncome > 0
      ? (totalExpense / grossIncome) * 100
      : 0

  const profitPercent =
    grossIncome > 0
      ? (netIncome / grossIncome) * 100
      : 0

  const financialStatus =
    netIncome > 0
      ? "Sehat"
      : "Tidak Sehat"

  const rupiah = (n: number) =>
    new Intl.NumberFormat("id-ID")
      .format(n)

  return (
    <div className="bg-white rounded-3xl shadow p-6 space-y-6">

      {/* HEADER */}
      <div>

        <h2 className="text-3xl font-bold">
          Analisis Keuangan
        </h2>

        <p className="text-gray-500 mt-1">
          Monitoring performa bisnis laundry
        </p>

      </div>

      {/* GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">

        {/* GROSS */}
        <div className="border rounded-2xl p-5 bg-green-50">

          <div className="flex items-center gap-3">

            <TrendingUp
              className="text-green-600"
            />

            <p className="font-semibold">
              Pendapatan Kotor
            </p>

          </div>

          <h3 className="text-3xl font-bold mt-4 text-green-700">

            Rp {rupiah(grossIncome)}

          </h3>

        </div>

        {/* NET */}
        <div className="border rounded-2xl p-5 bg-blue-50">

          <div className="flex items-center gap-3">

            <Wallet
              className="text-blue-600"
            />

            <p className="font-semibold">
              Pendapatan Bersih
            </p>

          </div>

          <h3 className="text-3xl font-bold mt-4 text-blue-700">

            Rp {rupiah(netIncome)}

          </h3>

        </div>

        {/* EXPENSE */}
        <div className="border rounded-2xl p-5 bg-red-50">

          <div className="flex items-center gap-3">

            <TrendingDown
              className="text-red-600"
            />

            <p className="font-semibold">
              Pengeluaran
            </p>

          </div>

          <h3 className="text-3xl font-bold mt-4 text-red-700">

            Rp {rupiah(totalExpense)}

          </h3>

        </div>

        {/* PIUTANG */}
        <div className="border rounded-2xl p-5 bg-yellow-50">

          <div className="flex items-center gap-3">

            <CircleDollarSign
              className="text-yellow-600"
            />

            <p className="font-semibold">
              Piutang
            </p>

          </div>

          <h3 className="text-3xl font-bold mt-4 text-yellow-700">

            Rp {rupiah(totalRemaining)}

          </h3>

        </div>

      </div>

      {/* INSIGHT */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

        {/* STATUS */}
        <div className="border rounded-2xl p-5">

          <div className="flex items-center gap-3">

            <AlertTriangle
              className={
                financialStatus === "Sehat"
                  ? "text-green-600"
                  : "text-red-600"
              }
            />

            <h3 className="text-xl font-bold">
              Status Finansial
            </h3>

          </div>

          <div className="mt-4 space-y-3">

            <div className="flex justify-between">

              <span>
                Kondisi Bisnis
              </span>

              <span
                className={
                  financialStatus === "Sehat"
                    ? "text-green-600 font-bold"
                    : "text-red-600 font-bold"
                }
              >
                {financialStatus}
              </span>

            </div>

            <div className="flex justify-between">

              <span>
                Margin Profit
              </span>

              <span className="font-bold">

                {profitPercent.toFixed(1)}%

              </span>

            </div>

            <div className="flex justify-between">

              <span>
                Rasio Pengeluaran
              </span>

              <span className="font-bold">

                {expensePercent.toFixed(1)}%

              </span>

            </div>

          </div>

        </div>

        {/* RECOMMENDATION */}
        <div className="border rounded-2xl p-5">

          <h3 className="text-xl font-bold">
            Insight Sistem
          </h3>

          <div className="mt-4 space-y-3 text-sm">

            {profitPercent >= 50 ? (

              <div className="bg-green-50 text-green-700 p-3 rounded-xl">

                Profit bisnis sangat baik.
                Sistem pembayaran berjalan optimal.

              </div>

            ) : profitPercent >= 20 ? (

              <div className="bg-yellow-50 text-yellow-700 p-3 rounded-xl">

                Profit cukup stabil.
                Perlu monitoring pengeluaran operasional.

              </div>

            ) : (

              <div className="bg-red-50 text-red-700 p-3 rounded-xl">

                Profit rendah.
                Pengeluaran terlalu besar dibanding pemasukan.

              </div>

            )}

            {totalRemaining > 0 && (

              <div className="bg-blue-50 text-blue-700 p-3 rounded-xl">

                Terdapat piutang pelanggan.
                Sistem DP aktif digunakan.

              </div>

            )}

            {expensePercent > 70 && (

              <div className="bg-red-50 text-red-700 p-3 rounded-xl">

                Rasio pengeluaran terlalu tinggi.
                Perlu evaluasi operasional laundry.

              </div>

            )}

          </div>

        </div>

      </div>

    </div>
  )
}