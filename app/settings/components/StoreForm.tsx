"use client"

import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabase"
import toast from "react-hot-toast"

type Props = {
  settings?: any
  onSave?: (values: any) => void
}

export default function StoreForm({
  settings,
  onSave
}: Props) {

  const [loading, setLoading] = useState(false)

  const [data, setData] = useState<any>({
    store_name: "",
    owner_name: "",
    phone: "",
    email: "",
    address: "",
    logo_url: "",
    footer_note: "",
    tax: 0,
    service_fee: 0,
    currency: "IDR",
    printer_name: "",
    whatsapp_notification: true,
    auto_print: false
  })

  // =========================================
  // LOAD SETTINGS
  // =========================================

  const loadSettings = async () => {

    const { data: settingsData } = await supabase
      .from("settings")
      .select("*")
      .limit(1)
      .single()

    if (settingsData) {
      setData(settingsData)
    }
  }

  useEffect(() => {

    if (settings) {
      setData(settings)
    } else {
      loadSettings()
    }

  }, [settings])

  // =========================================
  // SAVE
  // =========================================

  const handleSave = async () => {

    try {

      setLoading(true)

      // =========================================
      // PARENT SAVE
      // =========================================

      if (onSave) {

        await onSave({
          ...data
        })

        toast.success(
          "Pengaturan berhasil disimpan"
        )

        return
      }

      // =========================================
      // DIRECT SAVE
      // =========================================

      const { data: existing } = await supabase
        .from("settings")
        .select("id")
        .limit(1)
        .single()

      if (existing) {

        await supabase
          .from("settings")
          .update({
            ...data,
            updated_at: new Date()
          })
          .eq("id", existing.id)

      } else {

        await supabase
          .from("settings")
          .insert({
            ...data
          })

      }

      toast.success(
        "Pengaturan berhasil disimpan"
      )

    } catch (err: any) {

      toast.error(err.message)

    } finally {

      setLoading(false)

    }
  }

  // =========================================
  // UI
  // =========================================

  return (
    <div className="bg-white rounded-3xl shadow p-6 space-y-6">

      {/* HEADER */}
      <div>

        <h2 className="text-2xl font-bold">
          Informasi Laundry
        </h2>

        <p className="text-gray-500 mt-1">
          Pengaturan informasi usaha laundry
        </p>

      </div>

      {/* FORM */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

        {/* NAMA TOKO */}
        <div className="space-y-2">

          <label className="font-medium">
            Nama Laundry
          </label>

          <input
            type="text"
            value={data.store_name}
            onChange={(e) =>
              setData({
                ...data,
                store_name: e.target.value
              })
            }
            placeholder="Nama laundry"
            className="
              w-full
              border
              rounded-2xl
              px-4
              py-3
              outline-none
            "
          />

        </div>

        {/* OWNER */}
        <div className="space-y-2">

          <label className="font-medium">
            Nama Owner
          </label>

          <input
            type="text"
            value={data.owner_name}
            onChange={(e) =>
              setData({
                ...data,
                owner_name: e.target.value
              })
            }
            placeholder="Nama owner"
            className="
              w-full
              border
              rounded-2xl
              px-4
              py-3
              outline-none
            "
          />

        </div>

        {/* PHONE */}
        <div className="space-y-2">

          <label className="font-medium">
            Nomor Telepon
          </label>

          <input
            type="text"
            value={data.phone}
            onChange={(e) =>
              setData({
                ...data,
                phone: e.target.value
              })
            }
            placeholder="08xxxxxxxx"
            className="
              w-full
              border
              rounded-2xl
              px-4
              py-3
              outline-none
            "
          />

        </div>

        {/* EMAIL */}
        <div className="space-y-2">

          <label className="font-medium">
            Email
          </label>

          <input
            type="email"
            value={data.email}
            onChange={(e) =>
              setData({
                ...data,
                email: e.target.value
              })
            }
            placeholder="email@gmail.com"
            className="
              w-full
              border
              rounded-2xl
              px-4
              py-3
              outline-none
            "
          />

        </div>

      </div>

      {/* ADDRESS */}
      <div className="space-y-2">

        <label className="font-medium">
          Alamat
        </label>

        <textarea
          value={data.address}
          onChange={(e) =>
            setData({
              ...data,
              address: e.target.value
            })
          }
          placeholder="Alamat laundry"
          rows={4}
          className="
            w-full
            border
            rounded-2xl
            px-4
            py-3
            outline-none
          "
        />

      </div>

      {/* LOGO */}
      <div className="space-y-2">

        <label className="font-medium">
          URL Logo
        </label>

        <input
          type="text"
          value={data.logo_url}
          onChange={(e) =>
            setData({
              ...data,
              logo_url: e.target.value
            })
          }
          placeholder="https://..."
          className="
            w-full
            border
            rounded-2xl
            px-4
            py-3
            outline-none
          "
        />

      </div>

      {/* FOOTER */}
      <div className="space-y-2">

        <label className="font-medium">
          Footer Invoice
        </label>

        <textarea
          value={data.footer_note}
          onChange={(e) =>
            setData({
              ...data,
              footer_note: e.target.value
            })
          }
          rows={3}
          placeholder="Terima kasih sudah menggunakan jasa kami"
          className="
            w-full
            border
            rounded-2xl
            px-4
            py-3
            outline-none
          "
        />

      </div>

      {/* BIAYA */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

        {/* TAX */}
        <div className="space-y-2">

          <label className="font-medium">
            Pajak (%)
          </label>

          <input
            type="number"
            value={data.tax}
            onChange={(e) =>
              setData({
                ...data,
                tax: Number(e.target.value)
              })
            }
            className="
              w-full
              border
              rounded-2xl
              px-4
              py-3
              outline-none
            "
          />

        </div>

        {/* SERVICE */}
        <div className="space-y-2">

          <label className="font-medium">
            Biaya Layanan
          </label>

          <input
            type="number"
            value={data.service_fee}
            onChange={(e) =>
              setData({
                ...data,
                service_fee: Number(e.target.value)
              })
            }
            className="
              w-full
              border
              rounded-2xl
              px-4
              py-3
              outline-none
            "
          />

        </div>

      </div>

      {/* SWITCH */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

        {/* WA */}
        <div className="
          flex
          items-center
          justify-between
          border
          rounded-2xl
          px-4
          py-4
        ">

          <div>

            <h3 className="font-semibold">
              WhatsApp Notification
            </h3>

            <p className="text-sm text-gray-500">
              Aktifkan notifikasi WhatsApp
            </p>

          </div>

          <input
            type="checkbox"
            checked={data.whatsapp_notification}
            onChange={(e) =>
              setData({
                ...data,
                whatsapp_notification: e.target.checked
              })
            }
            className="w-5 h-5"
          />

        </div>

        {/* PRINT */}
        <div className="
          flex
          items-center
          justify-between
          border
          rounded-2xl
          px-4
          py-4
        ">

          <div>

            <h3 className="font-semibold">
              Auto Print
            </h3>

            <p className="text-sm text-gray-500">
              Cetak otomatis invoice
            </p>

          </div>

          <input
            type="checkbox"
            checked={data.auto_print}
            onChange={(e) =>
              setData({
                ...data,
                auto_print: e.target.checked
              })
            }
            className="w-5 h-5"
          />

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
          py-4
          font-semibold
        "
      >

        {loading
          ? "Menyimpan..."
          : "Simpan Pengaturan"}

      </button>

    </div>
  )
}