# Thryve

Run npm ci and npm run dev with Node 22.12+ or Node 24. Use npm run build to produce dist for static hosting at a domain root. The page uses local assets. No API keys or remote editor are required.

Edit copy and service data in src/main.jsx. The booking dialog loads the Thryve HQ 30-minute Calendly event on demand. Update the calendly constant in src/legal.js to change both the iframe and the direct link. Calendly manages availability, booking details and confirmations.

The main scroll timeline is in src/motion.js. The campaign preview, steps, visual effects and What we do section live inside the same sticky stage. Edit their content in src/Campaign.jsx and the scroll timing in src/sequence.js. The handoff time is derived from the final card landing. Keep section anchors in src/campaign.css aligned with the timeline if durations change. Each animated step spans 100svh on desktop and 58svh on mobile. The stage fills the visible viewport. Reduced motion uses discrete steps.

Open /#handoff for the card transition, /#process for the numbered steps, /#creative for the full-screen grid or /#what-we-do for the services summary. The campaign storyboard is an illustration. Swatches, effects, the amount slider, and service links work locally. The WebGL effects in src/grid.js have a simpler CSS fallback.

The Three.js phone in src/device.js loads on approach. An image appears if WebGL is unavailable. The phone screen uses local artwork and text.

## Brand and editorial assets

The SVGs in public are vector redrawings of the supplied THRYVE logo previews. Use thryve-light.svg on black, thryve.svg on light backgrounds and mark.svg for the mobile header and favicon.

The nine numbered WebP posters and the social preview use licensed photography. See PHOTOGRAPHY.md for sources and credits. These illustrative campaigns do not imply client relationships. The phone model is created in src/device.js. Inter Tight is distributed with OFL.txt.

## Campaign through delivery

The What we do scene expands into a scripted project brief. The conversation is an illustration, and Start a project opens Calendly. The phone, campaign timeline and format controls demonstrate the creative in different placements. The resolution and frame controls change the canvas preview. There is no file encoder, or external AI connection.

- /#campaign opens the brief and storyboard.
- /#devices opens the mobile preview. Continue scrolling to open the collection drawer.
- /#formats opens the crop preview. Scroll for automatic changes or select a ratio manually.
- /#approach compares a single drop with ongoing services. Every Book a call button opens the same Calendly event.

Edit the script, format labels and comparison content in src/Scenes.jsx. The scroll cues are in src/continuation.js. The poster cylinder, zoom transition and phone display are in src/ribbon.js, src/lens.js and src/device.js. Reduced motion uses discrete scenes and disables idle rotation.

## Closing sections

Open /#start for the closing campaign posters and /#footer for the navigation and wordmark. Update the headings and link groups in Closing and Footer in src/main.jsx. Start a project, Let’s talk and Get in touch open the booking dialog.

src/ending.js positions the posters from scroll position and time. The shader renders the color trails. A CSS fallback uses the same poster positions if WebGL is unavailable. Reduced motion keeps the posters still. Edit src/closing.css to adjust the layout, including the transition from the service cards.

## Mouse interaction

The mouse creates a short, speed-sensitive color trail across the full viewport, including the header, campaign scenes, service cards, footer and booking dialog bar. The embedded scheduler handles its own pointer events. A small backdrop filter bends the page under the pointer in supporting browsers. The split-color trail is independent of SVG backdrop filter support. The overlay ignores clicks, leaves keyboard focus alone and disappears after 720 ms. Single-finger movement uses passive listeners to keep scrolling native. Reduced motion disables the trail.

Edit the path sampling, radius and decay in src/wake.js. The overlay is drawn from the main ticker in src/motion.js using src/pageWake.js, the SVG filter in index.html and the .page-wake styles in src/styles.css. The opening and closing posters also respond through the shared WebGL mesh in src/posters.js, with translation and tilt as a fallback.

## Policies and consent

The footer links to /privacy/, /cookies/, /terms/, /cancellations/ and /accessibility/. Edit policy text, the update date and the contact details in src/Policy.jsx. src/legal.js supplies the labels and paths shared by the app and Vite. The build writes an index.html for each page so the links work on static hosting.

The bottom-left banner controls the optional Calendly embed. The site remembers both decisions in local storage for 180 days. If storage is unavailable the decision stays in memory. Declining or closing the banner leaves direct booking available. Reopen Cookie settings in any footer to change the choice. The booking popup also lets a visitor explicitly allow Calendly. Calendly manages its own cookies. Review and update the disclosures and consent controls before adding any new tracking or embedded services. Bump the preference key in src/consent.jsx if the purpose changes.


## Search and sharing

The Vite build renders the homepage, four service pages, five policy pages and a noindex 404.html. Edit service copy in src/services.js and the canonical origin in vite.config.js. The current target is https://thhryve.com/. Serve the build from the root and configure the host to return 404.html with HTTP status 404 for missing paths. Keep any source archive private.

After connecting the domain, redirect alternate hosts to the primary HTTPS origin. Check the public pages, /thryve-fashion.jpg, /robots.txt and /sitemap.xml without signing in. Submit the sitemap to Google Search Console and Bing Webmaster Tools after verifying ownership. Review indexing and structured data using the public URLs.
