"use client"

import { useState } from "react"
import toast from "react-hot-toast"

import {
  Shield,
  Lock,
  Database,
  Trash2,
  AlertTriangle,
  RefreshCcw,
  KeyRound,
  UserCog,
  Fingerprint,
  HardDriveDownload,
  FileDown,
  Clock3
} from "lucide-react"

type Props = {
  settings?: any
  onSave?: (values: any) => void
}

export default function SecuritySettings({
  settings,
  onSave
}: Props) {

  const [loading, setLoading] = useState(false)

  const [currentPassword, setCurrentPassword] =
    useState("")

  const [newPassword, setNewPassword] =
    useState("")

  const [confirmPassword, setConfirmPassword] =
    useState("")

  // =========================================
  // RESET SYSTEM
  // =========================================

  const handleReset = async () => {

    const confirmReset = confirm(
      "Yakin ingin reset data transaksi?"
    )

    if (!confirmReset) return

    try {

      setLoading(true)

      // nanti bisa sambung API delete database

      setTimeout(() => {

        toast.success(
          "Reset data berhasil"
        )

        setLoading(false)

      }, 1500)

    } catch (err: any) {

      toast.error(err.message)

      setLoading(false)
    }
  }

  // =========================================
  // BACKUP
  // =========================================

  const handleBackup = async () => {

    try {

      setLoading(true)

      setTimeout(() => {

        toast.success(
          "Backup database berhasil"
        )

        setLoading(false)

      }, 1200)

    } catch (err: any) {

      toast.error(err.message)

      setLoading(false)
    }
  }

  // =========================================
  // CHANGE PASSWORD
  // =========================================

  const handleChangePassword = async () => {

    if (!currentPassword)
      return toast.error(
        "Masukkan password lama"
      )

    if (!newPassword)
      return toast.error(
        "Masukkan password baru"
      )

    if (newPassword.length < 6)
      return toast.error(
        "Password minimal 6 karakter"
      )

    if (newPassword !== confirmPassword)
      return toast.error(
        "Konfirmasi password tidak cocok"
      )

    try {

      setLoading(true)

      setTimeout(() => {

        toast.success(
          "Password berhasil diperbarui"
        )

        setCurrentPassword("")
        setNewPassword("")
        setConfirmPassword("")

        setLoading(false)

      }, 1200)

    } catch (err: any) {

      toast.error(err.message)

      setLoading(false)
    }
  }

  // =========================================
  // EXPORT
  // =========================================

  const handleExport = async (
    type: string
  ) => {

    try {

      setLoading(true)

      setTimeout(() => {

        toast.success(
          `Export ${type} berhasil`
        )

        setLoading(false)

      }, 1000)

    } catch (err: any) {

      toast.error(err.message)

      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">

      {/* HEADER */}
      <div>

        <h2 className="text-2xl font-bold">
          Keamanan Sistem
        </h2>

        <p className="text-gray-500 mt-1">
          Pengaturan keamanan dan backup aplikasi laundry.
        </p>

      </div>

      {/* SECURITY CARD */}
      <div className="bg-white rounded-3xl shadow p-6 border">

        <div className="flex items-center gap-3 mb-5">

          <div className="bg-blue-100 p-3 rounded-2xl">

            <Shield className="text-blue-600" />

          </div>

          <div>

            <h3 className="font-bold text-lg">
              Proteksi Sistem
            </h3>

            <p className="text-gray-500 text-sm">
              Keamanan aplikasi dan database
            </p>

          </div>

        </div>

        <div className="space-y-4">

          {/* PASSWORD */}
          <div className="border rounded-2xl p-5 space-y-4">

            <div className="flex items-center gap-3">

              <div className="bg-gray-100 p-2 rounded-xl">
                <Lock size={18} />
              </div>

              <div>

                <p className="font-semibold">
                  Ganti Password
                </p>

                <p className="text-sm text-gray-500">
                  Update password akun aplikasi
                </p>

              </div>

            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

              <input
                type="password"
                placeholder="Password lama"
                value={currentPassword}
                onChange={(e) =>
                  setCurrentPassword(
                    e.target.value
                  )
                }
                className="
                  border
                  rounded-2xl
                  px-4
                  py-3
                  outline-none
                "
              />

              <input
                type="password"
                placeholder="Password baru"
                value={newPassword}
                onChange={(e) =>
                  setNewPassword(
                    e.target.value
                  )
                }
                className="
                  border
                  rounded-2xl
                  px-4
                  py-3
                  outline-none
                "
              />

              <input
                type="password"
                placeholder="Konfirmasi password"
                value={confirmPassword}
                onChange={(e) =>
                  setConfirmPassword(
                    e.target.value
                  )
                }
                className="
                  border
                  rounded-2xl
                  px-4
                  py-3
                  outline-none
                "
              />

            </div>

            <button
              onClick={handleChangePassword}
              disabled={loading}
              className="
                bg-blue-600
                hover:bg-blue-700
                text-white
                px-5
                py-3
                rounded-2xl
              "
            >
              Simpan Password
            </button>

          </div>

          {/* BACKUP */}
          <div className="border rounded-2xl p-4 flex justify-between items-center">

            <div className="flex items-center gap-3">

              <div className="bg-green-100 p-2 rounded-xl">
                <Database
                  size={18}
                  className="text-green-600"
                />
              </div>

              <div>

                <p className="font-semibold">
                  Backup Database
                </p>

                <p className="text-sm text-gray-500">
                  Simpan backup seluruh data laundry
                </p>

              </div>

            </div>

            <button
              onClick={handleBackup}
              disabled={loading}
              className="
                bg-green-600
                hover:bg-green-700
                text-white
                px-4
                py-2
                rounded-xl
                text-sm
              "
            >
              Backup
            </button>

          </div>

          {/* EXPORT */}
          <div className="border rounded-2xl p-5">

            <div className="flex items-center gap-3 mb-5">

              <div className="bg-purple-100 p-2 rounded-xl">

                <FileDown
                  size={18}
                  className="text-purple-600"
                />

              </div>

              <div>

                <p className="font-semibold">
                  Export Data
                </p>

                <p className="text-sm text-gray-500">
                  Export laporan dan transaksi laundry
                </p>

              </div>

            </div>

            <div className="flex gap-3 flex-wrap">

              <button
                onClick={() =>
                  handleExport("Excel")
                }
                className="
                  bg-green-600
                  hover:bg-green-700
                  text-white
                  px-4
                  py-2
                  rounded-xl
                "
              >
                Export Excel
              </button>

              <button
                onClick={() =>
                  handleExport("PDF")
                }
                className="
                  bg-red-600
                  hover:bg-red-700
                  text-white
                  px-4
                  py-2
                  rounded-xl
                "
              >
                Export PDF
              </button>

            </div>

          </div>

          {/* RESET */}
          <div className="border border-red-200 bg-red-50 rounded-2xl p-4 flex justify-between items-center">

            <div className="flex items-center gap-3">

              <div className="bg-red-100 p-2 rounded-xl">
                <Trash2
                  size={18}
                  className="text-red-600"
                />
              </div>

              <div>

                <p className="font-semibold text-red-600">
                  Reset Data Transaksi
                </p>

                <p className="text-sm text-red-500">
                  Menghapus seluruh data transaksi laundry
                </p>

              </div>

            </div>

            <button
              onClick={handleReset}
              disabled={loading}
              className="
                bg-red-600
                hover:bg-red-700
                text-white
                px-4
                py-2
                rounded-xl
                text-sm
              "
            >
              Reset
            </button>

          </div>

        </div>

      </div>

      {/* SECURITY INFO */}
      <div className="bg-yellow-50 border border-yellow-200 rounded-3xl p-6">

        <div className="flex gap-4">

          <div className="bg-yellow-100 p-3 rounded-2xl h-fit">

            <AlertTriangle className="text-yellow-600" />

          </div>

          <div>

            <h3 className="font-bold text-yellow-700">
              Informasi Keamanan
            </h3>

            <div className="mt-3 space-y-2 text-sm text-yellow-700">

              <p>
                • Backup database secara berkala
              </p>

              <p>
                • Gunakan password yang kuat
              </p>

              <p>
                • Batasi akses user kasir
              </p>

              <p>
                • Hindari reset data tanpa backup
              </p>

              <p>
                • Gunakan role access control
              </p>

            </div>

          </div>

        </div>

      </div>

      {/* SYSTEM STATUS */}
      <div className="bg-white rounded-3xl shadow p-6 border">

        <div className="flex items-center gap-3 mb-5">

          <div className="bg-purple-100 p-3 rounded-2xl">

            <RefreshCcw className="text-purple-600" />

          </div>

          <div>

            <h3 className="font-bold text-lg">
              Status Sistem
            </h3>

            <p className="text-gray-500 text-sm">
              Monitoring keamanan aplikasi
            </p>

          </div>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

          {/* DATABASE */}
          <div className="border rounded-2xl p-4">

            <p className="text-sm text-gray-500">
              Database
            </p>

            <div className="flex items-center gap-2 mt-2">

              <div className="w-3 h-3 rounded-full bg-green-500" />

              <p className="font-semibold">
                Online
              </p>

            </div>

          </div>

          {/* BACKUP */}
          <div className="border rounded-2xl p-4">

            <p className="text-sm text-gray-500">
              Backup Status
            </p>

            <div className="flex items-center gap-2 mt-2">

              <div className="w-3 h-3 rounded-full bg-blue-500" />

              <p className="font-semibold">
                Aktif
              </p>

            </div>

          </div>

          {/* SECURITY */}
          <div className="border rounded-2xl p-4">

            <p className="text-sm text-gray-500">
              Security Level
            </p>

            <div className="flex items-center gap-2 mt-2">

              <div className="w-3 h-3 rounded-full bg-purple-500" />

              <p className="font-semibold">
                Tinggi
              </p>

            </div>

          </div>

        </div>

      </div>

      {/* ACCESS CONTROL */}
      <div className="bg-white rounded-3xl shadow p-6 border">

        <div className="flex items-center gap-3 mb-6">

          <div className="bg-indigo-100 p-3 rounded-2xl">

            <UserCog className="text-indigo-600" />

          </div>

          <div>

            <h3 className="font-bold text-lg">
              Hak Akses User
            </h3>

            <p className="text-gray-500 text-sm">
              Monitoring role dan keamanan user
            </p>

          </div>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">

          <div className="border rounded-2xl p-4">

            <p className="text-sm text-gray-500">
              Owner
            </p>

            <p className="font-bold text-xl mt-2">
              Full Access
            </p>

          </div>

          <div className="border rounded-2xl p-4">

            <p className="text-sm text-gray-500">
              Admin
            </p>

            <p className="font-bold text-xl mt-2">
              Management
            </p>

          </div>

          <div className="border rounded-2xl p-4">

            <p className="text-sm text-gray-500">
              Kasir
            </p>

            <p className="font-bold text-xl mt-2">
              Transaksi
            </p>

          </div>

          <div className="border rounded-2xl p-4">

            <p className="text-sm text-gray-500">
              Operator
            </p>

            <p className="font-bold text-xl mt-2">
              Laundry
            </p>

          </div>

        </div>

      </div>

      {/* AUDIT LOG */}
      <div className="bg-white rounded-3xl shadow p-6 border">

        <div className="flex items-center gap-3 mb-6">

          <div className="bg-cyan-100 p-3 rounded-2xl">

            <Clock3 className="text-cyan-600" />

          </div>

          <div>

            <h3 className="font-bold text-lg">
              Aktivitas Sistem
            </h3>

            <p className="text-gray-500 text-sm">
              Monitoring aktivitas keamanan aplikasi
            </p>

          </div>

        </div>

        <div className="space-y-4">

          <div className="border rounded-2xl p-4 flex justify-between">

            <div className="flex items-center gap-3">

              <Fingerprint className="text-blue-600" />

              <div>

                <p className="font-semibold">
                  Login berhasil
                </p>

                <p className="text-sm text-gray-500">
                  Owner login ke sistem
                </p>

              </div>

            </div>

            <p className="text-sm text-gray-400">
              Hari ini
            </p>

          </div>

          <div className="border rounded-2xl p-4 flex justify-between">

            <div className="flex items-center gap-3">

              <HardDriveDownload className="text-green-600" />

              <div>

                <p className="font-semibold">
                  Backup database
                </p>

                <p className="text-sm text-gray-500">
                  Backup otomatis berhasil
                </p>

              </div>

            </div>

            <p className="text-sm text-gray-400">
              1 jam lalu
            </p>

          </div>

        </div>

      </div>

    </div>
  )
}