"use client"

import { useState } from "react"

import {
  Smartphone,
  Wifi,
  Download,
  Palette,
  AppWindow
} from "lucide-react"

type Props = {
  settings: any
  onSave: (values: any) => void
}

export default function PWASettings({
  settings,
  onSave
}: Props) {

  // =========================================
  // STATE
  // =========================================

  const [pwaName, setPwaName] =
    useState(
      settings?.pwa_name ||
      "Smart Laundry POS"
    )

  const [pwaShortName, setPwaShortName] =
    useState(
      settings?.pwa_short_name ||
      "LaundryPOS"
    )

  const [themeColor, setThemeColor] =
    useState(
      settings?.theme_color ||
      "#2563eb"
    )

  const [backgroundColor, setBackgroundColor] =
    useState(
      settings?.background_color ||
      "#ffffff"
    )

  const [enableOfflineMode, setEnableOfflineMode] =
    useState(
      settings?.enable_offline_mode ?? true
    )

  const [enableInstallPrompt, setEnableInstallPrompt] =
    useState(
      settings?.enable_install_prompt ?? true
    )

  // =========================================
  // SAVE
  // =========================================

  const handleSave = () => {

    onSave({

      pwa_name: pwaName,

      pwa_short_name: pwaShortName,

      theme_color: themeColor,

      background_color: backgroundColor,

      enable_offline_mode: enableOfflineMode,

      enable_install_prompt: enableInstallPrompt

    })
  }

  return (
    <div className="bg-white rounded-3xl shadow p-6 space-y-6">

      {/* HEADER */}
      <div>

        <div className="flex items-center gap-3">

          <div className="bg-blue-100 p-3 rounded-2xl">
            <Smartphone className="text-blue-600" />
          </div>

          <div>

            <h2 className="text-2xl font-bold">
              PWA Settings
            </h2>

            <p className="text-gray-500 text-sm">
              Pengaturan Progressive Web App Laundry POS
            </p>

          </div>

        </div>

      </div>

      {/* APP INFO */}
      <div className="space-y-4">

        <h3 className="font-semibold text-lg">
          Informasi Aplikasi
        </h3>

        {/* APP NAME */}
        <div className="space-y-2">

          <label className="text-sm font-medium">
            MariLaundPOS
          </label>

          <input
            type="text"
            value={pwaName}
            onChange={(e) =>
              setPwaName(e.target.value)
            }
            placeholder="MariLaundPOS"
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

        {/* SHORT NAME */}
        <div className="space-y-2">

          <label className="text-sm font-medium">
            Nama Pendek
          </label>

          <input
            type="text"
            value={pwaShortName}
            onChange={(e) =>
              setPwaShortName(e.target.value)
            }
            placeholder="LaundryPOS"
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

      {/* COLOR */}
      <div className="space-y-4">

        <h3 className="font-semibold text-lg">
          Warna Aplikasi
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

          {/* THEME COLOR */}
          <div className="space-y-2">

            <label className="text-sm font-medium">
              Theme Color
            </label>

            <div className="flex items-center gap-3 border rounded-2xl px-4 py-3">

              <Palette />

              <input
                type="color"
                value={themeColor}
                onChange={(e) =>
                  setThemeColor(e.target.value)
                }
                className="w-16 h-10 border-none bg-transparent"
              />

              <span className="font-medium">
                {themeColor}
              </span>

            </div>

          </div>

          {/* BG COLOR */}
          <div className="space-y-2">

            <label className="text-sm font-medium">
              Background Color
            </label>

            <div className="flex items-center gap-3 border rounded-2xl px-4 py-3">

              <Palette />

              <input
                type="color"
                value={backgroundColor}
                onChange={(e) =>
                  setBackgroundColor(e.target.value)
                }
                className="w-16 h-10 border-none bg-transparent"
              />

              <span className="font-medium">
                {backgroundColor}
              </span>

            </div>

          </div>

        </div>

      </div>

      {/* FEATURES */}
      <div className="space-y-4">

        <h3 className="font-semibold text-lg">
          Fitur PWA
        </h3>

        <div className="space-y-3">

          {/* OFFLINE */}
          <label className="flex items-center justify-between border rounded-2xl p-4">

            <div className="flex items-start gap-3">

              <div className="bg-green-100 p-2 rounded-xl">
                <Wifi className="text-green-600" />
              </div>

              <div>

                <p className="font-medium">
                  Offline Mode
                </p>

                <p className="text-sm text-gray-500">
                  Aplikasi tetap berjalan saat internet terputus
                </p>

              </div>

            </div>

            <input
              type="checkbox"
              checked={enableOfflineMode}
              onChange={(e) =>
                setEnableOfflineMode(
                  e.target.checked
                )
              }
              className="w-5 h-5"
            />

          </label>

          {/* INSTALL */}
          <label className="flex items-center justify-between border rounded-2xl p-4">

            <div className="flex items-start gap-3">

              <div className="bg-blue-100 p-2 rounded-xl">
                <Download className="text-blue-600" />
              </div>

              <div>

                <p className="font-medium">
                  Install Prompt
                </p>

                <p className="text-sm text-gray-500">
                  Tampilkan popup install aplikasi
                </p>

              </div>

            </div>

            <input
              type="checkbox"
              checked={enableInstallPrompt}
              onChange={(e) =>
                setEnableInstallPrompt(
                  e.target.checked
                )
              }
              className="w-5 h-5"
            />

          </label>

          {/* FULLSCREEN */}
          <div className="flex items-center justify-between border rounded-2xl p-4">

            <div className="flex items-start gap-3">

              <div className="bg-purple-100 p-2 rounded-xl">
                <AppWindow className="text-purple-600" />
              </div>

              <div>

                <p className="font-medium">
                  Fullscreen PWA
                </p>

                <p className="text-sm text-gray-500">
                  Aplikasi tampil fullscreen seperti mobile app
                </p>

              </div>

            </div>

            <div className="
              px-3 py-1
              bg-green-100
              text-green-700
              rounded-xl
              text-sm
              font-medium
            ">
              Active
            </div>

          </div>

        </div>

      </div>

      {/* PREVIEW */}
      <div className="space-y-4">

        <h3 className="font-semibold text-lg">
          Preview App
        </h3>

        <div className="
          border
          rounded-3xl
          p-6
          flex
          items-center
          gap-4
        ">

          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center text-white font-bold text-xl"
            style={{
              backgroundColor: themeColor
            }}
          >
            L
          </div>

          <div>

            <h4 className="font-bold text-lg">
              {pwaName}
            </h4>

            <p className="text-gray-500 text-sm">
              {pwaShortName}
            </p>

          </div>

        </div>

      </div>

      {/* SAVE */}
      <button
        onClick={handleSave}
        className="
          w-full
          bg-blue-600
          hover:bg-blue-700
          text-white
          py-4
          rounded-2xl
          font-semibold
          transition
        "
      >
        Simpan Pengaturan PWA
      </button>

    </div>
  )
}