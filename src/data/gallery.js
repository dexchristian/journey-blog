const load = files =>
  Object.entries(files)
    .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
    .map(([path, url]) => ({
      image: url,
      title: path.split('/').pop().replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' '),
    }))

const college = load(
  import.meta.glob(
    '../assets/gallery/college/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP}',
    { eager: true, query: '?url', import: 'default' },
  ),
)
const ojt = load(
  import.meta.glob('../assets/gallery/ojt/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP}', {
    eager: true,
    query: '?url',
    import: 'default',
  }),
)

// Divide a list into `parts` chunks of nearly equal size, keeping the order.
const split = (list, parts) => {
  const size = Math.floor(list.length / parts)
  const extra = list.length % parts
  let start = 0
  return Array.from({ length: parts }, (_, p) => {
    const count = size + (p < extra ? 1 : 0)
    const chunk = list.slice(start, start + count)
    start += count
    return chunk
  })
}

// DriftWall needs enough tiles to fill 3 columns, so repeat short chunks.
const fill = (list, min = 9) => {
  if (list.length === 0 || list.length >= min) return list
  return Array.from({ length: min }, (_, i) => list[i % list.length])
}

// Pick `count` photos spread evenly across a list.
const sample = (list, count) => {
  if (list.length <= count) return list
  return Array.from({ length: count }, (_, i) => list[Math.floor((i * list.length) / count)])
}

export const collegeByYear = split(college, 4).map(list => fill(list))
export const ojtByStory = split(ojt, 3).map(list => fill(list))
export const reflectionPhotos = [...sample(college, 6), ...sample(ojt, 4)]
