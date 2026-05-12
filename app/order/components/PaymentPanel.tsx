"use client"

type Payment = {
  method: string
  amount: number
  reference_no?: string
  note?: string
}

type Props = {
  grandTotal: number
  change: number
  payments: Payment[]
  addPaymentRow: () => void
  updatePayment: (
    index: number,
    key: keyof Payment,
    value: any
  ) => void
  removePayment: (index: number) => void
}

export default function PaymentPanel({
  grandTotal,
  change,
  payments,
  addPaymentRow,
  updatePayment,
  removePayment
}: Props) {

  const totalPaid = payments.reduce(
    (sum, p) => sum + Number(p.amount || 0),
    0
  )

  const isLess = totalPaid < grandTotal
  const isExact = totalPaid === grandTotal
  const isMore = totalPaid > grandTotal

  const quickAmounts = [
    10000,
    20000,
    50000,
    100000,
    grandTotal
  ]

  return (
    <div className="space-y-4">

      {/* TOTAL */}
      <div
        className={`
          p-6
          rounded-2xl
          shadow
          text-white
          ${
            isLess
              ? "bg-red-500"
              : isMore
              ? "bg-green-500"
              : "bg-gradient-to-r from-blue-600 to-blue-500"
          }
        `}
      >
        <p className="text-sm opacity-80">
          Total Bayar
        </p>

        <h2 className="text-3xl font-bold">
          Rp {grandTotal.toLocaleString()}
        </h2>

        <div className="mt-3 text-sm space-y-1">

          <p>
            Total Dibayar:
            <span className="font-semibold ml-2">
              Rp {totalPaid.toLocaleString()}
            </span>
          </p>

          {isLess && (
            <p className="font-semibold">
              Kurang:
              <span className="ml-2">
                Rp {(grandTotal - totalPaid).toLocaleString()}
              </span>
            </p>
          )}

          {isMore && (
            <p className="font-semibold">
              Kembalian:
              <span className="ml-2">
                Rp {change.toLocaleString()}
              </span>
            </p>
          )}

          {isExact && (
            <p className="font-semibold">
              Pembayaran Pas
            </p>
          )}

        </div>
      </div>

      {/* PAYMENT */}
      <div className="bg-white p-5 rounded-2xl shadow border space-y-4">

        <div className="flex justify-between items-center">

          <h2 className="font-semibold text-lg">
            Pembayaran
          </h2>

          <button
            onClick={addPaymentRow}
            className="
              text-blue-600
              text-sm
              hover:underline
            "
          >
            + Tambah Metode
          </button>

        </div>

        {payments.map((p, i) => (

          <div
            key={i}
            className="
              border
              rounded-2xl
              p-4
              space-y-3
            "
          >

            {/* TOP */}
            <div className="flex gap-2">

              <select
                value={p.method}
                onChange={(e) =>
                  updatePayment(
                    i,
                    "method",
                    e.target.value
                  )
                }
                className="input"
              >
                <option value="cash">
                  Cash
                </option>

                <option value="qris">
                  QRIS
                </option>

                <option value="transfer">
                  Transfer
                </option>

                <option value="e-wallet">
                  E-Wallet
                </option>
              </select>

              <input
                type="number"
                value={p.amount}
                onChange={(e) =>
                  updatePayment(
                    i,
                    "amount",
                    Number(e.target.value)
                  )
                }
                placeholder="Nominal"
                className="input"
              />

              {payments.length > 1 && (
                <button
                  onClick={() => removePayment(i)}
                  className="
                    px-3
                    rounded-xl
                    bg-red-50
                    text-red-500
                    hover:bg-red-100
                  "
                >
                  ✕
                </button>
              )}

            </div>

            {/* REFERENCE */}
            {(p.method === "transfer" ||
              p.method === "qris" ||
              p.method === "e-wallet") && (
              <input
                type="text"
                value={p.reference_no || ""}
                onChange={(e) =>
                  updatePayment(
                    i,
                    "reference_no",
                    e.target.value
                  )
                }
                placeholder="No Referensi / ID Transaksi"
                className="input"
              />
            )}

            {/* NOTE */}
            <textarea
              value={p.note || ""}
              onChange={(e) =>
                updatePayment(
                  i,
                  "note",
                  e.target.value
                )
              }
              placeholder="Catatan pembayaran"
              className="
                input
                min-h-[70px]
                resize-none
              "
            />

            {/* QUICK BUTTON */}
            <div className="flex gap-2 flex-wrap">

              {quickAmounts.map((amt) => (

                <button
                  key={amt}
                  onClick={() => {

                    if (amt === grandTotal) {

                      updatePayment(
                        i,
                        "amount",
                        grandTotal -
                          totalPaid +
                          p.amount
                      )

                    } else {

                      updatePayment(
                        i,
                        "amount",
                        amt
                      )

                    }
                  }}
                  className="
                    px-3
                    py-1.5
                    bg-gray-100
                    hover:bg-blue-100
                    rounded-xl
                    text-sm
                    transition
                  "
                >
                  {amt === grandTotal
                    ? "Pas"
                    : `Rp ${(amt / 1000).toFixed(0)}rb`}
                </button>

              ))}

            </div>

          </div>

        ))}

        {/* STATUS */}
        <div className="text-sm text-center font-medium">

          {isLess ? (
            <span className="text-red-500">
              ⚠️ Pembayaran kurang
            </span>
          ) : isExact ? (
            <span className="text-green-600">
              ✔️ Pembayaran pas
            </span>
          ) : (
            <span className="text-blue-600">
              💰 Ada kembalian
            </span>
          )}

        </div>

      </div>

    </div>
  )
}