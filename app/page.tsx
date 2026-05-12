"use client"

import {
  useEffect,
  useState
} from "react"

import { useRouter } from "next/navigation"

import { supabase } from "@/lib/supabase"

import {
  User,
  Shield,
  Sparkles,
  ArrowRight,
  Store,
  Loader2
} from "lucide-react"

export default function LandingPage() {

  const router = useRouter()

  const [loading, setLoading] =
    useState(true)

  // =====================================
  // CHECK SESSION
  // =====================================

  useEffect(() => {

    checkSession()

  }, [])

  const checkSession = async () => {

    try {

      const {
        data: { session }
      } = await supabase.auth
        .getSession()

      // =====================================
      // BELUM LOGIN
      // =====================================

      if (!session?.user) {

        setLoading(false)

        return
      }

      // =====================================
      // GET PROFILE
      // =====================================

      const {
        data: profile,
        error
      } = await supabase
        .from("users_profile")
        .select("*")
        .eq("id", session.user.id)
        .maybeSingle()

      // =====================================
      // PROFILE ERROR
      // =====================================

      if (
        error ||
        !profile
      ) {

        await supabase.auth.signOut()

        setLoading(false)

        return
      }

      // =====================================
      // ACCOUNT DISABLED
      // =====================================

      if (!profile.is_active) {

        await supabase.auth.signOut()

        setLoading(false)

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

      setLoading(false)

    }
  }

  // =====================================
  // LOADING
  // =====================================

  if (loading) {

    return (

      <div className="
        min-h-screen
        flex
        items-center
        justify-center
        bg-gradient-to-br
        from-slate-100
        via-blue-50
        to-slate-200
      ">

        <div className="
          flex
          flex-col
          items-center
          gap-4
        ">

          <div className="
            w-24
            h-24
            rounded-[28px]
            bg-gradient-to-br
            from-blue-600
            to-slate-700
            flex
            items-center
            justify-center
            shadow-2xl
          ">

            <Store
              size={42}
              className="text-white"
            />

          </div>

          <Loader2
            size={30}
            className="
              animate-spin
              text-blue-600
            "
          />

          <p className="
            text-slate-600
            font-medium
          ">
            Memeriksa session...
          </p>

        </div>

      </div>

    )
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
      p-6
      relative
      overflow-hidden
    ">

      {/* BACKGROUND BLUR */}

      <div className="
        absolute
        w-80
        h-80
        bg-blue-300/30
        rounded-full
        blur-3xl
        -top-10
        -left-10
      " />

      <div className="
        absolute
        w-80
        h-80
        bg-slate-300/40
        rounded-full
        blur-3xl
        bottom-0
        right-0
      " />

      {/* CONTAINER */}

      <div className="
        relative
        z-10
        w-full
        max-w-xl
      ">

        {/* LOGO */}

        <div className="text-center mb-10">

          <div className="
            w-28
            h-28
            mx-auto
            rounded-[30px]
            bg-gradient-to-br
            from-blue-600
            to-slate-700
            flex
            items-center
            justify-center
            shadow-2xl
            relative
          ">

            <Store
              size={52}
              className="text-white"
            />

            <div className="
              absolute
              -top-2
              -right-2
              bg-white
              rounded-full
              p-2
              shadow-lg
            ">

              <Sparkles
                size={16}
                className="text-blue-600"
              />

            </div>

          </div>

          <h1 className="
            text-5xl
            font-bold
            text-slate-800
            mt-7
          ">
            Laundry POS
          </h1>

          <p className="
            text-slate-500
            mt-3
            text-lg
          ">
            Sistem laundry modern
            dengan multi payment
            & laporan realtime
          </p>

        </div>

        {/* CARD */}

        <div className="
          bg-white/80
          backdrop-blur-xl
          border
          border-white/40
          rounded-[36px]
          shadow-2xl
          p-6
          space-y-5
        ">

          {/* PEMILIK */}

          <button
            onClick={() =>
              router.push(
                "/login?role=pemilik"
              )
            }
            className="
              group
              w-full
              bg-gradient-to-r
              from-blue-600
              to-slate-700
              hover:scale-[1.02]
              transition
              rounded-3xl
              p-6
              text-left
              text-white
              shadow-lg
            "
          >

            <div className="
              flex
              items-center
              justify-between
            ">

              <div className="
                flex
                items-center
                gap-5
              ">

                <div className="
                  w-16
                  h-16
                  rounded-2xl
                  bg-white/20
                  flex
                  items-center
                  justify-center
                ">

                  <User size={30} />

                </div>

                <div>

                  <h2 className="
                    text-2xl
                    font-bold
                  ">
                    Pemilik
                  </h2>

                  <p className="
                    text-sm
                    text-blue-100
                    mt-1
                  ">
                    Dashboard & laporan usaha
                  </p>

                </div>

              </div>

              <ArrowRight
                size={24}
                className="
                  group-hover:translate-x-1
                  transition
                "
              />

            </div>

          </button>

          {/* KASIR */}

          <button
            onClick={() =>
              router.push(
                "/login?role=kasir"
              )
            }
            className="
              group
              w-full
              bg-white
              hover:bg-slate-50
              border
              border-slate-200
              hover:scale-[1.02]
              transition
              rounded-3xl
              p-6
              text-left
              shadow-sm
            "
          >

            <div className="
              flex
              items-center
              justify-between
            ">

              <div className="
                flex
                items-center
                gap-5
              ">

                <div className="
                  w-16
                  h-16
                  rounded-2xl
                  bg-blue-100
                  flex
                  items-center
                  justify-center
                ">

                  <Shield
                    size={30}
                    className="
                      text-blue-600
                    "
                  />

                </div>

                <div>

                  <h2 className="
                    text-2xl
                    font-bold
                    text-slate-800
                  ">
                    Kasir
                  </h2>

                  <p className="
                    text-sm
                    text-slate-500
                    mt-1
                  ">
                    Input transaksi & pembayaran
                  </p>

                </div>

              </div>

              <ArrowRight
                size={24}
                className="
                  text-slate-400
                  group-hover:translate-x-1
                  transition
                "
              />

            </div>

          </button>

        </div>

        {/* FOOTER */}

        <div className="
          text-center
          mt-8
        ">

          <p className="
            text-sm
            text-slate-500
          ">
            Powered by
            {" "}
            <span className="
              font-bold
              bg-gradient-to-r
              from-blue-600
              to-slate-700
              bg-clip-text
              text-transparent
            ">
              tfany digital
            </span>
          </p>

        </div>

      </div>

    </div>
  )
}