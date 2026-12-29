import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { getImageError } from "@/lib/validation";

function fail(message, status) {
  return Response.json({ success: false, message }, { status });
}

// Uploads go through this route so the ImageBB key never reaches the browser.
export async function POST(request) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) return fail("Please log in to upload images", 401);

  let file;
  try {
    file = (await request.formData()).get("image");
  } catch {
    return fail("Please choose an image", 400);
  }
  if (!(file instanceof File)) return fail("Please choose an image", 400);

  const imageError = getImageError(file);
  if (imageError) return fail(imageError, 400);

  if (!process.env.IMGBB_API_KEY) {
    console.error("IMGBB_API_KEY is not configured");
    return fail("Image upload is not available right now", 503);
  }

  try {
    const body = new FormData();
    body.append("key", process.env.IMGBB_API_KEY);
    body.append("image", file);
    const response = await fetch("https://api.imgbb.com/1/upload", {
      method: "POST",
      body,
      signal: AbortSignal.timeout(30000),
    });
    const result = await response.json();
    if (!response.ok || !result.data?.url) {
      throw new Error(result.error?.message || `ImageBB returned ${response.status}`);
    }
    return Response.json({ success: true, url: result.data.url });
  } catch (error) {
    console.error("Image upload failed:", error.message);
    return fail("Could not upload the image. Please try again.", 502);
  }
}
