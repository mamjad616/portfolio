# Maryam Amjad: Career Portfolio

A one-page portfolio for the Cybersecurity Engineer pathway, built for the Web Technologies individual project. It uses HTML5, CSS3 and vanilla JavaScript only.

## Run it

Open `index.html` in a browser, or start a local server in this folder:

    python -m http.server 8000

Then visit `http://localhost:8000`.

If the page looks plain white with no colors, the zip was not extracted. Extract it first and keep all files in the same folder.

## Publish it (GitHub Pages)

1. Create a repository and push these files to the `main` branch.
2. Go to Settings, then Pages. Choose "Deploy from a branch", `main`, `/ (root)`.
3. Open the published address and click every link once.

## Files

| File | Purpose |
|---|---|
| `index.html` | All 12 modules, each marked with a comment |
| `styles.css` | Styles in numbered parts; colors and fonts are variables at the top |
| `script.js` | One function per feature |
| `404.html` | Not-found page (GitHub Pages uses it automatically) |
| `assets/` | Resume PDF, drawings and project diagrams |

## Add content

- **Project:** copy a `<li class="card">` and a `<details class="case">`. Give the case a new `id` and point the card link to it. Set `data-category` and `data-tech`; if the value is new, add it to the filter list.
- **Project status:** change the badge class and text (`badge-planned`, `badge-in-progress`, `badge-completed`) on both the card and the case study.
- **Journal entry:** use the commented template in the Learning journal section.
- **Skill:** copy an `<li>` inside the right skill group.

## Before submitting

- [ ] Read all four case studies and correct anything that does not match your work.
- [ ] Add your intrusion detection scores and a public copy of the report, if you are allowed to share it.
- [ ] Publish CyberSafe Women Pakistan on GitHub and add its link and real screenshots.
- [ ] Re-run the Hotel Management System tests listed in its case study yourself.
- [ ] Write three journal entries from real problems.
- [ ] Read all first-person text and correct anything that is not true for you, especially "What I am curious about", "Why this field", "Why I chose it" and "What I am aiming for".
- [ ] Test in a second browser and record the versions used.
- [ ] Run Lighthouse and save the report.
- [ ] Publish the site and add the address here.

## Requirements check

**Functional**

| ID | Status | Note |
|---|---|---|
| FR-01 Identity | Met | Name and pathway in the first screen |
| FR-02 Background | Met | About me |
| FR-03 Career choice | Met | Career pathway, with references |
| FR-04 Skills | Met | Grouped, with learning list and gaps separate |
| FR-05 Skill evidence | Met | C++ and data structures link to the finished project; other skills link to coursework, internships or work in progress |
| FR-06 Education | Met | |
| FR-07 Three projects | Met, evidence can improve | Four projects, three of them individual. Only the Hotel Management System has public source code |
| FR-08 Filters | Met | Category, technology, reset and empty message tested |
| FR-09 Case studies | Met | Every card opens its 13-point case study |
| FR-10 Roadmap | Met | Dates, outputs, status and completion criteria |
| FR-11 Resume | Met | Maryam's own CV, 4 pages |
| FR-12 Profiles | To check | GitHub and LinkedIn links included; click them once after publishing |
| FR-13 Journal | **Not met yet** | Section and template ready, no entries |
| FR-14 Validation | Met | Required fields and email format |
| FR-15 Honest outcome | Met | States that nothing is sent, offers a mailto link |
| FR-16 Navigation | Met | Menu tested with keyboard and pointer |
| FR-17 States | Met | Filters, form and menu |
| FR-18 Online | **Not met yet** | Needs publishing |

**Non-functional**

| ID | Status | Note |
|---|---|---|
| NFR-01 Responsive | Met | No horizontal overflow at 360, 768 and 1280 px, with case studies open |
| NFR-02 Usability | Met | Projects, contact and resume in the first screen |
| NFR-03 Consistency | Met | Shared CSS variables and components |
| NFR-04 Accessibility | Built in, check once | Landmarks, headings, labels, focus styles, keyboard menu. No screen reader test done |
| NFR-05 Performance | Partly met | No external files, image sizes set. Lighthouse report still needed |
| NFR-06 Browsers | Partly met | Tested in Chrome only; needs a second browser |
| NFR-07 Reliability | Met | No script errors or broken internal links in Chrome |
| NFR-08 Maintainability | Met | |
| NFR-09 Security | Met | No keys or backend; typed text is never inserted as HTML |
| NFR-10 Privacy | Met | No phone number, home address or student ID. The resume shows my CGPA by choice |
| NFR-11 Integrity | Met after review | Unfinished work is labeled; first-person text needs your check |
| NFR-12 Extendable | Met | See "Add content" |
| NFR-13 Deployment | **Not met yet** | Depends on publishing and the journal |

## Credits

The drawings and diagrams were made for this site. PORTCULLIS is a team project. Reference sites are linked where they are used.
