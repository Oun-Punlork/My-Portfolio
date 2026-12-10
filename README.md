# Oun Punlork Portfolio (React + Vite)

Clean white portfolio with a robot transformation effect on the profile photo.

## Run it
```bash
npm install
npm run dev        # open the local address shown (usually http://localhost:5173)
npm run build      # production build in dist/
npm run preview    # test the production build
```
Needs Node.js 18 or newer.

## Structure
- `src/App.jsx`  page sections, loader, typing text, tabs, project pages, music card, comments, scroll pop-ups
- `src/RobotPortrait.jsx`  the robot face effect: scan line, landmark mesh, eye rings, code lines and circuits, with a Robot mode button
- `src/Hero3D.jsx`  the Three.js hero: an original robot built from shapes, hanging from a web thread, swinging and looking toward your mouse
- `src/icons.js`  inline tech-stack logos
- `src/data.js`  your projects (edit the `PJ` list) and the photo path
- `src/index.css`  all styles and animations (robot effect styles are at the bottom)
- `public/photo.jpg`  your photo (replace with another image of the same name)

## Tune the robot face effect
- Landmark points `P` and lines `E`, eye positions `EYES`, corner brackets `BRACKETS` and circuit paths `CIRCUITS` are at the top of `src/RobotPortrait.jsx`. They are in the box's 638 x 625 space, so if you change the photo, move the points to match the new face.
- Speed, colors and glow: the `.face` rules at the bottom of `src/index.css` (the cyan is `#22d3ee`).
- The "Robot mode" button on the photo turns the effect on and off.

## Tune the 3D hero
- Thread and pivot: `PIVOT_Y` and `ROPE` at the top of `src/Hero3D.jsx`.
- Swing feel: the spring numbers in the `vel +=` line (stiffness 6, damping 0.9) and the `0.35` pull toward the mouse.
- Pose: the arm and leg rotations in the `frame` function.
- Colors: the `white`, `dark` and `glow` materials in `buildRobot`.

## Publish
Run `npm run build`, then upload the `dist/` folder to Netlify, Vercel or GitHub Pages.
