"use client"

type Expense = {
  id: string
  category: string
  amount: number
}

type Props = {
  expenses: Expense[]
}

export default function ExpenseCategoryChart({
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
  // TO ARRAY
  // =========================================

  const data = Object.entries(grouped).map(
    ([name, amount]) => ({
      name,
      amount: Number(amount)
    })
  )

  // =========================================
  // TOTAL
  // =========================================

  const total = data.reduce(
    (sum, item) =>
      sum + item.amount,
    0
  )

  // =========================================
  // FORMAT
  // =========================================

  const rupiah = (n: number) =>
    new Intl.NumberFormat("id-ID")
      .format(n)

  // =========================================
  // COLOR
  // =========================================

  const colors = [
    "bg-blue-500",
    "bg-green-500",
    "bg-yellow-500",
    "bg-red-500",
    "bg-purple-500",
    "bg-pink-500",
    "bg-cyan-500",
    "bg-orange-500"
  ]

  return (
    <div className="bg-white rounded-3xl shadow p-6">

      {/* HEADER */}
      <div className="mb-6">

        <h2 className="text-2xl font-bold">
          Kategori Pengeluaran
        </h2>

        <p className="text-gray-500 text-sm mt-1">
          Distribusi pengeluaran berdasarkan kategori
        </p>

      </div>

      {/* EMPTY */}
      {data.length === 0 ? (

        <div className="text-center py-16 text-gray-400">
          Belum ada data pengeluaran
        </div>

      ) : (

        <div className="space-y-5">

          {data.map((item, index) => {

            const percent =
              total > 0
                ? (item.amount / total) * 100
                : 0

            return (

              <div key={item.name}>

                {/* TOP */}
                <div className="flex justify-between items-center mb-2">

                  <div>

                    <p className="font-semibold">
                      {item.name}
                    </p>

                    <p className="text-xs text-gray-400">
                      {percent.toFixed(1)}%
                    </p>

                  </div>

                  <p className="font-bold">
                    Rp {rupiah(item.amount)}
                  </p>

                </div>

                {/* BAR */}
                <div className="w-full h-4 bg-gray-100 rounded-full overflow-hidden">

                  <div
                    className={`
                      h-full
                      rounded-full
                      ${colors[index % colors.length]}
                    `}
                    style={{
                      width: `${percent}%`
                    }}
                  />

                </div>

              </div>

            )
          })}

          {/* TOTAL */}
          <div className="pt-5 border-t flex justify-between items-center">

            <p className="font-semibold text-lg">
              Total Pengeluaran
            </p>

            <p className="text-2xl font-bold text-red-500">
              Rp {rupiah(total)}
            </p>

          </div>

        </div>

      )}

    </div>
  )
}