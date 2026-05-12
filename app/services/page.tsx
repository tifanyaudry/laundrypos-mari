"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { Pencil, Trash2 } from "lucide-react";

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
  const [editId, setEditId] = useState<string | null>(null);

  const [form, setForm] = useState({
    name: "",
    category: "Laundry",
    price: 0,
    unit: "kg",
    duration: 1,
    duration_type: "Hari",
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const { data } = await supabase
      .from("services")
      .select("*")
      .order("created_at", { ascending: false });

    setData(data || []);
  };

  // =========================
  // TAMBAH / UPDATE
  // =========================
  const handleSave = async () => {
    if (!form.name.trim()) return alert("Nama wajib");
    if (form.price <= 0) return alert("Harga harus > 0");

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
            item.id === editId ? { ...item, ...form } : item,
          ),
        );
      }
    } else {
      // INSERT
      const { data, error } = await supabase
        .from("services")
        .insert([{ ...form, is_active: true }])
        .select();

      if (!error) {
        setData((prev) => [...(data as Service[]), ...prev]);
      }
    }

    setLoading(false);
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

  // =========================
  // EDIT
  // =========================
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

  // =========================
  // HAPUS
  // =========================
  const handleDelete = async (id: string) => {
    if (!confirm("Hapus layanan ini?")) return;

    const { error } = await supabase.from("services").delete().eq("id", id);

    if (!error) {
      setData((prev) => prev.filter((item) => item.id !== id));
    }
  };

  // =========================
  // TOGGLE
  // =========================
  const toggleActive = async (id: string, current: boolean) => {
    await supabase
      .from("services")
      .update({ is_active: !current })
      .eq("id", id);

    setData((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, is_active: !current } : item,
      ),
    );
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-2xl font-bold mb-6">Produk & Layanan</h1>

      {/* FORM */}
      <div className="bg-white p-5 rounded-xl shadow mb-6 grid md:grid-cols-3 gap-3">
        <input
          placeholder="Nama"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="border p-2 rounded"
        />

        <input
          type="number"
          placeholder="Harga"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: Number(e.target.value) })}
          className="border p-2 rounded"
        />

        <select
          value={form.unit}
          onChange={(e) => setForm({ ...form, unit: e.target.value })}
          className="border p-2 rounded"
        >
          <option value="kg">Kg</option>
          <option value="pcs">Pcs</option>
          <option value="meter">Meter</option>
          <option value="paket">Paket</option>
        </select>

        <select
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
          className="border p-2 rounded"
        >
          <option>Laundry</option>
          <option>Express</option>
          <option>Dry Clean</option>
          <option>Satuan</option>
          <option>Paket Bulanan</option>
        </select>

        <input
          type="number"
          placeholder="Durasi"
          value={form.duration}
          onChange={(e) =>
            setForm({ ...form, duration: Number(e.target.value) })
          }
          className="border p-2 rounded"
        />

        <select
          value={form.duration_type}
          onChange={(e) => setForm({ ...form, duration_type: e.target.value })}
          className="border p-2 rounded"
        >
          <option>Jam</option>
          <option>Hari</option>
        </select>

        <button
          onClick={handleSave}
          className="bg-blue-600 text-white py-2 rounded col-span-full"
        >
          {editId ? "Update Layanan" : "+ Tambah Layanan"}
        </button>
      </div>

      {/* LIST */}
      <div className="grid md:grid-cols-2 gap-4">
        {data.map((item) => (
          <div
            key={item.id}
            className="bg-white p-4 rounded-xl shadow flex justify-between items-center"
          >
            <div>
              <p className="font-semibold">{item.name}</p>
              <p className="text-sm text-gray-500">
                Rp {item.price.toLocaleString()} / {item.unit}
              </p>
              <p className="text-xs text-gray-400">
                ⏱ {item.duration} {item.duration_type} • {item.category}
              </p>
            </div>

            <div className="flex gap-2 items-center">
              {/* EDIT */}
              <button
                onClick={() => handleEdit(item)}
                className="p-2 bg-blue-100 rounded"
              >
                <Pencil size={16} />
              </button>

              {/* DELETE */}
              <button
                onClick={() => handleDelete(item.id)}
                className="p-2 bg-red-100 rounded"
              >
                <Trash2 size={16} />
              </button>

              {/* ACTIVE */}
              <button
                onClick={() => toggleActive(item.id, item.is_active)}
                className={`px-2 py-1 text-xs rounded ${
                  item.is_active ? "bg-green-100 text-green-600" : "bg-gray-200"
                }`}
              >
                {item.is_active ? "Aktif" : "Off"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
