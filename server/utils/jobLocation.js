const normalize = value => value.toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, ' ').trim();

const nationwide = new Set(['all india', 'central', 'all india central', 'pan india', 'across india', 'nationwide']);
const alias = value => {
  if (['delhi', 'delhi ncr', 'new delhi', 'nct of delhi'].includes(value)) return 'delhi';
  if (['odisha', 'orissa'].includes(value)) return 'odisha';
  if (['puducherry', 'pondicherry'].includes(value)) return 'puducherry';
  return value;
};

function matchesJobState(job, selectedState) {
  const target = normalize(String(selectedState || 'all'));
  if (target === 'all') return true;
  const values = [job?.state, ...(Array.isArray(job?.states) ? job.states : [])];
  const parts = values.filter(value => typeof value === 'string')
    .flatMap(value => value.split(/[,;|/]/))
    .map(normalize).filter(Boolean);
  const isNationwide = parts.some(part => nationwide.has(part));
  if (nationwide.has(target)) return isNationwide;
  return isNationwide || parts.some(part => alias(part) === alias(target));
}

module.exports = { matchesJobState };
