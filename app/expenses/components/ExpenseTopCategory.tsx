"use client"

type Expense = {
  id: string
  category: string
  amount: number
}

type Props = {
  expenses: Expense[]
}

export default function ExpenseTopCategory({
  expenses
}: Props) {

  // =========================================
  // GROUP CATEGORY
  // =========================================

  const grouped = expenses.reduce(
    (acc: any, item) => {

      const category =
        item.category || "Lainnya"

      if (!acc[category]) {
        acc[category] = 0
      }

      acc[category] += Number(item.amount)

      return acc
    },
    {}
  )

  // =========================================
  // SORTING
  // =========================================

  const sorted = Object.entries(grouped)
    .map(([category, amount]) => ({
      category,
      amount: Number(amount)
    }))
    .sort((a, b) => b.amount - a.amount)

  const top = sorted[0]

  // =========================================
  // FORMAT
  // =========================================

  const rupiah = (n: number) =>
    new Intl.NumberFormat("id-ID")
      .format(n)

  // =========================================
  // EMPTY
  // =========================================

  if (!top) {
    return (

      <div className="
        bg-white
        rounded-3xl
        shadow
        p-6
      ">

        <h2 className="text-xl font-bold">
          Kategori Terbesar
        </h2>

        <div className="
          mt-5
          text-gray-400
          text-sm
        ">
          Belum ada data pengeluaran
        </div>

      </div>
    )
  }

  return (

    <div className="
      bg-white
      rounded-3xl
      shadow
      p-6
      space-y-5
    ">

      {/* HEADER */}
      <div className="flex items-center justify-between">

        <div>

          <h2 className="text-2xl font-bold">
            Pengeluaran Terbesar
          </h2>

          <p className="text-gray-500 text-sm mt-1">
            Kategori pengeluaran paling dominan
          </p>

        </div>

      </div>

      {/* TOP CATEGORY */}
      <div className="
        bg-red-50
        border
        border-red-100
        rounded-3xl
        p-5
      ">

        <p className="
          text-sm
          text-red-500
          font-medium
        ">
          Kategori Terbesar
        </p>

        <h3 className="
          text-3xl
          font-bold
          mt-2
          text-red-600
        ">
          {top.category}
        </h3>

        <p className="
          mt-3
          text-2xl
          font-semibold
        ">
          Rp {rupiah(top.amount)}
        </p>

      </div>

      {/* LIST */}
      <div className="space-y-3">

        {sorted.slice(0, 5).map((item, index) => (

          <div
            key={item.category}
            className="
              flex
              items-center
              justify-between
              border-b
              pb-3
            "
          >

            <div className="flex items-center gap-3">

              <div className="
                w-8
                h-8
                rounded-full
                bg-gray-100
                flex
                items-center
                justify-center
                text-sm
                font-bold
              ">
                {index + 1}
              </div>

              <div>

                <p className="font-medium">
                  {item.category}
                </p>

              </div>

            </div>

            <p className="
              font-semibold
              text-gray-700
            ">
              Rp {rupiah(item.amount)}
            </p>

          </div>

        ))}

      </div>

    </div>
  )
}