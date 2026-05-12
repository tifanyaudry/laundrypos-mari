"use client"

import {
  Wallet,
  QrCode,
  Landmark,
  CreditCard
} from "lucide-react"

type Expense = {
  payment_method: string
  amount: number
}

type Props = {
  expenses: Expense[]
}

export default function ExpenseMethodSummary({
  expenses
}: Props) {

  // =========================================
  // TOTAL PER METHOD
  // =========================================

  const cashTotal = expenses
    .filter(
      (e) =>
        e.payment_method === "CASH"
    )
    .reduce(
      (sum, e) =>
        sum + Number(e.amount),
      0
    )

  const qrisTotal = expenses
    .filter(
      (e) =>
        e.payment_method === "QRIS"
    )
    .reduce(
      (sum, e) =>
        sum + Number(e.amount),
      0
    )

  const transferTotal = expenses
    .filter(
      (e) =>
        e.payment_method === "TRANSFER"
    )
    .reduce(
      (sum, e) =>
        sum + Number(e.amount),
      0
    )

  const ewalletTotal = expenses
    .filter(
      (e) =>
        e.payment_method === "E-WALLET"
    )
    .reduce(
      (sum, e) =>
        sum + Number(e.amount),
      0
    )

  // =========================================
  // FORMAT
  // =========================================

  const rupiah = (
    value: number
  ) => {

    return new Intl.NumberFormat(
      "id-ID"
    ).format(value)
  }

  return (
    <div className="bg-white rounded-3xl shadow overflow-hidden">

      {/* HEADER */}
      <div className="bg-red-50 border-b p-6">

        <h2 className="text-2xl font-bold text-red-600">
          Pengeluaran Berdasarkan Metode
        </h2>

        <p className="text-gray-500 mt-1">
          Monitoring pengeluaran berdasarkan metode pembayaran
        </p>

      </div>

      {/* CONTENT */}
      <div className="p-6 space-y-5">

        {/* CASH */}
        <div className="flex justify-between items-center">

          <div className="flex items-center gap-3">

            <div className="
              w-12
              h-12
              rounded-2xl
              bg-green-100
              flex
              items-center
              justify-center
            ">
              <Wallet
                className="text-green-600"
              />
            </div>

            <div>

              <p className="font-semibold">
                Cash
              </p>

              <p className="text-sm text-gray-500">
                Pengeluaran tunai
              </p>

            </div>

          </div>

          <h3 className="text-2xl font-bold">
            Rp {rupiah(cashTotal)}
          </h3>

        </div>

        {/* QRIS */}
        <div className="flex justify-between items-center">

          <div className="flex items-center gap-3">

            <div className="
              w-12
              h-12
              rounded-2xl
              bg-blue-100
              flex
              items-center
              justify-center
            ">
              <QrCode
                className="text-blue-600"
              />
            </div>

            <div>

              <p className="font-semibold">
                QRIS
              </p>

              <p className="text-sm text-gray-500">
                Pengeluaran QRIS
              </p>

            </div>

          </div>

          <h3 className="text-2xl font-bold">
            Rp {rupiah(qrisTotal)}
          </h3>

        </div>

        {/* TRANSFER */}
        <div className="flex justify-between items-center">

          <div className="flex items-center gap-3">

            <div className="
              w-12
              h-12
              rounded-2xl
              bg-purple-100
              flex
              items-center
              justify-center
            ">
              <Landmark
                className="text-purple-600"
              />
            </div>

            <div>

              <p className="font-semibold">
                Transfer
              </p>

              <p className="text-sm text-gray-500">
                Transfer bank
              </p>

            </div>

          </div>

          <h3 className="text-2xl font-bold">
            Rp {rupiah(transferTotal)}
          </h3>

        </div>

        {/* EWALLET */}
        <div className="flex justify-between items-center">

          <div className="flex items-center gap-3">

            <div className="
              w-12
              h-12
              rounded-2xl
              bg-orange-100
              flex
              items-center
              justify-center
            ">
              <CreditCard
                className="text-orange-600"
              />
            </div>

            <div>

              <p className="font-semibold">
                E-Wallet
              </p>

              <p className="text-sm text-gray-500">
                Dompet digital
              </p>

            </div>

          </div>

          <h3 className="text-2xl font-bold">
            Rp {rupiah(ewalletTotal)}
          </h3>

        </div>

      </div>

    </div>
  )
}