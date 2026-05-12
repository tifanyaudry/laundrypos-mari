"use client"

import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabase"
import toast from "react-hot-toast"

export default function ExpenseNotes() {

  const [notes, setNotes] = useState<any[]>([])

  const [title, setTitle] = useState("")
  const [content, setContent] = useState("")

  const [loading, setLoading] = useState(false)

  // =========================================
  // LOAD NOTES
  // =========================================

  const loadNotes = async () => {

    const { data } = await supabase
      .from("owner_notes")
      .select("*")
      .order("created_at", {
        ascending: false
      })

    setNotes(data || [])
  }

  useEffect(() => {
    loadNotes()
  }, [])

  // =========================================
  // SAVE NOTE
  // =========================================

  const saveNote = async () => {

    try {

      if (!title || !content)
        return toast.error(
          "Isi judul dan catatan"
        )

      setLoading(true)

      const { error } = await supabase
        .from("owner_notes")
        .insert({
          title,
          content
        })

      if (error)
        throw error

      toast.success(
        "Catatan berhasil disimpan"
      )

      setTitle("")
      setContent("")

      loadNotes()

    } catch (err: any) {

      toast.error(err.message)

    } finally {

      setLoading(false)

    }
  }

  // =========================================
  // DELETE NOTE
  // =========================================

  const deleteNote = async (
    id: string
  ) => {

    const ok = confirm(
      "Hapus catatan?"
    )

    if (!ok) return

    await supabase
      .from("owner_notes")
      .delete()
      .eq("id", id)

    toast.success(
      "Catatan dihapus"
    )

    loadNotes()
  }

  return (
    <div className="space-y-5">

      {/* FORM */}
      <div className="bg-white rounded-3xl shadow p-6 space-y-4">

        <div>

          <h2 className="text-2xl font-bold">
            Catatan Owner
          </h2>

          <p className="text-gray-500 mt-1">
            Simpan evaluasi bisnis laundry
          </p>

        </div>

        {/* TITLE */}
        <input
          type="text"
          value={title}
          onChange={(e) =>
            setTitle(e.target.value)
          }
          placeholder="Judul catatan"
          className="
            w-full
            border
            rounded-2xl
            p-4
            outline-none
          "
        />

        {/* CONTENT */}
        <textarea
          value={content}
          onChange={(e) =>
            setContent(e.target.value)
          }
          placeholder="Tulis evaluasi, masalah, atau strategi bisnis..."
          rows={5}
          className="
            w-full
            border
            rounded-2xl
            p-4
            outline-none
            resize-none
          "
        />

        {/* BUTTON */}
        <button
          onClick={saveNote}
          disabled={loading}
          className="
            bg-blue-600
            hover:bg-blue-700
            text-white
            rounded-2xl
            px-6
            py-3
            font-semibold
          "
        >
          {loading
            ? "Menyimpan..."
            : "Simpan Catatan"}
        </button>

      </div>

      {/* LIST */}
      <div className="bg-white rounded-3xl shadow p-6">

        <h2 className="text-2xl font-bold mb-5">
          Riwayat Catatan
        </h2>

        <div className="space-y-4">

          {notes.length === 0 && (

            <div className="text-center text-gray-400 py-10">

              Belum ada catatan

            </div>

          )}

          {notes.map((note) => (

            <div
              key={note.id}
              className="
                border
                rounded-2xl
                p-5
                space-y-3
              "
            >

              {/* HEADER */}
              <div className="flex justify-between gap-4">

                <div>

                  <h3 className="font-bold text-lg">
                    {note.title}
                  </h3>

                  <p className="text-sm text-gray-400 mt-1">

                    {new Date(
                      note.created_at
                    ).toLocaleString("id-ID")}

                  </p>

                </div>

                <button
                  onClick={() =>
                    deleteNote(note.id)
                  }
                  className="
                    text-red-500
                    hover:text-red-700
                    text-sm
                  "
                >
                  Hapus
                </button>

              </div>

              {/* CONTENT */}
              <p className="text-gray-700 leading-relaxed whitespace-pre-line">

                {note.content}

              </p>

            </div>

          ))}

        </div>

      </div>

    </div>
  )
}