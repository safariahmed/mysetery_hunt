const API_URL = "http://localhost:5000";

export async function getCases() {
  const res = await fetch(`${API_URL}/cases`);
  return res.json();
}

export async function solveCase(data) {
  const res = await fetch(`${API_URL}/solve`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  return res.json();
}