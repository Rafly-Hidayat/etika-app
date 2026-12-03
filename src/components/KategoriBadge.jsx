import { WARNA } from './ui'

/** @param {{ kategori: string, warna: string }} props */
export default function KategoriBadge({ kategori, warna }) {
  const w = WARNA[warna]
  return (
    <span className={`inline-flex items-center whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset ${w.badge}`}>
      {kategori}
    </span>
  )
}
