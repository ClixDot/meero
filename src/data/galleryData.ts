/*
 * GALLERY CONTENT (default photos)
 *
 * These are the photos the Gallery page shows until they are edited in the admin dashboard
 * (Admin > Gallery). Photos are stored on Cloudinary (meero/gallery/...), each with a full-size image
 * and a square thumbnail used by the grid. Photos appear in the order listed here.
 *
 * FIELDS
 *   id         Unique name for this photo. Never shown on the page.
 *   title      Caption shown on the card and in the full-screen view.
 *   category   Must exactly match one of the galleryCategories below.
 *   location   Optional badge on the card (a place or a date). Leave empty to hide it.
 *   image      The full-size photo.
 *   thumbnail  Square copy used by the grid so the page loads fast.
 *   alt        Describes the photo for screen readers and search engines.
 */

// The photo categories. Every photo must use one of these exactly.
export const galleryCategories = [
  "Placements & Departures",
  "Recruitment Drives",
  "Interviews & Venue"
];

export const galleryItems = [
  {
    "id": "gallery-selected-candidates-group",
    "title": "Selected Candidates Group Photo",
    "category": "Placements & Departures",
    "location": "",
    "image": "https://res.cloudinary.com/inu9dzib/image/upload/f_auto,q_auto:good,c_limit,w_2000/v1795762318/meero/gallery/selected-candidates-group.jpg",
    "thumbnail": "https://res.cloudinary.com/inu9dzib/image/upload/f_auto,q_auto:good,c_limit,w_900/v1795762319/meero/gallery/thumbs/selected-candidates-group.jpg",
    "alt": "Group of selected candidates in white safety caps posing together"
  },
  {
    "id": "gallery-placed-kuwait-1",
    "title": "Placed in Kuwait",
    "category": "Placements & Departures",
    "location": "Kuwait",
    "image": "https://res.cloudinary.com/inu9dzib/image/upload/f_auto,q_auto:good,c_limit,w_2000/v1795762320/meero/gallery/placed-kuwait-1.jpg",
    "thumbnail": "https://res.cloudinary.com/inu9dzib/image/upload/f_auto,q_auto:good,c_limit,w_900/v1795762321/meero/gallery/thumbs/placed-kuwait-1.jpg",
    "alt": "Two candidates holding passports, congratulated on their placement in Kuwait"
  },
  {
    "id": "gallery-placed-saudi-arabia-1",
    "title": "Placed in Saudi Arabia",
    "category": "Placements & Departures",
    "location": "Saudi Arabia",
    "image": "https://res.cloudinary.com/inu9dzib/image/upload/f_auto,q_auto:good,c_limit,w_2000/v1795762321/meero/gallery/placed-saudi-arabia-1.jpg",
    "thumbnail": "https://res.cloudinary.com/inu9dzib/image/upload/f_auto,q_auto:good,c_limit,w_900/v1795762322/meero/gallery/thumbs/placed-saudi-arabia-1.jpg",
    "alt": "Three candidates with documents, congratulated on their placement in Saudi Arabia"
  },
  {
    "id": "gallery-orientation-hall",
    "title": "Candidate Orientation Session",
    "category": "Recruitment Drives",
    "location": "",
    "image": "https://res.cloudinary.com/inu9dzib/image/upload/f_auto,q_auto:good,c_limit,w_2000/v1795762324/meero/gallery/orientation-hall.jpg",
    "thumbnail": "https://res.cloudinary.com/inu9dzib/image/upload/f_auto,q_auto:good,c_limit,w_900/v1795762325/meero/gallery/thumbs/orientation-hall.jpg",
    "alt": "Candidates seated in a hall during an orientation session"
  },
  {
    "id": "gallery-gcc-batch-saudi",
    "title": "Departing GCC Batch",
    "category": "Placements & Departures",
    "location": "Saudi Arabia",
    "image": "https://res.cloudinary.com/inu9dzib/image/upload/f_auto,q_auto:good,c_limit,w_2000/v1795762326/meero/gallery/gcc-batch-saudi.jpg",
    "thumbnail": "https://res.cloudinary.com/inu9dzib/image/upload/f_auto,q_auto:good,c_limit,w_900/v1795762328/meero/gallery/thumbs/gcc-batch-saudi.jpg",
    "alt": "Group of candidates in our departing GCC batch"
  },
  {
    "id": "gallery-gcc-batch-1",
    "title": "Proud of Our Departing GCC Batch",
    "category": "Placements & Departures",
    "location": "GCC",
    "image": "https://res.cloudinary.com/inu9dzib/image/upload/f_auto,q_auto:good,c_limit,w_2000/v1795762329/meero/gallery/gcc-batch-1.jpg",
    "thumbnail": "https://res.cloudinary.com/inu9dzib/image/upload/f_auto,q_auto:good,c_limit,w_900/v1795762330/meero/gallery/thumbs/gcc-batch-1.jpg",
    "alt": "Candidates posing together before departing for the Gulf"
  },
  {
    "id": "gallery-gcc-batch-2",
    "title": "GCC Batch Success Photo",
    "category": "Placements & Departures",
    "location": "GCC",
    "image": "https://res.cloudinary.com/inu9dzib/image/upload/f_auto,q_auto:good,c_limit,w_2000/v1795762331/meero/gallery/gcc-batch-2.jpg",
    "thumbnail": "https://res.cloudinary.com/inu9dzib/image/upload/f_auto,q_auto:good,c_limit,w_900/v1795762332/meero/gallery/thumbs/gcc-batch-2.jpg",
    "alt": "Seated and standing group of candidates from the GCC batch"
  },
  {
    "id": "gallery-placed-saudi-arabia-2",
    "title": "Placed in Saudi Arabia",
    "category": "Placements & Departures",
    "location": "Saudi Arabia",
    "image": "https://res.cloudinary.com/inu9dzib/image/upload/f_auto,q_auto:good,c_limit,w_2000/v1795762333/meero/gallery/placed-saudi-arabia-2.jpg",
    "thumbnail": "https://res.cloudinary.com/inu9dzib/image/upload/f_auto,q_auto:good,c_limit,w_900/v1795762334/meero/gallery/thumbs/placed-saudi-arabia-2.jpg",
    "alt": "Candidate holding his documents, congratulated on his placement in Saudi Arabia"
  },
  {
    "id": "gallery-placed-kuwait-team",
    "title": "Hospitality Team Placed in Kuwait",
    "category": "Placements & Departures",
    "location": "Kuwait",
    "image": "https://res.cloudinary.com/inu9dzib/image/upload/f_auto,q_auto:good,c_limit,w_2000/v1795762335/meero/gallery/placed-kuwait-team.jpg",
    "thumbnail": "https://res.cloudinary.com/inu9dzib/image/upload/f_auto,q_auto:good,c_limit,w_900/v1795762335/meero/gallery/thumbs/placed-kuwait-team.jpg",
    "alt": "Hospitality team members congratulated on their placement in Kuwait"
  },
  {
    "id": "gallery-gcc-batch-collage",
    "title": "GCC Batch - Success Stories",
    "category": "Placements & Departures",
    "location": "GCC",
    "image": "https://res.cloudinary.com/inu9dzib/image/upload/f_auto,q_auto:good,c_limit,w_2000/v1795762337/meero/gallery/gcc-batch-collage.jpg",
    "thumbnail": "https://res.cloudinary.com/inu9dzib/image/upload/f_auto,q_auto:good,c_limit,w_900/v1795762338/meero/gallery/thumbs/gcc-batch-collage.jpg",
    "alt": "Four candidates from the GCC batch, each congratulated"
  },
  {
    "id": "gallery-recruitment-drive-candidates",
    "title": "Candidates at a Recruitment Drive",
    "category": "Recruitment Drives",
    "location": "",
    "image": "https://res.cloudinary.com/inu9dzib/image/upload/f_auto,q_auto:good,c_limit,w_2000/v1795762339/meero/gallery/recruitment-drive-candidates.jpg",
    "thumbnail": "https://res.cloudinary.com/inu9dzib/image/upload/f_auto,q_auto:good,c_limit,w_900/v1795762340/meero/gallery/thumbs/recruitment-drive-candidates.jpg",
    "alt": "Candidates seated together holding documents at a recruitment drive"
  },
  {
    "id": "gallery-interview-panel-2",
    "title": "Employer Interview Panel",
    "category": "Interviews & Venue",
    "location": "",
    "image": "https://res.cloudinary.com/inu9dzib/image/upload/f_auto,q_auto:good,c_limit,w_2000/v1795762342/meero/gallery/interview-panel-2.jpg",
    "thumbnail": "https://res.cloudinary.com/inu9dzib/image/upload/f_auto,q_auto:good,c_limit,w_900/v1795762342/meero/gallery/thumbs/interview-panel-2.jpg",
    "alt": "Employer interview panel speaking with a candidate"
  },
  {
    "id": "gallery-interview-panel-1",
    "title": "Candidate Interview Session",
    "category": "Interviews & Venue",
    "location": "",
    "image": "https://res.cloudinary.com/inu9dzib/image/upload/f_auto,q_auto:good,c_limit,w_2000/v1795762344/meero/gallery/interview-panel-1.jpg",
    "thumbnail": "https://res.cloudinary.com/inu9dzib/image/upload/f_auto,q_auto:good,c_limit,w_900/v1795762345/meero/gallery/thumbs/interview-panel-1.jpg",
    "alt": "Candidate being interviewed by employer representatives across a table"
  },
  {
    "id": "gallery-employer-briefing",
    "title": "Employer Briefing Session",
    "category": "Interviews & Venue",
    "location": "",
    "image": "https://res.cloudinary.com/inu9dzib/image/upload/f_auto,q_auto:good,c_limit,w_2000/v1795762346/meero/gallery/employer-briefing.jpg",
    "thumbnail": "https://res.cloudinary.com/inu9dzib/image/upload/f_auto,q_auto:good,c_limit,w_900/v1795762347/meero/gallery/thumbs/employer-briefing.jpg",
    "alt": "Employer representative addressing candidates with a microphone"
  }
];
