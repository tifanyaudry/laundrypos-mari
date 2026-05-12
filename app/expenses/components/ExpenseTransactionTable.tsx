"use client"

import {
  Trash2,
  Pencil,
  Wallet,
  Landmark,
  QrCode,
  CreditCard
} from "lucide-react"

type Expense = {
  id: string

  title: string

  category: string

  amount: number

  qty: number

  unit: string

  payment_method: string

  status: string

  supplier?: string

  note?: string

  expense_date: string
}

type Props = {
  expenses: Expense[]

  onDelete: (id: string) => void

  onEdit?: (expense: Expense) => void
}

export default function ExpenseTransactionTable({
  expenses,
  onDelete,
  onEdit
}: Props) {

  // =========================================
  // FORMAT RUPIAH
  // =========================================

  const rupiah = (n: number) =>
    new Intl.NumberFormat("id-ID")
      .format(n)

  // =========================================
  // PAYMENT ICON
  // =========================================

  const paymentIcon = (
    method: string
  ) => {

    switch (method) {

      case "CASH":
        return (
          <Wallet
            size={18}
            className="text-green-600"
          />
        )

      case "QRIS":
        return (
          <QrCode
            size={18}
            className="text-blue-600"
          />
        )

      case "TRANSFER":
        return (
          <Landmark
            size={18}
            className="text-purple-600"
          />
        )

      case "E-WALLET":
        return (
          <CreditCard
            size={18}
            className="text-orange-600"
          />
        )

      default:
        return (
          <Wallet
            size={18}
          />
        )
    }
  }

  // =========================================
  // STATUS COLOR
  // =========================================

  const statusColor = (
    status: string
  ) => {

    switch (status) {

      case "PAID":
        return "bg-green-100 text-green-700"

      case "PENDING":
        return "bg-yellow-100 text-yellow-700"

      case "CANCEL":
        return "bg-red-100 text-red-700"

      default:
        return "bg-gray-100 text-gray-700"
    }
  }

  return (
    <div className="bg-white rounded-3xl shadow p-6">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">

        <div>

          <h2 className="text-2xl font-bold">
            Riwayat Pengeluaran
          </h2>

          <p className="text-gray-500 text-sm mt-1">
            Monitoring transaksi pengeluaran laundry
          </p>

        </div>

      </div>

      {/* EMPTY */}
      {expenses.length === 0 ? (

        <div className="text-center py-20 text-gray-400">

          <p className="text-lg">
            Belum ada data pengeluaran
          </p>

        </div>

      ) : (

        <div className="overflow-x-auto">

          <table className="w-full">

            {/* HEAD */}
            <thead>

              <tr className="border-b text-left">

                <th className="py-4">
                  Pengeluaran
                </th>

                <th>
                  Kategori
                </th>

                <th>
                  Qty
                </th>

                <th>
                  Pembayaran
                </th>

                <th>
                  Status
                </th>

                <th>
                  Tanggal
                </th>

                <th className="text-right">
                  Nominal
                </th>

                <th className="text-center">
                  Aksi
                </th>

              </tr>

            </thead>

            {/* BODY */}
            <tbody>

              {expenses.map((expense) => (

                <tr
                  key={expense.id}
                  className="
                    border-b
                    hover:bg-gray-50
                    transition
                  "
                >

                  {/* TITLE */}
                  <td className="py-5">

                    <div>

                      <p className="font-semibold">
                        {expense.title}
                      </p>

                      {expense.note && (

                        <p className="text-sm text-gray-400 mt-1">
                          {expense.note}
                        </p>

                      )}

                    </div>

                  </td>

                  {/* CATEGORY */}
                  <td>

                    <span
                      className="
                        bg-blue-100
                        text-blue-700
                        px-3 py-1
                        rounded-xl
                        text-xs
                        font-medium
                      "
                    >
                      {expense.category}
                    </span>

                  </td>

                  {/* QTY */}
                  <td>

                    <p>
                      {expense.qty} {expense.unit}
                    </p>

                  </td>

                  {/* PAYMENT */}
                  <td>

                    <div className="flex items-center gap-2">

                      {paymentIcon(
                        expense.payment_method
                      )}

                      <span>
                        {expense.payment_method}
                      </span>

                    </div>

                  </td>

                  {/* STATUS */}
                  <td>

                    <span
                      className={`
                        px-3 py-1
                        rounded-xl
                        text-xs
                        font-medium
                        ${statusColor(
                          expense.status
                        )}
                      `}
                    >
                      {expense.status}
                    </span>

                  </td>

                  {/* DATE */}
                  <td>

                    {new Date(
                      expense.expense_date
                    ).toLocaleDateString(
                      "id-ID",
                      {
                        day: "2-digit",
                        month: "short",
                        year: "numeric"
                      }
                    )}

                  </td>

                  {/* AMOUNT */}
                  <td className="text-right">

                    <p className="font-bold text-red-500">

                      Rp {rupiah(
                        expense.amount
                      )}

                    </p>

                  </td>

                  {/* ACTION */}
                  <td>

                    <div className="flex items-center justify-center gap-2">

                      {/* EDIT */}
                      {onEdit && (

                        <button
                          onClick={() =>
                            onEdit(expense)
                          }
                          className="
                            p-2
                            rounded-xl
                            hover:bg-blue-100
                            text-blue-600
                          "
                        >

                          <Pencil size={18} />

                        </button>

                      )}

                      {/* DELETE */}
                      <button
                        onClick={() =>
                          onDelete(expense.id)
                        }
                        className="
                          p-2
                          rounded-xl
                          hover:bg-red-100
                          text-red-600
                        "
                      >

                        <Trash2 size={18} />

                      </button>

                    </div>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      )}

    </div>
  )
}