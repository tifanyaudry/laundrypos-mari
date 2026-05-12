"use client"

type Props = {
  thisMonthIncome: number
  lastMonthIncome: number

  thisMonthExpense: number
  lastMonthExpense: number

  thisMonthProfit: number
  lastMonthProfit: number
}

export default function ExpenseComparison({

  thisMonthIncome,
  lastMonthIncome,

  thisMonthExpense,
  lastMonthExpense,

  thisMonthProfit,
  lastMonthProfit

}: Props) {

  // =========================================
  // PERCENT
  // =========================================

  const calcPercent = (
    current: number,
    previous: number
  ) => {

    if (previous <= 0) return 100

    return (
      ((current - previous) / previous) * 100
    ).toFixed(1)
  }

  // =========================================
  // STATUS
  // =========================================

  const incomePercent = calcPercent(
    thisMonthIncome,
    lastMonthIncome
  )

  const expensePercent = calcPercent(
    thisMonthExpense,
    lastMonthExpense
  )

  const profitPercent = calcPercent(
    thisMonthProfit,
    lastMonthProfit
  )

  // =========================================
  // FORMAT
  // =========================================

  const rupiah = (n: number) =>
    new Intl.NumberFormat("id-ID")
      .format(n)

  // =========================================
  // CARD
  // =========================================

  const renderStatus = (
    value: number,
    positiveIsGood = true
  ) => {

    const isPositive = value >= 0

    const good =
      positiveIsGood
        ? isPositive
        : !isPositive

    return (
      <span
        className={`
          text-sm
          font-semibold
          px-3
          py-1
          rounded-full
          ${
            good
              ? "bg-green-100 text-green-700"
              : "bg-red-100 text-red-700"
          }
        `}
      >
        {isPositive ? "+" : ""}
        {value}%
      </span>
    )
  }

  return (
    <div className="bg-white rounded-3xl shadow p-6">

      {/* HEADER */}
      <div className="mb-6">

        <h2 className="text-2xl font-bold">
          Perbandingan Bulanan
        </h2>

        <p className="text-gray-500 mt-1">
          Analisis performa keuangan bulan ini dibanding bulan lalu
        </p>

      </div>

      {/* GRID */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

        {/* OMZET */}
        <div className="border rounded-2xl p-5">

          <div className="flex justify-between items-center">

            <div>

              <p className="text-gray-500 text-sm">
                Pendapatan
              </p>

              <h3 className="text-3xl font-bold mt-2">
                Rp {rupiah(thisMonthIncome)}
              </h3>

            </div>

            {renderStatus(
              Number(incomePercent),
              true
            )}

          </div>

          <div className="mt-5 text-sm text-gray-500">

            <div className="flex justify-between">

              <span>Bulan lalu</span>

              <span>
                Rp {rupiah(lastMonthIncome)}
              </span>

            </div>

          </div>

        </div>

        {/* EXPENSE */}
        <div className="border rounded-2xl p-5">

          <div className="flex justify-between items-center">

            <div>

              <p className="text-gray-500 text-sm">
                Pengeluaran
              </p>

              <h3 className="text-3xl font-bold mt-2">
                Rp {rupiah(thisMonthExpense)}
              </h3>

            </div>

            {renderStatus(
              Number(expensePercent),
              false
            )}

          </div>

          <div className="mt-5 text-sm text-gray-500">

            <div className="flex justify-between">

              <span>Bulan lalu</span>

              <span>
                Rp {rupiah(lastMonthExpense)}
              </span>

            </div>

          </div>

        </div>

        {/* PROFIT */}
        <div className="border rounded-2xl p-5">

          <div className="flex justify-between items-center">

            <div>

              <p className="text-gray-500 text-sm">
                Profit Bersih
              </p>

              <h3 className="text-3xl font-bold mt-2">
                Rp {rupiah(thisMonthProfit)}
              </h3>

            </div>

            {renderStatus(
              Number(profitPercent),
              true
            )}

          </div>

          <div className="mt-5 text-sm text-gray-500">

            <div className="flex justify-between">

              <span>Bulan lalu</span>

              <span>
                Rp {rupiah(lastMonthProfit)}
              </span>

            </div>

          </div>

        </div>

      </div>

      {/* FOOTER */}
      <div className="mt-6 bg-gray-50 rounded-2xl p-4">

        <p className="text-sm text-gray-600">

          Sistem melakukan evaluasi otomatis terhadap:
          pendapatan,
          pengeluaran,
          dan profit usaha laundry
          untuk membantu monitoring bisnis secara realtime.

        </p>

      </div>

    </div>
  )
}