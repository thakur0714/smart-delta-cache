export function getItemId(item) {
  return (
    item?.id ||
    item?._id ||
    item?.uuid ||
    item?.slug ||
    stableHash(item)
  );
}

export function diffById(oldArr, newArr, getId) {
  const oldMap = new Map(oldArr.map(i => [getId(i), i]));
  const newMap = new Map(newArr.map(i => [getId(i), i]));

  const added = [];
  const updated = [];
  const removed = [];

  for (const [id, item] of newMap) {
    if (!oldMap.has(id)) added.push(item);
    else if (
      JSON.stringify(oldMap.get(id)) !== JSON.stringify(item)
    ) updated.push(item);
  }

  for (const id of oldMap.keys()) {
    if (!newMap.has(id)) removed.push(id);
  }

  return { added, updated, removed };
}

function stableHash(obj) {
  return btoa(
    unescape(encodeURIComponent(JSON.stringify(obj)))
  );
}
