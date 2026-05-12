"use client"

type Props = {
  grandTotal: number
  totalPaid: number
  change: number
  onSave: () => void
  onBayarNanti: () => void
}

export default function OrderSummary({
  grandTotal,
  totalPaid,
  change,
  onSave,
  onBayarNanti
}: Props) {

  const remaining =
    grandTotal - totalPaid > 0
      ? grandTotal - totalPaid
      : 0

  const isPaid = totalPaid >= grandTotal
  const isDP =
    totalPaid > 0 &&
    totalPaid < grandTotal

  const isBelumBayar =
    totalPaid <= 0

  return (
    <div className="space-y-4">

      {/* TOTAL CARD */}
      <div
        className={`
          text-white
          p-6
          rounded-3xl
          shadow-lg
          ${
            isBelumBayar
              ? "bg-gray-500"
              : isDP
              ? "bg-yellow-500"
              : "bg-gradient-to-br from-blue-600 to-blue-500"
          }
        `}
      >

        <p className="text-sm opacity-80">
          Total Pembayaran
        </p>

        <h2 className="text-3xl font-bold mt-1">
          Rp {grandTotal.toLocaleString()}
        </h2>

        <div className="mt-4 space-y-2 text-sm">

          <div className="flex justify-between">
            <span>Total Bayar</span>

            <span className="font-semibold">
              Rp {totalPaid.toLocaleString()}
            </span>
          </div>

          <div className="flex justify-between">
            <span>Sisa</span>

            <span className="font-semibold">
              Rp {remaining.toLocaleString()}
            </span>
          </div>

          <div className="flex justify-between">
            <span>Kembalian</span>

            <span className="font-semibold">
              Rp {change.toLocaleString()}
            </span>
          </div>

        </div>

        {/* STATUS */}
        <div className="mt-5">

          {isBelumBayar ? (
            <div className="bg-white/20 rounded-xl py-2 text-center text-sm font-semibold">
              BELUM BAYAR
            </div>
          ) : isDP ? (
            <div className="bg-white/20 rounded-xl py-2 text-center text-sm font-semibold">
              DP / BELUM LUNAS
            </div>
          ) : (
            <div className="bg-white/20 rounded-xl py-2 text-center text-sm font-semibold">
              LUNAS
            </div>
          )}

        </div>

      </div>

      {/* BUTTON SAVE */}
      <button
        onClick={onSave}
        className="
          w-full
          bg-blue-600
          hover:bg-blue-700
          transition
          text-white
          py-4
          rounded-2xl
          font-semibold
          shadow
        "
      >
        Simpan & Bayar
      </button>

      {/* BUTTON BAYAR NANTI */}
      <button
        onClick={onBayarNanti}
        className="
          w-full
          bg-gray-200
          hover:bg-gray-300
          transition
          text-gray-700
          py-3
          rounded-2xl
          font-semibold
        "
      >
        Bayar Nanti
      </button>

    </div>
  )
}