"use client"

import { useState } from "react"
import { supabase } from "@/lib/supabase"
import { useRouter } from "next/navigation"

import {
  Loader2,
  User,
  Mail,
  Phone,
  Lock,
  Building2,
  MapPin,
  Sparkles,
  ShieldCheck,
  Eye,
  EyeOff
} from "lucide-react"

export default function RegisterPage() {

  const router = useRouter()

  const [loading, setLoading] =
    useState(false)

  const [showPassword, setShowPassword] =
    useState(false)

  const [showConfirm, setShowConfirm] =
    useState(false)

  const [form, setForm] = useState({

    name: "",
    email: "",
    phone: "",

    password: "",
    confirm: "",

    laundry: "",
    telp: "",
    address: ""

  })

  // =====================================
  // REGISTER
  // =====================================

  const handleRegister = async () => {

    if (loading) return

    // VALIDATION

    if (
      !form.name ||
      !form.email ||
      !form.password
    ) {

      alert("Lengkapi data terlebih dahulu")

      return
    }

    if (form.password.length < 6) {

      alert("Password minimal 6 karakter")

      return
    }

    if (form.password !== form.confirm) {

      alert("Password tidak sama")

      return
    }

    try {

      setLoading(true)

      const email =
        form.email
          .trim()
          .toLowerCase()

      // =====================================
      // SIGN UP
      // =====================================

      const {
        data,
        error
      } = await supabase.auth.signUp({

        email,

        password: form.password

      })

      if (error) {

        console.log(error)

        alert(error.message)

        return
      }

      // =====================================
      // CHECK USER
      // =====================================

      const user =
        data.user

      if (!user?.id) {

        alert("User gagal dibuat")

        return
      }

      // =====================================
      // WAIT SUPABASE
      // =====================================

      await new Promise(
        (resolve) =>
          setTimeout(resolve, 1500)
      )

      // =====================================
      // INSERT PROFILE
      // =====================================

      const {
        error: profileError
      } = await supabase
        .from("users_profile")
        .upsert({

          id: user.id,

          name: form.name,

          email,

          phone: form.phone,

          laundry_name:
            form.laundry,

          laundry_phone:
            form.telp,

          address:
            form.address,

          role: "pemilik",

          is_active: true

        })

      if (profileError) {

        console.log(profileError)

        alert(
          profileError.message
        )

        return
      }

      // =====================================
      // LOGOUT
      // =====================================

      await supabase.auth.signOut()

      // =====================================
      // REDIRECT
      // =====================================

      router.replace(
        "/login?registered=true"
      )

    } catch (err) {

      console.log(err)

      alert("Terjadi error ❌")

    } finally {

      setLoading(false)
    }
  }

  return (

    <div className="
      min-h-screen
      bg-gradient-to-br
      from-slate-100
      via-blue-50
      to-slate-200
      flex
      items-center
      justify-center
      p-5
      relative
      overflow-hidden
    ">

      {/* BACKGROUND */}
      <div className="
        absolute
        w-72
        h-72
        bg-blue-300/30
        rounded-full
        blur-3xl
        -top-10
        -left-10
      " />

      <div className="
        absolute
        w-72
        h-72
        bg-slate-300/40
        rounded-full
        blur-3xl
        bottom-0
        right-0
      " />

      {/* CARD */}
      <div className="
        relative
        z-10
        w-full
        max-w-md
      ">

        <div className="
          bg-white/80
          backdrop-blur-xl
          border
          border-white/40
          shadow-2xl
          rounded-[32px]
          p-8
        ">

          {/* HEADER */}
          <div className="
            text-center
            mb-8
          ">

            <div className="
              w-24
              h-24
              mx-auto
              rounded-[28px]
              bg-gradient-to-br
              from-blue-600
              to-slate-700
              flex
              items-center
              justify-center
              shadow-lg
              mb-5
              relative
            ">

              <ShieldCheck
                size={40}
                className="text-white"
              />

              <div className="
                absolute
                -top-2
                -right-2
                bg-white
                rounded-full
                p-1.5
                shadow
              ">

                <Sparkles
                  size={14}
                  className="
                    text-blue-600
                  "
                />

              </div>

            </div>

            <h1 className="
              text-4xl
              font-bold
              text-slate-800
            ">
              Create Account
            </h1>

            <p className="
              text-slate-500
              mt-2
              text-sm
            ">
              Buat akun Laundry POS baru
            </p>

          </div>

          {/* INPUT */}

          <Input
            icon={<User size={18} />}
            placeholder="Nama Lengkap"
            value={form.name}
            onChange={(e:any)=>
              setForm({
                ...form,
                name:e.target.value
              })
            }
          />

          <Input
            icon={<Mail size={18} />}
            placeholder="Email"
            type="email"
            value={form.email}
            onChange={(e:any)=>
              setForm({
                ...form,
                email:e.target.value
              })
            }
          />

          <Input
            icon={<Phone size={18} />}
            placeholder="No Handphone"
            value={form.phone}
            onChange={(e:any)=>
              setForm({
                ...form,
                phone:e.target.value
              })
            }
          />

          {/* PASSWORD */}

          <div className="relative">

            <Input
              icon={<Lock size={18} />}
              placeholder="Password"
              type={
                showPassword
                  ? "text"
                  : "password"
              }
              value={form.password}
              onChange={(e:any)=>
                setForm({
                  ...form,
                  password:e.target.value
                })
              }
            />

            <button
              type="button"
              onClick={() =>
                setShowPassword(
                  !showPassword
                )
              }
              className="
                absolute
                right-4
                top-4
                text-slate-400
              "
            >

              {
                showPassword
                ? <EyeOff size={18} />
                : <Eye size={18} />
              }

            </button>

          </div>

          {/* CONFIRM */}

          <div className="relative">

            <Input
              icon={<Lock size={18} />}
              placeholder="Ulangi Password"
              type={
                showConfirm
                  ? "text"
                  : "password"
              }
              value={form.confirm}
              onChange={(e:any)=>
                setForm({
                  ...form,
                  confirm:e.target.value
                })
              }
            />

            <button
              type="button"
              onClick={() =>
                setShowConfirm(
                  !showConfirm
                )
              }
              className="
                absolute
                right-4
                top-4
                text-slate-400
              "
            >

              {
                showConfirm
                ? <EyeOff size={18} />
                : <Eye size={18} />
              }

            </button>

          </div>

          <Input
            icon={<Building2 size={18} />}
            placeholder="Nama Laundry"
            value={form.laundry}
            onChange={(e:any)=>
              setForm({
                ...form,
                laundry:e.target.value
              })
            }
          />

          <Input
            icon={<Phone size={18} />}
            placeholder="Telp Laundry"
            value={form.telp}
            onChange={(e:any)=>
              setForm({
                ...form,
                telp:e.target.value
              })
            }
          />

          <Input
            icon={<MapPin size={18} />}
            placeholder="Alamat Laundry"
            value={form.address}
            onChange={(e:any)=>
              setForm({
                ...form,
                address:e.target.value
              })
            }
          />

          {/* BUTTON */}

          <button
            onClick={handleRegister}
            disabled={loading}
            className="
              w-full
              bg-gradient-to-r
              from-blue-600
              to-slate-700
              hover:opacity-90
              text-white
              py-4
              rounded-2xl
              font-semibold
              transition
              flex
              justify-center
              items-center
              gap-2
              shadow-lg
              mt-5
              disabled:opacity-70
            "
          >

            {loading ? (

              <>
                <Loader2
                  size={18}
                  className="animate-spin"
                />

                Loading...

              </>

            ) : (

              "Daftar Sekarang"

            )}

          </button>

          {/* LOGIN */}

          <button
            onClick={() =>
              router.push("/login")
            }
            className="
              w-full
              mt-4
              bg-white
              border
              border-slate-200
              hover:bg-slate-50
              py-4
              rounded-2xl
              font-semibold
              text-slate-700
              transition
            "
          >
            Sudah punya akun? Login
          </button>

        </div>

      </div>

    </div>
  )
}

function Input({
  icon,
  ...props
}: any) {

  return (

    <div className="mb-4">

      <div className="
        flex
        items-center
        bg-slate-100
        border
        border-slate-200
        rounded-2xl
        px-4
        focus-within:ring-2
        focus-within:ring-blue-500
        transition
      ">

        <div className="
          text-slate-400
        ">
          {icon}
        </div>

        <input
          {...props}
          className="
            w-full
            bg-transparent
            p-4
            outline-none
            text-slate-700
          "
        />

      </div>

    </div>
  )
}