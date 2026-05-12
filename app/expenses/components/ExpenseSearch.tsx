"use client"

import { Search, X } from "lucide-react"

type Props = {
  search: string
  setSearch: (value: string) => void
}

export default function ExpenseSearch({
  search,
  setSearch
}: Props) {

  return (
    <div className="bg-white rounded-3xl shadow p-5 border">

      {/* HEADER */}
      <div className="flex items-center gap-3 mb-4">

        <div className="
          w-12 h-12
          rounded-2xl
          bg-blue-100
          flex items-center justify-center
        ">
          <Search className="text-blue-600" />
        </div>

        <div>

          <h2 className="text-xl font-bold">
            Cari Pengeluaran
          </h2>

          <p className="text-sm text-gray-500">
            Cari berdasarkan nama, kategori, supplier, atau catatan
          </p>

        </div>

      </div>

      {/* INPUT */}
      <div className="relative">

        <Search
          size={18}
          className="
            absolute
            left-4
            top-1/2
            -translate-y-1/2
            text-gray-400
          "
        />

        <input
          type="text"
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          placeholder="
            Cari pengeluaran...
          "
          className="
            w-full
            pl-12
            pr-12
            py-4
            rounded-2xl
            border
            outline-none
            focus:ring-2
            focus:ring-blue-500
            transition
          "
        />

        {/* CLEAR */}
        {search && (

          <button
            onClick={() =>
              setSearch("")
            }
            className="
              absolute
              right-4
              top-1/2
              -translate-y-1/2
              text-gray-400
              hover:text-red-500
              transition
            "
          >
            <X size={18} />
          </button>

        )}

      </div>

      {/* INFO */}
      <div className="
        mt-4
        flex
        flex-wrap
        gap-2
      ">

        <span className="
          px-3 py-1
          rounded-xl
          bg-gray-100
          text-sm
        ">
          listrik
        </span>

        <span className="
          px-3 py-1
          rounded-xl
          bg-gray-100
          text-sm
        ">
          sabun
        </span>

        <span className="
          px-3 py-1
          rounded-xl
          bg-gray-100
          text-sm
        ">
          parfum
        </span>

        <span className="
          px-3 py-1
          rounded-xl
          bg-gray-100
          text-sm
        ">
          gaji
        </span>

        <span className="
          px-3 py-1
          rounded-xl
          bg-gray-100
          text-sm
        ">
          maintenance
        </span>

      </div>

    </div>
  )
}