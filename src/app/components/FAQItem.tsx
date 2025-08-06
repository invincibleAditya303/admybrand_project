"use client";
import { useState } from 'react';
export function FAQItem({ q, a }: any) {
  const [open, setOpen] = useState(false)

  return (
    <div className="bg-white rounded-lg shadow-sm">
      <button
        className="w-full text-left p-4 flex justify-between items-center"
        onClick={()=>setOpen(!open)}
      >
        <span className="font-medium">{q}</span>
        <span>{open ? '−' : '+'}</span>
      </button>
      {open && <div className="p-4 border-t">{a}</div>}
    </div>
  );
}
