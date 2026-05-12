"use client"

import { useState } from "react"
import { supabase } from "@/lib/supabase"
import toast from "react-hot-toast"

type Props = {
  onSuccess?: () => void
}

export default function ExpenseForm({
  onSuccess
}: Props) {

  const [loading, setLoading] = useState(false)

  const [title, setTitle] = useState("")
  const [category, setCategory] = useState("Operasional")

  const [amount, setAmount] = useState(0)

  const [qty, setQty] = useState(1)

  const [unit, setUnit] = useState("pcs")

  const [paymentMethod, setPaymentMethod] =
    useState("CASH")

  const [supplier, setSupplier] = useState("")

  const [referenceNo, setReferenceNo] =
    useState("")

  const [expenseDate, setExpenseDate] =
    useState(
      new Date()
        .toISOString()
        .split("T")[0]
    )

  const [note, setNote] = useState("")

  // =========================================
  // SAVE
  // =========================================

  const handleSave = async () => {

    try {

      if (!title)
        return toast.error(
          "Nama pengeluaran wajib diisi"
        )

      if (amount <= 0)
        return toast.error(
          "Nominal tidak valid"
        )

      setLoading(true)

      const total =
        Number(amount) * Number(qty)

      const { error } = await supabase
        .from("expenses")
        .insert({

          title,

          category,

          amount: total,

          qty,

          unit,

          payment_method: paymentMethod,

          supplier,

          reference_no: referenceNo,

          expense_date: expenseDate,

          note,

          status: "PAID"

        })

      if (error)
        throw error

      toast.success(
        "Pengeluaran berhasil ditambahkan"
      )

      // RESET
      setTitle("")
      setCategory("Operasional")

      setAmount(0)

      setQty(1)

      setUnit("pcs")

      setPaymentMethod("CASH")

      setSupplier("")

      setReferenceNo("")

      setNote("")

      if (onSuccess)
        onSuccess()

    } catch (err: any) {

      toast.error(err.message)

    } finally {

      setLoading(false)

    }
  }

  return (
    <div className="bg-white rounded-3xl shadow p-6 space-y-5">

      {/* HEADER */}
      <div>

        <h2 className="text-2xl font-bold">
          Tambah Pengeluaran
        </h2>

        <p className="text-gray-500 mt-1">
          Input biaya operasional laundry
        </p>

      </div>

      {/* TITLE */}
      <div className="space-y-2">

        <label className="text-sm font-medium">
          Nama Pengeluaran
        </label>

        <input
          type="text"
          value={title}
          onChange={(e) =>
            setTitle(e.target.value)
          }
          placeholder="Contoh: Beli Sabun"
          className="
            w-full
            border
            rounded-2xl
            p-4
            outline-none
            focus:ring-2
            focus:ring-blue-500
          "
        />

      </div>

      {/* CATEGORY */}
      <div className="space-y-2">

        <label className="text-sm font-medium">
          Kategori
        </label>

        <select
          value={category}
          onChange={(e) =>
            setCategory(e.target.value)
          }
          className="
            w-full
            border
            rounded-2xl
            p-4
            outline-none
          "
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

      </div>

      {/* GRID */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

        {/* AMOUNT */}
        <div className="space-y-2">

          <label className="text-sm font-medium">
            Harga
          </label>

          <input
            type="number"
            value={amount}
            onChange={(e) =>
              setAmount(Number(e.target.value))
            }
            placeholder="0"
            className="
              w-full
              border
              rounded-2xl
              p-4
              outline-none
            "
          />

        </div>

        {/* QTY */}
        <div className="space-y-2">

          <label className="text-sm font-medium">
            Qty
          </label>

          <input
            type="number"
            value={qty}
            onChange={(e) =>
              setQty(Number(e.target.value))
            }
            className="
              w-full
              border
              rounded-2xl
              p-4
              outline-none
            "
          />

        </div>

        {/* UNIT */}
        <div className="space-y-2">

          <label className="text-sm font-medium">
            Unit
          </label>

          <input
            type="text"
            value={unit}
            onChange={(e) =>
              setUnit(e.target.value)
            }
            placeholder="pcs"
            className="
              w-full
              border
              rounded-2xl
              p-4
              outline-none
            "
          />

        </div>

      </div>

      {/* PAYMENT METHOD */}
      <div className="space-y-2">

        <label className="text-sm font-medium">
          Metode Pembayaran
        </label>

        <select
          value={paymentMethod}
          onChange={(e) =>
            setPaymentMethod(e.target.value)
          }
          className="
            w-full
            border
            rounded-2xl
            p-4
            outline-none
          "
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

      {/* SUPPLIER */}
      <div className="space-y-2">

        <label className="text-sm font-medium">
          Supplier
        </label>

        <input
          type="text"
          value={supplier}
          onChange={(e) =>
            setSupplier(e.target.value)
          }
          placeholder="Nama toko / supplier"
          className="
            w-full
            border
            rounded-2xl
            p-4
            outline-none
          "
        />

      </div>

      {/* REFERENCE */}
      <div className="space-y-2">

        <label className="text-sm font-medium">
          Nomor Referensi
        </label>

        <input
          type="text"
          value={referenceNo}
          onChange={(e) =>
            setReferenceNo(e.target.value)
          }
          placeholder="TRX-001"
          className="
            w-full
            border
            rounded-2xl
            p-4
            outline-none
          "
        />

      </div>

      {/* DATE */}
      <div className="space-y-2">

        <label className="text-sm font-medium">
          Tanggal
        </label>

        <input
          type="date"
          value={expenseDate}
          onChange={(e) =>
            setExpenseDate(e.target.value)
          }
          className="
            w-full
            border
            rounded-2xl
            p-4
            outline-none
          "
        />

      </div>

      {/* NOTE */}
      <div className="space-y-2">

        <label className="text-sm font-medium">
          Catatan
        </label>

        <textarea
          value={note}
          onChange={(e) =>
            setNote(e.target.value)
          }
          placeholder="Catatan tambahan..."
          rows={4}
          className="
            w-full
            border
            rounded-2xl
            p-4
            outline-none
          "
        />

      </div>

      {/* TOTAL */}
      <div className="
        bg-blue-50
        rounded-2xl
        p-5
        flex
        justify-between
        items-center
      ">

        <div>

          <p className="text-sm text-gray-500">
            Total Pengeluaran
          </p>

          <h2 className="text-3xl font-bold text-blue-700">

            Rp {(
              Number(amount) *
              Number(qty)
            ).toLocaleString()}

          </h2>

        </div>

      </div>

      {/* BUTTON */}
      <button
        onClick={handleSave}
        disabled={loading}
        className="
          w-full
          bg-blue-600
          hover:bg-blue-700
          text-white
          rounded-2xl
          p-4
          font-semibold
          transition
        "
      >

        {loading
          ? "Menyimpan..."
          : "Simpan Pengeluaran"}

      </button>

    </div>
  )
}