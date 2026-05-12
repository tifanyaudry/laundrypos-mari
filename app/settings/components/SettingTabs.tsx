"use client"

import {
  Store,
  CreditCard,
  Printer,
  Bell,
  Receipt,
  Shield,
  Database,
  Palette,
  Settings2
} from "lucide-react"

type Props = {
  activeTab: string
  setActiveTab: (tab: string) => void
}

const tabs = [
  {
    key: "store",
    label: "Toko",
    icon: Store
  },
  {
    key: "payment",
    label: "Pembayaran",
    icon: CreditCard
  },
  {
    key: "printer",
    label: "Printer",
    icon: Printer
  },
  {
    key: "notification",
    label: "Notifikasi",
    icon: Bell
  },
  {
    key: "invoice",
    label: "Invoice",
    icon: Receipt
  },
  {
    key: "security",
    label: "Keamanan",
    icon: Shield
  },
  {
    key: "backup",
    label: "Backup",
    icon: Database
  },
  {
    key: "theme",
    label: "Tema",
    icon: Palette
  },
  {
    key: "system",
    label: "Sistem",
    icon: Settings2
  }
]

export default function SettingTabs({
  activeTab,
  setActiveTab
}: Props) {

  return (
    <div className="flex gap-3 flex-wrap">

      {tabs.map((tab) => {

        const Icon = tab.icon

        return (

          <button
            key={tab.key}
            onClick={() =>
              setActiveTab(tab.key)
            }
            className={`
              flex items-center gap-2
              px-5 py-3
              rounded-2xl
              text-sm
              font-medium
              transition-all

              ${
                activeTab === tab.key
                  ? "bg-blue-600 text-white shadow-lg scale-[1.02]"
                  : "bg-white border hover:bg-gray-50"
              }
            `}
          >

            <Icon size={18} />

            {tab.label}

          </button>

        )
      })}

    </div>
  )
}