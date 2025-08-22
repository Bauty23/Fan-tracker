const { useEffect, useMemo, useState } = React;

function useLocalStorage(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : initial;
    } catch { return initial; }
  });
  useEffect(() => {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
  }, [key, value]);
  return [value, setValue];
}

function App() {
  const [theme, setTheme] = useLocalStorage('theme', 'dark');
  const [liga, setLiga] = useLocalStorage('liga', 'arg');
  const [equipo, setEquipo] = useLocalStorage('equipo', 'Boca Juniors');
  const [seguido, setSeguido] = useLocalStorage('seguido', true);
  const [busqueda, setBusqueda] = useState('');
  const [score, setScore] = useState({ local: 0, visitante: 0, enVivo: false, min: 0 });

  // Simulador de marcador
  useEffect(() => {
    const id = setInterval(() => {
      setScore((s) => {
        if (!s.enVivo) return s;
        const probGol = Math.random() < 0.12;
        const min = Math.min(90, s.min + 1);
        if (!probGol) return { ...s, min };
        const localGol = Math.random() < 0.5;
        return { enVivo: true, min, local: s.local + (localGol?1:0), visitante: s.visitante + (localGol?0:1) };
      });
    }, 1000);
    return () => clearInterval(id);
  }, []);

  function toggleLive() {
    setScore(s => ({ ...s, enVivo: !s.enVivo }));
  }

  const equiposDeLiga = EQUIPOS_MOCK[liga] || [];
  useEffect(() => {
    if (!equiposDeLiga.includes(equipo)) {
      setEquipo(equiposDeLiga[0] || '');
    }
  }, [liga]);

  const calendario = useMemo(() => generarCalendario(equipo), [equipo]);
  const noticias = useMemo(() => [
    { id: 1, titulo: `${equipo} entrena fuerte`, hace: 'hoy' },
    { id: 2, titulo: `Lesión en ${equipo}`, hace: 'ayer' },
  ], [equipo]);

  useEffect(() => { document.documentElement.setAttribute('data-theme', theme); }, [theme]);

  const equiposFiltrados = equiposDeLiga.filter(e => e.toLowerCase().includes(busqueda.toLowerCase()));

  return (
    <div className="container">
      <header>
        <div className="brand">
          <div className="logo">FT</div>
          <div>
            <h1 className="title">FanTracker — Seguí a tu equipo</h1>
            <div className="muted">Demo local (sin APIs)</div>
          </div>
        </div>
        <div className="controls">
          <select value={liga} onChange={e=>setLiga(e.target.value)}>
            {LIGAS.map(l => <option key={l.id} value={l.id}>{l.nombre}</option>)}
          </select>
          <input className="input" placeholder="Buscar equipo…" value={busqueda} onChange={e=>setBusqueda(e.target.value)} />
          <button className="btn" onClick={()=>setTheme(theme==='dark'?'light':'dark')}>
            {theme==='dark' ? 'Modo claro' : 'Modo oscuro'}
          </button>
        </div>
      </header>

      <div className="grid">
        <section className="card">
          <div className="team-head">
            <div className="team-info">
              <div className="crest">{escudoIniciales(equipo)}</div>
              <div>
                <h3 style={{margin:0}}>{equipo}</h3>
                <div className="muted">{LIGAS.find(l=>l.id===liga)?.nombre}</div>
              </div>
            </div>
            <div style={{display:'flex', gap:8}}>
              <span className="tag">⭐ {seguido? 'Siguiendo' : 'No siguiendo'}</span>
              <button className={`btn ${seguido? 'danger':'primary'}`} onClick={()=>setSeguido(s=>!s)}>
                {seguido? 'Dejar de seguir' : 'Seguir equipo'}
              </button>
            </div>
          </div>

          <div className="live">
            <div style={{display:'flex', alignItems:'center', gap:10}}>
              <div className="dot"></div>
              <strong>Marcador en vivo</strong>
            </div>
            <div style={{display:'flex', alignItems:'center', gap:12}}>
              <span className="tag">Min {score.min}</span>
              <span style={{fontWeight:800}}>{equipo}</span>
              <span className="vs">{score.local} - {score.visitante}</span>
              <span style={{fontWeight:800}}>Rival</span>
              <button className="btn" onClick={toggleLive}>{score.enVivo? 'Pausar' : 'Iniciar'}</button>
            </div>
          </div>

          <h3 style={{marginTop:16}}>Próximos partidos</h3>
          <div className="list">
            {calendario.map(m => (
              <div key={m.id} className="match">
                <div>
                  <div className="date">{m.fecha}</div>
                  <div className="muted">{m.sede}</div>
                </div>
                <div className="vs">VS</div>
                <div className="teams">
                  <span>{m.local}</span>
                  <span className="muted">vs</span>
                  <span>{m.visitante}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <aside className="card">
          <h3>Elegí tu equipo</h3>
          <div className="list">
            {equiposFiltrados.map(e => (
              <button key={e} className={`btn ${e===equipo ? 'primary' : ''}`} onClick={()=>setEquipo(e)}>{e}</button>
            ))}
            {equiposFiltrados.length === 0 && (
              <div className="muted">No se encontraron equipos.</div>
            )}
          </div>

          <h3 style={{marginTop:18}}>Últimas noticias</h3>
          <div className="list">
            {noticias.map(n => (
              <div key={n.id} style={{border:'1px solid var(--border)', padding:12, borderRadius:12, background:'var(--card)'}}>
                <strong>{n.titulo}</strong>
                <span className="muted">{n.hace}</span>
              </div>
            ))}
          </div>
        </aside>
      </div>

      <footer>
        Construido con React, CSS, JS y HTML — Ejemplo local.
      </footer>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
