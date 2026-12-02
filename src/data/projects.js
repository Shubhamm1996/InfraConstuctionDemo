// Add one object here for each completed project. Keep photos in public/images/projects/<project-slug>/.
export const projectCategories = [
  'Construction',
  'Infrastructure',
  'Planning & Design',
  'Interior Works',
  'Other Works'
];

/**
 * Project fields:
 * id: unique URL-safe key; title: project name; category: one projectCategories entry;
 * location: city/area; year: completion year; summary: short public description;
 * cover: path such as /images/projects/river-house/cover.jpg;
 * images: optional array of additional image paths.
 */
export const projects = [];

export function sortProjectsNewestFirst(items = projects) {
  const projectDate = project => {
    if (project.completedAt) {
      const timestamp = Date.parse(project.completedAt);
      if (!Number.isNaN(timestamp)) return timestamp;
    }
    return (Number(project.year) || 0) * 31_536_000_000;
  };
  return [...items].sort((first, second) => projectDate(second) - projectDate(first));
}

export function searchProjects(items, query) {
  const term = query.trim().toLocaleLowerCase();
  if (!term) return items;
  return items.filter(project => [project.title, project.category, project.location, project.year, project.completedAt, project.summary]
    .filter(Boolean)
    .join(' ')
    .toLocaleLowerCase()
    .includes(term));
}
