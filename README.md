# ThermoFluids Learning Studio — V0.3
Static GitHub Pages learning platform: interactive lecture notes, concept games and virtual laboratories. No build step, account or local Python is required for students. Live Python lessons download a pinned Pyodide runtime and any required packages on first run; they need internet access.

## Live Learning Studio

[Launch ThermoFluids Learning Studio](https://mhkhaniitb.github.io/Thermo-Fluids-Studio/)

Explore interactive lecture notes, engineering games,
virtual laboratories and browser-based Python investigations.

## Fresh repository setup
1. Create a public repository (suggested name Thermo-Fluids-Studio) and initialize with a README. Do not add a license until you decide reuse rights.
2. Extract the complete starter ZIP on your computer. In the new repository, select Add file → Upload files. Upload the extracted contents, not the ZIP and not its enclosing directory. Preserve the folder tree. Replace the initial README with this one. Include .nojekyll at the repository root if the uploader omits it.
3. Initial commit: main. Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: main → folder: /(root) → Save.
4. Check Actions/Pages deployment and the Pages URL in Settings. Test the pilot lesson, four games, links, theme and Python interactions before sharing with students.
5. Create a separate Majid_working branch from main for later updates. Preview changes locally, then pull request and merge into main once reviewed.
6. Keep the separate Studio Manager V0.3 offline, outside the repository. For local testing: python -m http.server 8000 from the repository root; open http://localhost:8000. Students do not need this local server when the site is deployed.

## Adding notes
Master Markdown, source PDFs, instructor notes and unapproved assets remain private in Obsidian. The Lesson Builder outputs student-facing HTML. Upload HTML to subject/notes/module-NN/ (e.g. heat-transfer/notes/module-02/critical-radius.html). Use stable paths, not versioned URLs; store the content version in notes.json. 
- notes.json is independent of games.json. Required fields: id, course, domain, module (positive integer), moduleTitle, order (non-negative integer), title, description, version, status, file, relatedGames (ID array), relatedLabs (ID array).
- ID convention: HT-N02.03 for Heat Transfer; TD or FM prefix for other subjects. Course/module/order control presentation; do not change a released ID when reordering. Allowed status: planned, in-development, available. A planned item is not linked. Available requires the actual HTML file and version.
- In private Studio Manager V0.3 import both current catalogues; create/edit the entry, select the related activities, export notes.json (and games.json only if changed). Upload the exported JSON to the root and HTML to the path. The public catalogue shows related released activities by their exact current register paths. Inline lesson links, if used, must also be checked manually.
- The pilot Critical Radius lesson is available for testing on the development branch. It links to HT-G01 (The Insulation Paradox) because this is the actual existing registry ID. Do not rename it merely to match the newer proposed catalogue. HT-N02.03 uses the previous live Python lesson, adds outcomes, explicit derivative, reflection, four formative questions, and shared appearance options. Review before student release.
- Keep all four appearance themes; uses shared palette checks. No grade collection or personal data is required. Public client-side answers are inspectable.

## Games and labs
Use the existing games.json schema, stable IDs and repository-relative concept/lab/SCORM paths. Game and virtual lab builders deliver versioned artifacts for review; keep their canonical filenames stable when uploading. For a new game family member agree the ID in the current catalogue before allocation. Use private Studio Manager to import, edit and export JSON. Only mark available after checking file and behaviour. No manager action uploads anything or writes to GitHub. Existing Thermodynamics and Fluid Mechanics lab sections can show empty state until released.

## Verification of the starter package
Automated regression checks passed for original game catalogue, notes catalogue, unsafe paths, references, existing Insulation Paradox preview, and 120 shared palette contrast checks. All new page links and inline JS syntax checked; the three Python cells executed using local Python/NumPy/Matplotlib, confirming r_c = 5 mm and minimum feasible insulation thickness 24.7 mm (10.03% reduction). Browser end-to-end testing could not be completed because the local Chromium executable was absent; browser Pyodide, actual rendering including pilot theme appearance, manager UI, mobile and GitHub Pages must be tested by instructor before publication.
