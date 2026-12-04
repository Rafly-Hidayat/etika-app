import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useStore } from '../store/useStore'
import { penilaianTerbaru, lengkapiNilai } from '../lib/penilaian'
import KategoriBadge from '../components/KategoriBadge'
import { INPUT, KARTU, LABEL, TOMBOL_BAHAYA, TOMBOL_KEDUA, TOMBOL_UTAMA, formatTanggal, SELECT } from '../components/ui'

const LEVEL = ['Junior', 'Middle', 'Senior']
const FORM_KOSONG = { nama: '', level: 'Junior', tim: '', tanggalBergabung: '' }

export default function Programmer() {
  const programmer = useStore((s) => s.programmer)
  const penilaian = useStore((s) => s.penilaian)
  const tambahProgrammer = useStore((s) => s.tambahProgrammer)
  const ubahProgrammer = useStore((s) => s.ubahProgrammer)
  const hapusProgrammer = useStore((s) => s.hapusProgrammer)

  // null = form tertutup, 'baru' = tambah, selain itu id programmer yang diubah.
  const [mode, setMode] = useState(null)

  const terakhir = new Map(penilaianTerbaru(penilaian).map((p) => [p.programmerId, lengkapiNilai(p)]))

  const handleSimpan = (data) => {
    if (mode === 'baru') tambahProgrammer(data)
    else ubahProgrammer(mode, data)
    setMode(null)
  }

  const handleHapus = (p) => {
    const jumlah = penilaian.filter((n) => n.programmerId === p.id).length
    const pesan = `Hapus ${p.nama}?${jumlah ? ` ${jumlah} penilaiannya juga akan terhapus.` : ''}`
    if (window.confirm(pesan)) hapusProgrammer(p.id)
  }

  const dataAwal = mode && mode !== 'baru' ? programmer.find((p) => p.id === mode) : FORM_KOSONG

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-4xl font-semibold tracking-tight">Data Programmer</h1>
          <p className="mt-2 text-sm text-redup">{programmer.length} programmer terdaftar.</p>
        </div>
        {mode === null && (
          <button type="button" className={TOMBOL_UTAMA} onClick={() => setMode('baru')}>
            + Tambah programmer
          </button>
        )}
      </div>

      {mode !== null && dataAwal && (
        <FormProgrammer key={mode} awal={dataAwal} judul={mode === 'baru' ? 'Tambah programmer' : `Ubah ${dataAwal.nama}`} onSimpan={handleSimpan} onBatal={() => setMode(null)} />
      )}

      <div className={`${KARTU} mt-8 overflow-x-auto`}>
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="border-b border-garis text-xs uppercase tracking-wider text-redup">
            <tr>
              <th scope="col" className="px-5 py-3 font-semibold">Nama</th>
              <th scope="col" className="px-3 py-3 font-semibold">Level</th>
              <th scope="col" className="px-3 py-3 font-semibold">Bergabung</th>
              <th scope="col" className="px-3 py-3 font-semibold">Penilaian terakhir</th>
              <th scope="col" className="px-5 py-3 text-right font-semibold">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-garis">
            {programmer.map((p) => {
              const n = terakhir.get(p.id)
              return (
                <tr key={p.id} className={mode === p.id ? 'bg-kertas' : 'hover:bg-kertas/60'}>
                  <td className="px-5 py-3">
                    <span className="font-semibold">{p.nama}</span>
                    <span className="block text-xs text-redup">{p.tim || 'Belum ada tim'}</span>
                  </td>
                  <td className="px-3 py-3">{p.level}</td>
                  <td className="px-3 py-3 text-redup">{formatTanggal(p.tanggalBergabung)}</td>
                  <td className="px-3 py-3">
                    {n ? (
                      <Link to={`/penilaian/${n.id}`} className="group inline-flex min-h-11 items-center gap-2" aria-label={`Lihat hasil ${p.nama} periode ${n.periode}`}>
                        <span className="font-semibold group-hover:underline">{n.nilai}</span>
                        <KategoriBadge kategori={n.kategori} warna={n.warna} />
                        <span className="text-xs text-redup">{n.periode}</span>
                      </Link>
                    ) : (
                      <span className="text-xs text-redup">Belum dinilai</span>
                    )}
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex justify-end gap-1">
                      <Link to={`/penilaian/baru?programmerId=${p.id}`} className={TOMBOL_KEDUA}>Nilai</Link>
                      <button type="button" className={TOMBOL_KEDUA} onClick={() => setMode(p.id)}>Ubah</button>
                      <button type="button" className={TOMBOL_BAHAYA} onClick={() => handleHapus(p)}>Hapus</button>
                    </div>
                  </td>
                </tr>
              )
            })}
            {programmer.length === 0 && (
              <tr>
                <td colSpan={5} className="px-5 py-10 text-center text-redup">Belum ada programmer. Tambahkan dulu sebelum menilai.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  )
}

function FormProgrammer({ awal, judul, onSimpan, onBatal }) {
  const [form, setForm] = useState({ ...FORM_KOSONG, ...awal })
  const [salah, setSalah] = useState('')

  const ubah = (kunci) => (e) => setForm((f) => ({ ...f, [kunci]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    const nama = form.nama.trim()
    if (!nama) {
      setSalah('Nama wajib diisi.')
      return
    }
    const { id, ...data } = form
    onSimpan({ ...data, nama, tim: form.tim.trim() })
  }

  return (
    <form onSubmit={handleSubmit} className={`${KARTU} mt-6 p-5 sm:p-6`} noValidate>
      <h2 className="font-display text-xl font-semibold">{judul}</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <label className="block">
          <span className={LABEL}>Nama <span className="text-red-600">*</span> </span>
          <input
            className={INPUT}
            value={form.nama}
            onChange={(e) => { ubah('nama')(e); setSalah('') }}
            aria-invalid={Boolean(salah)}
            aria-describedby={salah ? 'nama-salah' : undefined}
            autoFocus
          />
          {salah && <span id="nama-salah" className="mt-1 block text-xs font-medium text-red-700">{salah}</span>}
        </label>
        <label className="block">
          <span className={LABEL}>Level</span>
          <select className={SELECT} value={form.level} onChange={ubah('level')}>
            {LEVEL.map((l) => <option key={l}>{l}</option>)}
          </select>
        </label>
        <label className="block">
          <span className={LABEL}>Tim / proyek</span>
          <input className={INPUT} value={form.tim} onChange={ubah('tim')} placeholder="mis. Tim Payment" />
        </label>
        <label className="block">
          <span className={LABEL}>Tanggal bergabung</span>
          <input type="date" className={INPUT} value={form.tanggalBergabung} onChange={ubah('tanggalBergabung')} />
        </label>
      </div>
      <div className="mt-5 flex gap-2">
        <button type="submit" className={TOMBOL_UTAMA}>Simpan</button>
        <button type="button" className={TOMBOL_KEDUA} onClick={onBatal}>Batal</button>
      </div>
    </form>
  )
}
