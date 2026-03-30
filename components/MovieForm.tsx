"use client";
import { useState, useEffect } from "react";

export default function MovieForm({ addMovie, movieToEdit, updateMovie, clearEdit }: any) {
  const [formData, setFormData] = useState({ titlu: "", gen: "", rating: "", an: "" });

  useEffect(() => {
    if (movieToEdit) {
      setFormData(movieToEdit);
    }
  }, [movieToEdit]);

  const handleChange = (e: any) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: any) => {
    e.preventDefault();
    if (!formData.titlu || !formData.gen || !formData.rating || !formData.an) {
      alert("Te rog completează toate câmpurile!");
      return;
    }

    if (movieToEdit) {
      updateMovie(formData);
    } else {
      addMovie({ ...formData, id: Date.now() });
    }
    
    setFormData({ titlu: "", gen: "", rating: "", an: "" });
    clearEdit();
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-4 rounded shadow-md mb-6 text-black">
      <h2 className="text-xl font-bold mb-4">{movieToEdit ? "Editează Filmul" : "Adaugă un Film Nou"}</h2>
      <div className="grid grid-cols-2 gap-4 mb-4">
        <input type="text" name="titlu" placeholder="Titlu" value={formData.titlu} onChange={handleChange} className="border p-2 rounded" />
        <input type="text" name="gen" placeholder="Gen (ex: Acțiune, Comedie)" value={formData.gen} onChange={handleChange} className="border p-2 rounded" />
        <input type="number" name="rating" placeholder="Rating (1-10)" min="1" max="10" value={formData.rating} onChange={handleChange} className="border p-2 rounded" />
        <input type="number" name="an" placeholder="Anul lansării" value={formData.an} onChange={handleChange} className="border p-2 rounded" />
      </div>
      <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
        {movieToEdit ? "Salvează Modificările" : "Adaugă Film"}
      </button>
      {movieToEdit && (
        <button type="button" onClick={() => { setFormData({ titlu: "", gen: "", rating: "", an: "" }); clearEdit(); }} className="ml-2 bg-gray-500 text-white px-4 py-2 rounded">
          Anulează
        </button>
      )}
    </form>
  );
}