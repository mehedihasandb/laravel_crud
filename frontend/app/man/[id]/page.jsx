"use client";
import { useEffect, useState } from "react";
import { getMan, updateMan } from "@/services/manService"; // ✅ fixed
import { useRouter } from "next/navigation";

export default function EditMan({ params }) {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", phone: "", address: "" });

  useEffect(() => {
    getMan(params.id).then((res) => setForm(res.data));
  }, [params.id]);

  const submit = async () => {
    await updateMan(params.id, form);
    alert("Updated successfully!");
    router.push("/men"); // back to men list
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white p-6 rounded shadow w-96">
        <h2 className="text-xl font-bold mb-4">Edit Man</h2>
        <input
          className="border p-2 w-full mb-2"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          className="border p-2 w-full mb-2"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
        />
        <input
          className="border p-2 w-full mb-4"
          value={form.address}
          onChange={(e) => setForm({ ...form, address: e.target.value })}
        />
        <button
          onClick={submit}
          className="bg-green-600 text-white w-full py-2 rounded"
        >
          Update
        </button>
      </div>
    </div>
  );
}
