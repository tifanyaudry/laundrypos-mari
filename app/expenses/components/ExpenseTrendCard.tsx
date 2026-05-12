"use client"

import {
  TrendingUp,
  TrendingDown
} from "lucide-react"

type Props = {
  currentAmount: number
  previousAmount: number
  title?: string
}

export default function ExpenseTrendCard({
  currentAmount,
  previousAmount,
  title = "Trend Keuangan"
}: Props) {

  // =========================================
  // CALCULATE
  // =========================================

  const difference =
    currentAmount - previousAmount

  const percentage =
    previousAmount > 0
      ? (
          (difference / previousAmount) * 100
        ).toFixed(1)
      : "0"

  const isUp = difference > 0
  const isDown = difference < 0
  const isStable = difference === 0

  // =========================================
  // FORMAT
  // =========================================

  const rupiah = (n: number) =>
    new Intl.NumberFormat("id-ID")
      .format(n)

  return (
    <div className="
      bg-white
      rounded-3xl
      shadow
      p-6
      border
      space-y-5
    ">

      {/* HEADER */}
      <div className="
        flex
        justify-between
        items-center
      ">

        <div>

          <p className="
            text-sm
            text-gray-500
          ">
            {title}
          </p>

          <h2 className="
            text-3xl
            font-bold
            mt-2
          ">
            Rp {rupiah(currentAmount)}
          </h2>

        </div>

        {/* ICON */}
        <div
          className={`
            w-16
            h-16
            rounded-2xl
            flex
            items-center
            justify-center
            ${
              isUp
                ? "bg-green-100"
                : isDown
                ? "bg-red-100"
                : "bg-gray-100"
            }
          `}
        >

          {isUp ? (

            <TrendingUp
              size={30}
              className="text-green-600"
            />

          ) : isDown ? (

            <TrendingDown
              size={30}
              className="text-red-600"
            />

          ) : (

            <TrendingUp
              size={30}
              className="text-gray-400"
            />

          )}

        </div>

      </div>

      {/* INFO */}
      <div className="
        border-t
        pt-4
        space-y-2
      ">

        <div className="
          flex
          justify-between
          text-sm
        ">

          <span className="text-gray-500">
            Periode Sebelumnya
          </span>

          <span className="font-medium">
            Rp {rupiah(previousAmount)}
          </span>

        </div>

        <div className="
          flex
          justify-between
          items-center
        ">

          <span className="text-gray-500">
            Perubahan
          </span>

          <div
            className={`
              px-3
              py-1
              rounded-xl
              text-sm
              font-semibold
              ${
                isUp
                  ? "bg-green-100 text-green-700"
                  : isDown
                  ? "bg-red-100 text-red-700"
                  : "bg-gray-100 text-gray-600"
              }
            `}
          >

            {isStable
              ? "0%"
              : `${isUp ? "+" : ""}${percentage}%`
            }

          </div>

        </div>

      </div>

      {/* DESCRIPTION */}
      <div
        className={`
          rounded-2xl
          p-4
          text-sm
          font-medium
          ${
            isUp
              ? "bg-green-50 text-green-700"
              : isDown
              ? "bg-red-50 text-red-700"
              : "bg-gray-50 text-gray-600"
          }
        `}
      >

        {isUp && (
          <p>
            Pendapatan meningkat dibanding periode sebelumnya.
          </p>
        )}

        {isDown && (
          <p>
            Pendapatan menurun dibanding periode sebelumnya.
          </p>
        )}

        {isStable && (
          <p>
            Tidak ada perubahan dibanding periode sebelumnya.
          </p>
        )}

      </div>

    </div>
  )
}