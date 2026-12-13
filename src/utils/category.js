const turkishChars = { ç: 'c', ğ: 'g', ı: 'i', ö: 'o', ş: 's', ü: 'u' }

export function slugify(text) {
  return text
    .toLocaleLowerCase('tr')
    .replace(/[çğıöşü]/g, (char) => turkishChars[char])
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

export const genderName = (gender) => (gender === 'k' ? 'kadin' : 'erkek')

export const categoryPath = (category) =>
  `/shop/${genderName(category.gender)}/${slugify(category.title)}/${category.id}`
