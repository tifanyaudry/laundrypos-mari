"use client"

import { useEffect, useMemo, useState } from "react"

import Sidebar from "@/app/components/sidebar"

import {
  Menu,
  Plus,
  Search,
  Pencil,
  Trash2,
  User,
  Phone,
  MapPin,
  Wallet,
  ShoppingBag
} from "lucide-react"

import { supabase } from "@/lib/supabase"

import toast from "react-hot-toast"

// =========================================
// TYPE
// =========================================

type Customer = {
  id: string

  name: string

  phone: string

  address?: string

  member_code?: string

  total_orders?: number

  total_spending?: number

  customer_status?: string

  last_order_at?: string

  created_at: string
}

// =========================================
// PAGE
// =========================================

export default function CustomersPage() {

  const [open, setOpen] = useState(false)

  const [customers, setCustomers] = useState<Customer[]>([])

  const [loading, setLoading] = useState(true)

  const [saving, setSaving] = useState(false)

  const [search, setSearch] = useState("")

  const [showForm, setShowForm] = useState(false)

  const [editId, setEditId] =
    useState<string | null>(null)

  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: ""
  })

  // =========================================
  // FETCH
  // =========================================

  const fetchCustomers = async () => {

    try {

      setLoading(true)

      const { data, error } =
        await supabase
          .from("customers")
          .select("*")
          .order("created_at", {
            ascending: false
          })

      if (error) throw error

      setCustomers(data || [])

    } catch (err: any) {

      toast.error(err.message)

    } finally {

      setLoading(false)

    }
  }

  useEffect(() => {
    fetchCustomers()
  }, [])

  // =========================================
  // FILTER
  // =========================================

  const filteredCustomers = useMemo(() => {

    return customers.filter((c) =>

      (
        c.name +
        c.phone +
        (c.address || "") +
        (c.member_code || "")
      )
        .toLowerCase()
        .includes(search.toLowerCase())

    )

  }, [customers, search])

  // =========================================
  // SUBMIT
  // =========================================

  const handleSubmit = async () => {

    try {

      if (!form.name || !form.phone) {

        return toast.error(
          "Nama & No HP wajib diisi"
        )

      }

      setSaving(true)

      // =====================================
      // EDIT
      // =====================================

      if (editId) {

        const { error } = await supabase
          .from("customers")
          .update({
            name: form.name,
            phone: form.phone,
            address: form.address,
            updated_at: new Date()
          })
          .eq("id", editId)

        if (error) throw error

        toast.success(
          "Customer berhasil diupdate"
        )

      } else {

        // =====================================
        // CHECK PHONE
        // =====================================

        const { data: existing } =
          await supabase
            .from("customers")
            .select("id")
            .eq("phone", form.phone)
            .maybeSingle()

        if (existing) {

          setSaving(false)

          return toast.error(
            "Nomor HP sudah digunakan"
          )
        }

        // =====================================
        // MEMBER CODE
        // =====================================

        const memberCode =
          `MBR-${Date.now()
            .toString()
            .slice(-5)}`

        // =====================================
        // INSERT
        // =====================================

        const { error } = await supabase
          .from("customers")
          .insert({
            name: form.name,

            phone: form.phone,

            address: form.address,

            member_code: memberCode,

            total_orders: 0,

            total_spending: 0,

            customer_status: "ACTIVE"
          })

        if (error) throw error

        toast.success(
          "Customer berhasil ditambahkan"
        )
      }

      // =====================================
      // RESET
      // =====================================

      setForm({
        name: "",
        phone: "",
        address: ""
      })

      setEditId(null)

      setShowForm(false)

      fetchCustomers()

    } catch (err: any) {

      toast.error(err.message)

    } finally {

      setSaving(false)

    }
  }

  // =========================================
  // EDIT
  // =========================================

  const handleEdit = (customer: Customer) => {

    setForm({
      name: customer.name,
      phone: customer.phone,
      address: customer.address || ""
    })

    setEditId(customer.id)

    setShowForm(true)
  }

  // =========================================
  // DELETE
  // =========================================

  const handleDelete = async (
    id: string
  ) => {

    const confirmDelete = confirm(
      "Hapus customer?"
    )

    if (!confirmDelete) return

    try {

      const { error } = await supabase
        .from("customers")
        .delete()
        .eq("id", id)

      if (error) throw error

      toast.success(
        "Customer berhasil dihapus"
      )

      fetchCustomers()

    } catch (err: any) {

      toast.error(err.message)

    }
  }

  // =========================================
  // STATS
  // =========================================

  const totalCustomers =
    customers.length

  const activeCustomers =
    customers.filter(
      (c) =>
        c.customer_status === "ACTIVE"
    ).length

  const totalSpending =
    customers.reduce(
      (sum, c) =>
        sum +
        Number(c.total_spending || 0),
      0
    )

  // =========================================
  // UI
  // =========================================

  return (
    <div className="flex min-h-screen bg-gray-100">

      <Sidebar open={open} />

      {/* OVERLAY */}
      {open && (
        <div
          className="
            fixed
            inset-0
            bg-black/40
            md:hidden
            z-40
          "
          onClick={() => setOpen(false)}
        />
      )}

      <div className="flex-1">

        {/* HEADER */}
        <div
          className="
            bg-white
            border-b
            px-6
            py-4
            flex
            items-center
            justify-between
          "
        >

          <div className="flex items-center gap-3">

            <button
              onClick={() => setOpen(true)}
              className="md:hidden"
            >
              <Menu />
            </button>

            <div>

              <h1 className="text-2xl font-bold">
                Customers
              </h1>

              <p className="text-sm text-gray-500">
                Kelola pelanggan laundry
              </p>

            </div>

          </div>

          <button
            onClick={() => {

              setEditId(null)

              setForm({
                name: "",
                phone: "",
                address: ""
              })

              setShowForm(true)

            }}
            className="
              bg-blue-600
              hover:bg-blue-700
              text-white
              px-4
              py-2.5
              rounded-2xl
              flex
              items-center
              gap-2
            "
          >
            <Plus size={18} />
            Add Customer
          </button>

        </div>

        {/* CONTENT */}
        <div className="p-6 space-y-6">

          {/* STATS */}
          <div className="grid md:grid-cols-3 gap-4">

            <Card
              title="Total Customers"
              value={totalCustomers}
              icon={<User size={20} />}
            />

            <Card
              title="Active Customers"
              value={activeCustomers}
              icon={<ShoppingBag size={20} />}
            />

            <Card
              title="Total Spending"
              value={`Rp ${totalSpending.toLocaleString()}`}
              icon={<Wallet size={20} />}
            />

          </div>

          {/* SEARCH */}
          <div
            className="
              bg-white
              rounded-2xl
              p-4
              shadow-sm
              flex
              items-center
              gap-3
            "
          >

            <Search
              size={18}
              className="text-gray-400"
            />

            <input
              placeholder="
              Cari nama / phone / member
              "
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
              className="
                w-full
                outline-none
                text-sm
              "
            />

          </div>

          {/* LIST */}
          <div
            className="
              bg-white
              rounded-2xl
              p-6
              shadow-sm
            "
          >

            {loading ? (

              <div className="py-10 text-center text-gray-400">
                Loading...
              </div>

            ) : filteredCustomers.length === 0 ? (

              <div className="py-16 text-center text-gray-400">
                Tidak ada customer
              </div>

            ) : (

              <div className="space-y-4">

                {filteredCustomers.map((c) => (

                  <div
                    key={c.id}
                    className="
                      border
                      rounded-2xl
                      p-5
                      hover:shadow-sm
                      transition
                    "
                  >

                    <div className="flex justify-between gap-4">

                      {/* LEFT */}
                      <div className="space-y-3">

                        <div>

                          <h2 className="font-semibold text-lg">
                            {c.name}
                          </h2>

                          <p className="text-xs text-blue-600">
                            {c.member_code}
                          </p>

                        </div>

                        <div className="space-y-1 text-sm">

                          <div className="flex items-center gap-2 text-gray-600">
                            <Phone size={14} />
                            {c.phone}
                          </div>

                          <div className="flex items-center gap-2 text-gray-500">
                            <MapPin size={14} />
                            {c.address || "-"}
                          </div>

                        </div>

                        <div className="flex gap-3 flex-wrap">

                          <div
                            className="
                              px-3
                              py-1
                              rounded-xl
                              bg-blue-50
                              text-blue-600
                              text-xs
                              font-medium
                            "
                          >
                            {c.total_orders || 0} Orders
                          </div>

                          <div
                            className="
                              px-3
                              py-1
                              rounded-xl
                              bg-green-50
                              text-green-600
                              text-xs
                              font-medium
                            "
                          >
                            Rp {Number(
                              c.total_spending || 0
                            ).toLocaleString()}
                          </div>

                        </div>

                      </div>

                      {/* RIGHT */}
                      <div
                        className="
                          flex
                          flex-col
                          items-end
                          justify-between
                        "
                      >

                        <div
                          className={`
                            px-3
                            py-1
                            rounded-xl
                            text-xs
                            font-semibold
                            ${
                              c.customer_status === "ACTIVE"
                                ? "bg-green-100 text-green-700"
                                : "bg-gray-100 text-gray-600"
                            }
                          `}
                        >
                          {c.customer_status}
                        </div>

                        <div className="flex gap-2">

                          <button
                            onClick={() =>
                              handleEdit(c)
                            }
                            className="
                              p-2.5
                              rounded-xl
                              bg-blue-50
                              hover:bg-blue-100
                            "
                          >
                            <Pencil
                              size={16}
                              className="text-blue-600"
                            />
                          </button>

                          <button
                            onClick={() =>
                              handleDelete(c.id)
                            }
                            className="
                              p-2.5
                              rounded-xl
                              bg-red-50
                              hover:bg-red-100
                            "
                          >
                            <Trash2
                              size={16}
                              className="text-red-500"
                            />
                          </button>

                        </div>

                      </div>

                    </div>

                  </div>

                ))}

              </div>

            )}

          </div>

        </div>

      </div>

      {/* MODAL */}
      {showForm && (

        <div
          className="
            fixed
            inset-0
            bg-black/40
            flex
            justify-center
            items-center
            p-4
            z-50
          "
        >

          <div
            className="
              bg-white
              rounded-3xl
              w-full
              max-w-md
              p-6
              space-y-4
            "
          >

            <div>

              <h2 className="text-xl font-bold">
                {editId
                  ? "Edit Customer"
                  : "Tambah Customer"}
              </h2>

              <p className="text-sm text-gray-500 mt-1">
                Lengkapi data customer
              </p>

            </div>

            <input
              placeholder="Nama Customer"
              value={form.name}
              onChange={(e) =>
                setForm({
                  ...form,
                  name: e.target.value
                })
              }
              className="input"
            />

            <input
              placeholder="No HP"
              value={form.phone}
              onChange={(e) =>
                setForm({
                  ...form,
                  phone: e.target.value
                })
              }
              className="input"
            />

            <textarea
              placeholder="Alamat"
              value={form.address}
              onChange={(e) =>
                setForm({
                  ...form,
                  address: e.target.value
                })
              }
              className="
                input
                min-h-[90px]
                resize-none
              "
            />

            <div className="flex gap-3 pt-2">

              <button
                onClick={() =>
                  setShowForm(false)
                }
                className="
                  flex-1
                  bg-gray-100
                  hover:bg-gray-200
                  p-3
                  rounded-xl
                "
              >
                Batal
              </button>

              <button
                onClick={handleSubmit}
                disabled={saving}
                className="
                  flex-1
                  bg-blue-600
                  hover:bg-blue-700
                  text-white
                  p-3
                  rounded-xl
                "
              >
                {saving
                  ? "Menyimpan..."
                  : "Simpan"}
              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  )
}

// =========================================
// CARD
// =========================================

function Card({
  title,
  value,
  icon
}: any) {

  return (
    <div
      className="
        bg-white
        p-5
        rounded-2xl
        shadow-sm
        border
      "
    >

      <div className="flex items-center justify-between">

        <div>

          <p className="text-sm text-gray-500">
            {title}
          </p>

          <h2 className="text-2xl font-bold mt-2">
            {value}
          </h2>

        </div>

        <div
          className="
            w-12
            h-12
            rounded-2xl
            bg-blue-50
            text-blue-600
            flex
            items-center
            justify-center
          "
        >
          {icon}
        </div>

      </div>

    </div>
  )
}