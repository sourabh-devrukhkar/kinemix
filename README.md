# KINEMIX

KINEMIX is an open mechatronics learning and innovation ecosystem.

## Stack
- Next.js 14
- React 18
- TypeScript
- Static export for Cloudflare Pages

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Build
```bash
npm run build
```
The static site is generated in `out/`.

## Domain explorer
The home page domain cards link to static domain pages at `/domains/<slug>`.
Domain content is maintained in `lib/domains.ts`.

Current domain pages:
- Mechanical systems
- Electronics
- Embedded systems
- Robotics
- Control & automation
- Programming & AI
- Sensors & instrumentation
- Simulation & digital twins
- Manufacturing & prototyping

## Deployment
Cloudflare Pages settings:
- Framework preset: Next.js (Static HTML Export)
- Build command: `npx next build`
- Build output directory: `out`
- Root directory: repository root

The domain pages currently contain topic maps, learning-level outlines and project prompts. Full lessons, authentication, community features, simulations and Gemini-powered KIN mentor are future development milestones.
