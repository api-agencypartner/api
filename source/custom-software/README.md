# Custom Software Development landing page (Agency Partner Interactive)

Next.js 15 (App Router) + GSAP ScrollTrigger + Lenis. All copy and content lives in `lib/data.ts`.

    npm install
    npm run dev      # http://localhost:3000
    npm run build    # static export in ./out (paths made relative for sub-folder hosting)

Sections: components/Hero, Solutions (+ Illustrations), About, Projects, Reviews, Industries (+ TechStack), Awards, Process (+ Quality), Contact (+ FAQ, Footer), SidePanel (+ Calendar, ProjectForm).
Any element with `data-cta` opens the two-step booking side panel; `data-service` pre-fills the service.
Forms are front-end only: wire `SidePanel.submit` and `Contact.submit` to your CRM / Calendly / HubSpot endpoint.
