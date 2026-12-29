// EDIT THIS FILE to change what the site says.
// Anything marked "Sample" is an example, not real work. Replace it with your own.
// To use your own pictures, put them in the images folder and set, for example,
//   image: "images/my-photo.jpg"      (leave image out to get generated artwork)
window.SITE = {
  name: "Afiq",
  title: "Senior Network and Security Engineer",
  tagline: "Dedicated Network Engineer!",
  email: "afiqazmi.work11@gmail.com",
  portrait: "", // e.g. "images/me.jpg" - a photo on a dark background works best
  socials: [
    { label: "GitHub", icon: "github", url: "https://github.com/wtfiq" },
    { label: "LinkedIn", icon: "linkedin", url: "https://www.linkedin.com/in/muhammad-afiq-azmi-547a05193" },
  ],
  projects: [
    ["Office Network Refresh", "Network Design", "Corporate",
      "Replacing ageing switches and wireless across a multi-floor office without interrupting the working day.",
      "This page would cover the starting point, the new design, how the move was staged and what improved."],
    ["Firewall Migration", "Network Security", "Finance",
      "Moving from an old firewall to a new platform, and cleaning up years of unused rules on the way.",
      "This page would cover the rule review, the test plan, the cutover and the rollback plan."],
    ["Branch SD-WAN Rollout", "Network Engineering", "Retail",
      "Connecting branch sites over SD-WAN so that each one has more than one path to the applications it needs.",
      "This page would cover the pilot site, the standard template and how the remaining branches followed."],
    ["Network Segmentation", "Security Architecture", "Healthcare",
      "Splitting a flat network into zones so that a problem in one area can't spread freely to the others.",
      "This page would cover how systems were grouped, which traffic was allowed and how it was tested."],
    ["Secure Remote Access", "Network Security", "Services",
      "Giving staff safe access from anywhere with multi-factor sign-in and access limited to what each role needs.",
      "This page would cover the access policy, the rollout to users and the support plan."],
    ["Monitoring and Alerts", "Operations, Automation", "Technology",
      "Bringing device health, logs and alerts into one place so that issues are seen before users report them.",
      "This page would cover what is monitored, how alerts were tuned and what was automated."],
  ].map(([name, role, industry, what, how]) => ({
    name, client: "Sample", role, industry,
    site: "", // link to more details, if there is one
    text: ["Sample project, shown as an example.", what, how],
    image: "",
    gallery: ["", "", ""], // image paths; an empty one shows generated artwork
  })),
  explorations: [
    "Spine and Leaf", "Zero Trust", "BGP", "OSPF", "VXLAN", "Segmentation", "SD-WAN", "Next-Gen Firewall", "IPsec VPN", "Load Balancing",
    "Wireless", "Network Access Control", "Intrusion Prevention", "DNS Security", "IPv6", "Quality of Service", "High Availability", "Network Automation", "Packet Analysis", "Observability",
  ].map(name => ({ name, image: "" })),
  information: [
    { title: "Bio", items: [
      "I'm Afiq, a Senior Network and Security Engineer.",
      "Dedicated Network Engineer!",
      "To talk about a role or a project, email me or find me on LinkedIn.",
    ] },
    { title: "Principles", numbered: true, items: [
      "Sample: Keep it simple. A network that is easy to understand is easier to secure and to fix.",
      "Sample: Security belongs in the design, not on top of it.",
      "Sample: Plan the way back before making the change.",
      "Sample: If it isn't documented, it isn't finished.",
    ] },
    { title: "Skills", compact: true, items: [
      "Sample: Routing and switching", "Sample: Firewalls and VPN", "Sample: Network segmentation", "Sample: Wireless",
      "Sample: Monitoring and troubleshooting", "Sample: Automation",
    ] },
    { title: "Notes", items: [
      "Sample: A short note about something you learned at work.",
      "Sample: Another note, such as a tool you like or a problem you solved.",
    ] },
  ],
};
