"use client"

import { useEffect, useState } from "react"

import Sidebar from "@/app/components/sidebar"
import { supabase } from "@/lib/supabase"

import SettingTabs from "./components/SettingTabs"

import StoreForm from "./components/StoreForm"
import PrinterSettings from "./components/PrinterSettings"
import NotificationSettings from "./components/NotificationSettings"
import PaymentSettings from "./components/PaymentSettings"
import SecuritySettings from "./components/SecuritySettings"
import BackupSettings from "./components/BackupSettings"
import ThemeSettings from "./components/ThemeSettings"
import InvoiceSettings from "./components/InvoiceSettings"
import SystemInfo from "./components/SystemInfo"
import PWASettings from "./components/PWASettings"

export default function SettingsPage() {

  const [settings, setSettings] =
    useState<any>(null)

  const [activeTab, setActiveTab] =
    useState("store")

  const [loading, setLoading] =
    useState(true)

  // =========================================
  // LOAD SETTINGS
  // =========================================

  const loadSettings = async () => {

    setLoading(true)

    const { data } = await supabase
      .from("settings")
      .select("*")
      .limit(1)
      .single()

    setSettings(data)

    setLoading(false)
  }

  useEffect(() => {
    loadSettings()
  }, [])

  // =========================================
  // UPDATE SETTINGS
  // =========================================

  const updateSettings = async (
    values: any
  ) => {

    if (!settings?.id) return

    const { error } = await supabase
      .from("settings")
      .update({

        ...values,

        updated_at: new Date()

      })
      .eq("id", settings.id)

    if (!error) {
      loadSettings()
    }
  }

  // =========================================
  // LOADING
  // =========================================

  if (loading) {

    return (
      <div className="flex min-h-screen bg-gray-100">

        <Sidebar />

        <div className="flex-1 p-10">

          <div
            className="
              bg-white
              rounded-3xl
              shadow
              p-20
              text-center
            "
          >
            Loading...
          </div>

        </div>

      </div>
    )
  }

  return (
    <div className="flex min-h-screen bg-gray-100">

      <Sidebar />

      <div className="flex-1 p-6 space-y-6">

        {/* HEADER */}
        <div>

          <h1 className="text-4xl font-bold">
            Pengaturan Sistem
          </h1>

          <p className="text-gray-500 mt-2">
            Konfigurasi aplikasi laundry POS berbasis PWA
          </p>

        </div>

        {/* TABS */}
        <SettingTabs
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        />

        {/* CONTENT */}
        <div className="space-y-6">

          {/* STORE */}
          {activeTab === "store" && (
            <StoreForm
              settings={settings}
              onSave={updateSettings}
            />
          )}

          {/* PRINTER */}
          {activeTab === "printer" && (
            <PrinterSettings
              settings={settings}
              onSave={updateSettings}
            />
          )}

          {/* NOTIFICATION */}
          {activeTab === "notification" && (
            <NotificationSettings
              settings={settings}
              onSave={updateSettings}
            />
          )}

          {/* PAYMENT */}
          {activeTab === "payment" && (
            <PaymentSettings
              settings={settings}
              onSave={updateSettings}
            />
          )}

          {/* SECURITY */}
          {activeTab === "security" && (
            <SecuritySettings />
          )}

          {/* BACKUP */}
          {activeTab === "backup" && (
            <BackupSettings />
          )}

          {/* THEME */}
          {activeTab === "theme" && (
            <ThemeSettings
              settings={settings}
              onSave={updateSettings}
            />
          )}

          {/* INVOICE */}
          {activeTab === "invoice" && (
            <InvoiceSettings
              settings={settings}
              onSave={updateSettings}
            />
          )}

          {/* PWA */}
          {activeTab === "pwa" && (
            <PWASettings
              settings={settings}
              onSave={updateSettings}
            />
          )}

          {/* SYSTEM */}
          {activeTab === "system" && (
            <SystemInfo />
          )}

        </div>

      </div>

    </div>
  )
}