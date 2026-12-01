import { describe, expect, it } from "vitest";
import { projects, siteContact } from "@/lib/crestview-content";

describe("Crestview supplied business facts", () => {
  it("keeps The Aurelia Residences details exact", () => {
    const project = projects.find((entry) => entry.slug === "the-aurelia-residences");
    expect(project).toMatchObject({
      title: "The Aurelia Residences",
      status: "Completed",
      category: "Residential",
      location: "Waterfront District",
      specifications: ["42 luxury smart-apartments", "6 sky penthouses"],
      highlights: ["Solar-integrated facades", "Private marina access", "Elevated infinity wellness deck"],
    });
  });

  it("keeps Vanguard Tech & Trade Hub details exact", () => {
    const project = projects.find((entry) => entry.slug === "vanguard-tech-trade-hub");
    expect(project).toMatchObject({
      title: "Vanguard Tech & Trade Hub",
      status: "In Progress",
      category: "Commercial",
      location: "Central Business Corridor",
      specifications: ["180,000 sq. ft.", "Grade-A mixed-use commercial tower"],
      highlights: ["LEED-certified workspace", "Designed for high-growth enterprises", "Modular conference suites", "Ground-floor artisanal retail"],
    });
  });

  it("keeps Meadowbrook Eco-Villas details exact", () => {
    const project = projects.find((entry) => entry.slug === "meadowbrook-eco-villas");
    expect(project).toMatchObject({
      title: "Meadowbrook Eco-Villas",
      status: "Upcoming",
      category: "Master-Planned Community",
      location: "North Ridge Hills",
      specifications: ["65 detached family homes", "4- and 5-bedroom options"],
      highlights: ["Gated, low-density green community", "Rainwater harvesting", "Landscaped jogging trails", "Central community clubhouse"],
    });
  });

  it("keeps the supplied office contact facts exact", () => {
    expect(siteContact).toMatchObject({
      address: "Suite 402, The Meridian Tower, 14 Broadview Avenue",
      phone: "+1 (555) 234-8910",
      generalEmail: "hello@crestviewrealty.example",
      advisoryEmail: "advisory@crestviewrealty.example",
      hours: [
        "Monday – Friday: 8:30 AM – 6:00 PM",
        "Saturday: By Appointment, 10:00 AM – 3:00 PM",
        "Sunday: Closed / Not specified.",
      ],
    });
  });
});