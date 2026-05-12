"use client"

import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabase"
import Sidebar from "@/app/components/sidebar"
import toast from "react-hot-toast"

export default function NotificationPage() {

  const [notifications, setNotifications] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  // =========================================
  // LOAD NOTIFICATION
  // =========================================

  const loadNotifications = async () => {

    setLoading(true)

    const { data, error } = await supabase
      .from("notifications")
      .select("*")
      .order("created_at", {
        ascending: false
      })

    if (error) {
      toast.error(error.message)
      setLoading(false)
      return
    }

    setNotifications(data || [])

    setLoading(false)
  }

  useEffect(() => {
    loadNotifications()
  }, [])

  // =========================================
  // MARK READ
  // =========================================

  const markAsRead = async (id: string) => {

    const { error } = await supabase
      .from("notifications")
      .update({
        is_read: true
      })
      .eq("id", id)

    if (error) {
      toast.error(error.message)
      return
    }

    loadNotifications()
  }

  // =========================================
  // DELETE
  // =========================================

  const deleteNotification = async (
    id: string
  ) => {

    const ok = confirm(
      "Hapus notifikasi?"
    )

    if (!ok) return

    const { error } = await supabase
      .from("notifications")
      .delete()
      .eq("id", id)

    if (error) {
      toast.error(error.message)
      return
    }

    toast.success("Notifikasi dihapus")

    loadNotifications()
  }

  // =========================================
  // COLOR
  // =========================================

  const getTypeColor = (type: string) => {

    switch (type) {

      case "SUCCESS":
        return "bg-green-100 text-green-700"

      case "WARNING":
        return "bg-yellow-100 text-yellow-700"

      case "ERROR":
        return "bg-red-100 text-red-700"

      default:
        return "bg-blue-100 text-blue-700"
    }
  }

  return (
    <div className="flex min-h-screen bg-gray-100">

      {/* SIDEBAR */}
      <Sidebar />

      {/* CONTENT */}
      <div className="flex-1 p-6 space-y-6">

        {/* HEADER */}
        <div>

          <h1 className="text-3xl font-bold">
            Notifikasi
          </h1>

          <p className="text-gray-500 mt-1">
            Informasi aktivitas laundry
          </p>

        </div>

        {/* LOADING */}
        {loading ? (

          <div className="
            bg-white
            rounded-3xl
            p-20
            text-center
            shadow
          ">
            Loading...
          </div>

        ) : notifications.length === 0 ? (

          <div className="
            bg-white
            rounded-3xl
            p-20
            text-center
            shadow
            text-gray-500
          ">
            Belum ada notifikasi
          </div>

        ) : (

          <div className="space-y-4">

            {notifications.map((item) => (

              <div
                key={item.id}
                className={`
                  bg-white
                  rounded-3xl
                  shadow
                  p-5
                  border-l-4
                  ${
                    item.is_read
                      ? "opacity-70 border-gray-300"
                      : "border-blue-500"
                  }
                `}
              >

                <div className="
                  flex
                  justify-between
                  items-start
                  gap-4
                ">

                  <div className="space-y-3 flex-1">

                    {/* TYPE */}
                    <div
                      className={`
                        inline-block
                        px-3
                        py-1
                        rounded-xl
                        text-xs
                        font-semibold
                        ${getTypeColor(item.type)}
                      `}
                    >
                      {item.type}
                    </div>

                    {/* TITLE */}
                    <div>

                      <h2 className="text-lg font-bold">
                        {item.title}
                      </h2>

                      <p className="text-gray-600 mt-1">
                        {item.message}
                      </p>

                    </div>

                    {/* DATE */}
                    <p className="text-sm text-gray-400">

                      {new Date(
                        item.created_at
                      ).toLocaleString("id-ID")}

                    </p>

                  </div>

                  {/* ACTION */}
                  <div className="
                    flex
                    flex-col
                    gap-2
                  ">

                    {!item.is_read && (
                      <button
                        onClick={() =>
                          markAsRead(item.id)
                        }
                        className="
                          px-4
                          py-2
                          bg-blue-600
                          text-white
                          rounded-xl
                          text-sm
                        "
                      >
                        Tandai Dibaca
                      </button>
                    )}

                    <button
                      onClick={() =>
                        deleteNotification(item.id)
                      }
                      className="
                        px-4
                        py-2
                        bg-red-50
                        text-red-500
                        rounded-xl
                        text-sm
                      "
                    >
                      Hapus
                    </button>

                  </div>

                </div>

              </div>

            ))}

          </div>

        )}

      </div>

    </div>
  )
}