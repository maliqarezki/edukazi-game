import type { Context } from "@netlify/edge-functions";

export default async function handler(request: Request, context: Context) {
  const url = new URL(request.url);
  const hostname = url.hostname; // Contoh: blog.maliqgg.com

  // Ambil bagian subdomain (sebelum .maliqgg.com)
  const parts = hostname.split(".");
  
  // Jika domain memiliki subdomain (selain 'www' dan domain lokal)
  if (parts.length > 2 && parts[0] !== "www") {
    const subdomain = parts[0];

    // Hanya rewrite jika user membuka root path ("/")
    if (url.pathname === "/") {
      return context.rewrite(`/${subdomain}.html`);
    }
  }

  // Lanjutkan request biasa jika bukan root atau tidak ada subdomain
  return context.next();
}