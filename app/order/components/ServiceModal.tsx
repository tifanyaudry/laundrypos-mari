"use client"

import { useEffect, useMemo, useState } from "react"
import ServiceSelect from "@/app/components/ServiceSelect"

type Props = {
  open: boolean
  setOpen: (v: boolean) => void

  cart: any[]
  setCart: (v: any[]) => void

  selectedService: any
  setSelectedService: (v: any) => void

  qty: number
  setQty: (v: number) => void

  editingItem: any
  setEditingItem: (v: any) => void

  addToCart: () => void
}

export default function ServiceModal({
  open,
  setOpen,
  selectedService,
  setSelectedService,
  qty,
  setQty,
  editingItem,
  setEditingItem,
  addToCart
}: Props) {

  const [note, setNote] = useState("")

  // =========================================
  // RESET
  // =========================================

  const handleClose = () => {
    setOpen(false)
    setSelectedService(null)
    setEditingItem(null)
    setQty(1)
    setNote("")
  }

  // =========================================
  // EDIT MODE
  // =========================================

  useEffect(() => {

    if (editingItem) {
      setNote(editingItem.note || "")
    }

  }, [editingItem])

  // =========================================
  // SUBTOTAL
  // =========================================

  const subtotal = useMemo(() => {

    if (!selectedService) return 0

    return Number(selectedService.price || 0) * Number(qty || 0)

  }, [selectedService, qty])

  // =========================================
  // ENTER KEY
  // =========================================

  useEffect(() => {

    const handleKey = (e: KeyboardEvent) => {

      if (e.key === "Escape") {
        handleClose()
      }

      if (e.key === "Enter" && selectedService) {
        addToCart()
      }

    }

    window.addEventListener("keydown", handleKey)

    return () => {
      window.removeEventListener("keydown", handleKey)
    }

  }, [selectedService, qty])

  if (!open) return null

  return (
    <div
      className="
        fixed
        inset-0
        bg-black/40
        backdrop-blur-sm
        flex
        justify-center
        items-center
        z-50
        p-4
      "
    >

      <div
        className="
          bg-white
          w-full
          max-w-lg
          rounded-3xl
          shadow-2xl
          p-5
          relative
          space-y-5
          animate-in
        "
      >

        {/* HEADER */}
        <div className="flex justify-between items-center">

          <div>

            <h2 className="font-bold text-xl text-gray-800">
              {editingItem
                ? "Edit Layanan"
                : "Tambah Layanan"}
            </h2>

            <p className="text-sm text-gray-400">
              Pilih layanan laundry
            </p>

          </div>

          {/* CLOSE */}
          <button
            onClick={handleClose}
            className="
              w-9
              h-9
              flex
              items-center
              justify-center
              rounded-full
              hover:bg-gray-100
              text-gray-500
              hover:text-red-500
              transition
            "
          >
            ✕
          </button>

        </div>

        {/* SERVICE SELECT */}
        <ServiceSelect
          onSelect={(item: any) => {
            setSelectedService(item)
          }}
        />

        {/* SERVICE INFO */}
        {selectedService && (

          <div className="space-y-4">

            {/* SERVICE CARD */}
            <div
              className="
                border
                rounded-2xl
                p-4
                bg-gray-50
              "
            >

              <div className="flex justify-between">

                <div>

                  <h3 className="font-semibold text-lg">
                    {selectedService.service_name}
                  </h3>

                  <p className="text-sm text-gray-500">
                    {selectedService.category || "Laundry"}
                  </p>

                </div>

                <div className="text-right">

                  <p className="font-bold text-blue-600">
                    Rp {Number(
                      selectedService.price
                    ).toLocaleString()}
                  </p>

                  <p className="text-sm text-gray-400">
                    / {selectedService.unit}
                  </p>

                </div>

              </div>

              <div className="mt-3 text-sm text-gray-500">

                Estimasi:
                <span className="ml-1 font-medium">
                  {selectedService.duration}{" "}
                  {selectedService.duration_type}
                </span>

              </div>

            </div>

            {/* QTY */}
            <div className="space-y-2">

              <div className="flex justify-between">

                <label className="text-sm font-medium">
                  Jumlah
                </label>

                <span className="text-sm text-gray-400">
                  {selectedService.unit}
                </span>

              </div>

              <div className="flex items-center gap-3">

                <button
                  onClick={() =>
                    setQty(
                      Math.max(
                        0.1,
                        Number((qty - 0.1).toFixed(1))
                      )
                    )
                  }
                  className="
                    w-10
                    h-10
                    rounded-xl
                    bg-gray-100
                    hover:bg-gray-200
                  "
                >
                  -
                </button>

                <input
                  type="number"
                  step="0.1"
                  value={qty}
                  onChange={(e) =>
                    setQty(
                      Math.max(
                        0.1,
                        Number(e.target.value)
                      )
                    )
                  }
                  className="
                    flex-1
                    border
                    rounded-xl
                    p-3
                    text-center
                    font-semibold
                  "
                />

                <button
                  onClick={() =>
                    setQty(
                      Number((qty + 0.1).toFixed(1))
                    )
                  }
                  className="
                    w-10
                    h-10
                    rounded-xl
                    bg-gray-100
                    hover:bg-gray-200
                  "
                >
                  +
                </button>

              </div>

            </div>

            {/* NOTE */}
            <div className="space-y-2">

              <label className="text-sm font-medium">
                Catatan Item
              </label>

              <textarea
                value={note}
                onChange={(e) =>
                  setNote(e.target.value)
                }
                placeholder="
Contoh:
- Jangan parfum
- Noda khusus
- Urgent
                "
                className="
                  w-full
                  border
                  rounded-2xl
                  p-3
                  min-h-[90px]
                  resize-none
                "
              />

            </div>

            {/* SUBTOTAL */}
            <div
              className="
                bg-blue-50
                rounded-2xl
                p-4
                flex
                justify-between
                items-center
              "
            >

              <div>

                <p className="text-sm text-gray-500">
                  Subtotal
                </p>

                <h2 className="text-2xl font-bold text-blue-600">
                  Rp {subtotal.toLocaleString()}
                </h2>

              </div>

              <div className="text-right text-sm text-gray-500">

                <p>
                  {qty} {selectedService.unit}
                </p>

              </div>

            </div>

            {/* ACTION */}
            <button
              onClick={() => {

                // inject note ke selectedService
                setSelectedService({
                  ...selectedService,
                  note
                })

                addToCart()
              }}
              className="
                w-full
                bg-blue-600
                hover:bg-blue-700
                text-white
                py-3
                rounded-2xl
                font-semibold
                transition
              "
            >
              {editingItem
                ? "Update Layanan"
                : "Tambah ke Keranjang"}
            </button>

          </div>

        )}

      </div>

    </div>
  )
}