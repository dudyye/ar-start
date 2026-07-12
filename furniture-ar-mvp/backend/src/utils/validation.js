export function validateFurniture(data, partial = false) {
  const errors = {};
  const required = ["name", "category", "imageUrl", "widthCm", "heightCm", "depthCm", "color", "price"];
  for (const key of required) {
    if (!partial && (data[key] === undefined || data[key] === "")) errors[key] = "is required";
  }
  for (const key of ["widthCm", "heightCm", "depthCm", "price"]) {
    if (data[key] !== undefined && (!Number.isFinite(Number(data[key])) || Number(data[key]) < 0)) {
      errors[key] = "must be a non-negative number";
    }
  }
  return errors;
}

export function validateRoom(data, partial = false) {
  const errors = {};
  if (!partial && !data.name) errors.name = "is required";
  if (data.furniturePlacements !== undefined && !Array.isArray(data.furniturePlacements)) {
    errors.furniturePlacements = "must be an array";
  }
  return errors;
}

export function unsupportedKeys(data, allowed) {
  return Object.keys(data).filter((key) => !allowed.includes(key));
}
