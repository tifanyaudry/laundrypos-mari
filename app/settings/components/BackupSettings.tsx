"use client"

import { DatabaseBackup } from "lucide-react"
import toast from "react-hot-toast"

type Props = {
  settings?: any
  onSave?: (values: any) => void
}

export default function BackupSettings({
  settings,
  onSave
}: Props) {

  const handleBackup = async () => {

    try {

      toast.loading("Mempersiapkan backup...", {
        id: "backup"
      })

      // =========================================
      // SIMULASI BACKUP
      // =========================================

      await new Promise((resolve) =>
        setTimeout(resolve, 2000)
      )

      // =========================================
      // OPTIONAL SAVE SETTINGS
      // =========================================

      if (onSave) {

        await onSave({
          last_backup_at: new Date()
        })

      }

      toast.success(
        "Backup database berhasil",
        {
          id: "backup"
        }
      )

    } catch (err: any) {

      toast.error(err.message)

    }
  }

  const handleRestore = async () => {

    const ok = confirm(
      "Yakin ingin restore data?"
    )

    if (!ok) return

    try {

      toast.loading("Restore data...", {
        id: "restore"
      })

      // =========================================
      // SIMULASI RESTORE
      // =========================================

      await new Promise((resolve) =>
        setTimeout(resolve, 2000)
      )

      toast.success(
        "Restore berhasil",
        {
          id: "restore"
        }
      )

    } catch (err: any) {

      toast.error(err.message)

    }
  }

  const handleExportExcel = async () => {

    try {

      toast.loading("Export excel...", {
        id: "excel"
      })

      await new Promise((resolve) =>
        setTimeout(resolve, 1500)
      )

      toast.success(
        "Excel berhasil dibuat",
        {
          id: "excel"
        }
      )

    } catch (err: any) {

      toast.error(err.message)

    }
  }

  const handleExportPDF = async () => {

    try {

      toast.loading("Export PDF...", {
        id: "pdf"
      })

      await new Promise((resolve) =>
        setTimeout(resolve, 1500)
      )

      toast.success(
        "PDF berhasil dibuat",
        {
          id: "pdf"
        }
      )

    } catch (err: any) {

      toast.error(err.message)

    }
  }

  return (
    <div className="bg-white rounded-3xl shadow p-6 space-y-6">

      {/* HEADER */}
      <div className="flex items-center gap-3">

        <div className="w-12 h-12 rounded-2xl bg-blue-100 flex items-center justify-center">

          <DatabaseBackup className="text-blue-600" />

        </div>

        <div>

          <h2 className="text-2xl font-bold">
            Backup & Restore
          </h2>

          <p className="text-gray-500 text-sm">
            Kelola backup dan export data sistem
          </p>

        </div>

      </div>

      {/* LAST BACKUP */}
      {settings?.last_backup_at && (

        <div className="
          bg-blue-50
          border
          border-blue-100
          rounded-2xl
          p-4
          text-sm
          text-blue-700
        ">

          Backup terakhir:
          {" "}
          {new Date(
            settings.last_backup_at
          ).toLocaleString("id-ID")}

        </div>

      )}

      {/* ACTION */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

        {/* BACKUP */}
        <button
          onClick={handleBackup}
          className="
            bg-blue-600
            hover:bg-blue-700
            text-white
            rounded-2xl
            p-5
            text-left
            transition
          "
        >

          <h3 className="text-xl font-bold">
            Backup Database
          </h3>

          <p className="text-sm opacity-80 mt-2">
            Simpan seluruh data laundry
          </p>

        </button>

        {/* RESTORE */}
        <button
          onClick={handleRestore}
          className="
            bg-red-500
            hover:bg-red-600
            text-white
            rounded-2xl
            p-5
            text-left
            transition
          "
        >

          <h3 className="text-xl font-bold">
            Restore Database
          </h3>

          <p className="text-sm opacity-80 mt-2">
            Kembalikan data dari backup
          </p>

        </button>

        {/* EXCEL */}
        <button
          onClick={handleExportExcel}
          className="
            bg-green-600
            hover:bg-green-700
            text-white
            rounded-2xl
            p-5
            text-left
            transition
          "
        >

          <h3 className="text-xl font-bold">
            Export Excel
          </h3>

          <p className="text-sm opacity-80 mt-2">
            Download laporan excel
          </p>

        </button>

        {/* PDF */}
        <button
          onClick={handleExportPDF}
          className="
            bg-purple-600
            hover:bg-purple-700
            text-white
            rounded-2xl
            p-5
            text-left
            transition
          "
        >

          <h3 className="text-xl font-bold">
            Export PDF
          </h3>

          <p className="text-sm opacity-80 mt-2">
            Download laporan PDF
          </p>

        </button>

      </div>

      {/* INFO */}
      <div className="bg-gray-50 border rounded-2xl p-4 text-sm text-gray-600 space-y-2">

        <p>
          • Backup menyimpan seluruh data transaksi.
        </p>

        <p>
          • Restore akan mengganti data saat ini.
        </p>

        <p>
          • Export Excel cocok untuk laporan keuangan.
        </p>

        <p>
          • Export PDF cocok untuk arsip dan print.
        </p>

      </div>

    </div>
  )
}