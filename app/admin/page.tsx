'use client'
import { useEffect, useState, useRef } from 'react'

interface Categoria { id: number; nombre: string }
interface Producto {
  id: number; nombre: string; descripcion: string; precio: number
  precio_tipo: string; imagen_url: string; categoria_id: number
  guarnicion: string[]; disponible: boolean
  categorias?: { nombre: string }
}
interface FormData {
  nombre: string; descripcion: string; precio: string; precio_tipo: string
  imagen_url: string; categoria_id: string; guarnicion: string; disponible: boolean
}

export default function Admin() {
  const [autenticado, setAutenticado] = useState(false)
  const [password, setPassword] = useState('')
  const [productos, setProductos] = useState<Producto[]>([])
  const [categorias, setCategorias] = useState<Categoria[]>([])
  const [modal, setModal] = useState(false)
  const [editando, setEditando] = useState<number | null>(null)
  const [subiendo, setSubiendo] = useState(false)
  const [preview, setPreview] = useState<string>('')
  const [guardando, setGuardando] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)
  const [form, setForm] = useState<FormData>({
    nombre: '', descripcion: '', precio: '', precio_tipo: 'fijo',
    imagen_url: '', categoria_id: '', guarnicion: '', disponible: true
  })

  const login = () => {
    if (password === 'pasion2024') setAutenticado(true)
    else alert('Contraseña incorrecta')
  }

  const cargar = async () => {
    const [prods, cats] = await Promise.all([
      fetch('/api/productos').then(r => r.json()),
      fetch('/api/categorias').then(r => r.json())
    ])
    setProductos(Array.isArray(prods) ? prods : [])
    setCategorias(Array.isArray(cats) ? cats : [])
  }

  useEffect(() => { if (autenticado) cargar() }, [autenticado])

  // Subir imagen via API route (server-side con service role)
  const subirImagen = async (file: File) => {
    setSubiendo(true)
    const formData = new FormData()
    formData.append('file', file)
    try {
      const res = await fetch('/api/upload', { method: 'POST', body: formData })
      const data = await res.json()
      if (data.url) {
        setForm(f => ({ ...f, imagen_url: data.url }))
        setPreview(data.url)
      } else {
        alert('Error subiendo imagen: ' + (data.error || 'desconocido'))
      }
    } catch {
      alert('Error de conexión al subir imagen')
    }
    setSubiendo(false)
  }

  const abrirModal = (prod?: Producto) => {
    if (prod) {
      setEditando(prod.id)
      setPreview(prod.imagen_url || '')
      setForm({
        nombre: prod.nombre,
        descripcion: prod.descripcion || '',
        precio: String(prod.precio),
        precio_tipo: prod.precio_tipo || 'fijo',
        imagen_url: prod.imagen_url || '',
        categoria_id: String(prod.categoria_id || ''),
        guarnicion: prod.guarnicion?.join(', ') || '',
        disponible: prod.disponible
      })
    } else {
      setEditando(null)
      setPreview('')
      setForm({ nombre: '', descripcion: '', precio: '', precio_tipo: 'fijo', imagen_url: '', categoria_id: '', guarnicion: '', disponible: true })
    }
    setModal(true)
  }

  const guardar = async () => {
    if (!form.nombre || !form.precio) { alert('Nombre y precio son obligatorios'); return }
    setGuardando(true)
    const body = {
      nombre: form.nombre,
      descripcion: form.descripcion,
      precio: parseFloat(form.precio),
      precio_tipo: form.precio_tipo,
      imagen_url: form.imagen_url,
      categoria_id: form.categoria_id ? parseInt(form.categoria_id) : null,
      guarnicion: form.guarnicion ? form.guarnicion.split(',').map((g: string) => g.trim()).filter(Boolean) : [],
      disponible: form.disponible
    }
    try {
      if (editando) {
        await fetch(`/api/productos/${editando}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(body)
        })
      } else {
        await fetch('/api/productos', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(body)
        })
      }
      setModal(false)
      await cargar()
    } catch {
      alert('Error al guardar')
    }
    setGuardando(false)
  }

  const eliminar = async (id: number) => {
    if (!confirm('¿Eliminar este producto?')) return
    await fetch(`/api/productos/${id}`, { method: 'DELETE' })
    await cargar()
  }

  const toggleDisponible = async (p: Producto) => {
    await fetch(`/api/productos/${p.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ disponible: !p.disponible })
    })
    await cargar()
  }

  // ══════════════════════════════════
  // LOGIN SCREEN
  // ══════════════════════════════════
  if (!autenticado) return (
    <div style={{
      minHeight: '100vh', background: '#080808',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: 16, fontFamily: "'Oswald', sans-serif"
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Oswald:wght@300;400;500;600;700&display=swap');
        * { box-sizing: border-box; }
        .bebas { font-family: 'Bebas Neue', cursive !important; }
        input::placeholder { color: rgba(255,255,255,0.2); }
      `}</style>
      <div style={{
        width: '100%', maxWidth: 340,
        borderRadius: 12, overflow: 'hidden',
        border: '1px solid rgba(245,166,35,0.4)',
        background: 'linear-gradient(160deg, #141414, #0d0d0d)'
      }}>
        <div style={{ background: 'linear-gradient(135deg, #F5A623, #E8920F)', padding: '20px 24px', textAlign: 'center' }}>
          <div className="bebas" style={{ fontSize: 32, color: '#000', letterSpacing: '0.15em' }}>ADMIN PANEL</div>
          <div style={{ fontSize: 11, color: 'rgba(0,0,0,0.5)', letterSpacing: '0.2em', marginTop: 2 }}>PASIÓN PARRILLA</div>
        </div>
        <div style={{ padding: 28 }}>
          <div style={{ textAlign: 'center', marginBottom: 24 }}>
            <img src="/logo.png" alt="Pasión Parrilla"
              style={{ width: 100, height: 100, objectFit: 'contain',
                filter: 'drop-shadow(0 0 10px rgba(245,166,35,0.4))' }} />
          </div>
          <input
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={e => setPassword(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && login()}
            style={{
              width: '100%', background: '#000', color: '#fff',
              padding: '14px 16px', borderRadius: 6,
              border: '1px solid rgba(255,255,255,0.1)',
              fontSize: 14, letterSpacing: '0.2em',
              textAlign: 'center', outline: 'none', marginBottom: 12,
              fontFamily: "'Oswald', sans-serif"
            }}
          />
          <button
            onClick={login}
            style={{
              width: '100%', padding: '14px',
              background: 'linear-gradient(135deg, #F5A623, #E8920F)',
              color: '#000', border: 'none', borderRadius: 6,
              fontFamily: "'Bebas Neue', cursive",
              fontSize: 20, letterSpacing: '0.15em', cursor: 'pointer'
            }}
          >ENTRAR</button>
        </div>
      </div>
    </div>
  )

  // ══════════════════════════════════
  // MAIN ADMIN
  // ══════════════════════════════════
  return (
    <div style={{ minHeight: '100vh', background: '#080808', color: '#fff', fontFamily: "'Oswald', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Oswald:wght@300;400;500;600;700&display=swap');
        * { box-sizing: border-box; }
        .bebas { font-family: 'Bebas Neue', cursive !important; }
        .oswald { font-family: 'Oswald', sans-serif !important; }
        input, select, textarea { font-family: 'Oswald', sans-serif; }
        input::placeholder { color: rgba(255,255,255,0.2); }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #0a0a0a; }
        ::-webkit-scrollbar-thumb { background: #F5A623; border-radius: 2px; }
        .prod-card { transition: all 0.2s ease; }
        .prod-card:active { transform: scale(0.98); }
        .btn-tap { transition: all 0.15s ease; -webkit-tap-highlight-color: transparent; }
        .btn-tap:active { opacity: 0.7; transform: scale(0.96); }
      `}</style>

      {/* ── TOP NAV ── */}
      <div style={{
        background: '#000',
        borderBottom: '2px solid #F5A623',
        padding: '12px 16px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        position: 'sticky', top: 0, zIndex: 100
      }}>
        <div>
          <div className="bebas" style={{ fontSize: 22, color: '#F5A623', letterSpacing: '0.1em', lineHeight: 1 }}>⚙ ADMIN</div>
          <div style={{ fontSize: 9, color: 'rgba(255,255,255,0.3)', letterSpacing: '0.2em' }}>PASIÓN PARRILLA</div>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <a
            href="/"
            className="btn-tap"
            style={{
              padding: '8px 14px', borderRadius: 6,
              border: '1px solid rgba(255,255,255,0.15)',
              color: 'rgba(255,255,255,0.6)', fontSize: 11,
              letterSpacing: '0.1em', textDecoration: 'none',
              display: 'flex', alignItems: 'center', gap: 4
            }}
          >👁 MENÚ</a>
          <button
            className="btn-tap"
            onClick={() => abrirModal()}
            style={{
              padding: '8px 14px', borderRadius: 6,
              background: 'linear-gradient(135deg, #F5A623, #E8920F)',
              color: '#000', border: 'none', fontSize: 11,
              letterSpacing: '0.1em', cursor: 'pointer', fontFamily: "'Oswald', sans-serif",
              fontWeight: 600
            }}
          >+ AGREGAR</button>
        </div>
      </div>

      {/* ── STATS ── */}
      <div style={{ padding: '16px 16px 0', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: 8 }}>
        {[
          { label: 'TOTAL', value: productos.length, icon: '🥩' },
          { label: 'ACTIVOS', value: productos.filter(p => p.disponible).length, icon: '✅' },
          { label: 'OCULTOS', value: productos.filter(p => !p.disponible).length, icon: '🚫' },
          { label: 'CATEG.', value: categorias.length, icon: '📋' },
        ].map(s => (
          <div key={s.label} style={{
            background: 'linear-gradient(160deg, #141414, #0d0d0d)',
            border: '1px solid rgba(245,166,35,0.15)',
            borderRadius: 10, padding: '10px 8px', textAlign: 'center'
          }}>
            <div style={{ fontSize: 18 }}>{s.icon}</div>
            <div className="bebas" style={{ fontSize: 26, color: '#F5A623', lineHeight: 1.1 }}>{s.value}</div>
            <div style={{ fontSize: 8, color: 'rgba(255,255,255,0.3)', letterSpacing: '0.1em', marginTop: 2 }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* ── PRODUCT LIST (mobile cards) ── */}
      <div style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div className="bebas" style={{ fontSize: 18, color: '#F5A623', letterSpacing: '0.15em', marginBottom: 4 }}>
          PRODUCTOS ({productos.length})
        </div>

        {productos.length === 0 && (
          <div style={{ textAlign: 'center', padding: '40px 0', color: 'rgba(255,255,255,0.2)' }}>
            <div style={{ fontSize: 40, marginBottom: 8 }}>🥩</div>
            <div style={{ fontSize: 13, letterSpacing: '0.1em' }}>No hay productos aún</div>
          </div>
        )}

        {productos.map(p => (
          <div key={p.id} className="prod-card" style={{
            background: 'linear-gradient(160deg, #141414, #0d0d0d)',
            border: '1px solid rgba(245,166,35,0.12)',
            borderRadius: 12, overflow: 'hidden'
          }}>
            <div style={{ display: 'flex', gap: 0 }}>
              {/* Imagen */}
              <div style={{ width: 90, height: 90, flexShrink: 0, background: '#0a0a0a', position: 'relative' }}>
                {p.imagen_url
                  ? <img src={p.imagen_url} alt={p.nombre} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  : <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28, opacity: 0.2 }}>🥩</div>
                }
              </div>

              {/* Info */}
              <div style={{ flex: 1, padding: '10px 12px' }}>
                <div className="bebas" style={{ fontSize: 18, color: '#fff', letterSpacing: '0.05em', lineHeight: 1, marginBottom: 3 }}>
                  {p.nombre}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                  <span style={{
                    background: 'linear-gradient(135deg, #F5A623, #E8920F)',
                    color: '#000', padding: '2px 8px', borderRadius: 20,
                    fontSize: 12, fontWeight: 700
                  }}>
                    ${p.precio}{p.precio_tipo === 'por_libra' ? '/lb' : ''}
                  </span>
                  {p.categorias && (
                    <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.3)', letterSpacing: '0.1em' }}>
                      {p.categorias.nombre}
                    </span>
                  )}
                </div>

                {/* Action buttons */}
                <div style={{ display: 'flex', gap: 6 }}>
                  {/* Toggle disponible */}
                  <button
                    className="btn-tap"
                    onClick={() => toggleDisponible(p)}
                    style={{
                      padding: '5px 10px', borderRadius: 5, border: 'none',
                      fontSize: 10, fontWeight: 600, letterSpacing: '0.08em',
                      cursor: 'pointer', fontFamily: "'Oswald', sans-serif",
                      background: p.disponible ? 'rgba(34,197,94,0.15)' : 'rgba(239,68,68,0.15)',
                      color: p.disponible ? '#4ade80' : '#f87171',
                    }}
                  >
                    {p.disponible ? '✓ ACTIVO' : '✗ OCULTO'}
                  </button>

                  {/* Editar */}
                  <button
                    className="btn-tap"
                    onClick={() => abrirModal(p)}
                    style={{
                      padding: '5px 10px', borderRadius: 5,
                      background: 'rgba(59,130,246,0.15)',
                      color: '#60a5fa',
                      border: '1px solid rgba(59,130,246,0.3)',
                      fontSize: 10, fontWeight: 600, letterSpacing: '0.08em',
                      cursor: 'pointer', fontFamily: "'Oswald', sans-serif"
                    }}
                  >✏ EDITAR</button>

                  {/* Eliminar */}
                  <button
                    className="btn-tap"
                    onClick={() => eliminar(p.id)}
                    style={{
                      padding: '5px 10px', borderRadius: 5,
                      background: 'rgba(239,68,68,0.15)',
                      color: '#f87171',
                      border: '1px solid rgba(239,68,68,0.3)',
                      fontSize: 10, fontWeight: 600, letterSpacing: '0.08em',
                      cursor: 'pointer', fontFamily: "'Oswald', sans-serif"
                    }}
                  >🗑 BORRAR</button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ══ MODAL ══ */}
      {modal && (
        <div style={{
          position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.95)',
          zIndex: 200, display: 'flex', alignItems: 'flex-end',
          justifyContent: 'center'
        }}>
          <div style={{
            width: '100%', maxWidth: 500,
            background: 'linear-gradient(160deg, #141414, #0d0d0d)',
            borderTop: '2px solid #F5A623',
            borderRadius: '20px 20px 0 0',
            maxHeight: '92vh',
            display: 'flex', flexDirection: 'column'
          }}>
            {/* Modal header */}
            <div style={{
              padding: '16px 20px',
              borderBottom: '1px solid rgba(255,255,255,0.06)',
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              flexShrink: 0
            }}>
              <div className="bebas" style={{ fontSize: 22, color: '#F5A623', letterSpacing: '0.1em' }}>
                {editando ? '✏ EDITAR PRODUCTO' : '+ NUEVO PRODUCTO'}
              </div>
              <button
                onClick={() => setModal(false)}
                style={{
                  background: 'rgba(255,255,255,0.08)', border: 'none', color: '#fff',
                  width: 32, height: 32, borderRadius: '50%', fontSize: 16,
                  cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center'
                }}
              >✕</button>
            </div>

            {/* Scrollable content */}
            <div style={{ overflowY: 'auto', flex: 1, padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: 14 }}>

              {/* Upload imagen */}
              <div>
                <div style={{ fontSize: 10, color: '#F5A623', letterSpacing: '0.2em', marginBottom: 8, fontWeight: 600 }}>IMAGEN DEL PRODUCTO</div>
                <div
                  onClick={() => fileRef.current?.click()}
                  style={{
                    height: 160, borderRadius: 10,
                    border: '1.5px dashed rgba(245,166,35,0.3)',
                    background: '#0a0a0a', cursor: 'pointer',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    overflow: 'hidden', position: 'relative'
                  }}
                >
                  {preview ? (
                    <>
                      <img src={preview} alt="preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      <div style={{
                        position: 'absolute', inset: 0,
                        background: 'rgba(0,0,0,0.5)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center'
                      }}>
                        <span style={{ color: '#F5A623', fontSize: 12, letterSpacing: '0.15em', fontWeight: 600 }}>📷 CAMBIAR</span>
                      </div>
                    </>
                  ) : subiendo ? (
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: 30, marginBottom: 8 }}>⏳</div>
                      <div style={{ fontSize: 11, color: '#F5A623', letterSpacing: '0.15em' }}>SUBIENDO...</div>
                    </div>
                  ) : (
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: 36, opacity: 0.2, marginBottom: 6 }}>📷</div>
                      <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)', letterSpacing: '0.1em' }}>TOCA PARA SUBIR FOTO</div>
                      <div style={{ fontSize: 9, color: 'rgba(255,255,255,0.15)', marginTop: 4 }}>JPG · PNG · WEBP</div>
                    </div>
                  )}
                </div>
                <input ref={fileRef} type="file" accept="image/*" style={{ display: 'none' }}
                  onChange={e => { if (e.target.files?.[0]) subirImagen(e.target.files[0]) }} />
              </div>

              {/* Campos del formulario */}
              {[
                { key: 'nombre', label: 'NOMBRE', placeholder: 'Ej: Costillas al Barril' },
                { key: 'descripcion', label: 'DESCRIPCIÓN', placeholder: 'Descripción breve del plato' },
                { key: 'precio', label: 'PRECIO ($)', placeholder: '7.50', type: 'number' },
                { key: 'guarnicion', label: 'GUARNICIÓN', placeholder: 'Papa fritas, Moro, Ensalada' },
              ].map(({ key, label, placeholder, type }) => (
                <div key={key}>
                  <div style={{ fontSize: 10, color: '#F5A623', letterSpacing: '0.2em', marginBottom: 6, fontWeight: 600 }}>{label}</div>
                  <input
                    type={type || 'text'}
                    placeholder={placeholder}
                    value={form[key as keyof FormData] as string}
                    onChange={e => setForm({ ...form, [key]: e.target.value })}
                    style={{
                      width: '100%', background: '#000', color: '#fff',
                      padding: '12px 14px', borderRadius: 8,
                      border: '1px solid rgba(255,255,255,0.1)',
                      fontSize: 14, outline: 'none',
                      fontFamily: "'Oswald', sans-serif"
                    }}
                  />
                </div>
              ))}

              {/* Selects */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div>
                  <div style={{ fontSize: 10, color: '#F5A623', letterSpacing: '0.2em', marginBottom: 6, fontWeight: 600 }}>TIPO PRECIO</div>
                  <select
                    value={form.precio_tipo}
                    onChange={e => setForm({ ...form, precio_tipo: e.target.value })}
                    style={{
                      width: '100%', background: '#000', color: '#fff',
                      padding: '12px 10px', borderRadius: 8,
                      border: '1px solid rgba(255,255,255,0.1)',
                      fontSize: 13, outline: 'none',
                      fontFamily: "'Oswald', sans-serif"
                    }}
                  >
                    <option value="fijo">Precio fijo</option>
                    <option value="por_libra">Por libra</option>
                  </select>
                </div>
                <div>
                  <div style={{ fontSize: 10, color: '#F5A623', letterSpacing: '0.2em', marginBottom: 6, fontWeight: 600 }}>CATEGORÍA</div>
                  <select
                    value={form.categoria_id}
                    onChange={e => setForm({ ...form, categoria_id: e.target.value })}
                    style={{
                      width: '100%', background: '#000', color: '#fff',
                      padding: '12px 10px', borderRadius: 8,
                      border: '1px solid rgba(255,255,255,0.1)',
                      fontSize: 13, outline: 'none',
                      fontFamily: "'Oswald', sans-serif"
                    }}
                  >
                    <option value="">Seleccionar</option>
                    {categorias.map(c => <option key={c.id} value={c.id}>{c.nombre}</option>)}
                  </select>
                </div>
              </div>

              {/* Disponible toggle */}
              <div
                onClick={() => setForm({ ...form, disponible: !form.disponible })}
                style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  padding: '14px 16px', borderRadius: 10,
                  background: form.disponible ? 'rgba(34,197,94,0.08)' : 'rgba(239,68,68,0.08)',
                  border: `1px solid ${form.disponible ? 'rgba(34,197,94,0.2)' : 'rgba(239,68,68,0.2)'}`,
                  cursor: 'pointer'
                }}
              >
                <span style={{ fontSize: 13, letterSpacing: '0.1em', fontWeight: 500,
                  color: form.disponible ? '#4ade80' : '#f87171' }}>
                  {form.disponible ? '✓ VISIBLE EN EL MENÚ' : '✗ OCULTO DEL MENÚ'}
                </span>
                <div style={{
                  width: 44, height: 24, borderRadius: 12,
                  background: form.disponible ? '#22c55e' : '#374151',
                  position: 'relative', transition: 'background 0.2s'
                }}>
                  <div style={{
                    position: 'absolute', top: 3,
                    left: form.disponible ? 23 : 3,
                    width: 18, height: 18, borderRadius: '50%',
                    background: '#fff', transition: 'left 0.2s'
                  }} />
                </div>
              </div>
            </div>

            {/* Botones fijos abajo */}
            <div style={{
              padding: '12px 20px 24px', display: 'flex', gap: 10,
              borderTop: '1px solid rgba(255,255,255,0.06)', flexShrink: 0
            }}>
              <button
                className="btn-tap"
                onClick={() => setModal(false)}
                style={{
                  flex: 1, padding: '14px',
                  background: 'rgba(255,255,255,0.06)',
                  color: 'rgba(255,255,255,0.5)', border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: 10, fontSize: 14, letterSpacing: '0.1em',
                  cursor: 'pointer', fontFamily: "'Oswald', sans-serif", fontWeight: 600
                }}
              >CANCELAR</button>
              <button
                className="btn-tap"
                onClick={guardar}
                disabled={subiendo || guardando}
                style={{
                  flex: 2, padding: '14px',
                  background: 'linear-gradient(135deg, #F5A623, #E8920F)',
                  color: '#000', border: 'none', borderRadius: 10,
                  fontFamily: "'Bebas Neue', cursive",
                  fontSize: 20, letterSpacing: '0.1em',
                  cursor: guardando || subiendo ? 'not-allowed' : 'pointer',
                  opacity: guardando || subiendo ? 0.7 : 1
                }}
              >{guardando ? 'GUARDANDO...' : editando ? 'ACTUALIZAR' : 'GUARDAR'}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}