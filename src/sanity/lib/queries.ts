import { groq } from 'next-sanity'

// ── Cats ──────────────────────────────────────────────────────────────────────

export const allCatsQuery = groq`
  *[_type == "cat" && !retired] | order(name asc) {
    _id,
    name,
    slug,
    role,
    color,
    personality,
    mainImage,
    "clearanceSummary": healthClearances[] { test, result }
  }
`

export const catBySlugQuery = groq`
  *[_type == "cat" && slug.current == $slug][0] {
    _id,
    name,
    slug,
    role,
    color,
    birthDate,
    registrations,
    bio,
    personality,
    mainImage,
    gallery,
    healthClearances,
    retired
  }
`

// ── Litters ───────────────────────────────────────────────────────────────────

export const activeLittersQuery = groq`
  *[_type == "litter" && status in ["planned", "expecting", "current"]] | order(expectedDate asc) {
    _id,
    title,
    slug,
    status,
    expectedDate,
    bornDate,
    goHomeDate,
    depositAmount,
    waitlistOpen,
    featuredImage,
    "dam": dam->{ name, slug, mainImage },
    "sire": sire->{ name, slug, mainImage },
    "kittenCount": count(*[_type == "kitten" && references(^._id)]),
    "availableCount": count(*[_type == "kitten" && references(^._id) && status == "available"])
  }
`

export const allLittersQuery = groq`
  *[_type == "litter"] | order(expectedDate desc) {
    _id,
    title,
    slug,
    status,
    expectedDate,
    bornDate,
    goHomeDate,
    depositAmount,
    waitlistOpen,
    featuredImage,
    "dam": dam->{ name, slug, mainImage },
    "sire": sire->{ name, slug, mainImage },
    "kittenCount": count(*[_type == "kitten" && references(^._id)]),
    "availableCount": count(*[_type == "kitten" && references(^._id) && status == "available"])
  }
`

export const litterBySlugQuery = groq`
  *[_type == "litter" && slug.current == $slug][0] {
    _id,
    title,
    slug,
    status,
    expectedDate,
    bornDate,
    goHomeDate,
    depositAmount,
    waitlistOpen,
    featuredImage,
    description,
    "dam": dam->{ _id, name, slug, mainImage, color, healthClearances },
    "sire": sire->{ _id, name, slug, mainImage, color, healthClearances },
    "kittens": *[_type == "kitten" && references(^._id)] | order(name asc) {
      _id,
      name,
      sex,
      color,
      status,
      price,
      petOrBreeder,
      notes,
      photos
    }
  }
`

// ── Kitten (for reservation) ──────────────────────────────────────────────────

export const kittenByIdQuery = groq`
  *[_type == "kitten" && _id == $id][0] {
    _id,
    name,
    sex,
    color,
    status,
    price,
    petOrBreeder,
    photos,
    "litter": litter->{ title, slug, goHomeDate, depositAmount }
  }
`

// ── Singletons ────────────────────────────────────────────────────────────────

export const aboutPageQuery = groq`
  *[_type == "aboutPage"][0] {
    heading,
    photo,
    body,
    breedingPhilosophy,
    memberships,
    contactEmail,
    contactPhone,
    location,
    waitlistInfo,
    contractHighlights
  }
`

export const preparationPageQuery = groq`
  *[_type == "preparationPage"][0] {
    heading,
    intro,
    sections,
    recommendedProducts,
    vetTips
  }
`
