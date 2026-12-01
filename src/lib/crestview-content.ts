import aureliaImage from "@/assets/aurelia-residences.jpg";
import meadowbrookImage from "@/assets/meadowbrook-eco-villas.jpg";
import vanguardImage from "@/assets/vanguard-tech-hub.jpg";

export const siteContact = {
  address: "Suite 402, The Meridian Tower, 14 Broadview Avenue",
  phone: "+1 (555) 234-8910",
  phoneLink: "tel:+15552348910",
  generalEmail: "hello@crestviewrealty.example",
  advisoryEmail: "advisory@crestviewrealty.example",
  hours: [
    "Monday – Friday: 8:30 AM – 6:00 PM",
    "Saturday: By Appointment, 10:00 AM – 3:00 PM",
    "Sunday: Closed / Not specified.",
  ],
} as const;

export const primaryNavigation = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/properties", label: "Properties" },
  { to: "/services", label: "Services" },
  { to: "/projects", label: "Projects" },
  { to: "/insights", label: "Insights" },
  { to: "/contact", label: "Contact" },
] as const;

export const projects = [
  {
    slug: "the-aurelia-residences",
    title: "The Aurelia Residences",
    status: "Completed",
    category: "Residential",
    location: "Waterfront District",
    specifications: ["42 luxury smart-apartments", "6 sky penthouses"],
    highlights: [
      "Solar-integrated facades",
      "Private marina access",
      "Elevated infinity wellness deck",
    ],
    overview:
      "A waterfront residential development comprising 42 luxury smart-apartments and 6 sky penthouses, with solar-integrated facades, private marina access and an elevated infinity wellness deck.",
    image: aureliaImage,
    imageAlt:
      "Illustrative waterfront apartment-residence image; not a documentary photograph of The Aurelia Residences.",
  },
  {
    slug: "vanguard-tech-trade-hub",
    title: "Vanguard Tech & Trade Hub",
    status: "In Progress",
    category: "Commercial",
    location: "Central Business Corridor",
    specifications: ["180,000 sq. ft.", "Grade-A mixed-use commercial tower"],
    highlights: [
      "LEED-certified workspace",
      "Designed for high-growth enterprises",
      "Modular conference suites",
      "Ground-floor artisanal retail",
    ],
    overview:
      "An in-progress 180,000 sq. ft. Grade-A mixed-use commercial tower designed for high-growth enterprises, with modular conference suites and ground-floor artisanal retail.",
    image: vanguardImage,
    imageAlt:
      "Illustrative commercial-tower image; not a documentary photograph of Vanguard Tech & Trade Hub.",
  },
  {
    slug: "meadowbrook-eco-villas",
    title: "Meadowbrook Eco-Villas",
    status: "Upcoming",
    category: "Master-Planned Community",
    location: "North Ridge Hills",
    specifications: ["65 detached family homes", "4- and 5-bedroom options"],
    highlights: [
      "Gated, low-density green community",
      "Rainwater harvesting",
      "Landscaped jogging trails",
      "Central community clubhouse",
    ],
    overview:
      "An upcoming low-density community of 65 detached family homes, with 4- and 5-bedroom options, rainwater harvesting, landscaped jogging trails and a central community clubhouse.",
    image: meadowbrookImage,
    imageAlt:
      "Illustrative eco-villa community image; not a documentary photograph of Meadowbrook Eco-Villas.",
  },
] as const;

export type Project = (typeof projects)[number];
export type ProjectStatus = Project["status"];

export const projectCategoryFilters = [
  "All Projects",
  "Residential",
  "Commercial",
  "Master-Planned Communities",
] as const;

export const projectStatusFilters = ["All Statuses", "Completed", "In Progress", "Upcoming"] as const;

export const propertyListings = [
  {
    slug: "waterfront-residence",
    title: "Waterfront residence",
    type: "Apartment",
    development: projects[0],
    categories: ["Residential", "Luxury", "Investment"],
    image: aureliaImage,
    summary: "A visual reference based on the supplied Aurelia development brief.",
  },
  {
    slug: "commercial-workspace",
    title: "Commercial workspace",
    type: "Office",
    development: projects[1],
    categories: ["Commercial", "Investment"],
    image: vanguardImage,
    summary: "A visual reference based on the supplied Vanguard development brief.",
  },
  {
    slug: "hillside-family-home",
    title: "Hillside family home",
    type: "Villa",
    development: projects[2],
    categories: ["Residential", "Luxury"],
    image: meadowbrookImage,
    summary: "A visual reference based on the supplied Meadowbrook development brief.",
  },
] as const;

export type PropertyReference = (typeof propertyListings)[number];
export const propertyCategoryFilters = ["All Properties", "Residential", "Commercial", "Luxury", "Investment"] as const;
export const propertyTypes = ["All property types", "Apartment", "Office", "Villa"] as const;
export const developmentStatuses = ["All development statuses", "Completed", "In Progress", "Upcoming"] as const;

export const services = [
  {
    slug: "residential-sales-acquisitions",
    name: "Residential Sales & Acquisitions",
    summary:
      "End-to-end representation for buyers and sellers of luxury homes, contemporary townhouses, and waterfront estates, supported by localized market analytics and bespoke marketing strategies.",
    approach:
      "We begin with your priorities, then bring together localized insight, considered presentation and clear communication at each decision point.",
    image: aureliaImage,
    imageAlt: "Illustrative image of contemporary waterfront residences.",
  },
  {
    slug: "commercial-real-estate-leasing",
    name: "Commercial Real Estate & Leasing",
    summary:
      "Strategic site selection, tenant representation, and investment sales for retail spaces, Grade-A office complexes, and mixed-use commercial hubs.",
    approach:
      "We help clients assess use, location, flexibility and fit, and guide each conversation with a transparent advisory process.",
    image: vanguardImage,
    imageAlt: "Illustrative image of a contemporary mixed-use commercial tower.",
  },
  {
    slug: "property-development-advisory",
    name: "Property Development & Advisory",
    summary:
      "Concept-to-completion project management, feasibility studies, and sustainable architectural planning for residential estates and commercial landmarks.",
    approach:
      "Early-stage questions, feasibility and planning are brought into one considered process from concept through delivery.",
    image: meadowbrookImage,
    imageAlt: "Illustrative image of landscape-led family villas.",
  },
  {
    slug: "asset-property-management",
    name: "Asset & Property Management",
    summary:
      "Full-service portfolio oversight, including tenant screening, preventive maintenance, lease administration, and financial reporting to maximize long-term asset value.",
    approach:
      "We organize day-to-day stewardship around responsive communication, proactive care and clear financial reporting.",
    image: aureliaImage,
    imageAlt: "Illustrative image of a considered residential building exterior.",
  },
] as const;

export const advantages = [
  {
    title: "Transparent Transactions",
    text: "Clear expectations and open communication at every decision point.",
  },
  {
    title: "Personalized Advisory",
    text: "Guidance shaped around each client’s goals, needs and priorities.",
  },
  {
    title: "Strategic Market Insights",
    text: "Thoughtful, localized analysis to support well-informed decisions.",
  },
  {
    title: "Architectural Excellence",
    text: "A lasting point of view on thoughtful design and the spaces people inhabit.",
  },
  {
    title: "Sustainable Development",
    text: "Consideration for resources, landscape and the long-term life of a place.",
  },
  {
    title: "Long-Term Investment Value",
    text: "A focus on enduring value rather than a short-term transaction alone.",
  },
] as const;

export const vision =
  "To redefine modern urban and suburban living by creating sustainable, architecturally timeless communities where individuals, families, and businesses thrive for generations.";

export const mission =
  "To deliver transparent, data-driven real estate solutions through personalized advisory, ethical development, and innovative property management—turning complex real estate journeys into effortless, rewarding experiences.";

export const editorialArticles = [
  {
    slug: "a-clearer-first-viewing",
    category: "Property Buying Guides",
    title: "A clearer first conversation before a private viewing",
    excerpt:
      "A considered viewing starts with the questions that matter to you—not a checklist written for someone else.",
    image: aureliaImage,
    imageAlt: "Illustrative waterfront residence, offered as an architectural reference.",
    sections: [
      {
        heading: "Begin with the way you live",
        body: "List the rhythms a new space needs to support: the people who will use it, how rooms connect, and which everyday moments should feel easier. Separating essentials from preferences makes a viewing more useful.",
      },
      {
        heading: "Ask what has not been confirmed",
        body: "Before drawing conclusions, ask which details are verified, which are still being checked and what documentation can be shared. A careful adviser should make those distinctions easy to understand.",
      },
      {
        heading: "Leave room to compare",
        body: "After a visit, note what you noticed while it is fresh. Compare the experience with your priorities, then follow up on unanswered questions before deciding whether to take another step.",
      },
    ],
  },
  {
    slug: "an-investment-framework",
    category: "Real Estate Investment",
    title: "A considered framework for property investment",
    excerpt:
      "A clear investment brief can make complexity easier to assess without leaning on unsupported promises.",
    image: vanguardImage,
    imageAlt: "Illustrative commercial architecture, offered as an architectural reference.",
    sections: [
      {
        heading: "Write down the objective",
        body: "Decide what the investment is intended to do, when you may need access to capital, and how much uncertainty is acceptable. The answers shape the questions that follow.",
      },
      {
        heading: "Understand the whole cost",
        body: "Consider acquisition, financing, operations, maintenance and any professional advice alongside the headline figure. Ask for the assumptions behind every projection and separate confirmed information from estimates.",
      },
      {
        heading: "Consider the downside",
        body: "Explore changes that could affect the plan, how the asset would be managed and what options might remain if circumstances change. Independent professional advice can help assess legal and financial implications.",
      },
    ],
  },
  {
    slug: "designing-for-lasting-places",
    category: "Sustainable Development",
    title: "Design questions for places built to last",
    excerpt:
      "The most enduring design conversations look beyond an image to how a place will work, adapt and belong.",
    image: meadowbrookImage,
    imageAlt: "Illustrative green residential landscape, offered as an architectural reference.",
    sections: [
      {
        heading: "Start with climate and context",
        body: "Orientation, daylight, shade and local conditions influence how a site can be used. Understanding a specific site is more helpful than relying on broad claims about sustainability.",
      },
      {
        heading: "Think about resources over time",
        body: "Ask how water is used, how landscape is maintained and what materials are intended to do over the life of a building. Practical documentation matters more than a label alone.",
      },
      {
        heading: "Make shared space useful",
        body: "Paths, meeting places and planted areas can support daily life when they are considered alongside privacy, access and care. A successful community is shaped by how those elements work together.",
      },
    ],
  },
] as const;

export const articleCategories = [
  "All Topics",
  "Real Estate Investment",
  "Property Buying Guides",
  "Property Management",
  "Architecture and Design",
  "Sustainable Development",
  "Market Insights",
] as const;