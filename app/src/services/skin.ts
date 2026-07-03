// app/src/services/skin.ts
import { BASE_URL } from "./api";

export async function runSeverity(imageUri: string, condition: string) {
  const form = new FormData();
  form.append("condition", condition);
  form.append("file", {
    uri: imageUri,
    name: "photo.jpg",
    type: "image/jpeg",
  } as any);

  // NOTE: do NOT set Content-Type manually; RN will add the boundary
  const res = await fetch(`${BASE_URL}/analyze/severity`, {
    method: "POST",
    body: form,
  });

  if (!res.ok) {
    const txt = await res.text().catch(() => "");
    throw new Error(`HTTP ${res.status} ${res.statusText}: ${txt}`);
  }
  return res.json(); // { model, ok, condition, result_text }
}

export async function pingHealth() {
  const res = await fetch(`${BASE_URL}/health`);
  return res.ok;
}
