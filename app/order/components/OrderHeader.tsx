"use client"

import {
  Clock3,
  Shirt,
  Wallet,
  Sparkles
} from "lucide-react"

type Props = {
  now: string
}

export default function OrderHeader({
  now
}: Props) {

  const hour = new Date().getHours()

  const greeting =
    hour < 12
      ? "Selamat Pagi"
      : hour < 15
      ? "Selamat Siang"
      : hour < 18
      ? "Selamat Sore"
      : "Selamat Malam"

  return (
    <div
      className="
        bg-white
        rounded-3xl
        shadow-sm
        border
        p-6
        flex
        flex-col
        md:flex-row
        md:items-center
        md:justify-between
        gap-5
      "
    >

      {/* LEFT */}
      <div className="space-y-3">

        <div>

          <div className="flex items-center gap-2">

            <div
              className="
                w-11
                h-11
                rounded-2xl
                bg-blue-100
                flex
                items-center
                justify-center
              "
            >
              <Shirt
                size={22}
                className="text-blue-600"
              />
            </div>

            <div>

              <h1
                className="
                  text-2xl
                  font-bold
                  text-gray-800
                "
              >
                Transaksi Laundry
              </h1>

              <p
                className="
                  text-sm
                  text-gray-400
                "
              >
                Kasir Laundry Modern
              </p>

            </div>

          </div>

        </div>

        {/* GREETING */}
        <div
          className="
            inline-flex
            items-center
            gap-2
            px-4
            py-2
            rounded-2xl
            bg-gray-100
            text-sm
            text-gray-700
          "
        >
          <Sparkles size={16} />

          <span>
            {greeting}, semoga harimu lancar 🚀
          </span>
        </div>

      </div>

      {/* RIGHT */}
      <div className="flex gap-3 flex-wrap">

        {/* CLOCK */}
        <div
          className="
            bg-gray-50
            border
            rounded-2xl
            px-4
            py-3
            min-w-[170px]
          "
        >
          <div className="flex items-center gap-2 text-gray-500 text-xs mb-1">

            <Clock3 size={14} />

            <span>Waktu Sekarang</span>

          </div>

          <p
            className="
              text-sm
              font-semibold
              text-gray-700
              font-mono
            "
          >
            {now || "Loading..."}
          </p>
        </div>

        {/* STATUS */}
        <div
          className="
            bg-blue-50
            border
            border-blue-100
            rounded-2xl
            px-4
            py-3
            min-w-[150px]
          "
        >
          <div className="flex items-center gap-2 text-blue-500 text-xs mb-1">

            <Wallet size={14} />

            <span>Status Sistem</span>

          </div>

          <p
            className="
              text-sm
              font-semibold
              text-blue-700
            "
          >
            Siap Transaksi
          </p>
        </div>

      </div>

    </div>
  )
}