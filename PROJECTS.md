# Adding completed projects

Completed work is managed in `src/data/projects.js`. Add one object to the `projects` array for each project. The home page shows the first three entries; `/projects` shows the full list and lets visitors filter by category.

## Add project photos

Create a folder under `public/images/projects/`, for example `public/images/projects/river-house/`, and put the project photos there. In the data file, refer to them with a path starting at `/images`, such as `/images/projects/river-house/cover.jpg`.

## Project entry format

```js
{
  id: 'river-house',
  title: 'River House',
  category: 'Construction',
  location: 'Bijnor, Uttar Pradesh',
  year: 2026,
  summary: 'A short description of the completed work.',
  cover: '/images/projects/river-house/cover.jpg',
  images: [
    '/images/projects/river-house/exterior.jpg',
    '/images/projects/river-house/living-room.jpg'
  ]
}
```

Use one of the categories exported by `src/data/projects.js`: `Construction`, `Infrastructure`, `Planning & Design`, `Interior Works`, or `Other Works`. Use a unique `id` for every entry. `location`, `year`, `cover`, and `images` can be omitted when unavailable; add a clear `summary` and only publish project details and photos approved for public use.
