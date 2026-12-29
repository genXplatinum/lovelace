// A strongly consistent in-memory Blob adapter; tests and local preview only.
export function memoryStore() {
  const items = new Map(), versions = new Map();
  let next = 0;
  const store = {
    async get(key) { return structuredClone(items.get(key) ?? null); },
    async getWithMetadata(key) {
      if (!items.has(key)) return null;
      return {data:structuredClone(items.get(key)), etag:versions.get(key)};
    },
    async setJSON(key, value, {onlyIfNew,onlyIfMatch} = {}) {
      if ((onlyIfNew && items.has(key)) || (onlyIfMatch !== undefined && versions.get(key) !== onlyIfMatch)) return {modified:false};
      const etag = '"' + ++next + '"';
      items.set(key,structuredClone(value)); versions.set(key,etag);
      return {modified:true,etag};
    },
    async list({prefix}) { return {blobs:[...items.keys()].filter(k=>k.startsWith(prefix)).map(key=>({key}))}; },
  };
  return {items,store};
}
