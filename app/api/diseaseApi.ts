// app/src/api/diseaseApi.ts
export async function runDisease(imageUri: string) {
  const BASE_URL = process.env.EXPO_PUBLIC_API_URL;
  const form = new FormData();
  form.append("file", {
    uri: imageUri,
    name: "photo.jpg",
    type: "image/jpeg",
  } as any);

  const res = await fetch(`${BASE_URL}/analyze/disease`, {
    method: "POST",
    body: form,
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Disease API error: ${res.status} ${text}`);
  }

  return res.json(); // returns { model, labels, probs, top }
}
