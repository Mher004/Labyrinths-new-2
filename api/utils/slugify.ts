export const slugify = (text: string): string => {
  return text
    .toString()
    .toLowerCase()
    .replace(/\s+/g, "-") // Replace spaces with dashes
    .replace(/[^\w\-]+/g, "") // Remove special characters
    .replace(/\-\-+/g, "-") // Remove consecutive dashes
    .replace(/^-+/, "") // Trim leading dashes
    .replace(/-+$/, ""); // Trim trailing dashes
};
