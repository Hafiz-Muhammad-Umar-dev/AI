"use client";

import { useEffect, useState } from "react";
import { Icon, WhatsAppIcon } from "./Icon";
import { useStore } from "@/lib/store";
import { sizeChart, sizes, type Size } from "@/lib/data";
import { whatsappLink } from "@/lib/config";

export function SizeGuideModal() {
  const { sizeGuide, closeSizeGuide } = useStore();
  const [unit, setUnit] = useState<"in" | "cm">("in");
  const [pick, setPick] = useState<Size>("M");
  useEffect(() => { if (sizeGuide.open) setPick(sizeGuide.selected); }, [sizeGuide.open, sizeGuide.selected]);

  useEffect(() => {
    if (!sizeGuide.open) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && closeSizeGuide();
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [sizeGuide.open, closeSizeGuide]);

  if (!sizeGuide.open) return null;
  const fmt = (n: number) => (unit === "in" ? `${n}"` : `${Math.round(n * 2.54)}`);
  const sel = pick;

  return (
    <div className="modal" role="dialog" aria-modal="true" aria-label="Size guide">
      <div className="modal__scrim" onClick={closeSizeGuide} />
      <div className="modal__card">
        <button type="button" className="modal__close" onClick={closeSizeGuide} aria-label="Close"><Icon name="close" size={20} /></button>
        <div className="modal__head">
          <div>
            <h2>IMPRESSION Size Guide — Pakistani Women&apos;s Suits</h2>
            <p>All measurements refer to garment dimensions for Stitched Ready-to-Wear suits</p>
          </div>
          <div className="seg" role="tablist" aria-label="Units">
            <button type="button" className={unit === "in" ? "is-on" : undefined} onClick={() => setUnit("in")}>Inches</button>
            <button type="button" className={unit === "cm" ? "is-on" : undefined} onClick={() => setUnit("cm")}>CM</button>
          </div>
        </div>
        <div className="table-wrap">
          <table className="size-table">
            <thead><tr><th>Size</th><th>Chest</th><th>Waist</th><th>Hip</th><th>Shirt Length</th><th>Trouser Length</th></tr></thead>
            <tbody>
              {sizes.map((s) => {
                const r = sizeChart[s];
                return (
                  <tr key={s} className={s === sel ? "is-selected" : undefined} onClick={() => setPick(s)}>
                    <th scope="row">{s}{s === sel ? " (Selected)" : ""}</th>
                    <td>{fmt(r.chest)}</td><td>{fmt(r.waist)}</td><td>{fmt(r.hip)}</td><td>{fmt(r.shirt)}</td><td>{fmt(r.trouser)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="modal__foot">
          <div className="fit-tip">
            <span>Fit Tip</span>
            <p>Between sizes? Size up for a relaxed traditional drape. Unstitched suits include 2.5m shirt, 2.5m trouser &amp; 2.5m dupatta fabric.</p>
          </div>
          <div className="modal__actions">
            <a className="btn btn--wa-outline" href={whatsappLink("Hello IMPRESSION, I need help choosing my size.")} target="_blank" rel="noopener noreferrer"><WhatsAppIcon size={16} /> Need Help? Ask on WhatsApp</a>
            <button type="button" className="btn btn--dark" onClick={() => { sizeGuide.onSelect?.(sel); closeSizeGuide(); }}>Select Size {sel} &amp; Close</button>
          </div>
        </div>
      </div>
    </div>
  );
}
