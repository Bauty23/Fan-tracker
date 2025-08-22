// Constantes y utilidades compartidas
const LIGAS = [
  { id: 'arg', nombre: 'Liga Profesional (ARG)' },
  { id: 'laliga', nombre: 'LaLiga (ESP)' },
  { id: 'premier', nombre: 'Premier League (ING)' },
  { id: 'seriea', nombre: 'Serie A (ITA)' },
  { id: 'mls', nombre: 'MLS (USA/CAN)' },
];

const EQUIPOS_MOCK = {
  arg: ['Boca Juniors', 'River Plate', 'Racing', 'San Lorenzo', 'Independiente'],
  laliga: ['Real Madrid', 'Barcelona', 'Atlético de Madrid', 'Sevilla', 'Real Sociedad'],
  premier: ['Manchester City', 'Arsenal', 'Liverpool', 'Chelsea'],
  seriea: ['Juventus', 'Inter', 'Milan', 'Napoli'],
  mls: ['LAFC', 'LA Galaxy', 'Inter Miami', 'Atlanta United']
};

function escudoIniciales(nombre) {
  return nombre.split(/\s+/).map(w => w[0]).join('').slice(0,3).toUpperCase();
}

function generarCalendario(equipo) {
  const rivales = ['Talleres', 'Newell\'s', 'Estudiantes', 'Vélez', 'Banfield'];
  const hoy = new Date();
  return Array.from({ length: 5 }, (_, i) => {
    const d = new Date(hoy);
    d.setDate(hoy.getDate() + (i+1)*4);
    const casa = i % 2 === 0;
    const rival = rivales[(i*2 + equipo.length) % rivales.length];
    return {
      id: i+1,
      fecha: d.toLocaleDateString('es-AR', { day:'2-digit', month:'short' }),
      local: casa ? equipo : rival,
      visitante: casa ? rival : equipo,
      sede: casa ? 'Casa' : 'Visita',
    };
  });
}
