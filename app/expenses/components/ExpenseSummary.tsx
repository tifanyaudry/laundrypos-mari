"use client"

import {
  TrendingDown,
  Wallet,
  TrendingUp,
  Coins
} from "lucide-react"

type Props = {
  totalExpense: number
  totalIncome: number
  totalProfit: number
  totalTransaction: number
}

export default function ExpenseSummary({
  totalExpense,
  totalIncome,
  totalProfit,
  totalTransaction
}: Props) {

  const rupiah = (n: number) =>
    new Intl.NumberFormat("id-ID")
      .format(n)

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">

      {/* PENGELUARAN */}
      <div className="bg-red-500 text-white rounded-3xl p-6 shadow">

        <div className="flex items-center gap-3">

          <div className="bg-white/20 p-3 rounded-2xl">
            <TrendingDown size={24} />
          </div>

          <div>

            <p className="text-sm opacity-80">
              Total Pengeluaran
            </p>

            <h2 className="text-3xl font-bold mt-1">
              Rp {rupiah(totalExpense)}
            </h2>

          </div>

        </div>

      </div>

      {/* PEMASUKAN */}
      <div className="bg-green-600 text-white rounded-3xl p-6 shadow">

        <div className="flex items-center gap-3">

          <div className="bg-white/20 p-3 rounded-2xl">
            <Wallet size={24} />
          </div>

          <div>

            <p className="text-sm opacity-80">
              Total Pemasukan
            </p>

            <h2 className="text-3xl font-bold mt-1">
              Rp {rupiah(totalIncome)}
            </h2>

          </div>

        </div>

      </div>

      {/* PROFIT */}
      <div className="bg-blue-600 text-white rounded-3xl p-6 shadow">

        <div className="flex items-center gap-3">

          <div className="bg-white/20 p-3 rounded-2xl">
            <TrendingUp size={24} />
          </div>

          <div>

            <p className="text-sm opacity-80">
              Profit Bersih
            </p>

            <h2 className="text-3xl font-bold mt-1">
              Rp {rupiah(totalProfit)}
            </h2>

          </div>

        </div>

      </div>

      {/* TRANSAKSI */}
      <div className="bg-yellow-500 text-white rounded-3xl p-6 shadow">

        <div className="flex items-center gap-3">

          <div className="bg-white/20 p-3 rounded-2xl">
            <Coins size={24} />
          </div>

          <div>

            <p className="text-sm opacity-80">
              Total Transaksi
            </p>

            <h2 className="text-3xl font-bold mt-1">
              {totalTransaction}
            </h2>

          </div>

        </div>

      </div>

    </div>
  )
}