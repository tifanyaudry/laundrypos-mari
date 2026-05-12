"use client"

import {
  Trash2,
  Pencil,
  Calendar,
  Wallet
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

  created_at: string
}

type Props = {
  expenses: Expense[]

  loading: boolean

  onDelete: (id: string) => void

  onEdit: (expense: Expense) => void
}

export default function ExpenseList({
  expenses,
  loading,
  onDelete,
  onEdit
}: Props) {

  const rupiah = (n: number) =>
    new Intl.NumberFormat("id-ID")
      .format(n)

  // =========================================
  // EMPTY
  // =========================================

  if (loading) {
    return (
      <div className="bg-white rounded-3xl p-20 shadow text-center">
        Loading...
      </div>
    )
  }

  if (expenses.length === 0) {
    return (
      <div className="bg-white rounded-3xl p-20 shadow text-center text-gray-500">
        Belum ada pengeluaran
      </div>
    )
  }

  return (
    <div className="bg-white rounded-3xl shadow overflow-hidden">

      {/* HEADER */}
      <div className="p-6 border-b">

        <div className="flex items-center justify-between">

          <div>

            <h2 className="text-2xl font-bold">
              Riwayat Pengeluaran
            </h2>

            <p className="text-gray-500 mt-1">
              Seluruh transaksi pengeluaran laundry
            </p>

          </div>

          <div className="bg-red-50 text-red-600 px-4 py-2 rounded-2xl font-semibold">

            {expenses.length} Transaksi

          </div>

        </div>

      </div>

      {/* TABLE */}
      <div className="overflow-x-auto">

        <table className="w-full">

          <thead className="bg-gray-50">

            <tr className="text-left">

              <th className="p-4 font-semibold">
                Tanggal
              </th>

              <th className="p-4 font-semibold">
                Pengeluaran
              </th>

              <th className="p-4 font-semibold">
                Kategori
              </th>

              <th className="p-4 font-semibold">
                Qty
              </th>

              <th className="p-4 font-semibold">
                Metode
              </th>

              <th className="p-4 font-semibold">
                Status
              </th>

              <th className="p-4 font-semibold text-right">
                Nominal
              </th>

              <th className="p-4 font-semibold text-center">
                Aksi
              </th>

            </tr>

          </thead>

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

                {/* DATE */}
                <td className="p-4">

                  <div className="flex items-center gap-2 text-gray-600">

                    <Calendar size={16} />

                    <span>
                      {new Date(
                        expense.expense_date
                      ).toLocaleDateString("id-ID")}
                    </span>

                  </div>

                </td>

                {/* TITLE */}
                <td className="p-4">

                  <div>

                    <p className="font-semibold">
                      {expense.title}
                    </p>

                    {expense.note && (

                      <p className="text-sm text-gray-500 mt-1">
                        {expense.note}
                      </p>

                    )}

                  </div>

                </td>

                {/* CATEGORY */}
                <td className="p-4">

                  <span
                    className="
                      bg-blue-100
                      text-blue-700
                      px-3
                      py-1
                      rounded-xl
                      text-sm
                      font-medium
                    "
                  >
                    {expense.category}
                  </span>

                </td>

                {/* QTY */}
                <td className="p-4">

                  <p className="font-medium">
                    {expense.qty} {expense.unit}
                  </p>

                </td>

                {/* PAYMENT */}
                <td className="p-4">

                  <div className="flex items-center gap-2">

                    <Wallet
                      size={16}
                      className="text-green-600"
                    />

                    <span className="uppercase font-medium">
                      {expense.payment_method}
                    </span>

                  </div>

                </td>

                {/* STATUS */}
                <td className="p-4">

                  <span
                    className={`
                      px-3
                      py-1
                      rounded-xl
                      text-xs
                      text-white
                      font-semibold

                      ${
                        expense.status === "PAID"
                          ? "bg-green-500"
                          : expense.status === "PENDING"
                          ? "bg-yellow-500"
                          : "bg-red-500"
                      }
                    `}
                  >
                    {expense.status}
                  </span>

                </td>

                {/* AMOUNT */}
                <td className="p-4 text-right">

                  <p className="font-bold text-red-500 text-lg">
                    Rp {rupiah(expense.amount)}
                  </p>

                </td>

                {/* ACTION */}
                <td className="p-4">

                  <div className="flex justify-center gap-3">

                    {/* EDIT */}
                    <button
                      onClick={() =>
                        onEdit(expense)
                      }
                      className="
                        bg-yellow-100
                        hover:bg-yellow-200
                        text-yellow-700
                        p-2
                        rounded-xl
                        transition
                      "
                    >
                      <Pencil size={18} />
                    </button>

                    {/* DELETE */}
                    <button
                      onClick={() =>
                        onDelete(expense.id)
                      }
                      className="
                        bg-red-100
                        hover:bg-red-200
                        text-red-600
                        p-2
                        rounded-xl
                        transition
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

    </div>
  )
}