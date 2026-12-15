// Pages 以普通二进制附件返回 .mobileconfig。只为本文件的导航补上 Apple MIME 类型。
const profile = new URL('ios.mobileconfig', self.location.href).href;
const checksum = 'e640436051189e5a6b41ba03c55bd795905d38708de1cd324a83cc463b3afa57';

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.url !== profile || request.method !== 'GET' || request.mode !== 'navigate') return;
  event.respondWith(openProfile(request));
});

async function openProfile(request) {
  const response = await fetch(request);
  if (!response.ok || response.redirected) return response;
  const body = await response.clone().arrayBuffer();
  const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', body));
  const hash = Array.from(digest, byte => byte.toString(16).padStart(2, '0')).join('');
  if (hash !== checksum) return response;
  return new Response(body, {
    headers: { 'Content-Type': 'application/x-apple-aspen-config', 'Cache-Control': 'no-store' }
  });
}
