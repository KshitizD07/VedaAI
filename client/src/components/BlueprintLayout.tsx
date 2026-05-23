import React from "react";

export function DifficultyBadge({
  difficulty,
}: {
  difficulty: "Easy" | "Moderate" | "Hard";
}) {
  const colors = {
    Easy: "bg-emerald-50 text-emerald-600 border-emerald-100",
    Moderate: "bg-amber-50 text-amber-600 border-amber-100",
    Hard: "bg-red-50 text-red-600 border-red-100",
  };

  return (
    <span
      className={`inline-block px-3 py-1 text-[12px] font-bold border rounded-full ${colors[difficulty]}`}
    >
      {difficulty}
    </span>
  );
}

export function StatusBadge({
  status,
}: {
  status: "pending" | "processing" | "complete";
}) {
  const colors = {
    pending: "bg-[#DADADA]/20 text-[#5E5E5E] border-[#DADADA]",
    processing: "bg-[#FF5623]/10 text-[#FF5623] border-[#FF5623]/20 animate-pulse",
    complete: "bg-emerald-50 text-emerald-600 border-emerald-100",
  };

  const labels = {
    pending: "Pending",
    processing: "Processing",
    complete: "Complete",
  };

  return (
    <span
      className={`inline-block px-3 py-1 text-[12px] font-bold border rounded-full ${colors[status]}`}
    >
      {labels[status]}
    </span>
  );
}
