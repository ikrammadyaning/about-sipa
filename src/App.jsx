import { useEffect, useRef, useState } from 'react'
import { LIRIK, PEMBUKA, PENUTUP, FOTO } from './data.js'

export default function App() {
  const audio = useRef(null)
  const [layar, setLayar] = useState('pembuka')
  const [langkah, setLangkah] = useState(0)
  const [waktu, setWaktu] = useState(0)
  const [durasi, setDurasi] = useState(42)
  const [jeda, setJeda] = useState(false)

  useEffect(() => { FOTO.forEach((src) => { new Image().src = src }) }, [])

  useEffect(() => {
    if (layar !== 'putar') return
    let id
    const tik = () => { setWaktu(audio.current.currentTime); id = requestAnimationFrame(tik) }
    tik()
    return () => cancelAnimationFrame(id)
  }, [layar])

  const putar = () => {
    audio.current.currentTime = 0
    setWaktu(0); setJeda(false); setLayar('putar')
    audio.current.play().catch(() => setJeda(true))
  }
  const toggle = () => {
    const a = audio.current
    if (a.paused) { a.play(); setJeda(false) } else { a.pause(); setJeda(true) }
  }

  const foto = Math.min(FOTO.length - 1, Math.floor((waktu / durasi) * FOTO.length))
  const baris = LIRIK.findLast((l) => waktu >= l.mulai)

  return (
    <main>
      <audio ref={audio} src="./lagu.m4a" preload="auto"
        onLoadedMetadata={(e) => setDurasi(e.target.duration)}
        onEnded={() => setLayar('penutup')} />

      {layar === 'pembuka' && (
        <section className="kata">
          <p key={langkah}>{PEMBUKA[langkah]}</p>
          {langkah < PEMBUKA.length - 1
            ? <button onClick={() => setLangkah(langkah + 1)}>Lanjut</button>
            : <button onClick={putar}>Putar kenangan kita</button>}
        </section>
      )}

      {layar === 'putar' && (
        <section className="putar" onClick={toggle}>
          <div className="tumpukan">
            {FOTO.map((src, i) => Math.abs(i - foto) <= 2 && (
              <figure key={src} className={i === foto ? 'aktif' : i < foto ? 'lewat' : ''}
                style={{ '--miring': `${((i % 5) - 2) * 1.1}deg` }}>
                <img src={src} alt={`Kenangan ${i + 1}`} />
              </figure>
            ))}
          </div>
          <p className="lirik" key={baris.mulai}>{baris.teks}</p>
          <button className="jeda" aria-label={jeda ? 'Lanjutkan lagu' : 'Jeda lagu'}>
            {jeda ? 'Lanjutkan' : 'Jeda'}
          </button>
          <div className="garis" style={{ transform: `scaleX(${waktu / durasi})` }} />
        </section>
      )}

      {layar === 'penutup' && (
        <section className="kata">
          <p>{PENUTUP}</p>
          <div className="galeri">{FOTO.map((s) => <img key={s} src={s} alt="" />)}</div>
          <button onClick={putar}>Putar lagi</button>
        </section>
      )}
    </main>
  )
}
