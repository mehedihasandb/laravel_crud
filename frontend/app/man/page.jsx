"use client";

import { useEffect, useState } from "react";
import { getMen, createMan, deleteMan } from "@/services/manService";
import Link from "next/link";

export default function MenPage() {
  const [men, setMen] = useState([]);
  const [form, setForm] = useState({ name: "", phone: "", address: "" });

  const loadMen = async () => {
    const res = await getMen();
    setMen(res.data);
  };

  useEffect(() => {
    loadMen();
  }, []);

  const submit = async () => {
    if (!form.name || !form.phone || !form.address) {
      alert("All fields required");
      return;
    }
    await createMan(form);
    setForm({ name: "", phone: "", address: "" });
    loadMen();
  };

  return (
    <div className="min-h-screen bg-gray-300 p-10">
      <div className="max-w-4xl mx-auto bg-white text-black shadow-lg rounded-lg p-6">
        <h1 className="text-2xl text-black font-bold mb-4">Man Management</h1>

        {/* FORM */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <input
            className="border p-2 rounded"
            placeholder="Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <input
            className="border p-2 rounded"
            placeholder="Phone"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
          />
          <input
            className="border p-2 rounded"
            placeholder="Address"
            value={form.address}
            onChange={(e) => setForm({ ...form, address: e.target.value })}
          />
        </div>

        <button
          onClick={submit}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Add Man
        </button>

        {/* TABLE */}
        <table className="w-full mt-6 border">
          <thead className="bg-gray-200">
            <tr>
              <th className="p-2">Name</th>
              <th className="p-2">Phone</th>
              <th className="p-2">Address</th>
              <th className="p-2">Action</th>
            </tr>
          </thead>
          <tbody>
            {men.map((man) => (
              <tr key={man.id} className="border-t">
                <td className="p-2">{man.name}</td>
                <td className="p-2">{man.phone}</td>
                <td className="p-2">{man.address}</td>
                <td className="p-2 space-x-2">
                  <Link href={`/men/${men.id}`} className="text-blue-600">
                    Edit
                  </Link>
                  <button
                    onClick={() => deleteMan(man.id).then(loadMen)}
                    className="text-red-600"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
