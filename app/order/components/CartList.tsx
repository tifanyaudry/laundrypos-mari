"use client"

import {
  Trash2,
  Plus,
  Minus,
  Pencil,
  Clock3
} from "lucide-react"

type Props = {
  cart: any[]

  increaseQty: (id: number) => void

  decreaseQty: (id: number) => void

  removeItem: (id: number) => void

  startEdit: (item: any) => void
}

export default function CartList({
  cart,
  increaseQty,
  decreaseQty,
  removeItem,
  startEdit
}: Props) {

  // =========================================
  // EMPTY
  // =========================================

  if (cart.length === 0) {
    return (
      <div
        className="
          bg-white
          p-10
          rounded-3xl
          shadow-sm
          text-center
          border
        "
      >

        <div className="text-5xl mb-3">
          🧺
        </div>

        <h2 className="font-semibold text-lg">
          Belum Ada Layanan
        </h2>

        <p className="text-gray-400 text-sm mt-1">
          Tambahkan layanan laundry
        </p>

      </div>
    )
  }

  // =========================================
  // TOTAL
  // =========================================

  const grandTotal = cart.reduce(
    (sum, item) =>
      sum + Number(item.total || 0),
    0
  )

  return (
    <div
      className="
        bg-white
        p-6
        rounded-3xl
        shadow-sm
        space-y-5
        border
      "
    >

      {/* HEADER */}
      <div className="flex justify-between items-center">

        <div>

          <h2 className="font-bold text-xl text-gray-800">
            Daftar Layanan
          </h2>

          <p className="text-sm text-gray-400">
            {cart.length} item dalam keranjang
          </p>

        </div>

        <div
          className="
            bg-blue-50
            text-blue-600
            px-4
            py-2
            rounded-2xl
            font-semibold
          "
        >
          Rp {grandTotal.toLocaleString()}
        </div>

      </div>

      {/* LIST */}
      <div className="space-y-4">

        {cart.map((item) => (

          <div
            key={item.id}
            className="
              border
              rounded-2xl
              p-4
              hover:border-blue-200
              transition
            "
          >

            <div className="flex justify-between gap-4">

              {/* LEFT */}
              <div className="flex-1 space-y-2">

                {/* TITLE */}
                <div>

                  <div className="flex items-center gap-2 flex-wrap">

                    <p className="font-semibold text-gray-800">
                      {item.name}
                    </p>

                    {item.category && (
                      <span
                        className="
                          text-[11px]
                          px-2
                          py-1
                          rounded-full
                          bg-gray-100
                          text-gray-500
                        "
                      >
                        {item.category}
                      </span>
                    )}

                  </div>

                  <p className="text-sm text-gray-400 mt-1">
                    Rp {Number(
                      item.price
                    ).toLocaleString()}
                    {" / "}
                    {item.unit}
                  </p>

                </div>

                {/* DURATION */}
                <div
                  className="
                    flex
                    items-center
                    gap-2
                    text-sm
                    text-gray-500
                  "
                >

                  <Clock3 size={14} />

                  <span>
                    {item.duration}{" "}
                    {item.duration_type}
                  </span>

                </div>

                {/* NOTE */}
                {item.note && (
                  <div
                    className="
                      bg-yellow-50
                      border
                      border-yellow-100
                      text-yellow-700
                      rounded-xl
                      px-3
                      py-2
                      text-sm
                    "
                  >
                    {item.note}
                  </div>
                )}

                {/* QTY */}
                <div className="flex items-center gap-3 pt-1">

                  <button
                    onClick={() =>
                      decreaseQty(item.id)
                    }
                    className="
                      w-9
                      h-9
                      flex
                      items-center
                      justify-center
                      border
                      rounded-xl
                      hover:bg-gray-100
                    "
                  >
                    <Minus size={15} />
                  </button>

                  <div
                    className="
                      min-w-[70px]
                      text-center
                      font-semibold
                    "
                  >
                    {item.qty} {item.unit}
                  </div>

                  <button
                    onClick={() =>
                      increaseQty(item.id)
                    }
                    className="
                      w-9
                      h-9
                      flex
                      items-center
                      justify-center
                      border
                      rounded-xl
                      hover:bg-gray-100
                    "
                  >
                    <Plus size={15} />
                  </button>

                </div>

              </div>

              {/* RIGHT */}
              <div
                className="
                  flex
                  flex-col
                  justify-between
                  items-end
                "
              >

                {/* SUBTOTAL */}
                <div className="text-right">

                  <p className="text-sm text-gray-400">
                    Subtotal
                  </p>

                  <h2
                    className="
                      font-bold
                      text-blue-600
                      text-lg
                    "
                  >
                    Rp {Number(
                      item.total
                    ).toLocaleString()}
                  </h2>

                </div>

                {/* ACTION */}
                <div className="flex gap-2">

                  {/* EDIT */}
                  <button
                    onClick={() =>
                      startEdit(item)
                    }
                    className="
                      w-9
                      h-9
                      flex
                      items-center
                      justify-center
                      rounded-xl
                      bg-blue-50
                      text-blue-600
                      hover:bg-blue-100
                      transition
                    "
                  >
                    <Pencil size={16} />
                  </button>

                  {/* DELETE */}
                  <button
                    onClick={() =>
                      removeItem(item.id)
                    }
                    className="
                      w-9
                      h-9
                      flex
                      items-center
                      justify-center
                      rounded-xl
                      bg-red-50
                      text-red-500
                      hover:bg-red-100
                      transition
                    "
                  >
                    <Trash2 size={16} />
                  </button>

                </div>

              </div>

            </div>

          </div>

        ))}

      </div>

    </div>
  )
}