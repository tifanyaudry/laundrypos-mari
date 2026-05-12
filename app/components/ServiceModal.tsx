"use client";

import { useEffect, useMemo, useState } from "react";
import { supabase } from "@/lib/supabase";

import {
  Pencil,
  Trash2,
  Search,
  Package,
  Clock3,
  Plus,
} from "lucide-react";

type Service = {
  id: string;
  name: string;
  category: string;
  price: number;
  unit: string;
  duration: number;
  duration_type: string;
  is_active: boolean;
};

export default function ServicesPage() {

  const [data, setData] = useState<Service[]>([]);
  const [loading, setLoading] = useState(false);

  const [editId, setEditId] = useState<string | null>(
    null
  );

  const [search, setSearch] = useState("");

  const [form, setForm] = useState({
    name: "",
    category: "Laundry",
    price: 0,
    unit: "kg",
    duration: 1,
    duration_type: "Hari",
  });

  // =========================================
  // FETCH
  // =========================================

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {

    setLoading(true);

    const { data } = await supabase
      .from("services")
      .select("*")
      .order("created_at", {
        ascending: false,
      });

    setData(data || []);

    setLoading(false);
  };

  // =========================================
  // FILTER
  // =========================================

  const filteredData = useMemo(() => {

    return data.filter((item) =>
      item.name
        .toLowerCase()
        .includes(search.toLowerCase())
    );

  }, [data, search]);

  // =========================================
  // FORMAT
  // =========================================

  const formatRupiah = (value: number) => {
    return new Intl.NumberFormat(
      "id-ID"
    ).format(value);
  };

  // =========================================
  // RESET
  // =========================================

  const resetForm = () => {

    setEditId(null);

    setForm({
      name: "",
      category: "Laundry",
      price: 0,
      unit: "kg",
      duration: 1,
      duration_type: "Hari",
    });
  };

  // =========================================
  // SAVE
  // =========================================

  const handleSave = async () => {

    if (!form.name.trim()) {
      return alert("Nama wajib diisi");
    }

    if (form.price <= 0) {
      return alert("Harga harus lebih besar dari 0");
    }

    setLoading(true);

    if (editId) {

      // UPDATE
      const { error } = await supabase
        .from("services")
        .update(form)
        .eq("id", editId);

      if (!error) {

        setData((prev) =>
          prev.map((item) =>
            item.id === editId
              ? { ...item, ...form }
              : item
          )
        );

      }

    } else {

      // INSERT
      const { data, error } = await supabase
        .from("services")
        .insert([
          {
            ...form,
            is_active: true,
          },
        ])
        .select();

      if (!error && data) {

        setData((prev) => [
          ...(data as Service[]),
          ...prev,
        ]);

      }
    }

    setLoading(false);

    resetForm();
  };

  // =========================================
  // EDIT
  // =========================================

  const handleEdit = (item: Service) => {

    setEditId(item.id);

    setForm({
      name: item.name,
      category: item.category,
      price: item.price,
      unit: item.unit,
      duration: item.duration,
      duration_type: item.duration_type,
    });
  };

  // =========================================
  // DELETE
  // =========================================

  const handleDelete = async (id: string) => {

    if (!confirm("Hapus layanan ini?"))
      return;

    const { error } = await supabase
      .from("services")
      .delete()
      .eq("id", id);

    if (!error) {

      setData((prev) =>
        prev.filter((item) => item.id !== id)
      );

    }
  };

  // =========================================
  // TOGGLE ACTIVE
  // =========================================

  const toggleActive = async (
    id: string,
    current: boolean
  ) => {

    await supabase
      .from("services")
      .update({
        is_active: !current,
      })
      .eq("id", id);

    setData((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              is_active: !current,
            }
          : item
      )
    );
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">

        <div>

          <h1 className="text-3xl font-bold">
            Produk & Layanan
          </h1>

          <p className="text-gray-500 mt-1">
            Kelola semua layanan laundry
          </p>

        </div>

        {/* SEARCH */}
        <div className="relative w-full md:w-[320px]">

          <Search
            size={18}
            className="
              absolute
              left-3
              top-1/2
              -translate-y-1/2
              text-gray-400
            "
          />

          <input
            type="text"
            placeholder="Cari layanan..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            className="
              w-full
              pl-10
              pr-4
              py-3
              rounded-2xl
              border
              outline-none
              bg-white
            "
          />

        </div>

      </div>

      {/* STATS */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">

        <div className="bg-white p-5 rounded-2xl shadow-sm">

          <p className="text-gray-500 text-sm">
            Total Layanan
          </p>

          <h2 className="text-2xl font-bold mt-1">
            {data.length}
          </h2>

        </div>

        <div className="bg-white p-5 rounded-2xl shadow-sm">

          <p className="text-gray-500 text-sm">
            Aktif
          </p>

          <h2 className="text-2xl font-bold mt-1 text-green-600">
            {
              data.filter((i) => i.is_active)
                .length
            }
          </h2>

        </div>

      </div>

      {/* FORM */}
      <div
        className="
          bg-white
          rounded-3xl
          shadow-sm
          p-6
          mb-6
          space-y-4
        "
      >

        <div className="flex items-center gap-2">

          <Plus size={20} />

          <h2 className="text-xl font-bold">
            {editId
              ? "Edit Layanan"
              : "Tambah Layanan"}
          </h2>

        </div>

        <div className="grid md:grid-cols-3 gap-4">

          <input
            placeholder="Nama layanan"
            value={form.name}
            onChange={(e) =>
              setForm({
                ...form,
                name: e.target.value,
              })
            }
            className="input"
          />

          <input
            type="number"
            placeholder="Harga"
            value={form.price}
            onChange={(e) =>
              setForm({
                ...form,
                price: Number(
                  e.target.value
                ),
              })
            }
            className="input"
          />

          <select
            value={form.unit}
            onChange={(e) =>
              setForm({
                ...form,
                unit: e.target.value,
              })
            }
            className="input"
          >
            <option value="kg">
              Kg
            </option>

            <option value="pcs">
              Pcs
            </option>

            <option value="meter">
              Meter
            </option>

            <option value="paket">
              Paket
            </option>
          </select>

          <select
            value={form.category}
            onChange={(e) =>
              setForm({
                ...form,
                category: e.target.value,
              })
            }
            className="input"
          >
            <option>Laundry</option>
            <option>Express</option>
            <option>Dry Clean</option>
            <option>Satuan</option>
            <option>Paket Bulanan</option>
            <option>Boneka</option>
            <option>Tas</option>
            <option>Karpet</option>
          </select>

          <input
            type="number"
            placeholder="Durasi"
            value={form.duration}
            onChange={(e) =>
              setForm({
                ...form,
                duration: Number(
                  e.target.value
                ),
              })
            }
            className="input"
          />

          <select
            value={form.duration_type}
            onChange={(e) =>
              setForm({
                ...form,
                duration_type:
                  e.target.value,
              })
            }
            className="input"
          >
            <option>
              Jam
            </option>

            <option>
              Hari
            </option>
          </select>

        </div>

        <div className="flex gap-3">

          <button
            onClick={handleSave}
            disabled={loading}
            className="
              bg-blue-600
              hover:bg-blue-700
              text-white
              px-5
              py-3
              rounded-2xl
              font-medium
            "
          >
            {loading
              ? "Loading..."
              : editId
              ? "Update Layanan"
              : "+ Tambah Layanan"}
          </button>

          {editId && (
            <button
              onClick={resetForm}
              className="
                border
                px-5
                py-3
                rounded-2xl
              "
            >
              Batal
            </button>
          )}

        </div>

      </div>

      {/* LIST */}
      {loading ? (

        <div className="text-center py-10">
          Loading...
        </div>

      ) : (

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">

          {filteredData.map((item) => (

            <div
              key={item.id}
              className="
                bg-white
                rounded-3xl
                shadow-sm
                p-5
                space-y-4
              "
            >

              {/* TOP */}
              <div className="flex justify-between items-start">

                <div>

                  <h2 className="font-bold text-lg">
                    {item.name}
                  </h2>

                  <div className="flex items-center gap-2 mt-2">

                    <span
                      className="
                        text-xs
                        px-2
                        py-1
                        rounded-full
                        bg-blue-100
                        text-blue-600
                      "
                    >
                      {item.category}
                    </span>

                    <span
                      className={`
                        text-xs
                        px-2
                        py-1
                        rounded-full
                        ${
                          item.is_active
                            ? "bg-green-100 text-green-600"
                            : "bg-gray-200 text-gray-600"
                        }
                      `}
                    >
                      {item.is_active
                        ? "Aktif"
                        : "Nonaktif"}
                    </span>

                  </div>

                </div>

                <Package
                  size={20}
                  className="text-gray-400"
                />

              </div>

              {/* PRICE */}
              <div>

                <p className="text-2xl font-bold text-blue-600">

                  Rp {formatRupiah(item.price)}

                </p>

                <p className="text-sm text-gray-500">
                  / {item.unit}
                </p>

              </div>

              {/* DURATION */}
              <div
                className="
                  flex
                  items-center
                  gap-2
                  text-sm
                  text-gray-500
                "
              >

                <Clock3 size={16} />

                <span>
                  {item.duration}{" "}
                  {item.duration_type}
                </span>

              </div>

              {/* ACTION */}
              <div className="flex gap-2 pt-2">

                <button
                  onClick={() =>
                    handleEdit(item)
                  }
                  className="
                    flex-1
                    bg-blue-50
                    hover:bg-blue-100
                    text-blue-600
                    py-2
                    rounded-xl
                    flex
                    items-center
                    justify-center
                    gap-2
                  "
                >
                  <Pencil size={16} />
                  Edit
                </button>

                <button
                  onClick={() =>
                    handleDelete(item.id)
                  }
                  className="
                    flex-1
                    bg-red-50
                    hover:bg-red-100
                    text-red-500
                    py-2
                    rounded-xl
                    flex
                    items-center
                    justify-center
                    gap-2
                  "
                >
                  <Trash2 size={16} />
                  Hapus
                </button>

              </div>

              {/* TOGGLE */}
              <button
                onClick={() =>
                  toggleActive(
                    item.id,
                    item.is_active
                  )
                }
                className={`
                  w-full
                  py-2
                  rounded-xl
                  text-sm
                  font-medium
                  ${
                    item.is_active
                      ? "bg-green-100 text-green-600"
                      : "bg-gray-200 text-gray-600"
                  }
                `}
              >
                {item.is_active
                  ? "Aktif"
                  : "Nonaktif"}
              </button>

            </div>

          ))}

        </div>

      )}

    </div>
  );
}