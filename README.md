# Roma Hero Section

Create a full-screen premium hero section for a Paraguayan law and accounting firm called “ROMA – Estudio Jurídico-Contable”.

IMPORTANT:

The hero section must use the provided ROMA video as the full-screen background.

Use the video file as the main visual identity of the hero section.

The design must feel institutional, elegant, legal, corporate and premium.

BACKGROUND VIDEO:

Use a full-screen looping video background.

Video source: /assets/roma-hero-video.mp4

If using an external URL, replace the source with the uploaded video URL.

The video must:

- autoplay

- loop

- muted

- play inline

- cover the entire screen

- use object-cover

- remain behind all content

- not show controls

- not interrupt the user experience

Add a dark overlay above the video:

- Color: #0D1B2A

- Opacity: 55% to 70%

The overlay must improve text readability while keeping the video visible.

BACKGROUND STYLE:

The video should feel like a professional legal and accounting environment:

- documents

- desk

- financial/legal atmosphere

- professional hands or office movement

- calm institutional motion

- serious and trustworthy visual tone

MAIN COLORS:

- Deep navy blue: #0D1B2A

- White: #FFFFFF

- Gold accent: #C9A646

- Transparent black overlays

- No bright colors

- No flashy effects

NAVIGATION BAR:

Create a fixed transparent navigation bar over the video.

Left side:

Use the ROMA logo.

Logo path: /assets/roma-logo.png

Do not alter the logo.

Only resize proportionally.

Right side navigation links:

- Inicio

- Servicios

- Contacto

Add a CTA button:

“Consultar por WhatsApp”

Button link:

https://wa.me/595983826773

Navigation style:

- White text with 80% opacity

- Hover to full white

- Gold underline or subtle gold hover effect

- Premium minimalist spacing

- Font size: text-sm or text-base

- Mobile: show hamburger menu under 1024px

HERO CONTENT LAYOUT:

Use a centered premium layout with strong typography.

Small uppercase text above the heading:

“ESTUDIO JURÍDICO-CONTABLE EN PARAGUAY”

Style:

- uppercase

- small size

- letter spacing wide

- color: subtle gold

- opacity 90%

Main heading:

“Asesoría jurídica y contable en Paraguay”

Heading style:

- elegant serif font

- white color

- large size

- strong hierarchy

- responsive:

  mobile: text-4xl or text-5xl

  desktop: text-7xl or text-8xl

- line height tight

- letter spacing slightly negative

Subtitle:

“Te acompañamos con seguridad, claridad y cumplimiento en cada paso.”

Subtitle style:

- white with 80% opacity

- max width 650px

- centered

- clean sans-serif font

- readable over video

CTA BUTTONS:

Primary button:

“Consultar por WhatsApp”

- Background: gold #C9A646

- Text: dark navy #0D1B2A

- Rounded full

- Strong hover effect

- Opens WhatsApp link

Secondary button:

“Ver servicios”

- Transparent background

- White border

- White text

- Hover: subtle gold border and text

- Smooth scroll to servicios section

SERVICE PREVIEW CARDS:

Below the main hero text, create 3 premium translucent cards:

1. Servicios Contables

Description:

“Organización financiera, cumplimiento tributario y control contable para empresas y emprendedores.”

2. Servicios Jurídicos

Description:

“Asesoramiento legal preventivo, estratégico y personalizado para proteger tus intereses.”

3. Documentación Personal

Description:

“Asistencia clara y profesional en trámites personales para residentes y extranjeros.”

Cards style:

- Glassmorphism effect

- Dark transparent background

- Soft blur

- Thin gold border

- White text

- Subtle hover animation

- Rounded corners

- Elegant spacing

- Must remain readable over the video

FLOATING WHATSAPP BUTTON:

Add a floating WhatsApp button at bottom-right.

Link:

https://wa.me/595983826773

Style:

- Circular button

- Professional green WhatsApp color or dark/gold premium version

- Subtle shadow

- Smooth hover scale

- Always visible

TECHNICAL STACK:

Use React + TypeScript + Vite.

Use Tailwind CSS.

Use Framer Motion for subtle animations.

Use Lucide React for icons if needed.

ANIMATIONS:

Use smooth and elegant animations only.

No excessive movement.

Animations should include:

- fade-in hero text

- slight upward movement on load

- soft hover transitions on buttons and cards

- optional subtle shine effect on gold words

TEXT EFFECT:

Highlight important words in gold:

“jurídica”

“contable”

“Paraguay”

Optional:

Use a subtle animated gold gradient effect only on selected words, not the entire heading.

The animation must be elegant and slow.

RESPONSIVE DESIGN:

Mobile-first.

The hero must work perfectly on:

- mobile

- tablet

- desktop

On mobile:

- Stack content vertically

- Reduce heading size

- Hide large service cards or make them scrollable

- Keep CTA buttons visible

- Ensure video still covers full screen

CSS DETAILS:

- Section height: min-h-screen

- Video: absolute inset-0 w-full h-full object-cover

- Overlay: absolute inset-0 bg-[#0D1B2A]/60

- Content: relative z-10

- Container: max-w-7xl mx-auto px-6

- Use clean spacing and premium typography

ACCESSIBILITY:

- Text must remain readable at all times.

- Buttons must have clear labels.

- Video must be muted and decorative.

- Do not use autoplay audio.

FINAL RESULT:

The hero section must look like a premium institutional website for a serious law and accounting firm in Paraguay.

It must transmit:

- Confianza

- Seguridad jurídica

- Organización contable

- Autoridad profesional

- Elegancia institucional

Do not create a generic landing page.

Create a premium hero section suitable for ROMA – Estudio Jurídico-Contable.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://roma-estudiojuridico-contable.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/8e9b9155-0d47-4ad0-ba8a-6e7144cf3817).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
