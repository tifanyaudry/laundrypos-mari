"use client"

type MonthlySummary = {
  month: number
  omzet: number
  paid: number
}

type Props = {
  monthlySummary: MonthlySummary[]
}

export default function ExpenseMonthlyReport({
  monthlySummary
}: Props) {

  const rupiah = (n: number) =>
    new Intl.NumberFormat("id-ID")
      .format(n)

  const monthName = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "Mei",
    "Jun",
    "Jul",
    "Agu",
    "Sep",
    "Okt",
    "Nov",
    "Des"
  ]

  const totalOmzet = monthlySummary.reduce(
    (sum, item) =>
      sum + Number(item.omzet),
    0
  )

  const totalPaid = monthlySummary.reduce(
    (sum, item) =>
      sum + Number(item.paid),
    0
  )

  return (
    <div className="bg-white rounded-3xl shadow p-6 space-y-6">

      {/* HEADER */}
      <div className="flex justify-between items-center">

        <div>

          <h2 className="text-3xl font-bold">
            Laporan Bulanan
          </h2>

          <p className="text-gray-500 mt-1">
            Akumulasi pendapatan usaha laundry
          </p>

        </div>

      </div>

      {/* SUMMARY */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

        {/* OMZET */}
        <div className="bg-blue-600 text-white rounded-3xl p-6">

          <p className="text-sm opacity-80">
            Total Pendapatan Kotor
          </p>

          <h2 className="text-4xl font-bold mt-3">
            Rp {rupiah(totalOmzet)}
          </h2>

        </div>

        {/* CASHFLOW */}
        <div className="bg-green-600 text-white rounded-3xl p-6">

          <p className="text-sm opacity-80">
            Total Uang Masuk
          </p>

          <h2 className="text-4xl font-bold mt-3">
            Rp {rupiah(totalPaid)}
          </h2>

        </div>

      </div>

      {/* TABLE */}
      <div className="overflow-x-auto">

        <table className="w-full">

          <thead>

            <tr className="border-b text-left">

              <th className="py-4">
                Bulan
              </th>

              <th>
                Pendapatan Kotor
              </th>

              <th>
                Uang Masuk
              </th>

              <th>
                Status
              </th>

            </tr>

          </thead>

          <tbody>

            {monthlySummary.map((item) => {

              const progress =
                item.omzet > 0
                  ? Math.round(
                      (item.paid / item.omzet) * 100
                    )
                  : 0

              return (

                <tr
                  key={item.month}
                  className="
                    border-b
                    hover:bg-gray-50
                    transition
                  "
                >

                  {/* BULAN */}
                  <td className="py-5 font-semibold">

                    {monthName[item.month - 1]}

                  </td>

                  {/* OMZET */}
                  <td>

                    <div>

                      <p className="font-semibold">
                        Rp {rupiah(item.omzet)}
                      </p>

                    </div>

                  </td>

                  {/* PAID */}
                  <td>

                    <div>

                      <p className="font-semibold text-green-600">
                        Rp {rupiah(item.paid)}
                      </p>

                    </div>

                  </td>

                  {/* STATUS */}
                  <td>

                    <div className="space-y-2">

                      <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">

                        <div
                          className={`
                            h-full rounded-full
                            ${
                              progress >= 100
                                ? "bg-green-500"
                                : progress >= 70
                                ? "bg-blue-500"
                                : progress >= 40
                                ? "bg-yellow-500"
                                : "bg-red-500"
                            }
                          `}
                          style={{
                            width: `${progress}%`
                          }}
                        />

                      </div>

                      <p className="text-sm text-gray-500">
                        {progress}% pembayaran
                      </p>

                    </div>

                  </td>

                </tr>

              )
            })}

          </tbody>

        </table>

      </div>

    </div>
  )
}