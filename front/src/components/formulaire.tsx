"use client";

import { useState } from "react";
import Slider from "rc-slider";
import "rc-slider/assets/index.css";

export default function Formulaire({
  onSubmitCategory,
}: {
  onSubmitCategory: (category: string, prixMin: number, prixMax: number) => void;
}) {
  const [sport, setSport] = useState("");
  const [niveau, setNiveau] = useState("");
  const [frequence, setFrequence] = useState("");

  
  const [prixRange, setPrixRange] = useState<[number, number]>([0, 1000]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmitCategory(sport, prixRange[0], prixRange[1]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center px-6">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-2xl rounded-3xl bg-white p-12 shadow-2xl border border-gray-100 space-y-10"      >
        <h2 style={{ color: "#3743ba" }} className="font-semibold mb-6 text-2xl">
          Profil sportif
        </h2>

        {/* SPORT */}
        <div className="mb-6">
          <p className="mb-3 font-bold text-gray-800">
            Sport préféré
          </p>

        <div className="grid grid-cols-1 min-[1316px]:grid-cols-3 gap-4">
          {[
            { value: "tennis", label: "🎾 Tennis" },
            { value: "football", label: "⚽ Football" },
            { value: "yoga", label: "🧘 Yoga" },
            { value: "natation", label: "🏊 Natation" },
            { value: "fitness", label: "🏋️ Fitness" },
            { value: "velo", label: "🚴 Vélo" },
          ].map((item) => (
            <button
              type="button"
              key={item.value}
              onClick={() => setSport(item.value)}
              className={`cursor-pointer rounded-2xl border p-4 text-sm font-medium transition-all duration-200
                ${
                  sport === item.value
                    ? "border-[#3743ba] bg-[#3743ba]/10 ring-2 ring-[#3743ba]/20"
                    : "border-gray-200 hover:border-[#3743ba] hover:bg-gray-50"
                }`}
            >
              {item.label}
            </button>
          ))}
        </div>
        </div>

        {/* FOURCHETTE DE PRIX */}
        <div className="mb-8">
          <p className="mb-3 font-semibold text-gray-700">Fourchette de prix</p>

          <div className="rounded-xl border border-gray-200 bg-gray-50 px-4 py-5">
            <Slider
              range
              min={0}
              max={1000}
              value={prixRange}
              onChange={(value:any) => setPrixRange(value as [number, number])}
              trackStyle={[{ backgroundColor: "#3743ba" }]}
              handleStyle={[
                { borderColor: "#3743ba" },
                { borderColor: "#3743ba" },
              ]}
              railStyle={{ backgroundColor: "#e5e7eb" }}
            />

            <div className="mt-4 flex justify-between text-sm font-semibold text-[#3743ba]">
              <span>{prixRange[0]} €</span>
              <span>{prixRange[1]} €</span>
            </div>
          </div>
        </div>

        {/* NIVEAU (non utilisé pour l’API) */}
        <div className="mb-6">
          <p className="mb-3 font-bold text-gray-800">
            Niveau de pratique
          </p>

<div className="grid grid-cols-1 min-[1316px]:grid-cols-3 gap-4">
  {["débutant", "confirme", "expert"].map((item) => (
    <label
      key={item}
      className={`cursor-pointer rounded-xl border px-4 py-3 text-center text-sm font-medium transition-all duration-200
      ${
        niveau === item
          ? "border-[#3743ba] bg-[#3743ba]/10 text-[#3743ba]"
          : "border-gray-200 text-gray-700 hover:border-[#3743ba]"
      }`}
    >
      <input
        type="radio"
        name="niveau"
        value={item}
        checked={niveau === item}
        onChange={(e) => setNiveau(e.target.value)}
        className="hidden"
      />
      <span className="capitalize">{item}</span>
    </label>
  ))}
</div>

        </div>

              {/* FREQUENCE */}
<div className="mb-8">
  <p className="mb-3 text-lg font-bold text-gray-800">
    Fréquence de pratique
  </p>

  <div className="space-y-3">
    {[
      { value: "quotidien", label: "Chaque jour" },
      { value: "2-3-semaine", label: "2 à 3 fois par semaine" },
      { value: "1-semaine", label: "1 fois par semaine" },
      { value: "occasionnel", label: "Quelques fois par mois" },
    ].map((item) => (
      <label
        key={item.value}
        className={`block cursor-pointer rounded-xl border px-5 py-3 text-sm transition-all duration-200
        ${
          frequence === item.value
            ? "border-[#3743ba] bg-[#3743ba]/10 text-[#3743ba] font-medium"
            : "border-gray-200 text-gray-700 hover:border-[#3743ba]"
        }`}
      >
        <input
          type="radio"
          name="frequence"
          value={item.value}
          checked={frequence === item.value}
          onChange={(e) => setFrequence(e.target.value)}
          className="hidden"
        />

        {item.label}
      </label>
    ))}
  </div>
</div>

        <button
          type="submit"
          className="w-full rounded-xl py-3 font-semibold text-white transition cursor-pointer"
          style={{ backgroundColor: "#3743ba" }}
        >
          Enregistrer
        </button>
      </form>
    </div>
  );
}
