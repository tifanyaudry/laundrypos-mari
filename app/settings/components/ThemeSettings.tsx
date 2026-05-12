"use client"

import { useState } from "react"

import {
  Moon,
  Sun,
  Monitor,
  Palette
} from "lucide-react"

type Props = {
  settings: any
  onSave: (values: any) => void
}

export default function ThemeSettings({
  settings,
  onSave
}: Props) {

  // =========================================
  // STATE
  // =========================================

  const [theme, setTheme] = useState(
    settings?.theme || "light"
  )

  const [primaryColor, setPrimaryColor] =
    useState(
      settings?.primary_color || "blue"
    )

  const [enableAnimation, setEnableAnimation] =
    useState(
      settings?.enable_animation ?? true
    )

  const [enableShadow, setEnableShadow] =
    useState(
      settings?.enable_shadow ?? true
    )

  const [compactMode, setCompactMode] =
    useState(
      settings?.compact_mode ?? false
    )

  // =========================================
  // SAVE
  // =========================================

  const handleSave = () => {

    onSave({

      theme,

      primary_color: primaryColor,

      enable_animation: enableAnimation,

      enable_shadow: enableShadow,

      compact_mode: compactMode

    })
  }

  return (
    <div className="bg-white rounded-3xl shadow p-6 space-y-6">

      {/* HEADER */}
      <div>

        <div className="flex items-center gap-3">

          <div className="bg-purple-100 p-3 rounded-2xl">
            <Palette className="text-purple-600" />
          </div>

          <div>

            <h2 className="text-2xl font-bold">
              Theme Settings
            </h2>

            <p className="text-gray-500 text-sm">
              Pengaturan tampilan aplikasi laundry
            </p>

          </div>

        </div>

      </div>

      {/* THEME MODE */}
      <div className="space-y-4">

        <h3 className="font-semibold text-lg">
          Pilih Tema
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

          {/* LIGHT */}
          <button
            onClick={() =>
              setTheme("light")
            }
            className={`
              border
              rounded-2xl
              p-5
              hover:shadow-lg
              transition
              text-left

              ${
                theme === "light"
                  ? "border-2 border-blue-500"
                  : ""
              }
            `}
          >

            <div className="flex items-center gap-3 mb-4">

              <div className="bg-yellow-100 p-3 rounded-xl">
                <Sun className="text-yellow-500" />
              </div>

              <div>

                <p className="font-bold">
                  Light Mode
                </p>

                <p className="text-sm text-gray-500">
                  Tampilan terang
                </p>

              </div>

            </div>

            <div className="h-24 rounded-xl bg-gray-100 border flex items-center justify-center">

              <div className="w-24 h-10 bg-white rounded-lg shadow" />

            </div>

          </button>

          {/* DARK */}
          <button
            onClick={() =>
              setTheme("dark")
            }
            className={`
              border
              rounded-2xl
              p-5
              hover:shadow-lg
              transition
              text-left

              ${
                theme === "dark"
                  ? "border-2 border-blue-500"
                  : ""
              }
            `}
          >

            <div className="flex items-center gap-3 mb-4">

              <div className="bg-gray-900 p-3 rounded-xl">
                <Moon className="text-white" />
              </div>

              <div>

                <p className="font-bold">
                  Dark Mode
                </p>

                <p className="text-sm text-gray-500">
                  Tampilan gelap
                </p>

              </div>

            </div>

            <div className="h-24 rounded-xl bg-gray-900 border flex items-center justify-center">

              <div className="w-24 h-10 bg-gray-700 rounded-lg shadow" />

            </div>

          </button>

          {/* SYSTEM */}
          <button
            onClick={() =>
              setTheme("system")
            }
            className={`
              border
              rounded-2xl
              p-5
              hover:shadow-lg
              transition
              text-left

              ${
                theme === "system"
                  ? "border-2 border-blue-500"
                  : ""
              }
            `}
          >

            <div className="flex items-center gap-3 mb-4">

              <div className="bg-blue-100 p-3 rounded-xl">
                <Monitor className="text-blue-600" />
              </div>

              <div>

                <p className="font-bold">
                  System
                </p>

                <p className="text-sm text-gray-500">
                  Mengikuti perangkat
                </p>

              </div>

            </div>

            <div className="h-24 rounded-xl bg-gradient-to-r from-white to-gray-900 border flex items-center justify-center">

              <div className="w-24 h-10 bg-white rounded-lg shadow" />

            </div>

          </button>

        </div>

      </div>

      {/* COLOR */}
      <div className="space-y-4">

        <h3 className="font-semibold text-lg">
          Warna Utama
        </h3>

        <div className="flex gap-4 flex-wrap">

          <button
            onClick={() =>
              setPrimaryColor("blue")
            }
            className={`
              w-12 h-12 rounded-full
              bg-blue-600
              shadow-lg

              ${
                primaryColor === "blue"
                  ? "border-4 border-black"
                  : "border-4 border-white"
              }
            `}
          />

          <button
            onClick={() =>
              setPrimaryColor("green")
            }
            className={`
              w-12 h-12 rounded-full
              bg-green-600
              shadow-lg

              ${
                primaryColor === "green"
                  ? "border-4 border-black"
                  : "border-4 border-white"
              }
            `}
          />

          <button
            onClick={() =>
              setPrimaryColor("purple")
            }
            className={`
              w-12 h-12 rounded-full
              bg-purple-600
              shadow-lg

              ${
                primaryColor === "purple"
                  ? "border-4 border-black"
                  : "border-4 border-white"
              }
            `}
          />

          <button
            onClick={() =>
              setPrimaryColor("red")
            }
            className={`
              w-12 h-12 rounded-full
              bg-red-500
              shadow-lg

              ${
                primaryColor === "red"
                  ? "border-4 border-black"
                  : "border-4 border-white"
              }
            `}
          />

          <button
            onClick={() =>
              setPrimaryColor("orange")
            }
            className={`
              w-12 h-12 rounded-full
              bg-orange-500
              shadow-lg

              ${
                primaryColor === "orange"
                  ? "border-4 border-black"
                  : "border-4 border-white"
              }
            `}
          />

          <button
            onClick={() =>
              setPrimaryColor("pink")
            }
            className={`
              w-12 h-12 rounded-full
              bg-pink-500
              shadow-lg

              ${
                primaryColor === "pink"
                  ? "border-4 border-black"
                  : "border-4 border-white"
              }
            `}
          />

        </div>

      </div>

      {/* UI OPTIONS */}
      <div className="space-y-4">

        <h3 className="font-semibold text-lg">
          Tampilan Aplikasi
        </h3>

        <div className="space-y-3">

          {/* ANIMATION */}
          <label className="flex items-center justify-between border rounded-2xl p-4">

            <div>

              <p className="font-medium">
                Animasi UI
              </p>

              <p className="text-sm text-gray-500">
                Aktifkan animasi aplikasi
              </p>

            </div>

            <input
              type="checkbox"
              checked={enableAnimation}
              onChange={(e) =>
                setEnableAnimation(
                  e.target.checked
                )
              }
              className="w-5 h-5"
            />

          </label>

          {/* SHADOW */}
          <label className="flex items-center justify-between border rounded-2xl p-4">

            <div>

              <p className="font-medium">
                Shadow Card
              </p>

              <p className="text-sm text-gray-500">
                Tampilkan bayangan pada card
              </p>

            </div>

            <input
              type="checkbox"
              checked={enableShadow}
              onChange={(e) =>
                setEnableShadow(
                  e.target.checked
                )
              }
              className="w-5 h-5"
            />

          </label>

          {/* COMPACT */}
          <label className="flex items-center justify-between border rounded-2xl p-4">

            <div>

              <p className="font-medium">
                Compact Mode
              </p>

              <p className="text-sm text-gray-500">
                Mode tampilan lebih kecil
              </p>

            </div>

            <input
              type="checkbox"
              checked={compactMode}
              onChange={(e) =>
                setCompactMode(
                  e.target.checked
                )
              }
              className="w-5 h-5"
            />

          </label>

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
        Simpan Pengaturan
      </button>

    </div>
  )
}