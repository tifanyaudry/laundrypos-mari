"use client"

import { useEffect, useState } from "react"
import toast from "react-hot-toast"
import { supabase } from "@/lib/supabase"

type Props = {
  settings?: any
  onSave?: (values: any) => Promise<void> | void
}

export default function PrinterSettings({
  settings,
  onSave
}: Props) {

  const [loading, setLoading] = useState(false)

  const [printerName, setPrinterName] = useState("")
  const [paperSize, setPaperSize] = useState("58mm")

  const [autoPrint, setAutoPrint] = useState(false)

  const [showLogo, setShowLogo] = useState(true)

  const [showFooter, setShowFooter] = useState(true)

  const [copies, setCopies] = useState(1)

  // =========================================
  // LOAD SETTINGS
  // =========================================

  const loadSettings = async () => {

    // =========================================
    // PRIORITAS DARI PROPS
    // =========================================

    if (settings) {

      setPrinterName(
        settings.printer_name || ""
      )

      setPaperSize(
        settings.paper_size || "58mm"
      )

      setAutoPrint(
        settings.auto_print || false
      )

      setShowLogo(
        settings.show_logo ?? true
      )

      setShowFooter(
        settings.show_footer ?? true
      )

      setCopies(
        settings.print_copies || 1
      )

      return
    }

    // =========================================
    // FALLBACK DATABASE
    // =========================================

    const { data } = await supabase
      .from("settings")
      .select("*")
      .limit(1)
      .single()

    if (data) {

      setPrinterName(
        data.printer_name || ""
      )

      setPaperSize(
        data.paper_size || "58mm"
      )

      setAutoPrint(
        data.auto_print || false
      )

      setShowLogo(
        data.show_logo ?? true
      )

      setShowFooter(
        data.show_footer ?? true
      )

      setCopies(
        data.print_copies || 1
      )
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

        printer_name: printerName,

        paper_size: paperSize,

        auto_print: autoPrint,

        show_logo: showLogo,

        show_footer: showFooter,

        print_copies: copies,

        updated_at: new Date()
      }

      // =========================================
      // SAVE VIA PROPS
      // =========================================

      if (onSave) {

        await onSave(payload)

      } else {

        // =========================================
        // FALLBACK DATABASE
        // =========================================

        const { error } = await supabase
          .from("settings")
          .update(payload)
          .neq("id", "")

        if (error)
          throw error
      }

      toast.success(
        "Pengaturan printer berhasil disimpan"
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
          Pengaturan Printer
        </h2>

        <p className="text-gray-500 mt-1">
          Atur printer thermal dan invoice laundry
        </p>

      </div>

      {/* PRINTER NAME */}
      <div className="space-y-2">

        <label className="font-medium">
          Nama Printer
        </label>

        <input
          type="text"
          value={printerName}
          onChange={(e) =>
            setPrinterName(e.target.value)
          }
          placeholder="Contoh: Epson TM-T82"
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

      {/* PAPER SIZE */}
      <div className="space-y-2">

        <label className="font-medium">
          Ukuran Kertas
        </label>

        <select
          value={paperSize}
          onChange={(e) =>
            setPaperSize(e.target.value)
          }
          className="
            w-full
            border
            rounded-2xl
            px-4
            py-3
            outline-none
          "
        >

          <option value="58mm">
            58mm
          </option>

          <option value="80mm">
            80mm
          </option>

          <option value="A4">
            A4
          </option>

        </select>

      </div>

      {/* COPIES */}
      <div className="space-y-2">

        <label className="font-medium">
          Jumlah Copy Print
        </label>

        <input
          type="number"
          value={copies}
          min={1}
          onChange={(e) =>
            setCopies(
              Number(e.target.value)
            )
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

      {/* SWITCH */}
      <div className="space-y-4">

        {/* AUTO PRINT */}
        <div className="flex items-center justify-between border rounded-2xl p-4">

          <div>

            <p className="font-semibold">
              Auto Print
            </p>

            <p className="text-sm text-gray-500">
              Cetak invoice otomatis setelah transaksi
            </p>

          </div>

          <input
            type="checkbox"
            checked={autoPrint}
            onChange={(e) =>
              setAutoPrint(e.target.checked)
            }
            className="w-5 h-5"
          />

        </div>

        {/* SHOW LOGO */}
        <div className="flex items-center justify-between border rounded-2xl p-4">

          <div>

            <p className="font-semibold">
              Tampilkan Logo
            </p>

            <p className="text-sm text-gray-500">
              Logo tampil di invoice
            </p>

          </div>

          <input
            type="checkbox"
            checked={showLogo}
            onChange={(e) =>
              setShowLogo(e.target.checked)
            }
            className="w-5 h-5"
          />

        </div>

        {/* SHOW FOOTER */}
        <div className="flex items-center justify-between border rounded-2xl p-4">

          <div>

            <p className="font-semibold">
              Tampilkan Footer
            </p>

            <p className="text-sm text-gray-500">
              Catatan footer tampil di invoice
            </p>

          </div>

          <input
            type="checkbox"
            checked={showFooter}
            onChange={(e) =>
              setShowFooter(e.target.checked)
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