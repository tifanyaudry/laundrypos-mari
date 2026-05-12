"use client"

import {
  Suspense,
  useEffect,
  useState
} from "react"

import {
  useRouter,
  useSearchParams
} from "next/navigation"

import { supabase } from "@/lib/supabase"

import {
  Loader2,
  Lock,
  Mail,
  ShieldCheck,
  Sparkles,
  Eye,
  EyeOff
} from "lucide-react"

// =====================================
// CONTENT
// =====================================

function LoginContent() {

  const router = useRouter()

  const searchParams =
    useSearchParams()

  const registered =
    searchParams.get("registered")

  const [email, setEmail] =
    useState("")

  const [password, setPassword] =
    useState("")

  const [loading, setLoading] =
    useState(false)

  const [showPassword, setShowPassword] =
    useState(false)

  const [showForgot, setShowForgot] =
    useState(false)

  const [resetEmail, setResetEmail] =
    useState("")

  const [resetLoading, setResetLoading] =
    useState(false)

  // =====================================
  // CHECK SESSION
  // =====================================

  useEffect(() => {

    checkSession()

  }, [])

  const checkSession = async () => {

    const {
      data: { session }
    } = await supabase.auth.getSession()

    if (!session?.user) return

    const {
      data: profile
    } = await supabase
      .from("users_profile")
      .select("*")
      .eq("id", session.user.id)
      .maybeSingle()

    if (!profile) {

      await supabase.auth.signOut()

      return
    }

    if (profile.role === "pemilik") {

      router.replace("/dashboard")

    } else {

      router.replace("/order")

    }
  }

  // =====================================
  // LOGIN
  // =====================================

  const handleLogin = async () => {

    if (loading) return

    if (!email || !password) {

      alert("Isi email & password")

      return
    }

    try {

      setLoading(true)

      // =====================================
      // LOGIN AUTH
      // =====================================

      const {
        data,
        error
      } = await supabase.auth
        .signInWithPassword({

          email: email
            .trim()
            .toLowerCase(),

          password

        })

      if (error) {

        console.log(error)

        alert("Email / Password salah ❌")

        return
      }

      // =====================================
      // CHECK PROFILE
      // =====================================

      const userId =
        data.user.id

      const {
        data: profile,
        error: profileError
      } = await supabase
        .from("users_profile")
        .select("*")
        .eq("id", userId)
        .maybeSingle()

      if (profileError) {

        console.log(profileError)

        await supabase.auth.signOut()

        alert(
          "Gagal mengambil data user ❌"
        )

        return
      }

      // =====================================
      // PROFILE NOT FOUND
      // =====================================

      if (!profile) {

        await supabase.auth.signOut()

        alert(
          "Data user tidak ditemukan ❌"
        )

        return
      }

      // =====================================
      // ACCOUNT DISABLED
      // =====================================

      if (!profile.is_active) {

        await supabase.auth.signOut()

        alert(
          "Akun dinonaktifkan ❌"
        )

        return
      }

      // =====================================
      // REDIRECT
      // =====================================

      if (
        profile.role === "pemilik"
      ) {

        router.replace("/dashboard")

      } else {

        router.replace("/order")

      }

    } catch (err) {

      console.log(err)

      alert("Terjadi error ❌")

    } finally {

      setLoading(false)

    }
  }

  // =====================================
  // RESET PASSWORD
  // =====================================

  const handleForgotPassword =
    async () => {

      if (!resetEmail) {

        alert("Masukkan email")

        return
      }

      try {

        setResetLoading(true)

        const { error } =
          await supabase.auth
            .resetPasswordForEmail(

              resetEmail
                .trim()
                .toLowerCase(),

              {
                redirectTo:
                  `${window.location.origin}/reset-password`
              }

            )

        if (error) {

          alert(error.message)

          return
        }

        alert(
          "Link reset password dikirim 📩"
        )

        setShowForgot(false)

      } catch (err) {

        console.log(err)

        alert("Terjadi error ❌")

      } finally {

        setResetLoading(false)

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
              Welcome Back
            </h1>

            <p className="
              text-slate-500
              mt-2
              text-sm
            ">
              Login ke Laundry POS System
            </p>

            {registered && (

              <div className="
                mt-4
                bg-green-50
                border
                border-green-200
                text-green-700
                text-sm
                rounded-2xl
                p-3
              ">

                Register berhasil ✅
                Silakan login

              </div>

            )}

          </div>

          {/* EMAIL */}

          <div className="mb-5">

            <label className="
              text-sm
              font-semibold
              text-slate-700
            ">
              Email
            </label>

            <div className="
              flex
              items-center
              bg-slate-100
              border
              border-slate-200
              rounded-2xl
              px-4
              mt-2
              focus-within:ring-2
              focus-within:ring-blue-500
              transition
            ">

              <Mail
                size={18}
                className="
                  text-slate-400
                "
              />

              <input
                type="email"
                placeholder="Masukkan email"
                className="
                  w-full
                  bg-transparent
                  p-4
                  outline-none
                  text-slate-700
                "
                value={email}
                onChange={(e) =>
                  setEmail(
                    e.target.value
                  )
                }
                onKeyDown={(e) => {

                  if (e.key === "Enter") {

                    handleLogin()

                  }

                }}
              />

            </div>

          </div>

          {/* PASSWORD */}

          <div className="mb-3">

            <label className="
              text-sm
              font-semibold
              text-slate-700
            ">
              Password
            </label>

            <div className="
              flex
              items-center
              bg-slate-100
              border
              border-slate-200
              rounded-2xl
              px-4
              mt-2
              focus-within:ring-2
              focus-within:ring-blue-500
              transition
              relative
            ">

              <Lock
                size={18}
                className="
                  text-slate-400
                "
              />

              <input
                type={
                  showPassword
                    ? "text"
                    : "password"
                }
                placeholder="Masukkan password"
                className="
                  w-full
                  bg-transparent
                  p-4
                  outline-none
                  text-slate-700
                "
                value={password}
                onChange={(e) =>
                  setPassword(
                    e.target.value
                  )
                }
                onKeyDown={(e) => {

                  if (e.key === "Enter") {

                    handleLogin()

                  }

                }}
              />

              <button
                type="button"
                onClick={() =>
                  setShowPassword(
                    !showPassword
                  )
                }
                className="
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

          </div>

          {/* FORGOT */}

          <div className="
            flex
            justify-end
            mb-6
          ">

            <button
              onClick={() =>
                setShowForgot(true)
              }
              className="
                text-sm
                text-blue-600
                hover:text-blue-700
                font-medium
              "
            >
              Lupa Password?
            </button>

          </div>

          {/* LOGIN BUTTON */}

          <button
            onClick={handleLogin}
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

              "Login Sekarang"

            )}

          </button>

          {/* REGISTER */}

          <button
            onClick={() =>
              router.push("/register")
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
            Daftar Sekarang
          </button>

        </div>

      </div>

      {/* FORGOT MODAL */}

      {showForgot && (

        <div className="
          fixed
          inset-0
          bg-black/40
          backdrop-blur-sm
          flex
          items-center
          justify-center
          z-50
          p-4
        ">

          <div className="
            bg-white
            rounded-[32px]
            p-7
            w-full
            max-w-md
            shadow-2xl
          ">

            <h2 className="
              text-2xl
              font-bold
              text-slate-800
            ">
              Reset Password
            </h2>

            <p className="
              text-slate-500
              text-sm
              mt-2
              mb-5
            ">
              Link reset password akan
              dikirim ke email kamu
            </p>

            <input
              placeholder="Masukkan email"
              value={resetEmail}
              onChange={(e) =>
                setResetEmail(
                  e.target.value
                )
              }
              className="
                w-full
                bg-slate-100
                border
                border-slate-200
                rounded-2xl
                p-4
                outline-none
                focus:ring-2
                focus:ring-blue-500
              "
            />

            <div className="
              flex
              gap-3
              mt-5
            ">

              <button
                onClick={
                  handleForgotPassword
                }
                disabled={resetLoading}
                className="
                  flex-1
                  bg-blue-600
                  hover:bg-blue-700
                  text-white
                  py-3
                  rounded-2xl
                  font-semibold
                "
              >

                {resetLoading
                  ? "Loading..."
                  : "Kirim Link"}

              </button>

              <button
                onClick={() =>
                  setShowForgot(false)
                }
                className="
                  flex-1
                  border
                  border-slate-200
                  py-3
                  rounded-2xl
                  font-semibold
                  text-slate-700
                "
              >
                Tutup
              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  )
}

// =====================================
// PAGE
// =====================================

export default function LoginPage() {

  return (

    <Suspense
      fallback={
        <div className="p-5">
          Loading...
        </div>
      }
    >

      <LoginContent />

    </Suspense>

  )
}