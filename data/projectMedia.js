/** Visuals, labels and filter groups for the project records in projects.js. */
const images = {
  'gensales-erp': '/images/ERP-gensales.png',
  sareinecraft: '/images/sareinecraft.png',
  pilote: '/images/pilote.png',
  lmatch: '/images/lmatch.png',
  quattro: '/images/quattro.png',
  casamyway: '/images/casamyway.png',
  ratp: '/images/RATPDev.jpg',
  gen: '/images/gen.png',
  loto: '/images/loto.svg',
}

const typeLabels = {
  web: 'Site web',
  website: 'Site web',
  mobile: 'Application mobile',
  webapp: 'Plateforme web',
  'mobile-webapp': 'Application mobile et web',
  saas: 'Plateforme SaaS',
  erp: 'ERP sur mesure',
  logiciels: 'Logiciel',
  cloud: 'Cloud',
  ai: 'IA',
}

const statusLabels = {
  completed: 'Complété',
  ongoing: 'En cours',
  'in-progress': 'En cours',
  planned: 'Planifié',
}

export const projectGroups = [
  { key: 'erp', label: 'ERP et gestion', types: ['erp', 'logiciels'] },
  { key: 'platforms', label: 'Plateformes et SaaS', types: ['saas', 'webapp'] },
  { key: 'campaigns', label: 'Campagnes et terrain', types: ['mobile-webapp', 'mobile'] },
  { key: 'websites', label: 'Sites web', types: ['website', 'web'] },
]

export const getProjectImage = (project) => images[project.imageKey] || null
export const getTypeLabel = (type) => typeLabels[type] || type
export const getStatusLabel = (status) => statusLabels[status] || status || 'Non précisé'
