export function getAtPath(source, path) {
  return path.split('.').reduce((value, key) => (value == null ? undefined : value[key]), source);
}

export function setAtPath(source, path, value) {
  const keys = path.split('.');
  const write = (current, index) => {
    if (index === keys.length) return value;
    const key = keys[index];
    if (Array.isArray(current)) {
      const copy = [...current];
      copy[Number(key)] = write(current[Number(key)], index + 1);
      return copy;
    }
    const copy = { ...(current ?? {}) };
    copy[key] = write(current?.[key], index + 1);
    return copy;
  };
  return write(source, 0);
}
