/** Markdown body to plain text: for search and share cards. */
export const plainText = (md: string) =>
  md.replace(/\r/g, '').replace(/<[^>]+>/g, '\n').replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/[#*_`>]/g, '').trim();
