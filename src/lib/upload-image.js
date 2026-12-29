export async function uploadImage(file) {
  const body = new FormData();
  body.append("image", file);
  const response = await fetch("/api/upload", { method: "POST", body });
  const result = await response.json().catch(() => null);
  if (!response.ok || !result?.url) {
    throw new Error(result?.message || "Could not upload the image. Please try again.");
  }
  return result.url;
}
