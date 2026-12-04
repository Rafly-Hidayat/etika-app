import Chart from 'react-apexcharts'
import { DAFTAR_KATEGORI } from '../lib/penilaian'
import { TINGGI_MAKS, WARNA } from './ui'

const TINGGI_PER_BATANG = 44
const TINGGI_SUMBU = 70

// Garis batas kategori supaya pimpinan langsung lihat posisi tiap programmer.
// Label cukup angka: garisnya berdekatan, nama kategori sudah ada di keterangan warna.
const BATAS = [85, 70, 55]

/** @param {{ data: Array<{ nama: string, nilai: number, warna: string }> }} props */
export default function GrafikNilai({ data }) {
  const kurangiGerak = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const options = {
    chart: {
      fontFamily: 'Plus Jakarta Sans, ui-sans-serif, system-ui, sans-serif',
      toolbar: { show: false },
      animations: { enabled: !kurangiGerak },
      parentHeightOffset: 0,
      accessibility: { description: 'Grafik batang nilai akhir tiap programmer, dengan garis batas kategori 85, 70, dan 55.' },
    },
    plotOptions: { bar: { horizontal: true, distributed: true, borderRadius: 4, barHeight: '62%' } },
    colors: data.map((d) => WARNA[d.warna].hex),
    // Batang solid: opacity bawaan 0.85 menurunkan kontras label putih di bawah 4.5:1.
    fill: { opacity: 1 },
    dataLabels: {
      enabled: true,
      style: { fontSize: '12px', fontWeight: 700, colors: data.map((d) => WARNA[d.warna].labelBatang) },
      offsetX: -4,
    },
    legend: { show: false },
    grid: { borderColor: '#e3ded2', strokeDashArray: 3 },
    xaxis: {
      categories: data.map((d) => d.nama),
      min: 0,
      max: 100,
      tickAmount: 5,
      labels: { style: { colors: '#66625a' } },
    },
    yaxis: { labels: { style: { colors: '#1d1c1a', fontSize: '13px', fontWeight: 600 }, maxWidth: 140 } },
    annotations: {
      xaxis: BATAS.map((x) => ({
        x,
        borderColor: '#66625a',
        strokeDashArray: 4,
        label: { text: String(x), orientation: 'horizontal', borderWidth: 0, style: { fontSize: '10px', color: '#66625a', background: 'transparent' } },
      })),
    },
    tooltip: { y: { formatter: (v) => `${v} / 100` } },
  }

  return (
    <>
      <div className={`overflow-y-auto ${TINGGI_MAKS}`}>
        <Chart
          type="bar"
          height={data.length * TINGGI_PER_BATANG + TINGGI_SUMBU}
          series={[{ name: 'Nilai akhir', data: data.map((d) => d.nilai) }]}
          options={options}
        />
      </div>
      <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-redup" aria-label="Keterangan warna">
        {DAFTAR_KATEGORI.map((k) => (
          <li key={k.kategori} className="flex items-center gap-1.5">
            <span aria-hidden="true" className={`size-2 rounded-sm ${WARNA[k.warna].titik}`} />
            {k.kategori}
          </li>
        ))}
      </ul>
    </>
  )
}
