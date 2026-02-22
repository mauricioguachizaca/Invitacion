import { useRef, useState, useEffect } from 'react'
import flores1 from '../public/florescostados.png'
import img1 from '../public/1.jpeg'
import img2 from '../public/3.png'
import img3 from '../public/4.png'
import img4 from '../public/2.jpeg'
import musica from '../public/cancion.mp3'
import img5 from '../public/3.jpeg'
import img6 from '../public/a.png'
import img7 from '../public/5.png'
import './App.css'

function Countdown() {
  const target = new Date('2026-03-21T16:00:00')
  const [timeLeft, setTimeLeft] = useState(() => getTimeLeft(target))

  function getTimeLeft(target) {
    const diff = target - new Date()
    if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 }
    return {
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((diff / (1000 * 60)) % 60),
      seconds: Math.floor((diff / 1000) % 60),
    }
  }

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(getTimeLeft(target))
    }, 1000)
    return () => clearInterval(interval)
  }, [])

  const Box = ({ value, label }) => (
    <div className='flex flex-col items-center'>
      <div
        className='w-16 h-16 rounded-xl flex items-center justify-center text-2xl font-bold shadow-md'
        style={{ backgroundColor: '#000000', color: '#ffffff' }}
      >
        {String(value).padStart(2, '0')}
      </div>
      <div className='text-xs mt-1' style={{ color: '#000000' }}>{label}</div>
    </div>
  )

  return (
    <div className='flex justify-center gap-3'>
      <Box value={timeLeft.days} label="Días" />
      <Box value={timeLeft.hours} label="Horas" />
      <Box value={timeLeft.minutes} label="Min" />
      <Box value={timeLeft.seconds} label="Seg" />
    </div>
  )
}

function App() {
  const audioRef = useRef(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [started, setStarted] = useState(false)

  const handleStart = () => {
    setStarted(true)
    audioRef.current.play()
    setIsPlaying(true)
  }

  const togglePlay = () => {
    if (isPlaying) {
      audioRef.current.pause()
      setIsPlaying(false)
    } else {
      audioRef.current.play()
      setIsPlaying(true)
    }
  }

  return (
    <div className='text-center font-serif min-h-screen py-10' style={{ backgroundColor: '#f5efe6' }}>

      {!started && (
        <div className='fixed inset-0 z-50 flex flex-col items-center justify-center'
             style={{ backgroundColor: '#f5efe6' }}>
          <div className='rounded-2xl p-10 flex flex-col items-center gap-6 max-w-sm mx-4'
               style={{
                 backgroundColor: '#fdf6ec',
                 border: '1px solid #d4b896',
                 boxShadow: '0 8px 32px rgba(180,140,90,0.25)',
               }}>
            <div className='text-5xl' style={{ color: '#000000' }}>M | R</div>
            <div className='text-sm italic' style={{ color: '#000000' }}>
              "Lo que Dios ha unido,<br />que no lo separe el hombre."
            </div>
            <div className='text-2xl' style={{ color: '#000000' }}>✦ ✦ ✦</div>
            <p className='text-sm' style={{ color: '#000000' }}>
              Toca para abrir la invitación
            </p>
            <button
              onClick={handleStart}
              className='w-16 h-16 rounded-full flex items-center justify-center shadow-lg transition-transform hover:scale-105 active:scale-95'
              style={{  backgroundColor: '#000000', color: '#ffffff' }}
            >
              {'▶'}
            </button>
          </div>
        </div>
      )}

      <div
        className='container mx-auto rounded-2xl shadow-2xl p-8 max-w-lg'
        style={{
          backgroundColor: '#fdf6ec',
          border: '1px solid #d4b896',
          boxShadow: '0 8px 32px rgba(180, 140, 90, 0.25), inset 0 0 60px rgba(200,160,100,0.07)',
        }}
      >

        <div className='flex items-center gap-1'>
          <div className='text-left'>
            <img src={flores1} alt="Flores" className='w-3xs' />
          </div>
          <div className='text-center text-sm' style={{ color: '#000000' }}>
            "Así que ya no son dos sino uno solo.<br /> Por tanto, lo que Dios ha unido,<br /> que no lo separe el hombre."
            <br /><span className='italic'>Mateo 19:6</span>
          </div>
        </div>

        <div className='text-7xl pt-8' style={{ color: '#000000' }}>
          M | R
        </div>

        <img src={img1} className='mx-auto rounded-2xl mt-22' />

        <div className='text-center mt-16 text-lg' style={{ color: '#000000' }}>
          Con inmensa alegría los nietos de
        </div>

        <img src={img2} className='mt-16 mx-auto rounded-xl' />

        <div className='text-center mt-16' style={{ color: '#000000' }}>
          Invitan cordialmente a celebrar 68 años de matrimonio,<br />
          una historia de amor, fe y familia.
        </div>

        <div className='my-6 text-2xl' style={{ color: '#000000' }}>✦ ✦ ✦</div>

        <div className='mt-16' style={{ color: '#000000' }}>
          Dale play a nuestra canción
        </div>

        <div className='mt-10 mx-auto rounded-2xl p-4 flex items-center gap-4 max-w-xs'
             style={{ backgroundColor: '#f0e0c8', border: '1px solid #000000' }}>
          <button
            onClick={togglePlay}
            className='w-14 h-14 rounded-full flex items-center justify-center shadow-md transition-transform hover:scale-105 active:scale-95'
            style={{ backgroundColor: '#000000', color: '#ffffff' }}
          >
            {isPlaying ? '❚❚' : '▶'}
          </button>

          <div className='flex-1 flex flex-col gap-1'>
            <div className='flex gap-1 items-end h-8'>
              {[...Array(16)].map((_, i) => (
                <div
                  key={i}
                  className='flex-1 rounded-full'
                  style={{
                    backgroundColor: '#000000',
                    height: `${Math.random() * 100}%`,
                    opacity: isPlaying ? 1 : 0.4,
                    transition: 'height 0.3s ease',
                    minHeight: '4px',
                  }}
                />
              ))}
            </div>
          </div>
        </div>

        <audio ref={audioRef} loop>
          <source src={musica} type="audio/mpeg" />
        </audio>

        <img src={img3} className='pt-14 rounded-xl mx-auto'/>

        <div className='mt-10'>
          <div className='text-sm mb-4' style={{ color: '#000000' }}>
            Faltan para el gran día
          </div>
          <Countdown />
        </div>

        <img src={img4}  className='mt-16 mx-auto rounded-2xl'/>

        <div className='mt-10 flex flex-col gap-6'>

          <div className='flex flex-col items-center gap-1' style={{ color: '#000000' }}>
            <div className='text-3xl'>⛪</div>
            <div className='text-lg font-bold tracking-widest'>16:00 HRS.</div>
            <div className='font-bold text-base tracking-wider'>CEREMONIA</div>
            <div className='text-base'>Iglesia San José</div>
            <a
              href="https://maps.app.goo.gl/3ypkdnhZPicpmrvm9"
              target="_blank"
              className='mt-1 px-4 py-1 rounded-full text-sm border'
              style={{ borderColor: '#000000', color: '#000000' }}
            >
              Ver ubicación
            </a>
          </div>

          <div className='text-xl' style={{ color: '#000000' }}>✦ ✦ ✦</div>

          <div className='flex flex-col items-center gap-1' style={{ color: '#000000' }}>
            <div className='text-3xl'>🥂</div>
            <div className='text-lg font-bold tracking-widest'>19:00 HRS.</div>
            <div className='font-bold text-base tracking-wider'>RECEPCIÓN</div>
            <div className='text-base'>Casa de la familia Torres Berrú</div>
            <div className='text-sm'>San Antonio Bajo</div>
            <a
              href="https://maps.app.goo.gl/wtij79cU6RRn7s2w8"
              target="_blank"
              className='mt-1 px-4 py-1 rounded-full text-sm border'
              style={{ borderColor: '#000000', color: '#000000' }}>
              Ver ubicación
            </a>
          </div>

        </div>

        <div className='my-6 text-2xl' style={{ color: '#000000' }}>✦ ✦ ✦</div>

        <img src={img5} className='mt-16 rounded-xl mx-auto' />

        <div className='mt-10 rounded-2xl p-6 text-center'
             style={{ backgroundColor: '#f0e0c8', border: '1px solid #00000' }}>
          <div className='font-bold tracking-widest text-lg' style={{ color: '#000000' }}>CÓDIGO DE VESTIMENTA</div>
          <div className='mt-1 text-base' style={{ color: '#000000' }}>Etiqueta</div>
          <img src={img7} className='mx-auto rounded-2xl my-4'/>
          <div className='text-sm' style={{ color: '#000000' }}>Damas: Vestido largo (no blanco, no rojo, no café)</div>
          <div className='text-sm mt-1' style={{ color: '#000000' }}>Caballeros: Traje formal</div>
        </div>

        <div className='mt-10 text-center'>
          <img src={img6} className='mx-auto rounded-2xl w-28 mb-4' />
          <div className='font-bold tracking-widest text-sm mb-2' style={{ color: '#000000' }}>CONFIRMAR ASISTENCIA</div>
          <div className='text-sm mb-5' style={{ color: '#000000' }}>
            Agradecemos que confirmes tu asistencia antes del 20 de Marzo
          </div>
          <div className='flex flex-col gap-3 items-center'>
            <a
              href="https://wa.me/+593986995671"
              target="_blank"
              rel="noreferrer"
              className='px-8 py-2 rounded-full text-sm border transition-opacity hover:opacity-70'
              style={{ borderColor: '#000000', color: '#000000' }}
            >
              Contacto
            </a>
          </div>
        </div>

        <div className='mt-10' style={{ color: '#000000' }}>
          Esperamos contar con su presencia
        </div>

        <h1 className='mt-5  text-xl' style={{ color: '#000000' }}>
          Muchas gracias
        </h1>

      </div>
    </div>
  )
}

export default App