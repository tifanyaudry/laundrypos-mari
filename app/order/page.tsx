"use client"

import { useState, useEffect } from "react"
import { supabase } from "@/lib/supabase"
import toast from "react-hot-toast"

import Sidebar from "@/app/components/sidebar"

import CustomerForm from "@/app/order/components/CustomerForm"
import CartList from "@/app/order/components/CartList"
import PaymentPanel from "@/app/order/components/PaymentPanel"
import ServiceModal from "@/app/order/components/ServiceModal"
import OrderSummary from "@/app/order/components/OrderSummary"
import OrderHeader from "@/app/order/components/OrderHeader"

// ========================================
// TYPES
// ========================================

type Payment = {
  method: string
  amount: number
  reference_no?: string
  note?: string
}

// ========================================
// GENERATE INVOICE
// ========================================

const generateInvoice = () => {

  const date = new Date()

  const y = date.getFullYear()

  const m = String(
    date.getMonth() + 1
  ).padStart(2, "0")

  const d = String(
    date.getDate()
  ).padStart(2, "0")

  const random = Math.floor(
    Math.random() * 9999
  )

  return `INV-${y}${m}${d}-${random}`
}

export default function OrderPage() {

  // ========================================
  // STATE
  // ========================================

  const [cart, setCart] = useState<any[]>([])

  const [showForm, setShowForm] =
    useState(false)

  const [customerName, setCustomerName] =
    useState("")

  const [phone, setPhone] =
    useState("")

  const [address, setAddress] =
    useState("")

  const [note, setNote] =
    useState("")

  const [selectedService, setSelectedService] =
    useState<any>(null)

  const [qty, setQty] =
    useState<number>(1)

  const [editingItem, setEditingItem] =
    useState<any>(null)

  const [payments, setPayments] =
    useState<Payment[]>([
      {
        method: "cash",
        amount: 0,
      },
    ])

  const [now, setNow] =
    useState("")

  // ========================================
  // CLOCK
  // ========================================

  useEffect(() => {

    const update = () => {
      setNow(
        new Date().toLocaleString("id-ID")
      )
    }

    update()

    const i = setInterval(update, 1000)

    return () => clearInterval(i)

  }, [])

  // ========================================
  // TOTAL
  // ========================================

  const grandTotal = cart.reduce(
    (sum, item) =>
      sum + Number(item.total || 0),
    0
  )

  const totalPaid = payments.reduce(
    (sum, p) =>
      sum + Number(p.amount || 0),
    0
  )

  const change =
    totalPaid > grandTotal
      ? totalPaid - grandTotal
      : 0

  // ========================================
  // EDIT ITEM
  // ========================================

  const startEdit = (item: any) => {

    setEditingItem(item)

    setSelectedService({
      service_id: item.service_id,
      service_name: item.name,
      category: item.category,
      price: item.price,
      unit: item.unit,
      duration: item.duration,
      duration_type:
        item.duration_type,
    })

    setQty(item.qty)

    setShowForm(true)
  }

  // ========================================
  // CART
  // ========================================

  const addToCart = () => {

    if (!selectedService) {
      return toast.error(
        "Pilih layanan dulu"
      )
    }

    if (qty <= 0) {
      return toast.error(
        "Qty tidak valid"
      )
    }

    // ====================================
    // EDIT
    // ====================================

    if (editingItem) {

      setCart(
        cart.map((i) =>
          i.id === editingItem.id
            ? {
                ...i,
                qty,
                total:
                  Number(qty) *
                  Number(i.price),
              }
            : i
        )
      )

      setEditingItem(null)

    } else {

      // ====================================
      // CHECK EXIST
      // ====================================

      const exist = cart.find(
        (i) =>
          i.service_id ===
          selectedService.service_id
      )

      if (exist) {

        setCart(
          cart.map((i) =>
            i.service_id ===
            selectedService.service_id
              ? {
                  ...i,

                  qty:
                    Number(i.qty) +
                    Number(qty),

                  total:
                    (Number(i.qty) +
                      Number(qty)) *
                    Number(i.price),
                }
              : i
          )
        )

      } else {

        setCart([
          ...cart,

          {
            id: Date.now(),

            service_id:
              selectedService.service_id,

            name:
              selectedService.service_name,

            category:
              selectedService.category ||
              "Laundry",

            price:
              selectedService.price,

            unit:
              selectedService.unit,

            duration:
              selectedService.duration,

            duration_type:
              selectedService.duration_type,

            qty,

            total:
              Number(
                selectedService.price
              ) * Number(qty),
          },
        ])
      }
    }

    setSelectedService(null)

    setQty(1)

    setShowForm(false)
  }

  // ========================================
  // QTY
  // ========================================

  const increaseQty = (id: number) => {

    setCart(
      cart.map((i) =>
        i.id === id
          ? {
              ...i,

              qty:
                Number(i.qty) + 1,

              total:
                (Number(i.qty) + 1) *
                Number(i.price),
            }
          : i
      )
    )
  }

  const decreaseQty = (id: number) => {

    setCart(
      cart.map((i) =>
        i.id === id
          ? {
              ...i,

              qty: Math.max(
                1,
                Number(i.qty) - 1
              ),

              total:
                Math.max(
                  1,
                  Number(i.qty) - 1
                ) * Number(i.price),
            }
          : i
      )
    )
  }

  const removeItem = (id: number) => {
    setCart(
      cart.filter((i) => i.id !== id)
    )
  }

  // ========================================
  // RESET CUSTOMER
  // ========================================

  const resetCustomer = () => {

    setCustomerName("")

    setPhone("")

    setAddress("")

    setNote("")
  }

  // ========================================
  // PAYMENT
  // ========================================

  const addPaymentRow = () => {

    setPayments([
      ...payments,
      {
        method: "cash",
        amount: 0,
      },
    ])
  }

  const updatePayment = (
    index: number,
    key: keyof Payment,
    value: any
  ) => {

    const updated = [...payments]

    updated[index] = {
      ...updated[index],
      [key]:
        key === "amount"
          ? Number(value)
          : value,
    }

    setPayments(updated)
  }

  const removePayment = (
    index: number
  ) => {

    setPayments(
      payments.filter(
        (_, i) => i !== index
      )
    )
  }

  // ========================================
  // SAVE CUSTOMER
  // ========================================

  const saveCustomer = async () => {

    const { data: existing } =
      await supabase
        .from("customers")
        .select("*")
        .eq("phone", phone)
        .maybeSingle()

    let customerId = existing?.id

    if (existing) {

      await supabase
        .from("customers")
        .update({
          name: customerName,
          address,
          updated_at: new Date(),
        })
        .eq("id", existing.id)

    } else {

      const { data } =
        await supabase
          .from("customers")
          .insert({
            name: customerName,
            phone,
            address,
          })
          .select()
          .single()

      customerId = data.id
    }

    return customerId
  }

  // ========================================
  // BAYAR NANTI
  // ========================================

  const handleBayarNanti =
    async () => {

      try {

        if (
          !customerName ||
          !phone
        ) {
          return toast.error(
            "Isi data pelanggan"
          )
        }

        if (cart.length === 0) {
          return toast.error(
            "Keranjang kosong"
          )
        }

        const orderId =
          crypto.randomUUID()

        const customerId =
          await saveCustomer()

        // ==================================
        // INSERT ORDER
        // ==================================

        await supabase
          .from("orders")
          .insert({
            id: orderId,

            invoice_no:
              generateInvoice(),

            customer_id:
              customerId,

            customer_name:
              customerName,

            phone,

            address,

            total_amount:
              grandTotal,

            paid_amount: 0,

            remaining_amount:
              grandTotal,

            change_amount: 0,

            payment_status:
              "BELUM",

            payment_method:
              "BELUM BAYAR",

            laundry_status:
              "DITERIMA",

            estimated_finish:
              new Date(
                Date.now() +
                  2 *
                    24 *
                    60 *
                    60 *
                    1000
              ),

            note,
          })

        // ==================================
        // INSERT ITEMS
        // ==================================

        await supabase
          .from("order_items")
          .insert(

            cart.map((item) => ({
              order_id: orderId,

              service_id:
                item.service_id,

              service_name:
                item.name,

              category:
                item.category,

              price:
                item.price,

              qty:
                item.qty,

              unit:
                item.unit,

              duration:
                item.duration,

              duration_type:
                item.duration_type,

              subtotal:
                item.total,

              item_status:
                "DITERIMA",

              note: "",
            }))
          )

        toast.success(
          "Order berhasil disimpan"
        )

        window.open(
          `/invoice?id=${orderId}`,
          "_blank"
        )

        setCart([])

        resetCustomer()

      } catch (err: any) {

        toast.error(err.message)
      }
    }

  // ========================================
  // SAVE ORDER
  // ========================================

  const handleSaveOrder =
    async () => {

      try {

        if (
          !customerName ||
          !phone
        ) {
          return toast.error(
            "Isi data pelanggan"
          )
        }

        if (cart.length === 0) {
          return toast.error(
            "Keranjang kosong"
          )
        }

        if (totalPaid <= 0) {
          return toast.error(
            "Masukkan pembayaran"
          )
        }

        const orderId =
          crypto.randomUUID()

        const customerId =
          await saveCustomer()

        // ==================================
        // PAYMENT STATUS
        // ==================================

        const paymentStatus =
          totalPaid >= grandTotal
            ? "LUNAS"
            : totalPaid > 0
            ? "DP"
            : "BELUM"

        const remainingAmount =
          grandTotal - totalPaid > 0
            ? grandTotal -
              totalPaid
            : 0

        // ==================================
        // INSERT ORDER
        // ==================================

        await supabase
          .from("orders")
          .insert({
            id: orderId,

            invoice_no:
              generateInvoice(),

            customer_id:
              customerId,

            customer_name:
              customerName,

            phone,

            address,

            total_amount:
              grandTotal,

            paid_amount:
              totalPaid,

            remaining_amount:
              remainingAmount,

            change_amount:
              change,

            payment_status:
              paymentStatus,

            payment_method:
              payments[0]?.method?.toUpperCase() ||
              "CASH",

            laundry_status:
              "DITERIMA",

            estimated_finish:
              new Date(
                Date.now() +
                  2 *
                    24 *
                    60 *
                    60 *
                    1000
              ),

            note,
          })

        // ==================================
        // INSERT ITEMS
        // ==================================

        await supabase
          .from("order_items")
          .insert(

            cart.map((item) => ({
              order_id: orderId,

              service_id:
                item.service_id,

              service_name:
                item.name,

              category:
                item.category,

              price:
                item.price,

              qty:
                item.qty,

              unit:
                item.unit,

              duration:
                item.duration,

              duration_type:
                item.duration_type,

              subtotal:
                item.total,

              item_status:
                "DITERIMA",

              note: "",
            }))
          )

        // ==================================
        // INSERT PAYMENTS
        // ==================================

        await supabase
          .from("payments")
          .insert(

            payments
              .filter(
                (p) =>
                  Number(
                    p.amount
                  ) > 0
              )
              .map((p) => ({
                order_id:
                  orderId,

                method:
                  p.method.toUpperCase(),

                amount:
                  p.amount,

                status:
                  totalPaid >=
                  grandTotal
                    ? "PAID"
                    : "DP",

                reference_no:
                  p.reference_no ||
                  null,

                note:
                  p.note || "",
              }))
          )

        toast.success(
          "Transaksi berhasil 🚀"
        )

        window.open(
          `/invoice?id=${orderId}`,
          "_blank"
        )

        // RESET
        setCart([])

        setPayments([
          {
            method: "cash",
            amount: 0,
          },
        ])

        resetCustomer()

      } catch (err: any) {

        toast.error(err.message)
      }
    }

  return (
    <div className="flex min-h-screen bg-gray-100">

      <Sidebar />

      <div className="flex-1 p-6 space-y-6">

        {/* HEADER */}
        <OrderHeader now={now} />

        <div className="grid grid-cols-12 gap-6">

          {/* LEFT */}
          <div className="col-span-8 space-y-6">

            <CustomerForm
              customerName={
                customerName
              }
              phone={phone}
              address={address}
              setCustomerName={
                setCustomerName
              }
              setPhone={setPhone}
              setAddress={
                setAddress
              }
              resetCustomer={
                resetCustomer
              }
            />

            <button
              onClick={() =>
                setShowForm(true)
              }
              className="
                w-full
                bg-blue-600
                hover:bg-blue-700
                text-white
                py-3
                rounded-2xl
                transition
              "
            >
              + Tambah Layanan
            </button>

            <CartList
              cart={cart}
              increaseQty={
                increaseQty
              }
              decreaseQty={
                decreaseQty
              }
              removeItem={
                removeItem
              }
              startEdit={startEdit}
            />

          </div>

          {/* RIGHT */}
          <div className="col-span-4 space-y-4">

            <PaymentPanel
              grandTotal={
                grandTotal
              }
              change={change}
              payments={payments}
              addPaymentRow={
                addPaymentRow
              }
              updatePayment={
                updatePayment
              }
              removePayment={
                removePayment
              }
            />

            <OrderSummary
              grandTotal={
                grandTotal
              }
              totalPaid={
                totalPaid
              }
              change={change}
              onSave={
                handleSaveOrder
              }
              onBayarNanti={
                handleBayarNanti
              }
            />

          </div>

        </div>

      </div>

      {/* MODAL */}
      <ServiceModal
        open={showForm}
        setOpen={setShowForm}
        cart={cart}
        setCart={setCart}
        selectedService={
          selectedService
        }
        setSelectedService={
          setSelectedService
        }
        qty={qty}
        setQty={setQty}
        editingItem={
          editingItem
        }
        setEditingItem={
          setEditingItem
        }
        addToCart={addToCart}
      />

    </div>
  )
}