'use client'
import { useEffect, useState } from 'react'

interface Categoria { id: number; nombre: string }
interface Producto {
  id: number; nombre: string; descripcion: string; precio: number
  precio_tipo: string; imagen_url: string; categoria_id: number
  guarnicion: string[]; disponible: boolean
  categorias?: { nombre: string }
}

export default function Menu() {
  const [productos, setProductos] = useState<Producto[]>([])
  const [categorias, setCategorias] = useState<Categoria[]>([])
  const [filtro, setFiltro] = useState('todos')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      fetch('/api/productos').then(r => r.json()),
      fetch('/api/categorias').then(r => r.json())
    ]).then(([prods, cats]) => {
      setProductos(Array.isArray(prods) ? prods : [])
      setCategorias(Array.isArray(cats) ? cats : [])
      setLoading(false)
    }).catch(() => { setProductos([]); setCategorias([]); setLoading(false) })
  }, [])

  const filtrados = filtro === 'todos'
    ? productos.filter(p => p.disponible)
    : productos.filter(p => p.disponible && p.categoria_id === parseInt(filtro))

  return (
    <div style={{ minHeight: '100vh', background: '#080808' }}>

      {/* ══════ HEADER ══════ */}
      <header className="wood-texture" style={{ position: 'relative', borderBottom: '3px solid #F5A623', overflow: 'hidden' }}>
        {/* Red slash accents */}
        <div style={{ position: 'absolute', top: 30, left: -30, width: 140, height: 200, background: 'rgba(192,57,43,0.1)', transform: 'rotate(-15deg)', borderRadius: 8 }} />
        <div style={{ position: 'absolute', top: 10, right: -10, width: 100, height: 180, background: 'rgba(192,57,43,0.07)', transform: 'rotate(10deg)', borderRadius: 8 }} />

        <div style={{ position: 'relative', zIndex: 1, padding: '48px 24px 0', textAlign: 'center' }}>

        {/* Social row */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginBottom: 24, paddingRight: 8 }}>
          {[
            {
              url: 'https://www.instagram.com/TUPERFIL',
              svg: (
                <svg viewBox="0 0 24 24" width="16" height="16" fill="#F5A623">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              )
            },
            {
              url: 'https://www.facebook.com/TUPAGINA',
              svg: (
                <svg viewBox="0 0 24 24" width="16" height="16" fill="#F5A623">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              )
            },
            {
              url: 'https://wa.me/593TUNUMERO',
              svg: (
                <svg viewBox="0 0 24 24" width="16" height="16" fill="#F5A623">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
              )
            },
          ].map((s, i) => (
            <a key={i} href={s.url} target="_blank" rel="noopener noreferrer" style={{
              width: 36, height: 36, borderRadius: '50%',
              border: '1.5px solid rgba(245,166,35,0.4)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              background: 'rgba(245,166,35,0.05)', cursor: 'pointer', textDecoration: 'none'
            }}>{s.svg}</a>
          ))}
        </div>

          {/* Logo real de la empresa */}
          <div style={{ position: 'relative', display: 'inline-block', marginBottom: 24 }}>
            <div 
              className="pulse-gold" 
              style={{
                width: 180, 
                height: 180, 
                borderRadius: '50%', 
                position: 'relative',
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', // centra el contenido
                overflow: 'hidden'        // asegura que no se salga del círculo
              }}
            >
              <img
                src="/logo.png"
                alt="Pasión Parrilla"
                style={{
                  width: '120%',   // ajusta al contenedor
                  height: '115%',  // ajusta al contenedor
                  objectFit: 'contain',
                  borderRadius: '50%', // círculo perfecto
                  filter: 'drop-shadow(0 0 20px rgba(245,166,35,0.5))'
                }}
              />
            </div>
            {/* Glow detrás del logo */}
            <div 
              style={{
                position: 'absolute', 
                top: 0, 
                left: 0, 
                width: '100%', 
                height: '100%', 
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(245,166,35,0.15), transparent 70%)',
                zIndex: -1
              }} 
            />
          </div>
          {/* Title */}
          <div className="bebas fire-glow" style={{ fontSize: 'clamp(50px, 10vw, 100px)', lineHeight: 0.88, letterSpacing: '0.05em', marginBottom: 8 }}>
            <span className="gold-shimmer">PASIÓN</span><br />
            <span style={{ color: '#fff', WebkitTextFillColor: '#fff', background: 'none', backgroundClip: 'unset' }}>PARRILLA</span>
          </div>
          <div className="oswald" style={{ color: '#F5A623', letterSpacing: '0.45em', fontSize: 11, marginBottom: 0, opacity: 0.75 }}>
            ★ ★ ★ &nbsp; STEAK HOUSE &nbsp; ★ ★ ★
          </div>
        </div>

      {/* Gold wave with MENÚ GRILL */}
      <div style={{ marginTop: 36, position: 'relative' }}>
        <svg viewBox="0 0 1200 120" style={{ width: '100%', display: 'block' }} preserveAspectRatio="none">
          <path 
            d="M0,20 
              Q150,-10 300,20 
              Q450,50 600,20 
              Q750,-10 900,20 
              Q1050,50 1200,20 
              L1200,120 L0,120 Z" 
            fill="#F5A623" 
          />
        </svg>
        <div className="bebas" style={{
          position: 'absolute', top: '70%', left: '50%', transform: 'translate(-50%, -50%)',
          fontSize: 'clamp(30px, 5.5vw, 52px)', color: '#000', letterSpacing: '0.15em', whiteSpace: 'nowrap'
        }}>✦ MENÚ GRILL ✦</div>
      </div>
      </header>

      {/* ══════ FILTER BAR ══════ */}
      <div style={{
        position: 'sticky', top: 0, zIndex: 50,
        background: 'rgba(5,5,5,0.97)', backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(245,166,35,0.2)', padding: '12px 16px'
      }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', display: 'flex', gap: 8, overflowX: 'auto', alignItems: 'center', paddingBottom: 2 }}>
          <div style={{ height: 1, width: 24, background: 'linear-gradient(90deg, transparent, #F5A623)', flexShrink: 0 }} />
          
          <button className="filter-btn oswald" onClick={() => setFiltro('todos')} style={{
            padding: '8px 20px', borderRadius: 2, fontSize: 12, fontWeight: 600,
            letterSpacing: '0.15em', whiteSpace: 'nowrap', flexShrink: 0,
            background: filtro === 'todos' ? 'linear-gradient(135deg, #F5A623, #E8920F)' : 'rgba(255,255,255,0.04)',
            color: filtro === 'todos' ? '#000' : 'rgba(255,255,255,0.45)',
            border: filtro === 'todos' ? 'none' : '1px solid rgba(255,255,255,0.08)',
            boxShadow: filtro === 'todos' ? '0 4px 20px rgba(245,166,35,0.4)' : 'none'
          }}>TODOS</button>

          {categorias.map(cat => (
            <button key={cat.id} className="filter-btn oswald" onClick={() => setFiltro(String(cat.id))} style={{
              padding: '8px 20px', borderRadius: 2, fontSize: 12, fontWeight: 600,
              letterSpacing: '0.15em', whiteSpace: 'nowrap', flexShrink: 0,
              background: filtro === String(cat.id) ? 'linear-gradient(135deg, #F5A623, #E8920F)' : 'rgba(255,255,255,0.04)',
              color: filtro === String(cat.id) ? '#000' : 'rgba(255,255,255,0.45)',
              border: filtro === String(cat.id) ? 'none' : '1px solid rgba(255,255,255,0.08)',
              boxShadow: filtro === String(cat.id) ? '0 4px 20px rgba(245,166,35,0.4)' : 'none'
            }}>{cat.nombre.toUpperCase()}</button>
          ))}

          <div style={{ height: 1, flex: 1, background: 'linear-gradient(90deg, #F5A623, transparent)' }} />
        </div>
      </div>

      {/* ══════ PRODUCTS ══════ */}
      <main style={{ maxWidth: 1100, margin: '0 auto', padding: '40px 16px 80px' }}>
        {loading ? (
          <div style={{ textAlign: 'center', padding: '80px 0' }}>
            <div className="flame" style={{ fontSize: 56, marginBottom: 16 }}>🔥</div>
            <div className="bebas" style={{ color: '#F5A623', letterSpacing: '0.3em', fontSize: 20 }}>CARGANDO MENÚ...</div>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 24 }}>
            {filtrados.map(p => (
              <div key={p.id} className="card" style={{
                borderRadius: 4, overflow: 'hidden',
                border: '1px solid rgba(245,166,35,0.15)',
                background: 'linear-gradient(160deg, #141414, #0d0d0d)'
              }}>
                {/* Image */}
                <div style={{ position: 'relative', height: 220, overflow: 'hidden', background: '#0a0a0a' }}>
                  {p.imagen_url ? (
                    <img src={p.imagen_url} alt={p.nombre} className="card-img"
                      style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }} />
                  ) : (
                    <div style={{
                      width: '100%', height: '100%',
                      background: 'repeating-linear-gradient(-45deg, #111, #111 10px, #0d0d0d 10px, #0d0d0d 20px)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center'
                    }}>
                      <span style={{ fontSize: 64, opacity: 0.15 }}>🥩</span>
                    </div>
                  )}

                  {/* Price circle */}
                  <div style={{
                    position: 'absolute', bottom: 14, left: 14,
                    background: 'linear-gradient(135deg, #F5A623, #E8920F)',
                    borderRadius: '50%', width: 70, height: 70,
                    display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                    boxShadow: '0 4px 20px rgba(245,166,35,0.6)', border: '2px solid rgba(255,255,255,0.15)'
                  }}>
                    <span className="bebas" style={{ fontSize: 20, color: '#000', lineHeight: 1.1 }}>${p.precio}</span>
                    {p.precio_tipo === 'por_libra' && (
                      <span className="oswald" style={{ fontSize: 7, color: '#000', letterSpacing: '0.1em', fontWeight: 700 }}>LIBRA</span>
                    )}
                  </div>

                  {/* Red side accent */}
                  <div style={{ position: 'absolute', top: 0, right: 0, bottom: 0, width: 5, background: 'linear-gradient(180deg, #C0392B, #E74C3C, #C0392B)', opacity: 0.7 }} />

                  {/* Category */}
                  {p.categorias && (
                    <div className="oswald" style={{
                      position: 'absolute', top: 12, right: 14,
                      background: 'rgba(0,0,0,0.85)', border: '1px solid rgba(245,166,35,0.35)',
                      color: '#F5A623', padding: '3px 10px', fontSize: 9,
                      letterSpacing: '0.2em', fontWeight: 600, borderRadius: 2
                    }}>{p.categorias.nombre.toUpperCase()}</div>
                  )}
                </div>

                {/* Info */}
                <div style={{ padding: '18px 18px 14px' }}>
                  <h3 className="bebas" style={{ fontSize: 28, color: '#fff', letterSpacing: '0.04em', lineHeight: 1, marginBottom: 6 }}>
                    {p.nombre}
                  </h3>
                  {p.descripcion && (
                    <p className="oswald" style={{ color: 'rgba(255,255,255,0.32)', fontSize: 12, fontWeight: 300, letterSpacing: '0.05em', marginBottom: 14 }}>
                      {p.descripcion}
                    </p>
                  )}

                  {/* Guarnición dashed box like PDF */}
                  {p.guarnicion?.length > 0 && (
                    <div style={{ border: '1.5px dashed rgba(245,166,35,0.3)', borderRadius: 4, padding: '10px 12px', background: 'rgba(245,166,35,0.03)' }}>
                      <div className="oswald" style={{ color: '#F5A623', fontSize: 9, letterSpacing: '0.3em', fontWeight: 700, marginBottom: 7 }}>
                        GUARNICIÓN
                      </div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2px 8px' }}>
                        {p.guarnicion.map((g, i) => (
                          <span key={i} className="oswald" style={{ fontSize: 11, color: 'rgba(255,255,255,0.55)', letterSpacing: '0.06em', fontWeight: 500 }}>
                            {g}{i < p.guarnicion.length - 1 ? ' ·' : ''}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
                <div style={{ height: 2, background: 'linear-gradient(90deg, transparent, #F5A623, transparent)', opacity: 0.3 }} />
              </div>
            ))}
          </div>
        )}
      </main>

      {/* FOOTER */}
      <footer style={{ borderTop: '1px solid rgba(245,166,35,0.15)', background: '#050505', padding: '32px 16px', textAlign: 'center' }}>
        <div className="bebas" style={{ fontSize: 22, letterSpacing: '0.3em', color: '#F5A623' }}>🔥 PASIÓN PARRILLA 🔥</div>
        <div className="oswald" style={{ color: 'rgba(255,255,255,0.15)', fontSize: 10, letterSpacing: '0.3em', marginTop: 6 }}>STEAK HOUSE · X GRILL & BAR X</div>
        <a href="/admin" style={{ display: 'inline-block', marginTop: 14, color: 'rgba(245,166,35,0.25)', fontSize: 10, fontFamily: 'Oswald', letterSpacing: '0.2em', textDecoration: 'none' }}>ADMIN ⚙</a>
      </footer>
    </div>
  )
}