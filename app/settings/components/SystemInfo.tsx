"use client"

import {
  Database,
  Server,
  ShieldCheck,
  Cpu,
  Globe,
  Clock,
  HardDrive,
  Wifi,
  Activity,
  RefreshCcw,
  UserCog,
  Receipt,
  Wallet
} from "lucide-react"

type Props = {
  settings?: any
  onSave?: (values: any) => void
}

export default function SystemInfo({
  settings,
  onSave
}: Props) {

  const systemInfo = [

    {
      title: "Versi Aplikasi",
      value: "v1.0.0",
      icon: Cpu,
      color: "bg-blue-100 text-blue-600"
    },

    {
      title: "Database",
      value: "Supabase PostgreSQL",
      icon: Database,
      color: "bg-green-100 text-green-600"
    },

    {
      title: "Backend",
      value: "Next.js + TypeScript",
      icon: Server,
      color: "bg-purple-100 text-purple-600"
    },

    {
      title: "Keamanan",
      value: "Role Access Control",
      icon: ShieldCheck,
      color: "bg-yellow-100 text-yellow-600"
    },

    {
      title: "Server Region",
      value: "Asia Southeast",
      icon: Globe,
      color: "bg-pink-100 text-pink-600"
    },

    {
      title: "Waktu Server",
      value: new Date().toLocaleString("id-ID"),
      icon: Clock,
      color: "bg-orange-100 text-orange-600"
    },

    {
      title: "Storage",
      value: "Cloud Storage",
      icon: HardDrive,
      color: "bg-cyan-100 text-cyan-600"
    },

    {
      title: "Koneksi",
      value: navigator.onLine
        ? "Online"
        : "Offline",
      icon: Wifi,
      color: navigator.onLine
        ? "bg-green-100 text-green-600"
        : "bg-red-100 text-red-600"
    },

    {
      title: "Status Sistem",
      value: "Aktif",
      icon: Activity,
      color: "bg-emerald-100 text-emerald-600"
    },

    {
      title: "Auto Backup",
      value: "Enabled",
      icon: RefreshCcw,
      color: "bg-indigo-100 text-indigo-600"
    },

    {
      title: "Manajemen User",
      value: "Enabled",
      icon: UserCog,
      color: "bg-violet-100 text-violet-600"
    },

    {
      title: "Invoice System",
      value: "Thermal Printer",
      icon: Receipt,
      color: "bg-amber-100 text-amber-600"
    },

    {
      title: "Multi Payment",
      value: "Cash / QRIS / Transfer",
      icon: Wallet,
      color: "bg-lime-100 text-lime-600"
    }

  ]

  return (
    <div className="space-y-6">

      {/* MAIN CARD */}
      <div className="bg-white rounded-3xl shadow border overflow-hidden">

        {/* HEADER */}
        <div className="p-6 border-b bg-gray-50">

          <h2 className="text-2xl font-bold">
            Informasi Sistem
          </h2>

          <p className="text-gray-500 mt-1">
            Monitoring aplikasi dan sistem POS laundry
          </p>

        </div>

        {/* CONTENT */}
        <div className="p-6 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">

          {systemInfo.map((item, index) => {

            const Icon = item.icon

            return (

              <div
                key={index}
                className="
                  border
                  rounded-2xl
                  p-5
                  hover:shadow-md
                  transition
                  bg-white
                "
              >

                <div className="flex items-center justify-between">

                  <div>

                    <p className="text-sm text-gray-500">
                      {item.title}
                    </p>

                    <h3 className="text-lg font-bold mt-2 break-words">
                      {item.value}
                    </h3>

                  </div>

                  <div
                    className={`
                      w-14 h-14
                      rounded-2xl
                      flex items-center justify-center
                      ${item.color}
                    `}
                  >

                    <Icon size={26} />

                  </div>

                </div>

              </div>

            )
          })}

        </div>

      </div>

      {/* SYSTEM STATUS */}
      <div className="
        bg-gradient-to-r
        from-blue-600
        to-indigo-600
        rounded-3xl
        shadow
        p-6
        text-white
      ">

        <div className="flex items-center justify-between flex-wrap gap-5">

          <div>

            <h2 className="text-3xl font-bold">
              Smart Laundry POS
            </h2>

            <p className="mt-2 opacity-90">
              Sistem berjalan normal dan siap digunakan
            </p>

          </div>

          <div className="
            bg-white/20
            px-5
            py-3
            rounded-2xl
            backdrop-blur
          ">

            <p className="text-sm opacity-80">
              Status Server
            </p>

            <h3 className="text-2xl font-bold mt-1">
              ONLINE
            </h3>

          </div>

        </div>

      </div>

    </div>
  )
}