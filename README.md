# Oilfield Digital Twin — Prototype

The first prototype of a web app that shows an oilfield in 3D: one page, one interactive 3D scene and one vertical well (Well-001, TD 2000 m).

> 📘 **Инструкция на русском: установка, первый запуск, работа на нескольких машинах → [SETUP.md](SETUP.md)**

## Requirements

- Node.js 20.19+ or 22.12+ (required by Vite 7)
- npm

## Running

```bash
npm install
npm run dev        # dev server at http://localhost:5173
```

Other commands:

```bash
npm run build      # type check (tsc) + production build into dist/
npm run preview    # serve the built dist/ locally
npm run typecheck  # type check only
```

## Features

- **Header**: app name, field name (Test Field), Surface / Subsurface switch.
  - *Surface*: opaque ground; the wellbore is hidden below ground.
  - *Subsurface*: see-through ground, depth grid on the north and west walls, depth labels every 500 m.
- **Sidebar**: object tree (Wells → Well-001) with selection.
- **3D scene**: ground plane at Z = 0, coordinate grid, well (wellhead, wellbore, bottom hole).
- **Navigation**: rotate (LMB), pan (RMB), zoom (wheel); Top / Front / Side / Reset Camera buttons with smooth animated moves.
  Zoom distance is limited, the orbit target cannot leave the field area, and the camera cannot flip.
- **Selection**: click the well in the scene or in the list. It is highlighted (colour, glow, ring at the wellhead, TD label) and its properties appear in the right panel. Click empty space to clear the selection.

## Coordinates and scale

- Field coordinates (data, UI): X = east, Y = north, Z = elevation (up positive, ground = 0), metres.
- Three.js scene: Y is up. `src/utils/coordinates.ts` does the conversion.
- Scale (`src/config/scene.ts`): horizontal 1 unit = 100 m, vertical 1 unit = 200 m. This is a display scale chosen so the subsurface fits the view.

## Project structure

```text
src/
├── components/
│   ├── layout/        Header, Sidebar            — page frame
│   ├── scene/         Scene, Ground, Grid,       — 3D canvas and environment
│   │                  CameraController
│   ├── objects/       Well                       — 3D field objects
│   ├── panels/        ObjectPanel                — properties of the selected object
│   ├── controls/      Navigation                 — camera view buttons
│   └── common/        StatusDot                  — small shared UI pieces
├── config/scene.ts    scale, colours, camera presets and limits
├── data/              wells.ts, field.ts         — test data (stand-in for a future API)
├── types/             well.ts, scene.ts          — TypeScript types
├── hooks/useCamera.ts camera move requests from the UI to the canvas
├── utils/             coordinates.ts, wellTrajectory.ts — pure helpers
├── styles/            global.css, layout.css, scene.css
├── App.tsx            app state: selection, view mode, camera
└── main.tsx           entry point
```

### Data flow

```text
App (selectedWellId, viewMode, cameraRequest)
 ├─ Header      → setViewMode
 ├─ Sidebar     → setSelectedWellId
 ├─ Scene       → Well onClick → setSelectedWellId; click on empty space → clear
 │   └─ CameraController ← cameraRequest (animation in useFrame)
 ├─ Navigation  → useCamera.goToView
 └─ ObjectPanel ← selected well
```

## Extension points

- **Deviated and horizontal wells**: add a `trajectory: FieldPoint[]` array (survey stations) to the `Well` record.
  `Well.tsx` builds the wellbore tube from those stations, so no code changes are needed.
- **Multiple wells**: add records to `src/data/wells.ts`. The sidebar and scene render the list.
- **Real data**: replace the imports from `src/data/` with an API or file loader that returns the same types.
