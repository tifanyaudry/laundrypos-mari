"use client"

import { useEffect, useMemo, useState } from "react"
import Sidebar from "@/app/components/sidebar"
import {
  Menu,
  Plus,
  Trash2,
  Pencil,
  Search,
  Package,
  Clock3,
  Tag,
} from "lucide-react"

import { supabase } from "@/lib/supabase"
import toast from "react-hot-toast"

type Service = {
  id: string
  name: string
  price: number
  unit: string
  category: string
  duration: number
  duration_type: string
  is_active: boolean
}

export default function ProdukPage() {

  const [open, setOpen] = useState(false)

  const [services, setServices] = useState<Service[]>([])

  const [loading, setLoading] = useState(true)

  const [search, setSearch] = useState("")

  const [editId, setEditId] =
    useState<string | null>(null)

  const [saving, setSaving] = useState(false)

  const [form, setForm] = useState({
    name: "",
    price: "",
    unit: "kg",
    category: "Laundry",
    duration: "1",
    duration_type: "Hari",
  })

  // =====================================
  // FETCH
  // =====================================

  const fetchData = async () => {

    setLoading(true)

    const { data, error } = await supabase
      .from("services")
      .select("*")
      .order("created_at", {
        ascending: false,
      })

    if (error) {
      toast.error(error.message)
    } else {
      setServices(data || [])
    }

    setLoading(false)
  }

  useEffect(() => {
    fetchData()
  }, [])

  // =====================================
  // RESET
  // =====================================

  const resetForm = () => {

    setForm({
      name: "",
      price: "",
      unit: "kg",
      category: "Laundry",
      duration: "1",
      duration_type: "Hari",
    })

    setEditId(null)
  }

  // =====================================
  // SUBMIT
  // =====================================

  const handleSubmit = async () => {

    try {

      if (!form.name) {
        return toast.error("Nama wajib diisi")
      }

      if (!form.price) {
        return toast.error("Harga wajib diisi")
      }

      setSaving(true)

      const payload = {
        name: form.name,
        category: form.category,
        unit: form.unit,

        price: Number(form.price),

        duration: Number(form.duration),

        duration_type: form.duration_type,

        is_active: true,
      }

      // UPDATE
      if (editId) {

        const { error } = await supabase
          .from("services")
          .update(payload)
          .eq("id", editId)

        if (error) {
          toast.error(error.message)
          return
        }

        toast.success("Layanan berhasil diupdate")

      } else {

        // INSERT
        const { error } = await supabase
          .from("services")
          .insert([payload])

        if (error) {
          toast.error(error.message)
          return
        }

        toast.success("Layanan berhasil ditambah")
      }

      resetForm()

      fetchData()

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      })

    } catch (err: any) {

      toast.error(err.message)

    } finally {

      setSaving(false)

    }
  }

  // =====================================
  // EDIT
  // =====================================

  const handleEdit = (s: Service) => {

    setForm({
      name: s.name,
      price: String(s.price),
      unit: s.unit,
      category: s.category,
      duration: String(s.duration || 1),
      duration_type:
        s.duration_type || "Hari",
    })

    setEditId(s.id)

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    })
  }

  // =====================================
  // DELETE
  // =====================================

  const handleDelete = async (
    id: string
  ) => {

    const confirmDelete = confirm(
      "Hapus layanan?"
    )

    if (!confirmDelete) return

    const { error } = await supabase
      .from("services")
      .delete()
      .eq("id", id)

    if (error) {
      toast.error(error.message)
      return
    }

    toast.success("Layanan dihapus")

    fetchData()
  }

  // =====================================
  // FILTER
  // =====================================

  const filtered = useMemo(() => {

    return services.filter((s) => {

      return (
        s.name
          .toLowerCase()
          .includes(search.toLowerCase()) ||

        s.category
          .toLowerCase()
          .includes(search.toLowerCase())
      )
    })

  }, [services, search])

  // =====================================
  // UI
  // =====================================

  return (
    <div className="flex min-h-screen bg-gray-100">

      <Sidebar open={open} />

      {/* MOBILE OVERLAY */}
      {open && (
        <div
          className="
            fixed
            inset-0
            bg-black/30
            md:hidden
            z-10
          "
          onClick={() => setOpen(false)}
        />
      )}

      <div className="flex-1 relative z-20">

        {/* HEADER */}
        <div
          className="
            flex
            items-center
            justify-between
            bg-white
            px-6
            py-4
            border-b
          "
        >

          <button
            onClick={() => setOpen(true)}
            className="md:hidden"
          >
            <Menu />
          </button>

          <div>
            <h1 className="text-xl font-bold">
              Produk / Layanan
            </h1>

            <p className="text-sm text-gray-500">
              Kelola layanan laundry
            </p>
          </div>

        </div>

        <div className="p-6 space-y-6">

          {/* SEARCH */}
          <div
            className="
              bg-white
              p-4
              rounded-2xl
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
              placeholder="Cari layanan..."
              className="
                w-full
                outline-none
                bg-transparent
              "
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
            />

          </div>

          {/* FORM */}
          <div className="bg-white p-6 rounded-2xl shadow-sm">

            <div className="flex items-center gap-2 mb-5">

              <Package size={20} />

              <h2 className="font-bold text-lg">
                {editId
                  ? "Edit Layanan"
                  : "Tambah Layanan"}
              </h2>

            </div>

            <div className="grid md:grid-cols-2 gap-4">

              <input
                placeholder="Nama layanan"
                className="border p-3 rounded-xl"
                value={form.name}
                onChange={(e) =>
                  setForm({
                    ...form,
                    name: e.target.value,
                  })
                }
              />

              <input
                type="number"
                placeholder="Harga"
                className="border p-3 rounded-xl"
                value={form.price}
                onChange={(e) =>
                  setForm({
                    ...form,
                    price: e.target.value,
                  })
                }
              />

              <select
                className="border p-3 rounded-xl"
                value={form.unit}
                onChange={(e) =>
                  setForm({
                    ...form,
                    unit: e.target.value,
                  })
                }
              >
                <option value="kg">
                  kg
                </option>

                <option value="pcs">
                  pcs
                </option>

                <option value="meter">
                  meter
                </option>

                <option value="paket">
                  paket
                </option>
              </select>

              <select
                className="border p-3 rounded-xl"
                value={form.category}
                onChange={(e) =>
                  setForm({
                    ...form,
                    category: e.target.value,
                  })
                }
              >
                <option>
                  Laundry
                </option>

                <option>
                  Dry Clean
                </option>

                <option>
                  Express
                </option>

                <option>
                  Paket Bulanan
                </option>

                <option>
                  Karpet
                </option>

                <option>
                  Boneka
                </option>

                <option>
                  Tas
                </option>
              </select>

              <div className="relative">

                <Clock3
                  size={16}
                  className="
                    absolute
                    left-3
                    top-4
                    text-gray-400
                  "
                />

                <input
                  type="number"
                  placeholder="Durasi"
                  className="
                    border
                    p-3
                    pl-10
                    rounded-xl
                    w-full
                  "
                  value={form.duration}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      duration: e.target.value,
                    })
                  }
                />

              </div>

              <select
                className="border p-3 rounded-xl"
                value={form.duration_type}
                onChange={(e) =>
                  setForm({
                    ...form,
                    duration_type:
                      e.target.value,
                  })
                }
              >
                <option>
                  Hari
                </option>

                <option>
                  Jam
                </option>
              </select>

            </div>

            <div className="flex gap-3 mt-5">

              <button
                onClick={handleSubmit}
                disabled={saving}
                className="
                  bg-blue-600
                  hover:bg-blue-700
                  text-white
                  px-5
                  py-3
                  rounded-xl
                  flex
                  items-center
                  gap-2
                  disabled:opacity-50
                "
              >
                <Plus size={18} />

                {saving
                  ? "Menyimpan..."
                  : editId
                  ? "Update Layanan"
                  : "Tambah Layanan"}
              </button>

              {editId && (
                <button
                  onClick={resetForm}
                  className="
                    border
                    px-5
                    py-3
                    rounded-xl
                  "
                >
                  Batal
                </button>
              )}

            </div>

          </div>

          {/* LIST */}
          <div className="bg-white p-6 rounded-2xl shadow-sm">

            <div className="flex items-center gap-2 mb-5">

              <Tag size={18} />

              <h2 className="font-bold text-lg">
                Daftar Layanan
              </h2>

            </div>

            {loading ? (

              <div className="text-center py-10 text-gray-400">
                Loading...
              </div>

            ) : filtered.length === 0 ? (

              <div className="text-center py-10 text-gray-400">
                Tidak ada layanan
              </div>

            ) : (

              <div className="space-y-3">

                {filtered.map((s) => (

                  <div
                    key={s.id}
                    className="
                      border
                      rounded-2xl
                      p-4
                      flex
                      justify-between
                      items-center
                    "
                  >

                    <div className="space-y-1">

                      <h3 className="font-semibold text-lg">
                        {s.name}
                      </h3>

                      <div className="flex flex-wrap gap-2">

                        <span
                          className="
                            text-sm
                            bg-blue-50
                            text-blue-700
                            px-3
                            py-1
                            rounded-full
                          "
                        >
                          {s.category}
                        </span>

                        <span
                          className="
                            text-sm
                            bg-gray-100
                            px-3
                            py-1
                            rounded-full
                          "
                        >
                          Rp {Number(
                            s.price
                          ).toLocaleString()}
                          {" / "}
                          {s.unit}
                        </span>

                        <span
                          className="
                            text-sm
                            bg-yellow-50
                            text-yellow-700
                            px-3
                            py-1
                            rounded-full
                          "
                        >
                          {s.duration}{" "}
                          {s.duration_type}
                        </span>

                      </div>

                    </div>

                    <div className="flex gap-2">

                      {/* EDIT */}
                      <button
                        onClick={() =>
                          handleEdit(s)
                        }
                        className="
                          p-3
                          rounded-xl
                          bg-blue-50
                          hover:bg-blue-100
                        "
                      >
                        <Pencil
                          size={18}
                          className="text-blue-600"
                        />
                      </button>

                      {/* DELETE */}
                      <button
                        onClick={() =>
                          handleDelete(s.id)
                        }
                        className="
                          p-3
                          rounded-xl
                          bg-red-50
                          hover:bg-red-100
                        "
                      >
                        <Trash2
                          size={18}
                          className="text-red-600"
                        />
                      </button>

                    </div>

                  </div>

                ))}

              </div>

            )}

          </div>

        </div>

      </div>

    </div>
  )
}