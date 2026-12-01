# Crestview & Co. Realty Website

## Goal
Replace the starter screen with a complete, premium real-estate website matching the supplied company brief, with accurate business details and honest demonstration content.

## Build
- Create a distinctive editorial design system with midnight navy, warm ivory, restrained champagne-gold accents, refined serif display type, and clear sans-serif body text.
- Build the shared responsive navigation and footer, plus Home, About, Properties, Property Detail, Services, Projects, Project Detail, Insights, Contact, Privacy, and Terms pages. Give each content page its own title, description, Open Graph title/description, and social-card type.
- Make property search and category/type filters work for clearly labelled demonstration listings; omit invented prices, availability, and addresses. Make project category and status filters work using the exact three project facts supplied; label imagery as illustrative, not documentary.
- Add image galleries with a lightbox, useful non-fictional editorial previews, validated contact and viewing-request forms, and clear feedback about whether a message has actually been sent. Without a configured delivery service, provide an honest email-draft path rather than claiming delivery.
- Include keyboard-friendly mobile navigation, responsive layouts, alt text, and restrained motion. Keep navigation and actions connected to working pages/forms; retain provided contact details exactly and invent no company credentials, awards, or testimonials.

## Technical approach
Use the existing TanStack Start and Tailwind v4 setup. Share safe, static typed content data between the page routes; use dedicated file routes for public pages and details. Keep form actions on the client until a delivery service is configured, and document that delivery limitation in the interface. Add only the routes and reusable frontend modules the requested experience needs.

## Verification
Exercise navigation, project/property filters, detail pages, gallery/lightbox, contact and viewing form validation, and mobile menu in the running preview. Review build/runtime logs and check each page's metadata. Do not claim external delivery, persistent submissions, or verified real-world listings without a connected service and supplied data.
