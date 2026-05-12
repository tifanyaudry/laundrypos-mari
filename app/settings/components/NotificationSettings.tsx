"use client"

type Props = {
  settings: any
  setSettings?: any
  onSave?: (values: any) => void
}

export default function NotificationSettings({
  settings,
  setSettings,
  onSave
}: Props) {

  // =========================================
  // UPDATE LOCAL / SAVE
  // =========================================

  const updateValue = (
    key: string,
    value: any
  ) => {

    // local state
    if (setSettings) {
      setSettings({
        ...settings,
        [key]: value
      })
    }

    // database save
    if (onSave) {
      onSave({
        [key]: value
      })
    }
  }

  return (
    <div className="bg-white rounded-3xl shadow p-6 space-y-6">

      {/* HEADER */}
      <div>

        <h2 className="text-2xl font-bold">
          Pengaturan Notifikasi
        </h2>

        <p className="text-gray-500 mt-1">
          Atur notifikasi otomatis laundry
        </p>

      </div>

      {/* WHATSAPP */}
      <div className="flex items-center justify-between border rounded-2xl p-4">

        <div>

          <h3 className="font-semibold">
            WhatsApp Notification
          </h3>

          <p className="text-sm text-gray-500">
            Kirim notifikasi WhatsApp otomatis
          </p>

        </div>

        <button
          onClick={() =>
            updateValue(
              "whatsapp_notification",
              !settings?.whatsapp_notification
            )
          }
          className={`
            w-14 h-8 rounded-full transition relative
            ${
              settings?.whatsapp_notification
                ? "bg-green-500"
                : "bg-gray-300"
            }
          `}
        >

          <div
            className={`
              absolute top-1 w-6 h-6 rounded-full bg-white transition
              ${
                settings?.whatsapp_notification
                  ? "right-1"
                  : "left-1"
              }
            `}
          />

        </button>

      </div>

      {/* AUTO PRINT */}
      <div className="flex items-center justify-between border rounded-2xl p-4">

        <div>

          <h3 className="font-semibold">
            Auto Print Invoice
          </h3>

          <p className="text-sm text-gray-500">
            Cetak invoice otomatis setelah transaksi
          </p>

        </div>

        <button
          onClick={() =>
            updateValue(
              "auto_print",
              !settings?.auto_print
            )
          }
          className={`
            w-14 h-8 rounded-full transition relative
            ${
              settings?.auto_print
                ? "bg-blue-500"
                : "bg-gray-300"
            }
          `}
        >

          <div
            className={`
              absolute top-1 w-6 h-6 rounded-full bg-white transition
              ${
                settings?.auto_print
                  ? "right-1"
                  : "left-1"
              }
            `}
          />

        </button>

      </div>

      {/* SMS */}
      <div className="flex items-center justify-between border rounded-2xl p-4">

        <div>

          <h3 className="font-semibold">
            SMS Notification
          </h3>

          <p className="text-sm text-gray-500">
            Kirim SMS ketika laundry selesai
          </p>

        </div>

        <button
          onClick={() =>
            updateValue(
              "sms_notification",
              !settings?.sms_notification
            )
          }
          className={`
            w-14 h-8 rounded-full transition relative
            ${
              settings?.sms_notification
                ? "bg-purple-500"
                : "bg-gray-300"
            }
          `}
        >

          <div
            className={`
              absolute top-1 w-6 h-6 rounded-full bg-white transition
              ${
                settings?.sms_notification
                  ? "right-1"
                  : "left-1"
              }
            `}
          />

        </button>

      </div>

      {/* EMAIL */}
      <div className="flex items-center justify-between border rounded-2xl p-4">

        <div>

          <h3 className="font-semibold">
            Email Notification
          </h3>

          <p className="text-sm text-gray-500">
            Kirim email invoice otomatis
          </p>

        </div>

        <button
          onClick={() =>
            updateValue(
              "email_notification",
              !settings?.email_notification
            )
          }
          className={`
            w-14 h-8 rounded-full transition relative
            ${
              settings?.email_notification
                ? "bg-orange-500"
                : "bg-gray-300"
            }
          `}
        >

          <div
            className={`
              absolute top-1 w-6 h-6 rounded-full bg-white transition
              ${
                settings?.email_notification
                  ? "right-1"
                  : "left-1"
              }
            `}
          />

        </button>

      </div>

      {/* STATUS */}
      <div className="
        bg-blue-50
        border border-blue-100
        rounded-2xl
        p-4
      ">

        <p className="text-sm text-blue-700">

          Sistem notifikasi membantu owner dan pelanggan
          memonitor status laundry secara realtime.

        </p>

      </div>

    </div>
  )
}