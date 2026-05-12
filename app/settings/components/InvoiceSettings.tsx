"use client"

import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabase"
import toast from "react-hot-toast"

type Props = {
  settings?: any
  onSave?: (values: any) => Promise<void> | void
}

export default function InvoiceSettings({
  settings,
  onSave
}: Props) {

  const [loading, setLoading] = useState(false)

  const [storeName, setStoreName] = useState("")
  const [footerNote, setFooterNote] = useState("")
  const [logoUrl, setLogoUrl] = useState("")

  // =========================================
  // LOAD SETTINGS
  // =========================================

  const loadSettings = async () => {

    // =========================================
    // PRIORITY FROM PROPS
    // =========================================

    if (settings) {

      setStoreName(settings.store_name || "")
      setFooterNote(settings.footer_note || "")
      setLogoUrl(settings.logo_url || "")

      return
    }

    // =========================================
    // FALLBACK FROM DATABASE
    // =========================================

    const { data } = await supabase
      .from("settings")
      .select("*")
      .limit(1)
      .single()

    if (data) {

      setStoreName(data.store_name || "")
      setFooterNote(data.footer_note || "")
      setLogoUrl(data.logo_url || "")

    }
  }

  useEffect(() => {
    loadSettings()
  }, [settings])

  // =========================================
  // SAVE
  // =========================================

  const handleSave = async () => {

    try {

      setLoading(true)

      const payload = {
        store_name: storeName,
        footer_note: footerNote,
        logo_url: logoUrl,
        updated_at: new Date()
      }

      // =========================================
      // SAVE VIA PARENT
      // =========================================

      if (onSave) {

        await onSave(payload)

      } else {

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
            .update(payload)
            .eq("id", existing.id)

        } else {

          await supabase
            .from("settings")
            .insert(payload)

        }
      }

      toast.success(
        "Pengaturan invoice berhasil disimpan"
      )

    } catch (err: any) {

      toast.error(err.message)

    } finally {

      setLoading(false)

    }
  }

  return (
    <div className="bg-white rounded-3xl shadow p-6 space-y-6">

      {/* HEADER */}
      <div>

        <h2 className="text-2xl font-bold">
          Pengaturan Invoice
        </h2>

        <p className="text-gray-500 mt-1">
          Atur tampilan invoice dan struk laundry
        </p>

      </div>

      {/* STORE NAME */}
      <div className="space-y-2">

        <label className="font-medium">
          Nama Laundry
        </label>

        <input
          type="text"
          value={storeName}
          onChange={(e) =>
            setStoreName(e.target.value)
          }
          placeholder="Nama Laundry"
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

      {/* LOGO URL */}
      <div className="space-y-2">

        <label className="font-medium">
          Logo URL
        </label>

        <input
          type="text"
          value={logoUrl}
          onChange={(e) =>
            setLogoUrl(e.target.value)
          }
          placeholder="https://..."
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

      {/* PREVIEW */}
      {logoUrl && (
        <div className="border rounded-2xl p-5">

          <p className="font-medium mb-3">
            Preview Logo
          </p>

          <img
            src={logoUrl}
            alt="Logo"
            className="
              w-32
              h-32
              object-contain
              rounded-xl
              border
            "
          />

        </div>
      )}

      {/* FOOTER */}
      <div className="space-y-2">

        <label className="font-medium">
          Catatan Footer Invoice
        </label>

        <textarea
          value={footerNote}
          onChange={(e) =>
            setFooterNote(e.target.value)
          }
          placeholder="Terima kasih sudah menggunakan jasa laundry kami"
          rows={4}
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

      {/* PREVIEW */}
      <div className="border rounded-2xl p-6 bg-gray-50">

        <p className="font-semibold mb-4">
          Preview Invoice
        </p>

        <div className="bg-white rounded-2xl shadow p-6 max-w-sm">

          {/* LOGO */}
          {logoUrl && (
            <img
              src={logoUrl}
              alt="Logo"
              className="
                w-20
                h-20
                object-contain
                mx-auto
                mb-4
              "
            />
          )}

          {/* STORE */}
          <h3 className="text-xl font-bold text-center">
            {storeName || "Nama Laundry"}
          </h3>

          <div className="border-t border-dashed my-4" />

          <div className="space-y-2 text-sm">

            <div className="flex justify-between">
              <span>Invoice</span>
              <span>#INV001</span>
            </div>

            <div className="flex justify-between">
              <span>Customer</span>
              <span>Budi</span>
            </div>

            <div className="flex justify-between">
              <span>Total</span>
              <span>Rp 50.000</span>
            </div>

          </div>

          <div className="border-t border-dashed my-4" />

          <p className="text-center text-sm text-gray-500">
            {footerNote ||
              "Terima kasih sudah menggunakan jasa laundry kami"}
          </p>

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
          : "Simpan Pengaturan"}
      </button>

    </div>
  )
}