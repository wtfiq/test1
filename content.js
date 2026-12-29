// EDIT THIS FILE to make the site yours. Everything here is placeholder text.
// To use your own pictures, put them in the images folder and set, for example,
//   image: "images/my-photo.jpg"      (leave image out to get generated artwork)
window.SITE = {
  name: "Your Name",
  email: "hello@example.com",
  portrait: "", // e.g. "images/me.jpg" - a photo on a dark background works best
  socials: [
    { label: "GitHub", icon: "github", url: "https://github.com/" },
    { label: "LinkedIn", icon: "linkedin", url: "https://www.linkedin.com/" },
    { label: "Instagram", icon: "instagram", url: "https://www.instagram.com/" },
  ],
  projects: [
    ["Project One", "", "Design, Engineering", "Technology"],
    ["Project Two", "Studio A", "Design, Brand", "Finance, Startup"],
    ["Project Three", "Studio A", "Design, Engineering", "E-commerce, Home"],
    ["Project Four", "Studio B", "Brand", "E-commerce, Jewelry"],
    ["Project Five", "Studio B", "Design", "Fashion"],
    ["Project Six", "Studio A", "Design, Engineering", "Food, Luxury"],
    ["Project Seven", "", "Partner", "Branding, Digital"],
    ["Project Eight", "Studio B", "Design", "Merchandise"],
    ["Project Nine", "Studio A", "Engineering", "Healthcare"],
    ["Project Ten", "", "Software", "Photography"],
  ].map(([name, studio, role, industry]) => ({
    name, studio, role, industry,
    site: "", // link to the live project
    text: [
      "Placeholder: say who this project was for and what problem it solved.",
      "Placeholder: explain what you did, how you approached it and what changed as a result.",
    ],
    image: "",
    gallery: ["", "", ""], // image paths; an empty one shows generated artwork
  })),
  explorations: Array.from({ length: 20 }, (_, i) => ({ name: "Exploration " + (i + 1), image: "" })),
  information: [
    { title: "Bio", items: [
      "Placeholder: introduce yourself in a few sentences. What do you do, and what do you care about?",
      "Placeholder: tell the story of how you got here, including where you studied, worked or learned your craft.",
      "Placeholder: describe the kind of work you take on and who you have done it for.",
      "Placeholder: finish with what you are doing today.",
    ] },
    { title: "Manifesto", numbered: true, items: [
      "Placeholder: a belief that guides your work.",
      "Placeholder: something you will not compromise on.",
      "Placeholder: what good work means to you.",
      "Placeholder: what you want people to feel.",
    ] },
    { title: "Awards", compact: true, items: [
      { text: "Award or mention one", url: "" },
      { text: "Award or mention two", url: "" },
      { text: "Award or mention three", url: "" },
    ] },
    { title: "Thoughts", items: [
      "Date: Placeholder for a short note or idea you want to share.",
      "Date: Placeholder for another note. Add as many of these as you like.",
      "Date: Placeholder for a third note, perhaps something you learned recently.",
    ] },
  ],
};
