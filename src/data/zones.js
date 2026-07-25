// Les 4 zones du parcours d'entraînement installé dans l'appartement.
// Chaque zone garde sa couleur signature partout dans l'interface.

export const ZONES = [
  {
    id: 'eclair',
    name: 'Zone Éclair',
    theme: 'Vitesse',
    description: 'Échelle de rythme, 10 barreaux. Travail de fréquence d\'appuis et de vitesse de pieds.',
    equipment: 'Échelle de rythme — dégradé du bleu au rouge',
    color: '#E51C24',
    colorSoft: '#ff5b62',
    gradient: 'linear-gradient(90deg, #0055A5, #E51C24)',
    icon: '⚡',
  },
  {
    id: 'maestro',
    name: 'Zone Maestro',
    theme: 'Précision & contrôle',
    description: 'Base de départ, flèches directionnelles et cible stop/contrôle. Passes précises et amortis.',
    equipment: 'Base de départ, flèches, cible stop/contrôle',
    color: '#2ED573',
    colorSoft: '#6ee7a0',
    gradient: 'linear-gradient(90deg, #14966b, #2ED573)',
    icon: '🎯',
  },
  {
    id: 'feinte',
    name: 'Zone Feinte',
    theme: 'Appuis & changements de direction',
    description: 'Empreintes de pieds en zigzag. Bleu = pied gauche, rouge = pied droit.',
    equipment: 'Empreintes zigzag — bleu pied gauche, rouge pied droit',
    color: '#4D7CFF',
    colorSoft: '#8aa8ff',
    gradient: 'linear-gradient(90deg, #4D7CFF, #E51C24)',
    icon: '🌀',
  },
  {
    id: 'slalom',
    name: 'Zone Slalom',
    theme: 'Conduite de balle',
    description: '8 plots colorés à slalomer balle au pied, dans un sens puis dans l\'autre.',
    equipment: '8 plots : jaune, vert, violet, orange',
    color: '#FFB800',
    colorSoft: '#ffd25e',
    gradient: 'linear-gradient(90deg, #FFB800, #FF7A00)',
    icon: '🏁',
  },
]

export const ZONES_BY_ID = Object.fromEntries(ZONES.map((z) => [z.id, z]))

export function getZone(id) {
  return ZONES_BY_ID[id] || null
}

export const OBJECTIVE_TYPES = [
  { id: 'chrono', label: 'Chrono', short: '⏱ Chrono', usesTimer: true },
  { id: 'repetition', label: 'Répétitions', short: '🔁 Répétitions', usesTimer: false },
  { id: 'precision', label: 'Précision', short: '🎯 Précision', usesTimer: false },
  { id: 'sans_faute', label: 'Sans faute', short: '✅ Sans faute', usesTimer: false },
  { id: 'chrono_cumule', label: 'Chrono cumulé', short: '⏱ Chrono cumulé', usesTimer: true },
]

export const OBJECTIVE_BY_ID = Object.fromEntries(OBJECTIVE_TYPES.map((o) => [o.id, o]))

export function objectiveUsesTimer(objectiveId) {
  const obj = OBJECTIVE_BY_ID[objectiveId]
  return obj ? obj.usesTimer : false
}
