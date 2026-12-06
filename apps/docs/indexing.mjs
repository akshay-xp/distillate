// Google stopped indexing 13 of the 15 structure guides while it spent the
// site's small allowance on generated pages like /api/ddsketch/functions/logmapping/,
// which nobody searches for. Keeping the 111 API pages out of the sitemap and
// marked noindex leaves only pages worth ranking. They stay linked for readers.
/** @param {string} pathname */
export function indexed(pathname) {
  return !pathname.startsWith("/api/");
}
