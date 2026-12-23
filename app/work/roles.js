export const roles = [
  {
    company: "Good Growth",
    role: "Software Developer",
    dates: "2026 - Present",
    clients: ["Tractor Supply Company", "AO"],
    projects: [
      {
        title: "Scout AI Rec Zone",
        client: "Tractor Supply Company",
        description:
          "Built an interface that uses Tractor Supply's AI to surface product recommendations across the site, including the homepage, PLPs and CLPs. Shoppers talk to the AI directly through generated prompts, which it uses to find alternative products for them.",
        videos: {
          mobile: "/videos/gg213_vid2.mp4",
          desktop: "/videos/gg213_vid1.mp4",
        },
      },
      {
        title: "Checkout Login Optimisation",
        client: "Tractor Supply Company",
        description:
          "Redesigned the checkout login experience for Tractor Supply Company, bringing sign-in directly into the checkout flow. Users can clearly choose to continue as a guest or sign in to sync their cart, making the available options more visible and accessible.",
        results: [
          { value: "+66%", label: "Sign-in rate, shipped to production" },
        ],
        videos: {
          mobile: "/videos/gg189_vid2.mp4",
          desktop: "/videos/gg189_vid1.mp4",
        },
      },
      {
        title: "Product Listing Page Redesign",
        client: "Tractor Supply Company",
        description:
          "Redesigned the product listing page experience by introducing a hero banner and additional product banners, improving content visibility and creating a more engaging shopping experience.",
        videos: { mobile: "/videos/gg204_vid2.mp4" },
      },
    ],
  },
  {
    company: "Source Mogul",
    role: "Software Developer",
    dates: "2023 - 2025",
    previousRole: { role: "Junior Developer", dates: "2022 - 2023" },
    description:
      "Developed and maintained backend systems, REST APIs and web crawlers using JavaScript, TypeScript, Node.js, Express, MongoDB and Python. Managed production crawler jobs through PM2, debugged issues, reviewed code and coordinated outsourced developers. Led the migration from Apify to Scrapy, saving approximately $3,000 per month, while optimising proxy usage to reduce costs by a further $1,000 per month.",
    results: [
      { value: "$3k/mo", label: "Saved migrating from Apify to Scrapy" },
      { value: "$1k/mo", label: "Cut from proxy costs" },
    ],
  },
  {
    company: "CodeClan",
    role: "Junior Frontend Developer",
    dates: "2021 - 2022",
    description:
      "Built responsive web interfaces using HTML, CSS, JavaScript and React. Developed reusable components, implemented forms and client-side validation.",
  },
];
