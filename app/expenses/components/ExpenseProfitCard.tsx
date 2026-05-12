type Props = {
  grossIncome: number
  totalExpense: number
  netIncome: number
  totalRemaining: number
}

export default function ExpenseProfitCard({
  grossIncome,
  totalExpense,
  netIncome,
  totalRemaining
}: Props) {

  const rupiah = (n: number) =>
    new Intl.NumberFormat("id-ID")
      .format(n)

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">

      {/* PENDAPATAN KOTOR */}
      <div className="
        bg-gradient-to-br
        from-green-500
        to-green-600
        text-white
        rounded-3xl
        p-6
        shadow-lg
      ">

        <p className="text-sm opacity-80">
          Pendapatan Kotor
        </p>

        <h2 className="text-4xl font-bold mt-3">
          Rp {rupiah(grossIncome)}
        </h2>

        <div className="mt-4 text-sm opacity-80">
          Total seluruh transaksi
        </div>

      </div>

      {/* PENGELUARAN */}
      <div className="
        bg-gradient-to-br
        from-red-500
        to-red-600
        text-white
        rounded-3xl
        p-6
        shadow-lg
      ">

        <p className="text-sm opacity-80">
          Total Pengeluaran
        </p>

        <h2 className="text-4xl font-bold mt-3">
          Rp {rupiah(totalExpense)}
        </h2>

        <div className="mt-4 text-sm opacity-80">
          Operasional laundry
        </div>

      </div>

      {/* PENDAPATAN BERSIH */}
      <div className={`
        rounded-3xl
        p-6
        shadow-lg
        text-white
        ${
          netIncome >= 0
            ? "bg-gradient-to-br from-blue-500 to-blue-600"
            : "bg-gradient-to-br from-yellow-500 to-orange-500"
        }
      `}>

        <p className="text-sm opacity-80">
          Pendapatan Bersih
        </p>

        <h2 className="text-4xl font-bold mt-3">
          Rp {rupiah(netIncome)}
        </h2>

        <div className="mt-4 text-sm opacity-80">
          Profit usaha laundry
        </div>

      </div>

      {/* PIUTANG */}
      <div className="
        bg-gradient-to-br
        from-purple-500
        to-purple-600
        text-white
        rounded-3xl
        p-6
        shadow-lg
      ">

        <p className="text-sm opacity-80">
          Total Piutang
        </p>

        <h2 className="text-4xl font-bold mt-3">
          Rp {rupiah(totalRemaining)}
        </h2>

        <div className="mt-4 text-sm opacity-80">
          Sisa pembayaran customer
        </div>

      </div>

    </div>
  )
}