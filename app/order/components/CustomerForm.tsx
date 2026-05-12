"use client"

type Props = {
  customerName: string
  phone: string
  address: string

  setCustomerName: (v: string) => void
  setPhone: (v: string) => void
  setAddress: (v: string) => void

  resetCustomer: () => void
}

export default function CustomerForm({
  customerName,
  phone,
  address,
  setCustomerName,
  setPhone,
  setAddress,
  resetCustomer
}: Props) {

  const cleanPhone = (value: string) => {
    return value.replace(/[^0-9]/g, "")
  }

  return (
    <div
      className="
        bg-white
        p-6
        rounded-2xl
        shadow-sm
        border
        space-y-5
      "
    >

      {/* HEADER */}
      <div className="flex justify-between items-center">

        <div>
          <h2 className="font-semibold text-gray-800 text-lg">
            Informasi Pelanggan
          </h2>

          <p className="text-xs text-gray-400 mt-1">
            Isi data pelanggan laundry
          </p>
        </div>

        <button
          onClick={resetCustomer}
          className="
            px-3
            py-1.5
            rounded-xl
            bg-red-50
            text-red-500
            text-xs
            hover:bg-red-100
            transition
          "
        >
          Reset
        </button>

      </div>

      {/* FORM */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

        {/* PHONE */}
        <div className="flex flex-col gap-2">

          <label className="text-xs text-gray-500 font-medium">
            Nomor HP
          </label>

          <input
            value={phone}
            onChange={(e) =>
              setPhone(
                cleanPhone(e.target.value)
              )
            }
            placeholder="08xxxxxxxxxx"
            className="
              input
              h-12
            "
          />

          <p className="text-[11px] text-gray-400">
            Digunakan untuk pencarian customer
          </p>

        </div>

        {/* NAME */}
        <div className="flex flex-col gap-2">

          <label className="text-xs text-gray-500 font-medium">
            Nama Pelanggan
          </label>

          <input
            value={customerName}
            onChange={(e) =>
              setCustomerName(
                e.target.value.toUpperCase()
              )
            }
            placeholder="Nama pelanggan"
            className="
              input
              h-12
            "
          />

          <p className="text-[11px] text-gray-400">
            Nama otomatis huruf besar
          </p>

        </div>

      </div>

      {/* ADDRESS */}
      <div className="flex flex-col gap-2">

        <label className="text-xs text-gray-500 font-medium">
          Alamat
        </label>

        <textarea
          value={address}
          onChange={(e) =>
            setAddress(e.target.value)
          }
          placeholder="Alamat lengkap pelanggan"
          className="
            input
            min-h-[90px]
            resize-none
          "
        />

      </div>

      {/* FOOTER INFO */}
      <div
        className="
          bg-blue-50
          border
          border-blue-100
          rounded-2xl
          p-4
          text-sm
          text-blue-700
        "
      >
        Customer lama dengan nomor HP yang sama
        akan otomatis diperbarui.
      </div>

    </div>
  )
}