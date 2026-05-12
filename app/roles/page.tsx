"use client"

import { useEffect, useState } from "react"

import Sidebar from "@/app/components/sidebar"

import { supabase } from "@/lib/supabase"

import {
  User,
  Shield,
  Plus,
  Trash2,
  Mail,
  Phone
} from "lucide-react"

export default function RolesPage() {

  const [users, setUsers] = useState<any[]>([])

  const [loading, setLoading] =
    useState(true)

  const [showForm, setShowForm] =
    useState(false)

  const [form, setForm] = useState({

    name: "",
    email: "",
    phone: "",
    password: "",
    role: "kasir"

  })

  // =========================================
  // LOAD USERS
  // =========================================

  const loadUsers = async () => {

    setLoading(true)

    const { data } = await supabase
      .from("users_profile")
      .select("*")
      .order("created_at", {
        ascending: false
      })

    setUsers(data || [])

    setLoading(false)
  }

  useEffect(() => {
    loadUsers()
  }, [])

  // =========================================
  // CREATE CASHIER
  // =========================================

  const createCashier = async () => {

    if (
      !form.name ||
      !form.email ||
      !form.password
    ) {
      alert("Lengkapi data")
      return
    }

    try {

      // =========================================
      // CREATE AUTH
      // =========================================

      const { data, error } =
        await supabase.auth.signUp({

          email: form.email,

          password: form.password

        })

      if (error) {
        alert(error.message)
        return
      }

      if (!data.user?.id) {
        alert("User gagal dibuat")
        return
      }

      // =========================================
      // INSERT PROFILE
      // =========================================

      const { error: dbError } =
        await supabase
          .from("users_profile")
          .insert({

            id: data.user.id,

            name: form.name,

            email: form.email,

            phone: form.phone,

            role: form.role,

            is_active: true

          })

      if (dbError) {
        alert(dbError.message)
        return
      }

      alert("Kasir berhasil dibuat ✅")

      setShowForm(false)

      setForm({

        name: "",
        email: "",
        phone: "",
        password: "",
        role: "kasir"

      })

      loadUsers()

    } catch (err) {

      console.log(err)

      alert("Terjadi error")

    }
  }

  // =========================================
  // DELETE USER
  // =========================================

  const deleteUser = async (
    id: string
  ) => {

    const ok = confirm(
      "Hapus user?"
    )

    if (!ok) return

    await supabase
      .from("users_profile")
      .delete()
      .eq("id", id)

    loadUsers()
  }

  return (
    <div className="flex min-h-screen bg-gray-100">

      <Sidebar />

      <div className="flex-1 p-6 space-y-6">

        {/* HEADER */}
        <div className="
          flex
          justify-between
          items-center
          flex-wrap
          gap-4
        ">

          <div>

            <h1 className="text-4xl font-bold">
              Hak Akses
            </h1>

            <p className="text-gray-500 mt-2">
              Kelola akun kasir laundry
            </p>

          </div>

          <button
            onClick={() =>
              setShowForm(true)
            }
            className="
              bg-blue-600
              hover:bg-blue-700
              text-white
              px-5
              py-3
              rounded-2xl
              flex
              items-center
              gap-2
            "
          >

            <Plus size={20} />

            Tambah Kasir

          </button>

        </div>

        {/* FORM */}
        {showForm && (

          <div className="
            bg-white
            rounded-3xl
            shadow
            p-6
            space-y-5
          ">

            <div>

              <h2 className="text-2xl font-bold">
                Tambah Kasir
              </h2>

              <p className="text-gray-500 mt-1">
                Buat akun kasir laundry
              </p>

            </div>

            <div className="
              grid
              grid-cols-1
              md:grid-cols-2
              gap-4
            ">

              {/* NAME */}
              <div className="space-y-2">

                <label className="text-sm font-medium">
                  Nama
                </label>

                <input
                  placeholder="Nama kasir"
                  value={form.name}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      name: e.target.value
                    })
                  }
                  className="
                    w-full
                    border
                    rounded-2xl
                    p-4
                  "
                />

              </div>

              {/* EMAIL */}
              <div className="space-y-2">

                <label className="text-sm font-medium">
                  Email
                </label>

                <input
                  placeholder="Email"
                  value={form.email}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      email: e.target.value
                    })
                  }
                  className="
                    w-full
                    border
                    rounded-2xl
                    p-4
                  "
                />

              </div>

              {/* PHONE */}
              <div className="space-y-2">

                <label className="text-sm font-medium">
                  No HP
                </label>

                <input
                  placeholder="08xxxx"
                  value={form.phone}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      phone: e.target.value
                    })
                  }
                  className="
                    w-full
                    border
                    rounded-2xl
                    p-4
                  "
                />

              </div>

              {/* PASSWORD */}
              <div className="space-y-2">

                <label className="text-sm font-medium">
                  Password
                </label>

                <input
                  type="password"
                  placeholder="Password"
                  value={form.password}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      password: e.target.value
                    })
                  }
                  className="
                    w-full
                    border
                    rounded-2xl
                    p-4
                  "
                />

              </div>

            </div>

            {/* ACTION */}
            <div className="flex gap-3">

              <button
                onClick={createCashier}
                className="
                  bg-blue-600
                  hover:bg-blue-700
                  text-white
                  px-5
                  py-3
                  rounded-2xl
                "
              >
                Simpan
              </button>

              <button
                onClick={() =>
                  setShowForm(false)
                }
                className="
                  border
                  px-5
                  py-3
                  rounded-2xl
                "
              >
                Batal
              </button>

            </div>

          </div>

        )}

        {/* TABLE */}
        <div className="
          bg-white
          rounded-3xl
          shadow
          overflow-hidden
        ">

          {loading ? (

            <div className="
              p-20
              text-center
            ">
              Loading...
            </div>

          ) : (

            <div className="overflow-x-auto">

              <table className="w-full">

                <thead className="bg-gray-50">

                  <tr>

                    <th className="
                      p-4
                      text-left
                    ">
                      User
                    </th>

                    <th className="
                      p-4
                      text-left
                    ">
                      Kontak
                    </th>

                    <th className="
                      p-4
                      text-left
                    ">
                      Role
                    </th>

                    <th className="
                      p-4
                      text-left
                    ">
                      Status
                    </th>

                    <th className="
                      p-4
                      text-right
                    ">
                      Action
                    </th>

                  </tr>

                </thead>

                <tbody>

                  {users.map((u) => (

                    <tr
                      key={u.id}
                      className="
                        border-t
                        hover:bg-gray-50
                      "
                    >

                      {/* USER */}
                      <td className="p-4">

                        <div className="
                          flex
                          items-center
                          gap-3
                        ">

                          <div className="
                            w-12
                            h-12
                            rounded-full
                            bg-blue-100
                            flex
                            items-center
                            justify-center
                          ">

                            <User className="
                              text-blue-600
                            " />

                          </div>

                          <div>

                            <p className="
                              font-semibold
                            ">
                              {u.name}
                            </p>

                            <p className="
                              text-sm
                              text-gray-500
                            ">
                              {u.email}
                            </p>

                          </div>

                        </div>

                      </td>

                      {/* CONTACT */}
                      <td className="p-4">

                        <div className="
                          space-y-2
                          text-sm
                        ">

                          <div className="
                            flex
                            items-center
                            gap-2
                          ">

                            <Mail size={16} />

                            {u.email}

                          </div>

                          <div className="
                            flex
                            items-center
                            gap-2
                          ">

                            <Phone size={16} />

                            {u.phone || "-"}

                          </div>

                        </div>

                      </td>

                      {/* ROLE */}
                      <td className="p-4">

                        <div className={`
                          inline-flex
                          items-center
                          gap-2
                          px-3
                          py-1
                          rounded-xl
                          text-sm
                          font-medium

                          ${
                            u.role === "pemilik"
                              ? "bg-purple-100 text-purple-700"
                              : "bg-green-100 text-green-700"
                          }
                        `}>

                          <Shield size={16} />

                          {u.role}

                        </div>

                      </td>

                      {/* STATUS */}
                      <td className="p-4">

                        {u.is_active ? (

                          <span className="
                            text-green-600
                            font-medium
                          ">
                            Active
                          </span>

                        ) : (

                          <span className="
                            text-red-500
                            font-medium
                          ">
                            Non Active
                          </span>

                        )}

                      </td>

                      {/* ACTION */}
                      <td className="
                        p-4
                        text-right
                      ">

                        {u.role !== "pemilik" && (

                          <button
                            onClick={() =>
                              deleteUser(u.id)
                            }
                            className="
                              text-red-500
                              hover:text-red-700
                            "
                          >

                            <Trash2 size={20} />

                          </button>

                        )}

                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>

          )}

        </div>

      </div>

    </div>
  )
}