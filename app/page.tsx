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
            {['📷', 'f', '𝕏', '💬'].map((s, i) => (
              <div key={i} style={{
                width: 32, height: 32, borderRadius: '50%',
                border: '1.5px solid rgba(245,166,35,0.4)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 11, color: '#F5A623', background: 'rgba(245,166,35,0.05)', cursor: 'pointer'
              }}>{s}</div>
            ))}
          </div>

        {/* Logo real de la empresa */}
        <div style={{ position: 'relative', display: 'inline-block', marginBottom: 24 }}>
          <div className="pulse-gold" style={{
            width: 180, height: 180, borderRadius: '50%', position: 'relative'
          }}>
            <img
              src="/logo.png"
              alt="Pasión Parrilla"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'contain',
                borderRadius: '50%',
                filter: 'drop-shadow(0 0 20px rgba(245,166,35,0.5))'
              }}
            />
          </div>
          {/* Glow detrás del logo */}
          <div style={{
            position: 'absolute', inset: -20, borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(245,166,35,0.15), transparent 70%)',
            zIndex: -1
          }} />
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
        <svg viewBox="0 0 1200 80" style={{ width: '100%', display: 'block' }} preserveAspectRatio="none">
          <path d="M0,25 Q200,0 400,25 Q600,50 800,25 Q1000,0 1200,25 L1200,80 L0,80 Z" fill="#F5A623" />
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