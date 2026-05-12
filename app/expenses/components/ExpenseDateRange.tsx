"use client"

import { Calendar } from "lucide-react"

type Props = {
  startDate: string
  endDate: string
  setStartDate: (value: string) => void
  setEndDate: (value: string) => void

  setToday: () => void
  set7Days: () => void
  set1Month: () => void
  set6Month: () => void
}

export default function ExpenseDateRange({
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
    <div className="space-y-4">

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
            font-medium
            transition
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
            font-medium
            transition
          "
        >
          7 hari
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
            font-medium
            transition
          "
        >
          1 bulan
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
            font-medium
            transition
          "
        >
          6 bulan
        </button>

      </div>

      {/* DATE PICKER */}
      <div className="flex gap-3 flex-wrap items-center">

        {/* START */}
        <div
          className="
            bg-white
            rounded-2xl
            px-4
            py-3
            shadow-sm
            border
            flex
            items-center
            gap-3
          "
        >

          <Calendar
            size={18}
            className="text-gray-500"
          />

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

        {/* END */}
        <div
          className="
            bg-white
            rounded-2xl
            px-4
            py-3
            shadow-sm
            border
            flex
            items-center
            gap-3
          "
        >

          <Calendar
            size={18}
            className="text-gray-500"
          />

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