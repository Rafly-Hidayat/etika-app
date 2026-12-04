import { useState } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { useStore } from '../store/useStore'
import { INDIKATOR, SKALA_SKOR } from '../data/indikator'
import { hitungNilai, tentukanKategori, periodeSudahDinilai } from '../lib/penilaian'
import { daftarPeriode, periodeDari, tanggalHariIni } from '../lib/periode'
import KategoriBadge from '../components/KategoriBadge'
import { INPUT, KARTU, LABEL, TOMBOL_KEDUA, TOMBOL_UTAMA, WARNA, SELECT } from '../components/ui'

// Dipakai untuk /penilaian/baru dan /penilaian/:id/ubah. `key` memastikan state form
// direset saat pindah antar-mode (React Router memakai ulang komponen yang sama).
export default function FormPenilaian() {
  const { id } = useParams()
  const [cari] = useSearchParams()
  const penilaian = useStore((s) => s.penilaian)

  if (!id) {
    const awal = { programmerId: cari.get('programmerId') ?? '', periode: periodeDari(), penilai: '', catatan: '', skor: {} }
    return <IsiForm key={`baru-${awal.programmerId}`} awal={awal} />
  }

  const lama = penilaian.find((p) => p.id === id)
  if (!lama) {
    return (
      <p className="text-redup">
        Penilaian tidak ditemukan. <Link to="/" className="font-semibold text-aksen underline">Kembali ke dashboard</Link>
      </p>
    )
  }
  return <IsiForm key={id} awal={lama} idUbah={id} />
}

function IsiForm({ awal, idUbah }) {
  const navigate = useNavigate()
  const programmer = useStore((s) => s.programmer)
  const penilaian = useStore((s) => s.penilaian)
  const tambahPenilaian = useStore((s) => s.tambahPenilaian)
  const ubahPenilaian = useStore((s) => s.ubahPenilaian)

  const [form, setForm] = useState({
    programmerId: awal.programmerId,
    periode: awal.periode,
    penilai: awal.penilai,
    catatan: awal.catatan,
  })
  const [skor, setSkor] = useState(awal.skor)

  const ubah = (kunci) => (e) => setForm((f) => ({ ...f, [kunci]: e.target.value }))

  const opsiPeriode = [...new Set([form.periode, ...daftarPeriode()])].sort().reverse()
  const terisi = INDIKATOR.filter((i) => skor[i.kode]).length
  const lengkap = terisi === INDIKATOR.length
  const nilai = lengkap ? hitungNilai(skor) : null
  const hasil = nilai === null ? null : tentukanKategori(nilai)
  const ganda = Boolean(form.programmerId) && periodeSudahDinilai(penilaian, form.programmerId, form.periode, idUbah)
  const bisaSimpan = lengkap && form.programmerId && form.penilai.trim() && !ganda

  const kurang = [
    !form.programmerId && 'pilih programmer',
    !form.penilai.trim() && 'isi nama penilai',
    !lengkap && `beri skor ${INDIKATOR.length - terisi} prinsip lagi`,
  ].filter(Boolean)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!bisaSimpan) return
    const data = { ...form, penilai: form.penilai.trim(), catatan: form.catatan.trim(), skor }
    if (idUbah) {
      ubahPenilaian(idUbah, data)
      navigate(`/penilaian/${idUbah}`)
    } else {
      navigate(`/penilaian/${tambahPenilaian({ ...data, tanggal: tanggalHariIni() })}`)
    }
  }

  if (programmer.length === 0) {
    return (
      <p className="text-redup">
        Belum ada programmer. <Link to="/programmer" className="font-semibold text-aksen underline">Tambah programmer dulu</Link>.
      </p>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <p className={LABEL}>{idUbah ? 'Ubah penilaian' : 'Penilaian baru'}</p>
      <h1 className="mt-1 font-display text-4xl font-semibold tracking-tight">Form Penilaian Etika</h1>
      <p className="mt-2 max-w-2xl text-sm text-redup">
        Beri skor 1–5 untuk tiap prinsip etika profesi. Nilai dan kategori dihitung langsung saat form diisi.
      </p>

      <div className="mt-8 grid items-start gap-6 lg:grid-cols-[1fr_300px]">
        <div className="space-y-4">
          <section aria-labelledby="judul-identitas" className={`${KARTU} grid gap-4 p-5 sm:grid-cols-3 sm:p-6`}>
            <h2 id="judul-identitas" className="sr-only">Identitas penilaian</h2>
            <label className="block">
              <span className={LABEL}>Programmer <span className="text-red-600">*</span> </span>
              <select className={SELECT} value={form.programmerId} onChange={ubah('programmerId')} aria-invalid={ganda}>
                <option value="">Pilih programmer</option>
                {programmer.map((p) => (
                  <option key={p.id} value={p.id}>{p.nama} ({p.level})</option>
                ))}
              </select>
            </label>
            <label className="block">
              <span className={LABEL}>Periode <span className="text-red-600">*</span> </span>
              <select className={SELECT} value={form.periode} onChange={ubah('periode')} aria-invalid={ganda}>
                {opsiPeriode.map((p) => <option key={p}>{p}</option>)}
              </select>
            </label>
            <label className="block">
              <span className={LABEL}>Penilai <span className="text-red-600">*</span> </span>
              <input className={INPUT} value={form.penilai} onChange={ubah('penilai')} placeholder="Nama dan jabatan, mis. CTO" />
            </label>
            {ganda && (
              <p role="alert" className="text-sm font-medium text-red-700 sm:col-span-3">
                Programmer ini sudah punya penilaian untuk periode {form.periode}. Pilih periode lain atau ubah penilaian yang sudah ada.
              </p>
            )}
          </section>

          {INDIKATOR.map((ind, i) => (
            <KartuIndikator
              key={ind.kode}
              nomor={i + 1}
              indikator={ind}
              nilai={skor[ind.kode]}
              onPilih={(n) => setSkor((s) => ({ ...s, [ind.kode]: n }))}
            />
          ))}

          <label className={`${KARTU} block p-5 sm:p-6`}>
            <span className={LABEL}>Catatan (opsional)</span>
            <textarea className={`${INPUT} min-h-24`} value={form.catatan} onChange={ubah('catatan')} placeholder="Contoh perilaku yang mendasari penilaian" />
          </label>
        </div>

        <aside aria-label="Pratinjau nilai" className="lg:sticky lg:top-6">
          <PratinjauNilai nilai={nilai} hasil={hasil} terisi={terisi} />
          <div className="mt-4 flex flex-col gap-2">
            <button type="submit" className={TOMBOL_UTAMA} disabled={!bisaSimpan}>
              {idUbah ? 'Simpan perubahan' : 'Simpan penilaian'}
            </button>
            <button type="button" className={TOMBOL_KEDUA} onClick={() => navigate(-1)}>Batal</button>
            {kurang.length > 0 && <p className="text-xs text-redup">Untuk menyimpan: {kurang.join(', ')}.</p>}
          </div>
        </aside>
      </div>
    </form>
  )
}

function KartuIndikator({ nomor, indikator, nilai, onPilih }) {
  const idJudul = `ind-${indikator.kode}`
  return (
    <fieldset aria-labelledby={idJudul} className={`${KARTU} p-5 sm:p-6`}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <p id={idJudul} className="font-semibold">
            <span className="mr-2 font-display text-redup">{String(nomor).padStart(2, '0')}</span>
            {indikator.nama}
          </p>
          <p className="mt-1 text-sm italic text-redup">“{indikator.definisi}”</p>
          <p className="mt-2 text-sm">{indikator.perilaku}</p>
        </div>
        <span className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-semibold ${indikator.bobot > 10 ? 'bg-tinta text-white' : 'bg-kertas text-redup ring-1 ring-garis'}`}>
          Bobot {indikator.bobot}%
        </span>
      </div>
      <div className="mt-4 grid grid-cols-5 gap-1.5 sm:gap-2">
        {SKALA_SKOR.map(({ skor, arti }) => (
          <label
            key={skor}
            className="cursor-pointer rounded-lg border border-garis bg-white px-1 py-2 text-center transition-colors hover:border-tinta has-checked:border-tinta has-checked:bg-tinta has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-aksen"
          >
            <input type="radio" name={indikator.kode} value={skor} checked={nilai === skor} onChange={() => onPilih(skor)} className="sr-only" />
            <span className="block font-display text-xl font-semibold leading-none">{skor}</span>
            <span className="mt-1 block text-[10px] leading-tight opacity-75 sm:text-[11px]">{arti}</span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}

function PratinjauNilai({ nilai, hasil, terisi }) {
  const w = hasil ? WARNA[hasil.warna] : null
  return (
    <div className={`${KARTU} p-5 ${w ? w.panel : ''}`} aria-live="polite">
      <p className={LABEL}>Nilai akhir</p>
      {w ? (
        <p className={`mt-2 font-display text-6xl font-semibold leading-none ${w.teks}`}>
          {nilai}
          <span className="ml-1 font-sans text-base font-medium text-redup">/ 100</span>
        </p>
      ) : (
        <p className="mt-2 font-display text-2xl font-semibold text-redup">Belum lengkap</p>
      )}
      {hasil ? (
        <div className="mt-4 space-y-2">
          <KategoriBadge kategori={hasil.kategori} warna={hasil.warna} />
          <p className="text-sm">
            Rekomendasi: <strong>{hasil.rekomendasi}</strong>
          </p>
        </div>
      ) : (
        <p className="mt-4 text-sm text-redup">Beri skor semua prinsip untuk melihat kategori.</p>
      )}
      <div className="mt-5">
        <div className="flex justify-between text-xs text-redup">
          <span>Prinsip terisi</span>
          <span className="font-semibold text-tinta">{terisi} / {INDIKATOR.length}</span>
        </div>
        <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-garis">
          <div
            className="h-full origin-left rounded-full bg-tinta transition-transform duration-300"
            style={{ transform: `scaleX(${terisi / INDIKATOR.length})` }}
          />
        </div>
      </div>
    </div>
  )
}
