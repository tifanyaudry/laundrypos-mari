"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Search,
  Clock3,
  Package2,
  Sparkles,
} from "lucide-react";

import { supabase } from "@/lib/supabase";

type Props = {
  onSelect: (data: any) => void;
  onClose?: () => void;
};

const unitLabel: any = {
  kg: "Kg",
  pcs: "Pcs",
  meter: "Meter",
  paket: "Paket",
};

const categoryColor: any = {
  Laundry: "bg-blue-100 text-blue-700",
  Express: "bg-red-100 text-red-700",
  "Dry Clean": "bg-purple-100 text-purple-700",
  Karpet: "bg-orange-100 text-orange-700",
  Boneka: "bg-pink-100 text-pink-700",
  Tas: "bg-green-100 text-green-700",
  Satuan: "bg-gray-100 text-gray-700",
};

export default function ServiceSelect({
  onSelect,
  onClose,
}: Props) {

  const [search, setSearch] = useState("");

  const [services, setServices] = useState<any[]>([]);

  const [loading, setLoading] = useState(true);

  const [selectedCategory, setSelectedCategory] =
    useState("Semua");

  // =========================================
  // FETCH
  // =========================================

  const fetchServices = async () => {

    setLoading(true);

    const { data, error } = await supabase
      .from("services")
      .select("*")
      .order("category", { ascending: true });

    if (error) {
      console.error(error.message);
    }

    setServices(data || []);

    setLoading(false);
  };

  useEffect(() => {

    fetchServices();

    // realtime
    const channel = supabase
      .channel("services-live")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "services",
        },
        () => fetchServices()
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };

  }, []);

  // =========================================
  // CATEGORY
  // =========================================

  const categories = useMemo(() => {

    const unique = [
      ...new Set(
        services.map((s) => s.category || "Lainnya")
      ),
    ];

    return ["Semua", ...unique];

  }, [services]);

  // =========================================
  // FILTER
  // =========================================

  const filtered = services.filter((item) => {

    const matchSearch =
      item.name
        ?.toLowerCase()
        .includes(search.toLowerCase());

    const matchCategory =
      selectedCategory === "Semua"
        ? true
        : item.category === selectedCategory;

    return matchSearch && matchCategory;

  });

  // =========================================
  // GROUP
  // =========================================

  const grouped = filtered.reduce(
    (acc: any, item) => {

      const category =
        item.category || "Lainnya";

      if (!acc[category]) {
        acc[category] = [];
      }

      acc[category].push(item);

      return acc;

    },
    {}
  );

  // =========================================
  // SELECT
  // =========================================

  const handleSelect = (item: any) => {

    onSelect({
      service_id: item.id,

      service_name: item.name,

      category: item.category,

      price: Number(item.price),

      unit: item.unit,

      duration: item.duration,

      duration_type: item.duration_type,

      qty: 1,

      total: Number(item.price),
    });

    onClose && onClose();
  };

  return (
    <div className="flex flex-col h-[80vh]">

      {/* SEARCH */}
      <div className="relative mb-4">

        <Search
          className="
            absolute
            left-3
            top-3
            text-gray-400
          "
          size={18}
        />

        <input
          placeholder="Cari layanan..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          className="
            w-full
            pl-10
            p-3
            border
            rounded-2xl
            focus:ring-2
            focus:ring-blue-400
            outline-none
          "
        />

      </div>

      {/* CATEGORY */}
      <div className="flex gap-2 overflow-x-auto pb-3 mb-3">

        {categories.map((cat) => (

          <button
            key={cat}
            onClick={() =>
              setSelectedCategory(cat)
            }
            className={`
              whitespace-nowrap
              px-4
              py-2
              rounded-xl
              text-sm
              transition
              ${
                selectedCategory === cat
                  ? "bg-blue-600 text-white"
                  : "bg-white border"
              }
            `}
          >
            {cat}
          </button>

        ))}

      </div>

      {/* LIST */}
      <div className="flex-1 overflow-y-auto space-y-5 pr-1">

        {loading && (
          <div className="text-center text-gray-400 text-sm py-10">
            Loading layanan...
          </div>
        )}

        {!loading && filtered.length === 0 && (
          <div className="text-center text-gray-400 text-sm py-10">
            Tidak ada layanan
          </div>
        )}

        {Object.keys(grouped).map((category) => (

          <div key={category}>

            {/* CATEGORY TITLE */}
            <div className="flex items-center gap-2 mb-3">

              <Package2
                size={16}
                className="text-gray-400"
              />

              <p className="text-sm font-semibold uppercase tracking-wide text-gray-500">
                {category}
              </p>

            </div>

            {/* ITEMS */}
            <div className="space-y-3">

              {grouped[category].map(
                (item: any) => (

                  <button
                    key={item.id}
                    onClick={() =>
                      handleSelect(item)
                    }
                    className="
                      w-full
                      text-left
                      p-4
                      rounded-2xl
                      border
                      bg-white
                      hover:shadow-md
                      hover:border-blue-500
                      transition
                    "
                  >

                    <div className="flex justify-between gap-3">

                      {/* LEFT */}
                      <div className="space-y-2">

                        <div className="flex items-center gap-2 flex-wrap">

                          <p className="font-semibold">
                            {item.name}
                          </p>

                          <span
                            className={`
                              text-xs
                              px-2
                              py-1
                              rounded-lg
                              ${
                                categoryColor[
                                  item.category
                                ] ||
                                "bg-gray-100 text-gray-700"
                              }
                            `}
                          >
                            {item.category}
                          </span>

                        </div>

                        <div className="flex items-center gap-4 text-xs text-gray-500">

                          <div className="flex items-center gap-1">

                            <Clock3 size={13} />

                            <span>
                              {item.duration}{" "}
                              {item.duration_type}
                            </span>

                          </div>

                          <div className="flex items-center gap-1">

                            <Sparkles size={13} />

                            <span>
                              {
                                unitLabel[
                                  item.unit
                                ]
                              }
                            </span>

                          </div>

                        </div>

                      </div>

                      {/* RIGHT */}
                      <div className="text-right">

                        <p className="text-blue-600 font-bold text-lg">
                          Rp{" "}
                          {Number(
                            item.price
                          ).toLocaleString()}
                        </p>

                        <p className="text-xs text-gray-400">
                          per{" "}
                          {
                            unitLabel[
                              item.unit
                            ]
                          }
                        </p>

                      </div>

                    </div>

                  </button>

                )
              )}

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}