export interface UploadedImage {
  url: string;
  publicId: string;
}

const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME as string;
const uploadPreset = import.meta.env.VITE_CLOUDINARY_UNSIGNED_PRESET as string;

export async function uploadToCloudinary(
  file: File,
  folder: string
): Promise<UploadedImage> {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", uploadPreset);
  formData.append("folder", folder);

  const res = await fetch(
    `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
    { method: "POST", body: formData }
  );

  if (!res.ok) {
    const err = await res.json().catch(() => null);
    throw new Error(err?.error?.message ?? "Error al subir la imagen");
  }

  const data = await res.json();
  return { url: data.secure_url, publicId: data.public_id };
}

export function buildImageFolder(catalogId: string, productId: string): string {
  return `catalogs/${catalogId}/products/${productId}`;
}
