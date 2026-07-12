const API = import.meta.env.VITE_API_URL || "http://localhost:3001/api";
async function request(path, options = {}) {
  const response = await fetch(`${API}${path}`, { headers: { "Content-Type": "application/json" }, ...options });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || data.code || "Request failed");
  return data;
}
export const furnitureApi = {
  list: () => request("/furniture-items"),
  create: (body) => request("/furniture-items", { method: "POST", body: JSON.stringify(body) }),
  update: (id, body) => request(`/furniture-items/${id}`, { method: "PUT", body: JSON.stringify(body) }),
  remove: (id) => request(`/furniture-items/${id}`, { method: "DELETE" })
};
export const roomApi = {
  list: () => request("/room-scenes"),
  create: (body) => request("/room-scenes", { method: "POST", body: JSON.stringify(body) }),
  update: (id, body) => request(`/room-scenes/${id}`, { method: "PUT", body: JSON.stringify(body) }),
  remove: (id) => request(`/room-scenes/${id}`, { method: "DELETE" })
};
