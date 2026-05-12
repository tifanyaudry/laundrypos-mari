"use client"

import {
  ArrowDownCircle,
  ArrowUpCircle,
  Wallet
} from "lucide-react"

type Props = {
  income: number
  expense: number
}

export default function ExpenseCashflow({
  income,
  expense
}: Props) {

  const balance = income - expense

  const rupiah = (n: number) =>
    new Intl.NumberFormat("id-ID")
      .format(n)

  return (
    <div className="bg-white rounded-3xl shadow p-6">

      {/* HEADER */}
      <div className="flex items-center justify-between mb-6">

        <div>

          <h2 className="text-2xl font-bold">
            Cashflow Monitoring
          </h2>

          <p className="text-gray-500 mt-1">
            Monitoring arus kas usaha laundry
          </p>

        </div>

        <div className="
          w-14
          h-14
          rounded-2xl
          bg-blue-100
          flex
          items-center
          justify-center
        ">
          <Wallet className="text-blue-600" />
        </div>

      </div>

      {/* CONTENT */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

        {/* INCOME */}
        <div className="
          bg-green-50
          rounded-2xl
          p-5
          border
          border-green-100
        ">

          <div className="flex items-center gap-3">

            <div className="
              w-12
              h-12
              rounded-xl
              bg-green-100
              flex
              items-center
              justify-center
            ">
              <ArrowUpCircle className="text-green-600" />
            </div>

            <div>

              <p className="text-sm text-gray-500">
                Uang Masuk
              </p>

              <h3 className="
                text-2xl
                font-bold
                text-green-600
              ">
                Rp {rupiah(income)}
              </h3>

            </div>

          </div>

        </div>

        {/* EXPENSE */}
        <div className="
          bg-red-50
          rounded-2xl
          p-5
          border
          border-red-100
        ">

          <div className="flex items-center gap-3">

            <div className="
              w-12
              h-12
              rounded-xl
              bg-red-100
              flex
              items-center
              justify-center
            ">
              <ArrowDownCircle className="text-red-600" />
            </div>

            <div>

              <p className="text-sm text-gray-500">
                Uang Keluar
              </p>

              <h3 className="
                text-2xl
                font-bold
                text-red-600
              ">
                Rp {rupiah(expense)}
              </h3>

            </div>

          </div>

        </div>

        {/* BALANCE */}
        <div className={`
          rounded-2xl
          p-5
          border
          ${
            balance >= 0
              ? "bg-blue-50 border-blue-100"
              : "bg-yellow-50 border-yellow-100"
          }
        `}>

          <div className="flex items-center gap-3">

            <div className={`
              w-12
              h-12
              rounded-xl
              flex
              items-center
              justify-center
              ${
                balance >= 0
                  ? "bg-blue-100"
                  : "bg-yellow-100"
              }
            `}>

              <Wallet className={`
                ${
                  balance >= 0
                    ? "text-blue-600"
                    : "text-yellow-600"
                }
              `} />

            </div>

            <div>

              <p className="text-sm text-gray-500">
                Saldo Bersih
              </p>

              <h3 className={`
                text-2xl
                font-bold
                ${
                  balance >= 0
                    ? "text-blue-600"
                    : "text-yellow-600"
                }
              `}>
                Rp {rupiah(balance)}
              </h3>

            </div>

          </div>

        </div>

      </div>

      {/* FOOTER */}
      <div className="
        mt-6
        p-4
        rounded-2xl
        bg-gray-50
        border
        text-sm
        text-gray-600
      ">

        <p>
          Cashflow digunakan untuk monitoring arus kas masuk dan keluar
          pada sistem POS laundry untuk membantu evaluasi keuangan usaha.
        </p>

      </div>

    </div>
  )
}