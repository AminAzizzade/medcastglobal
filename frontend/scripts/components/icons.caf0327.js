/* Eski ve mevcut ana sayfada kullanılan çizgi simgeler. */
const paths = {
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
