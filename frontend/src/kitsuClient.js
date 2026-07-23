// Kitsu API client.
//
// Kitsu (https://kitsu.io/api/edge) is a public, CORS-enabled, key-less anime
// API, so we can call it directly from the browser. It speaks JSON:API, so each
// anime resource keeps its native shape ({ id, type, attributes }) and the
// components read fields straight off `anime.attributes` (canonicalTitle,
// posterImage, averageRating, ...).
//
// The one thing we resolve here: relationships (categories, animeProductions)
// arrive as bare id references with their data in a separate `included` array,
// so we look those up and attach them onto `attributes` as genres / studios /
// producers.

const KITSU_BASE = 'https://kitsu.io/api/edge';

// --- JSON:API relationship helpers -----------------------------------------

// Index every `included` resource by "type:id" so relationships can be resolved.
function buildIncludeMap(included = []) {
  const map = {};
  for (const resource of included) {
    map[`${resource.type}:${resource.id}`] = resource;
  }
  return map;
}

function resolveMany(resource, relName, includeMap) {
  const links = resource.relationships?.[relName]?.data;
  if (!links) return [];
  return links.map((link) => includeMap[`${link.type}:${link.id}`]).filter(Boolean);
}

function resolveOne(resource, relName, includeMap) {
  const link = resource.relationships?.[relName]?.data;
  if (!link) return null;
  return includeMap[`${link.type}:${link.id}`] || null;
}

// --- Normalization ----------------------------------------------------------

// Keep Kitsu's native resource shape, only attaching the resolved relationships
// onto `attributes` (JSON:API returns them separately, so they can't be read raw).
function transformAnime(resource, includeMap) {
  if (!resource) return null;

  const genres = resolveMany(resource, 'categories', includeMap)
    .map((cat) => ({ id: cat.id, name: cat.attributes.title }));

  // animeProductions carries a `role` (studio | producer | licensor) and links
  // to a producer resource that holds the actual name.
  const productions = resolveMany(resource, 'animeProductions', includeMap);
  const namesByRole = (role) =>
    productions
      .filter((prod) => prod.attributes?.role === role)
      .map((prod) => resolveOne(prod, 'producer', includeMap))
      .filter(Boolean)
      .map((producer) => ({ id: producer.id, name: producer.attributes.name }));

  return {
    ...resource,
    attributes: {
      ...resource.attributes,
      genres,
      studios: namesByRole('studio'),
      producers: namesByRole('producer'),
    },
  };
}

// Normalize a full Kitsu response (list or single) into { data: ... }, matching
// the envelope the components already destructure.
function transformResponse(raw) {
  const includeMap = buildIncludeMap(raw.included);
  if (Array.isArray(raw.data)) {
    return { data: raw.data.map((resource) => transformAnime(resource, includeMap)) };
  }
  return { data: transformAnime(raw.data, includeMap) };
}

// --- Request queue ----------------------------------------------------------

// Serializes requests so we never burst Kitsu. Accepts a Kitsu path (prefixed
// with the base URL) or an absolute URL, and resolves to the normalized data.
class KitsuClient {
  constructor(requestsPerSecond = 5) {
    this.queue = [];
    this.processing = false;
    this.minInterval = 1000 / requestsPerSecond;
  }

  enqueue(path) {
    return new Promise((resolve, reject) => {
      this.queue.push({ path, resolve, reject });
      this.process();
    });
  }

  async process() {
    if (this.processing) return;
    this.processing = true;

    while (this.queue.length > 0) {
      const { path, resolve, reject } = this.queue.shift();
      try {
        const url = path.startsWith('http') ? path : `${KITSU_BASE}${path}`;
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error(`Kitsu API error: ${response.status}`);
        }
        const raw = await response.json();
        resolve(transformResponse(raw));
      } catch (err) {
        reject(err);
      }
      await new Promise((r) => setTimeout(r, this.minInterval));
    }

    this.processing = false;
  }
}

export const kitsuClient = new KitsuClient();
