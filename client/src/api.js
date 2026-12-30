// Sends data to the server in the /server folder.
// Returns the server's answer, or { error: "message to show" } if it failed.
export async function post(path, body) {
  try {
    const res = await fetch(`/api/${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    return await res.json();
  } catch {
    return { error: "Can't reach the server. Please try again later." };
  }
}
