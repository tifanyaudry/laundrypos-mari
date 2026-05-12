"use client"

import { useState, useEffect } from "react"

import Sidebar from "@/app/components/sidebar"

import { Menu } from "lucide-react"

import { supabase } from "@/lib/supabase"

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts"

export default function DashboardPage() {

  const [open, setOpen] = useState(false)

  const [loading, setLoading] =
    useState(true)

  const [role, setRole] =
    useState("")

  const [stats, setStats] = useState({

    kas: 0,

    order: 0,

    masuk: 0,

    selesai: 0,

    belum: 0,

  })

  // =====================================
  // CUSTOMER STATS
  // =====================================

  const [customerStats, setCustomerStats] =
    useState({

      total: 0,

      newMonth: 0,

    })

  const [chartData, setChartData] =
    useState<any[]>([])

  // =====================================
  // FETCH DATA
  // =====================================

  const fetchData = async () => {

    setLoading(true)

    // =====================================
    // USER ROLE
    // =====================================

    const {
      data: { user }
    } = await supabase.auth.getUser()

    if (user) {

      const { data: profile } =
        await supabase
          .from("users_profile")
          .select("role")
          .eq("id", user.id)
          .single()

      setRole(profile?.role || "")
    }

    // =====================================
    // TODAY
    // =====================================

    const today = new Date()

    today.setHours(0, 0, 0, 0)

    // =====================================
    // ORDERS
    // =====================================

    const { data: orders } =
      await supabase
        .from("orders")
        .select("*")

    // =====================================
    // CUSTOMERS
    // =====================================

    const { data: customers } =
      await supabase
        .from("customers")
        .select("*")

    // =====================================
    // TODAY ORDERS
    // =====================================

    const todayOrders =
      orders?.filter(

        (o) =>
          new Date(o.created_at) >= today

      ) || []

    // =====================================
    // STATS
    // =====================================

    const kas = todayOrders.reduce(

      (sum, o) =>
        sum + Number(o.total_amount || 0),

      0
    )

    const order = todayOrders.length

    const masuk =
      orders?.filter(

        (o) =>
          o.laundry_status === "DITERIMA" ||
          o.laundry_status === "PROSES"

      ).length || 0

    const selesai =
      orders?.filter(

        (o) =>
          o.laundry_status === "SELESAI"

      ).length || 0

    const belum =
      orders?.filter(

        (o) =>
          o.laundry_status === "SELESAI"

      ).length || 0

    setStats({

      kas,

      order,

      masuk,

      selesai,

      belum,

    })

    // =====================================
    // CUSTOMER STATS
    // =====================================

    const totalCustomer =
      customers?.length || 0

    const now = new Date()

    const newMonthCustomer =
      customers?.filter((c) => {

        const d = new Date(c.created_at)

        return (

          d.getMonth() === now.getMonth() &&

          d.getFullYear() === now.getFullYear()

        )

      }).length || 0

    setCustomerStats({

      total: totalCustomer,

      newMonth: newMonthCustomer,

    })

    // =====================================
    // CHART
    // =====================================

    const days = [
      "Min",
      "Sen",
      "Sel",
      "Rab",
      "Kam",
      "Jum",
      "Sab"
    ]

    const startOfWeek = new Date()

    startOfWeek.setDate(
      today.getDate() - today.getDay()
    )

    startOfWeek.setHours(0,0,0,0)

    const result = days.map((d, i) => {

      const total =
        orders
          ?.filter((o) => {

            const date =
              new Date(o.created_at)

            return (

              date >= startOfWeek &&

              date.getDay() === i

            )

          })

          .reduce(

            (sum, o) =>
              sum + Number(o.total_amount || 0),

            0

          ) || 0

      return {

        day: d,

        total

      }

    })

    setChartData(result)

    setLoading(false)
  }

  // =====================================
  // REALTIME
  // =====================================

  useEffect(() => {

    fetchData()

    const channel = supabase

      .channel("realtime-all")

      .on(

        "postgres_changes",

        {
          event: "*",
          schema: "public",
          table: "orders"
        },

        fetchData
      )

      .on(

        "postgres_changes",

        {
          event: "*",
          schema: "public",
          table: "customers"
        },

        fetchData
      )

      .subscribe()

    return () => {

      supabase.removeChannel(channel)

    }

  }, [])

  return (
    <div className="flex min-h-screen bg-gray-100">

      {/* SIDEBAR */}
      <Sidebar open={open} />

      {/* OVERLAY */}
      {open && (
        <div
          className="
            fixed
            inset-0
            bg-black/30
            md:hidden
          "
          onClick={() => setOpen(false)}
        />
      )}

      <div className="flex-1">

        {/* HEADER */}
        <div
          className="
            flex
            items-center
            justify-between
            bg-white
            px-4
            py-3
            shadow-sm
          "
        >

          <button
            onClick={() => setOpen(true)}
            className="md:hidden"
          >
            <Menu />
          </button>

          <div>

            <h1
              className="
                font-semibold
                text-gray-800
                text-lg
              "
            >
              Dashboard
            </h1>

            <p className="text-xs text-gray-400">
              Role: {role}
            </p>

          </div>

          <div
            className="
              text-sm
              text-gray-500
            "
          >
            Laundry POS
          </div>

        </div>

        {/* BODY */}
        <div className="p-4 md:p-6 space-y-6">

          {/* KAS */}
          <div
            className="
              bg-gradient-to-r
              from-blue-600
              to-blue-500
              text-white
              p-6
              rounded-2xl
              shadow
            "
          >

            <p className="text-sm opacity-80">
              Kas Hari Ini
            </p>

            <h2
              className="
                text-3xl
                font-bold
                mt-1
              "
            >
              {loading
                ? "..."
                : `Rp ${stats.kas.toLocaleString()}`
              }
            </h2>

          </div>

          {/* STATS */}
          <div
            className="
              grid
              grid-cols-2
              md:grid-cols-4
              gap-4
            "
          >

            <Stat
              title="Order Hari Ini"
              value={
                loading
                  ? "..."
                  : stats.order
              }
            />

            <Stat
              title="Cucian Masuk"
              value={
                loading
                  ? "..."
                  : stats.masuk
              }
            />

            <Stat
              title="Selesai"
              value={
                loading
                  ? "..."
                  : stats.selesai
              }
            />

            <Stat
              title="Belum Diambil"
              value={
                loading
                  ? "..."
                  : stats.belum
              }
            />

          </div>

          {/* CUSTOMER */}
          <div
            className="
              grid
              grid-cols-2
              gap-4
            "
          >

            <Stat
              title="Total Customer"
              value={
                loading
                  ? "..."
                  : customerStats.total
              }
            />

            <Stat
              title="Customer Bulan Ini"
              value={
                loading
                  ? "..."
                  : customerStats.newMonth
              }
            />

          </div>

          {/* CHART */}
          <div
            className="
              bg-white
              p-5
              rounded-2xl
              shadow-sm
            "
          >

            <h3
              className="
                text-sm
                font-semibold
                text-gray-700
                mb-4
              "
            >
              Grafik Pendapatan Mingguan
            </h3>

            {loading ? (

              <p className="text-gray-400">
                Loading...
              </p>

            ) : (

              <ResponsiveContainer
                width="100%"
                height={250}
              >

                <LineChart data={chartData}>

                  <XAxis
                    dataKey="day"
                    stroke="#9ca3af"
                  />

                  <YAxis
                    stroke="#9ca3af"
                  />

                  <Tooltip />

                  <Line
                    type="monotone"
                    dataKey="total"
                    stroke="#2563eb"
                    strokeWidth={3}
                    dot={false}
                  />

                </LineChart>

              </ResponsiveContainer>

            )}

          </div>

          {/* MENU */}
          <div
            className="
              grid
              grid-cols-3
              md:grid-cols-6
              gap-4
            "
          >

            <MenuCard title="Transaksi" />
            <MenuCard title="Cari" />
            <MenuCard title="Riwayat" />

            {role === "pemilik" && (
              <>
                <MenuCard title="Pelanggan" />
                <MenuCard title="Laporan" />
                <MenuCard title="Setting" />
              </>
            )}

            <MenuCard title="Logout" />

          </div>

        </div>

      </div>

    </div>
  )
}

// =====================================
// STAT
// =====================================

function Stat({
  title,
  value
}: any) {

  return (
    <div
      className="
        bg-white
        p-4
        rounded-2xl
        shadow-sm
        hover:shadow
        transition
      "
    >

      <p
        className="
          text-xs
          text-gray-400
        "
      >
        {title}
      </p>

      <h2
        className="
          text-xl
          font-semibold
          text-gray-800
          mt-1
        "
      >
        {value}
      </h2>

    </div>
  )
}

// =====================================
// MENU CARD
// =====================================

function MenuCard({
  title
}: any) {

  return (
    <div
      className="
        bg-white
        p-4
        rounded-2xl
        shadow-sm
        hover:shadow-md
        hover:-translate-y-1
        transition
        cursor-pointer
        text-center
      "
    >

      <p
        className="
          text-sm
          font-medium
          text-gray-700
        "
      >
        {title}
      </p>

    </div>
  )
}