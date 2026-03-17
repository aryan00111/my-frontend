const BASE_URL = "http://127.0.0.1:8000/api/public";

export const api = {
  blogs: () => fetch(`${BASE_URL}/blogs`).then((r) => r.json()),
  announcements: () => fetch(`${BASE_URL}/announcements`).then((r) => r.json()),
  notices: () => fetch(`${BASE_URL}/notices`).then((r) => r.json()),
  gallery: () => fetch(`${BASE_URL}/gallery`).then((r) => r.json()),

  submitEnroll: (data) =>
    fetch(`${BASE_URL}/enrollment`, {
      method: "POST",
      body: data,
    }).then((r) => r.json()),

  submitContact: (data) =>
    fetch(`${BASE_URL}/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }).then((r) => r.json()),
};
