"use client"

type Props = {
  startDate: string
  endDate: string

  setStartDate: (
    value: string
  ) => void

  setEndDate: (
    value: string
  ) => void

  setToday: () => void
  set7Days: () => void
  set1Month: () => void
  set6Month: () => void
}

export default function ExpenseFilter({
  startDate,
  endDate,
  setStartDate,
  setEndDate,
  setToday,
  set7Days,
  set1Month,
  set6Month
}: Props) {

  return (
    <div className="space-y-5">

      {/* QUICK FILTER */}
      <div className="flex gap-3 flex-wrap">

        <button
          onClick={setToday}
          className="
            bg-white
            hover:bg-blue-50
            border
            px-5
            py-3
            rounded-2xl
            shadow-sm
            text-sm
            font-medium
          "
        >
          Hari ini
        </button>

        <button
          onClick={set7Days}
          className="
            bg-white
            hover:bg-blue-50
            border
            px-5
            py-3
            rounded-2xl
            shadow-sm
            text-sm
            font-medium
          "
        >
          7 Hari
        </button>

        <button
          onClick={set1Month}
          className="
            bg-white
            hover:bg-blue-50
            border
            px-5
            py-3
            rounded-2xl
            shadow-sm
            text-sm
            font-medium
          "
        >
          1 Bulan
        </button>

        <button
          onClick={set6Month}
          className="
            bg-white
            hover:bg-blue-50
            border
            px-5
            py-3
            rounded-2xl
            shadow-sm
            text-sm
            font-medium
          "
        >
          6 Bulan
        </button>

      </div>

      {/* DATE FILTER */}
      <div className="flex flex-wrap gap-4 items-center">

        {/* START DATE */}
        <div
          className="
            bg-white
            border
            rounded-2xl
            px-4
            py-3
            flex
            items-center
            gap-3
            shadow-sm
          "
        >

          <span className="text-sm text-gray-500">
            Dari
          </span>

          <input
            type="date"
            value={startDate}
            onChange={(e) =>
              setStartDate(e.target.value)
            }
            className="
              outline-none
              bg-transparent
            "
          />

        </div>

        <span className="text-gray-400">
          -
        </span>

        {/* END DATE */}
        <div
          className="
            bg-white
            border
            rounded-2xl
            px-4
            py-3
            flex
            items-center
            gap-3
            shadow-sm
          "
        >

          <span className="text-sm text-gray-500">
            Sampai
          </span>

          <input
            type="date"
            value={endDate}
            onChange={(e) =>
              setEndDate(e.target.value)
            }
            className="
              outline-none
              bg-transparent
            "
          />

        </div>

      </div>

    </div>
  )
}