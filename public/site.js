// CaganX Oyunlar — Supabase REST bağlantısı (yalnızca herkese açık "publishable" anahtar; veritabanı RLS ile korunur)
const SB_URL = "https://vrfqkntifvzylvxvsmre.supabase.co";
const SB_KEY = "sb_publishable_uAegrMF7o2Lse_4MGEm2GQ_TLY7jHrC";

async function sb(path, opts = {}) {
  const res = await fetch(SB_URL + "/rest/v1/" + path, {
    ...opts,
    headers: { apikey: SB_KEY, "Content-Type": "application/json", ...(opts.headers || {}) }
  });
  if (!res.ok) throw new Error((await res.text()) || res.statusText);
  return res.status === 201 || res.status === 204 ? null : res.json();
}

function visitorId() {
  let v = null;
  try { v = localStorage.getItem("caganx-ziyaretci"); } catch (_) {}
  if (!v) {
    v = crypto.randomUUID ? crypto.randomUUID() : String(Math.random()).slice(2) + Date.now();
    try { localStorage.setItem("caganx-ziyaretci", v); } catch (_) {}
  }
  return v;
}

function esc(s) {
  return String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

// Veritabanına ulaşılamazsa bile oyunlar sitede görünsün
const FALLBACK_GAMES = [{
  id: 1, slug: "iki-yaka", title: "İki Yaka", tagline: "İstanbul'u iki yakasıyla gez.",
  description: "Beşiktaş'tan Eminönü'ne, Üsküdar'dan Kadıköy'e: iki yakayı vapurla, arabayla, motorla ve helikopterle dolaş. Simitçiden çaycıya, köprüdeki balıkçıya kadar şehrin insanlarıyla tanış, görevleri tamamla.",
  genre: "Açık dünya", price: "Ücretsiz (tarayıcı)", play_url: "/games/iki-yaka/", download_url: "", cover_url: ""
}];
