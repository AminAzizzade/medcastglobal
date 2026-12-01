/* Eski ve mevcut ana sayfada kullanılan çizgi simgeler. */
const paths = {
  screenPlay: '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="m10 7 5 3-5 3zM12 17v4m-4 0h8"/>',
  videoFolder: '<path d="M3 6h6l2 2h10v12H3zM10 11l5 3-5 3z"/>',
  video: '<rect x="2" y="5" width="14" height="14" rx="2"/><path d="m16 10 6-4v12l-6-4z"/>',
  person: '<circle cx="12" cy="7" r="4"/><path d="M3 21v-2a9 6 0 0 1 18 0v2z"/>',
  cap: '<path d="m2 9 10-5 10 5-10 5-10-5Zm4 3v5c4 3 8 3 12 0v-5M22 9v7"/>',
  layers: '<path d="m12 3 10 5-10 5L2 8l10-5Zm-10 9 10 5 10-5M2 16l10 5 10-5"/>',
  laptop: '<path d="M5 4h14v12H5zM2 20h20l-2-4H4l-2 4Z"/>',
  award: '<path d="M5 3h14v12H5zM8 7h8M8 10h6M10 15l-1 6 3-2 3 2-1-6"/>',
  users: '<circle cx="12" cy="8" r="3"/><path d="M6 20v-2a6 6 0 0 1 12 0v2M4 10a2 2 0 1 1 0-4M2 18v-1a4 4 0 0 1 3-4M20 10a2 2 0 1 0 0-4m2 12v-1a4 4 0 0 0-3-4"/>',
  folder: '<path d="M3 6h6l2 2h10v11H3V6Zm3 2V4h6l2 2h4v2"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="1"/><path d="M7 2v6M17 2v6M3 10h18"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  book: '<path d="M12 6c-3-3-6-3-9-2v14c3-1 6-1 9 2 3-3 6-3 9-2V4c-3-1-6-1-9 2Zm0 0v14"/>'
};
const icon = name => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || ''}</svg>`;
