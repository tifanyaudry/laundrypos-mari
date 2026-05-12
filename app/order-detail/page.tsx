"use client";

import {
  Suspense,
  useEffect,
  useState
} from "react";

import {
  useSearchParams,
  useRouter
} from "next/navigation";

import {
  ArrowLeft,
  Wallet,
  CreditCard,
  Landmark
} from "lucide-react";

import { supabase } from "@/lib/supabase";

// =========================================
// CONTENT
// =========================================

function OrderDetailContent() {

  const params = useSearchParams();

  const router = useRouter();

  const id = params.get("id");

  const [loading, setLoading] =
    useState(true);

  const [order, setOrder] =
    useState<any>(null);

  const [payments, setPayments] =
    useState<any[]>([]);

  const [items, setItems] =
    useState<any[]>([]);

  const [amount, setAmount] =
    useState("");

  const [method, setMethod] =
    useState("Cash");

  const [note, setNote] =
    useState("");

  // =========================================
  // LOAD DATA
  // =========================================

  const loadData = async () => {

    if (!id) return;

    setLoading(true);

    // ORDER
    const { data: orderData } =
      await supabase
        .from("orders")
        .select("*")
        .eq("id", id)
        .single();

    // ITEMS
    const { data: itemData } =
      await supabase
        .from("order_items")
        .select("*")
        .eq("order_id", id);

    // PAYMENTS
    const { data: paymentData } =
      await supabase
        .from("payments")
        .select("*")
        .eq("order_id", id)
        .order("created_at", {
          ascending: false,
        });

    setOrder(orderData);

    setItems(itemData || []);

    setPayments(paymentData || []);

    setLoading(false);
  };

  useEffect(() => {
    loadData();
  }, [id]);

  // =========================================
  // FORMAT RUPIAH
  // =========================================

  const formatRupiah = (
    value: number
  ) => {

    return new Intl.NumberFormat(
      "id-ID"
    ).format(value);

  };

  // =========================================
  // BAYAR SISA
  // =========================================

  const payRemaining = async () => {

    if (!order) return;

    const payAmount =
      Number(amount);

    if (payAmount <= 0) {

      alert("Nominal tidak valid");

      return;
    }

    if (
      payAmount >
      Number(order.remaining_amount)
    ) {

      alert(
        "Pembayaran melebihi sisa tagihan"
      );

      return;
    }

    const newPaid =
      Number(order.paid_amount) +
      payAmount;

    const remaining =
      Number(order.total) - newPaid;

    const status =
      remaining <= 0
        ? "Lunas"
        : "DP";

    // =========================================
    // INSERT PAYMENT
    // =========================================

    const {
      error: paymentError,
    } = await supabase
      .from("payments")
      .insert({
        order_id: order.id,
        amount: payAmount,
        payment_method: method,
        note,
      });

    if (paymentError) {

      alert(paymentError.message);

      return;
    }

    // =========================================
    // UPDATE ORDER
    // =========================================

    const {
      error: updateError,
    } = await supabase
      .from("orders")
      .update({
        paid_amount: newPaid,
        remaining_amount:
          remaining,
        payment_status: status,
      })
      .eq("id", order.id);

    if (updateError) {

      alert(updateError.message);

      return;
    }

    setAmount("");

    setNote("");

    await loadData();

    alert(
      "Pembayaran berhasil"
    );
  };

  // =========================================
  // LOADING
  // =========================================

  if (loading) {

    return (

      <div className="
        min-h-screen
        flex
        items-center
        justify-center
        bg-gray-100
      ">

        <div className="
          text-lg
          font-semibold
        ">
          Loading...
        </div>

      </div>

    );
  }

  if (!order) {

    return (

      <div className="
        min-h-screen
        flex
        items-center
        justify-center
      ">

        Order tidak ditemukan

      </div>

    );
  }

  return (

    <div className="
      min-h-screen
      bg-gray-100
      p-5
    ">

      <div className="
        max-w-3xl
        mx-auto
        space-y-5
      ">

        {/* HEADER */}
        <div className="
          bg-white
          rounded-3xl
          shadow-sm
          p-6
        ">

          <button
            onClick={() =>
              router.back()
            }
            className="
              flex
              items-center
              gap-2
              text-sm
              mb-5
            "
          >

            <ArrowLeft size={18} />

            Kembali

          </button>

          <div className="
            flex
            justify-between
            items-start
          ">

            <div>

              <h1 className="
                text-3xl
                font-bold
              ">
                Detail Order
              </h1>

              <p className="
                text-gray-500
                mt-1
              ">
                {order.customer_name}
              </p>

              <p className="
                text-gray-400
                text-sm
              ">
                {order.customer_phone}
              </p>

            </div>

            <div
              className={`
                px-5
                py-2
                rounded-2xl
                text-white
                font-bold
                ${
                  order.payment_status
                  === "Lunas"
                    ? "bg-green-500"
                    : "bg-yellow-500"
                }
              `}
            >

              {order.payment_status}

            </div>

          </div>

        </div>

        {/* RINGKASAN */}
        <div className="
          bg-white
          rounded-3xl
          shadow-sm
          p-6
          space-y-4
        ">

          <div className="
            flex
            justify-between
            text-lg
          ">

            <span>Total</span>

            <span className="
              font-bold
            ">
              Rp {formatRupiah(order.total)}
            </span>

          </div>

          <div className="
            flex
            justify-between
            text-lg
          ">

            <span>
              Sudah Dibayar
            </span>

            <span className="
              text-blue-600
              font-bold
            ">
              Rp {formatRupiah(
                order.paid_amount
              )}
            </span>

          </div>

          <div className="
            flex
            justify-between
            text-lg
          ">

            <span>Sisa</span>

            <span className="
              text-red-500
              font-bold
            ">
              Rp {formatRupiah(
                order.remaining_amount
              )}
            </span>

          </div>

        </div>

        {/* ITEM ORDER */}
        <div className="
          bg-white
          rounded-3xl
          shadow-sm
          p-6
        ">

          <h2 className="
            text-2xl
            font-bold
            mb-5
          ">
            Detail Layanan
          </h2>

          <div className="
            space-y-4
          ">

            {items.map((item) => (

              <div
                key={item.id}
                className="
                  border
                  rounded-2xl
                  p-4
                "
              >

                <div className="
                  flex
                  justify-between
                ">

                  <div>

                    <p className="
                      font-semibold
                      text-lg
                    ">
                      {item.service_name}
                    </p>

                    <p className="
                      text-gray-500
                      text-sm
                    ">
                      {item.qty} {item.unit}
                    </p>

                    <p className="
                      text-gray-400
                      text-sm
                    ">
                      {item.duration}{" "}
                      {item.duration_type}
                    </p>

                  </div>

                  <div className="
                    text-right
                  ">

                    <p className="
                      font-bold
                    ">
                      Rp {formatRupiah(
                        item.total
                      )}
                    </p>

                    <p className="
                      text-sm
                      text-gray-500
                    ">
                      Rp {formatRupiah(
                        item.price
                      )}
                    </p>

                  </div>

                </div>

              </div>

            ))}

          </div>

        </div>

        {/* FORM BAYAR */}
        {Number(
          order.remaining_amount
        ) > 0 && (

          <div className="
            bg-white
            rounded-3xl
            shadow-sm
            p-6
            space-y-4
          ">

            <h2 className="
              text-2xl
              font-bold
            ">
              Bayar Sisa
            </h2>

            <input
              type="number"
              value={amount}
              onChange={(e) =>
                setAmount(
                  e.target.value
                )
              }
              placeholder="
                Masukkan nominal pembayaran
              "
              className="
                w-full
                border
                rounded-2xl
                p-4
                outline-none
              "
            />

            <select
              value={method}
              onChange={(e) =>
                setMethod(
                  e.target.value
                )
              }
              className="
                w-full
                border
                rounded-2xl
                p-4
                outline-none
              "
            >

              <option>
                Cash
              </option>

              <option>
                QRIS
              </option>

              <option>
                Transfer
              </option>

              <option>
                E-Wallet
              </option>

            </select>

            <textarea
              value={note}
              onChange={(e) =>
                setNote(
                  e.target.value
                )
              }
              placeholder="
                Catatan pembayaran
                (optional)
              "
              className="
                w-full
                border
                rounded-2xl
                p-4
                outline-none
              "
            />

            <button
              onClick={payRemaining}
              className="
                w-full
                bg-blue-600
                hover:bg-blue-700
                text-white
                rounded-2xl
                p-4
                font-semibold
              "
            >
              Simpan Pembayaran
            </button>

          </div>

        )}

        {/* HISTORY */}
        <div className="
          bg-white
          rounded-3xl
          shadow-sm
          p-6
        ">

          <h2 className="
            text-2xl
            font-bold
            mb-5
          ">
            Riwayat Pembayaran
          </h2>

          <div className="
            space-y-4
          ">

            {payments.length === 0 && (

              <div className="
                text-gray-400
              ">
                Belum ada pembayaran
              </div>

            )}

            {payments.map((pay) => (

              <div
                key={pay.id}
                className="
                  border
                  rounded-2xl
                  p-4
                  flex
                  justify-between
                  items-center
                "
              >

                <div>

                  <div className="
                    flex
                    items-center
                    gap-2
                  ">

                    {pay.payment_method
                    === "Cash" && (
                      <Wallet size={18} />
                    )}

                    {pay.payment_method
                    === "QRIS" && (
                      <CreditCard size={18} />
                    )}

                    {pay.payment_method
                    === "Transfer" && (
                      <Landmark size={18} />
                    )}

                    <p className="
                      font-semibold
                    ">
                      {pay.payment_method}
                    </p>

                  </div>

                  <p className="
                    text-sm
                    text-gray-400
                    mt-1
                  ">
                    {new Date(
                      pay.created_at
                    ).toLocaleString(
                      "id-ID"
                    )}
                  </p>

                  {pay.note && (

                    <p className="
                      text-sm
                      text-gray-500
                      mt-1
                    ">
                      {pay.note}
                    </p>

                  )}

                </div>

                <div className="
                  text-right
                ">

                  <p className="
                    font-bold
                    text-blue-600
                    text-lg
                  ">
                    Rp {formatRupiah(
                      pay.amount
                    )}
                  </p>

                </div>

              </div>

            ))}

          </div>

        </div>

      </div>

    </div>

  );
}

// =========================================
// PAGE
// =========================================

export default function OrderDetailPage() {

  return (

    <Suspense
      fallback={
        <div className="p-5">
          Loading...
        </div>
      }
    >

      <OrderDetailContent />

    </Suspense>

  );
}