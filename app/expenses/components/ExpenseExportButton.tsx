"use client"

import * as XLSX from "xlsx"
import jsPDF from "jspdf"
import autoTable from "jspdf-autotable"

type Props = {
  expenses: any[]
}

export default function ExpenseExportButton({
  expenses
}: Props) {

  // =========================================
  // EXPORT EXCEL
  // =========================================

  const exportExcel = () => {

    const data = expenses.map((e) => ({
      Tanggal: new Date(
        e.created_at
      ).toLocaleDateString("id-ID"),

      Nama: e.title,

      Kategori: e.category,

      Nominal: e.amount,

      Metode: e.payment_method,

      Status: e.status,

      Supplier: e.supplier || "-",

      Catatan: e.note || "-"
    }))

    const worksheet =
      XLSX.utils.json_to_sheet(data)

    const workbook =
      XLSX.utils.book_new()

    XLSX.utils.book_append_sheet(
      workbook,
      worksheet,
      "Pengeluaran"
    )

    XLSX.writeFile(
      workbook,
      `pengeluaran-${Date.now()}.xlsx`
    )
  }

  // =========================================
  // EXPORT PDF
  // =========================================

  const exportPDF = () => {

    const doc = new jsPDF()

    doc.setFontSize(18)

    doc.text(
      "Laporan Pengeluaran Laundry",
      14,
      20
    )

    autoTable(doc, {

      startY: 30,

      head: [[
        "Tanggal",
        "Nama",
        "Kategori",
        "Nominal",
        "Metode",
        "Status"
      ]],

      body: expenses.map((e) => ([

        new Date(
          e.created_at
        ).toLocaleDateString("id-ID"),

        e.title,

        e.category,

        `Rp ${Number(
          e.amount
        ).toLocaleString("id-ID")}`,

        e.payment_method,

        e.status

      ]))

    })

    doc.save(
      `pengeluaran-${Date.now()}.pdf`
    )
  }

  // =========================================
  // PRINT
  // =========================================

  const printReport = () => {

    const content = `
      <html>
        <head>
          <title>
            Laporan Pengeluaran
          </title>

          <style>
            body {
              font-family: Arial;
              padding: 20px;
            }

            table {
              width: 100%;
              border-collapse: collapse;
              margin-top: 20px;
            }

            th, td {
              border: 1px solid #ddd;
              padding: 10px;
              text-align: left;
            }

            th {
              background: #f3f4f6;
            }
          </style>
        </head>

        <body>

          <h1>
            Laporan Pengeluaran Laundry
          </h1>

          <table>

            <thead>

              <tr>
                <th>Tanggal</th>
                <th>Nama</th>
                <th>Kategori</th>
                <th>Nominal</th>
                <th>Metode</th>
              </tr>

            </thead>

            <tbody>

              ${expenses.map((e) => `

                <tr>

                  <td>
                    ${new Date(
                      e.created_at
                    ).toLocaleDateString("id-ID")}
                  </td>

                  <td>
                    ${e.title}
                  </td>

                  <td>
                    ${e.category}
                  </td>

                  <td>
                    Rp ${Number(
                      e.amount
                    ).toLocaleString("id-ID")}
                  </td>

                  <td>
                    ${e.payment_method}
                  </td>

                </tr>

              `).join("")}

            </tbody>

          </table>

        </body>
      </html>
    `

    const printWindow =
      window.open("", "_blank")

    if (!printWindow) return

    printWindow.document.write(content)

    printWindow.document.close()

    printWindow.print()
  }

  return (
    <div className="flex gap-3 flex-wrap">

      {/* EXCEL */}
      <button
        onClick={exportExcel}
        className="
          bg-green-600
          hover:bg-green-700
          text-white
          px-5
          py-3
          rounded-2xl
          shadow
          font-semibold
        "
      >
        Export Excel
      </button>

      {/* PDF */}
      <button
        onClick={exportPDF}
        className="
          bg-red-500
          hover:bg-red-600
          text-white
          px-5
          py-3
          rounded-2xl
          shadow
          font-semibold
        "
      >
        Export PDF
      </button>

      {/* PRINT */}
      <button
        onClick={printReport}
        className="
          bg-blue-600
          hover:bg-blue-700
          text-white
          px-5
          py-3
          rounded-2xl
          shadow
          font-semibold
        "
      >
        Print
      </button>

    </div>
  )
}