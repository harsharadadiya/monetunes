
export async function requestEstimate({ artist, email }) {
  await new Promise((resolve) => setTimeout(resolve, 900));
  return { artist, email, status: 'queued' };
}

const SPOTIFY_ARTIST = /open\.spotify\.com\/(?:intl-[a-z-]+\/)?artist\/([A-Za-z0-9]+)/i;

export function parseArtistInput(value) {
  const text = value.trim();
  if (SPOTIFY_ARTIST.test(text)) {
    return { name: 'Spotify artist', detail: 'Linked from Spotify', isSpotify: true };
  }
  return { name: text, detail: 'Artist', isSpotify: false };
}

export function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
}
