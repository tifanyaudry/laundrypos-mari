"use client"

import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabase"
import toast from "react-hot-toast"

type Props = {
  settings?: any
  onSave?: (values: any) => Promise<void> | void
}

export default function PaymentSettings({
  settings,
  onSave
}: Props) {

  const [loading, setLoading] = useState(false)

  const [form, setForm] = useState({

    qris_name: "",
    qris_image: "",

    bank_name: "",
    bank_account_name: "",
    bank_account_number: "",

    ewallet_name: "",
    ewallet_number: "",

    admin_fee: 0,

    enable_cash: true,
    enable_qris: true,
    enable_transfer: true,
    enable_ewallet: true
  })

  // =========================================
  // LOAD SETTINGS
  // =========================================

  const loadSettings = async () => {

    const { data } = await supabase
      .from("payment_settings")
      .select("*")
      .limit(1)
      .maybeSingle()

    if (data) {

      setForm({

        qris_name: data.qris_name || "",
        qris_image: data.qris_image || "",

        bank_name: data.bank_name || "",
        bank_account_name:
          data.bank_account_name || "",

        bank_account_number:
          data.bank_account_number || "",

        ewallet_name:
          data.ewallet_name || "",

        ewallet_number:
          data.ewallet_number || "",

        admin_fee:
          data.admin_fee || 0,

        enable_cash:
          data.enable_cash ?? true,

        enable_qris:
          data.enable_qris ?? true,

        enable_transfer:
          data.enable_transfer ?? true,

        enable_ewallet:
          data.enable_ewallet ?? true
      })
    }
  }

  useEffect(() => {
    loadSettings()
  }, [])

  // =========================================
  // SYNC FROM SETTINGS PROP
  // =========================================

  useEffect(() => {

    if (!settings) return

    setForm((prev) => ({

      ...prev,

      qris_name:
        settings.qris_name || prev.qris_name,

      qris_image:
        settings.qris_image || prev.qris_image,

      bank_name:
        settings.bank_name || prev.bank_name,

      bank_account_name:
        settings.bank_account_name ||
        prev.bank_account_name,

      bank_account_number:
        settings.bank_account_number ||
        prev.bank_account_number,

      ewallet_name:
        settings.ewallet_name ||
        prev.ewallet_name,

      ewallet_number:
        settings.ewallet_number ||
        prev.ewallet_number,

      admin_fee:
        settings.admin_fee ??
        prev.admin_fee,

      enable_cash:
        settings.enable_cash ??
        prev.enable_cash,

      enable_qris:
        settings.enable_qris ??
        prev.enable_qris,

      enable_transfer:
        settings.enable_transfer ??
        prev.enable_transfer,

      enable_ewallet:
        settings.enable_ewallet ??
        prev.enable_ewallet
    }))

  }, [settings])

  // =========================================
  // SAVE
  // =========================================

  const handleSave = async () => {

    try {

      setLoading(true)

      // =========================================
      // SAVE TO SETTINGS PAGE CALLBACK
      // =========================================

      if (onSave) {

        await onSave(form)

      } else {

        // =========================================
        // FALLBACK DIRECT SAVE
        // =========================================

        const { data: existing } = await supabase
          .from("payment_settings")
          .select("id")
          .limit(1)
          .maybeSingle()

        if (existing) {

          await supabase
            .from("payment_settings")
            .update(form)
            .eq("id", existing.id)

        } else {

          await supabase
            .from("payment_settings")
            .insert(form)
        }
      }

      toast.success(
        "Pengaturan pembayaran berhasil disimpan"
      )

    } catch (err: any) {

      toast.error(
        err.message || "Terjadi kesalahan"
      )

    } finally {

      setLoading(false)
    }
  }

  return (
    <div className="bg-white rounded-3xl shadow p-6 space-y-6">

      {/* HEADER */}
      <div>

        <h2 className="text-2xl font-bold">
          Pengaturan Pembayaran
        </h2>

        <p className="text-gray-500 mt-1">
          Atur metode pembayaran laundry
        </p>

      </div>

      {/* ENABLE */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

        {/* CASH */}
        <label className="border rounded-2xl p-4 flex items-center justify-between">

          <span>Cash</span>

          <input
            type="checkbox"
            checked={form.enable_cash}
            onChange={(e) =>
              setForm({
                ...form,
                enable_cash: e.target.checked
              })
            }
          />

        </label>

        {/* QRIS */}
        <label className="border rounded-2xl p-4 flex items-center justify-between">

          <span>QRIS</span>

          <input
            type="checkbox"
            checked={form.enable_qris}
            onChange={(e) =>
              setForm({
                ...form,
                enable_qris: e.target.checked
              })
            }
          />

        </label>

        {/* TRANSFER */}
        <label className="border rounded-2xl p-4 flex items-center justify-between">

          <span>Transfer</span>

          <input
            type="checkbox"
            checked={form.enable_transfer}
            onChange={(e) =>
              setForm({
                ...form,
                enable_transfer: e.target.checked
              })
            }
          />

        </label>

        {/* EWALLET */}
        <label className="border rounded-2xl p-4 flex items-center justify-between">

          <span>E-Wallet</span>

          <input
            type="checkbox"
            checked={form.enable_ewallet}
            onChange={(e) =>
              setForm({
                ...form,
                enable_ewallet: e.target.checked
              })
            }
          />

        </label>

      </div>

      {/* QRIS */}
      <div className="space-y-4">

        <h3 className="text-xl font-bold">
          QRIS
        </h3>

        <input
          type="text"
          placeholder="Nama QRIS"
          value={form.qris_name}
          onChange={(e) =>
            setForm({
              ...form,
              qris_name: e.target.value
            })
          }
          className="
            w-full
            border
            rounded-2xl
            p-4
          "
        />

        <input
          type="text"
          placeholder="Link gambar QRIS"
          value={form.qris_image}
          onChange={(e) =>
            setForm({
              ...form,
              qris_image: e.target.value
            })
          }
          className="
            w-full
            border
            rounded-2xl
            p-4
          "
        />

      </div>

      {/* BANK */}
      <div className="space-y-4">

        <h3 className="text-xl font-bold">
          Transfer Bank
        </h3>

        <input
          type="text"
          placeholder="Nama Bank"
          value={form.bank_name}
          onChange={(e) =>
            setForm({
              ...form,
              bank_name: e.target.value
            })
          }
          className="
            w-full
            border
            rounded-2xl
            p-4
          "
        />

        <input
          type="text"
          placeholder="Nama Pemilik Rekening"
          value={form.bank_account_name}
          onChange={(e) =>
            setForm({
              ...form,
              bank_account_name:
                e.target.value
            })
          }
          className="
            w-full
            border
            rounded-2xl
            p-4
          "
        />

        <input
          type="text"
          placeholder="Nomor Rekening"
          value={form.bank_account_number}
          onChange={(e) =>
            setForm({
              ...form,
              bank_account_number:
                e.target.value
            })
          }
          className="
            w-full
            border
            rounded-2xl
            p-4
          "
        />

      </div>

      {/* EWALLET */}
      <div className="space-y-4">

        <h3 className="text-xl font-bold">
          E-Wallet
        </h3>

        <input
          type="text"
          placeholder="Nama E-Wallet"
          value={form.ewallet_name}
          onChange={(e) =>
            setForm({
              ...form,
              ewallet_name:
                e.target.value
            })
          }
          className="
            w-full
            border
            rounded-2xl
            p-4
          "
        />

        <input
          type="text"
          placeholder="Nomor E-Wallet"
          value={form.ewallet_number}
          onChange={(e) =>
            setForm({
              ...form,
              ewallet_number:
                e.target.value
            })
          }
          className="
            w-full
            border
            rounded-2xl
            p-4
          "
        />

      </div>

      {/* ADMIN FEE */}
      <div className="space-y-3">

        <h3 className="text-xl font-bold">
          Biaya Admin
        </h3>

        <input
          type="number"
          placeholder="Biaya admin"
          value={form.admin_fee}
          onChange={(e) =>
            setForm({
              ...form,
              admin_fee:
                Number(e.target.value)
            })
          }
          className="
            w-full
            border
            rounded-2xl
            p-4
          "
        />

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
        "
      >
        {loading
          ? "Menyimpan..."
          : "Simpan Pengaturan"}
      </button>

    </div>
  )
}