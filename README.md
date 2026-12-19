# Hati · Ate on Call

MMS 111 · Mini-Prototype Multimedia Project  
An interactive family dispatch app about how an eldest daughter becomes the default caregiver.

[Play the Figma prototype](https://www.figma.com/proto/gIyuhtdljaFo9AYsSWfoiF/Hati?node-id=5-90&page-id=0%3A1&starting-point-node-id=5%3A90&scaling=scale-down) · [Open the editable design](https://www.figma.com/design/gIyuhtdljaFo9AYsSWfoiF?node-id=35-762)

The three-screen presentation board shows the new cream and yellow interface, custom line portrait and geometric launch screen. Jost font subsets are embedded in the custom CSS. The SIL Open Font License is included in the HTML.

[Open Hati on GitHub Pages](https://rfmoreno1.github.io/MMS-111-Mini-Prototype-Multimedia-Project/) · [Desktop layout and focus states](https://www.figma.com/design/gIyuhtdljaFo9AYsSWfoiF/Hati?node-id=48-842)

For local use, download the repository ZIP, extract it and open index.html with its css and js directories alongside it. No build step is needed.

## MMS 142 implementation

- Module 6.1, Bootstrap Framework. The Bootstrap 6.0.0-alpha.1 grid loads before css/styles.css. A local copy of the grid provides a fallback if the CDN is unavailable. The map and request each use 12 columns on mobile and six at the md breakpoint (768 px). The quick story stays in one column.
- Module 4.1, Accessibility and Inclusive Design. Text labels repeat the map locations. Keyboard users can skip to the decision, see focus and distinguish the active navigation item by its underline. Larger text and reduced motion are supported.
- As in Whisker & Wonder, custom CSS controls the palette and interaction states. Native buttons, selects and disclosures keep the controls keyboard accessible. The app logic lives in js/app.js and needs no Bootstrap JavaScript plugins.
- Figma documents the intended responsive layout. The app runs in the browser. The desktop board is a visual specification, while the mobile frames are interactive.

## Start here

Choose **Read Mama’s message**, then reply once. The third screen ends the activity. It shows how the choice affects Mia’s study time and who coordinates care. **Why this matters** opens the course notes. **Explore the full app** opens the optional practice and longer dispatch mode with a fresh shift.

## Optional full app

1. Choose **Try the buttons**. Preview Accept, Split and Decline without recording a response. Choose **Next · Navigation**, then **Start simulation**. You can also skip the tutorial. During the shift, open **Guide** for button explanations and choose **Return to where I was** to resume. Mama asks Mia for a favor the app has already assigned to her.
2. Open **See time breakdown**. Packing takes 15 minutes, travel takes 20 and finding Nico takes 10.
3. Choose **Split the work** and propose the plan. Mia offers 15 minutes. Nobody has agreed to take the other 30 yet.
4. Replay with **Ask everyone**. Compare the assignment label with the way Mama still addresses Mia. Try accepting or declining and compare the time receipts.

5. On a receipt, select **Compare your options**. Tap a scenario to preview it, then return to the comparison or your original receipt. Choose **Practice saying no** and compare setting a boundary with explaining a conflict. Neither reply contacts anyone.
6. Choose **Hear Mia’s side** on a lunch receipt. Compare two fictional memories and then switch to Mama’s role. Try both messages to see who finds a volunteer, checks replies and coordinates with Nico. This is an alternate scene. It does not overwrite your earlier response.
7. Finish with the design notes, readings and references. The browser version also offers the lunch reflection in **My shift**.

The Figma walkthrough has 40 editable screens, 125 tap targets, six hover transitions and two timed transitions. [Design source](figma/build.js) recreates the flow on an empty Figma Design page in the Figma MCP use_figma runtime with the Interactivity API. It is not a .fig binary. The browser version adds a full shift log, custom task splits and two additional requests. Open **My shift** after all three responses for the closing notes. The browser version skips the intro automatically when reduced motion is enabled.

## MMS 111 · Units 3 and 4

Jarrett’s (2016) analysis of unpaid digital participation inspired the family chat and zero-pay dispatch. D’Ignazio and Klein’s (2020) principle of making labor visible informed the breakdown of preparation and waiting time. The estimates are fictional. No messages, tracking or payments occur. AI assisted with writing code.

- Jarrett, K. (2016). *Feminism, labour and digital media: The digital housewife*. Routledge.
- D’Ignazio, C., & Klein, L. F. (2020). *Data feminism*. The MIT Press. https://doi.org/10.7551/mitpress/11805.001.0001

## Accessibility and testing

The Figma walkthrough now opens the in-app guide as a separate screen with a return action. Its three scenario previews keep the original receipt accessible. Both reference cards open their source. The launch animation uses matching, uniquely named layers and a 1.65-second title hold. The phone flow was audited from the animated starting frame. All 40 frames were reachable and every tap target was at least 44 design pixels tall.

The browser simulation keeps an unfinished split when you consult the guide. My shift compares the time requested with the minutes Mia committed. Restarting from the footer asks for confirmation.

The browser app uses native buttons, labeled selects, a skip link, a visible keyboard focus ring and current-page indicators. The Home, Guide, Rules and My shift buttons have rectangular hover states. The current item also has bold underlined text. On the guide, open **Reading preferences** for larger text or to skip the animated opening on replay. The operating system's reduced motion preference also skips the opening. These settings last for this session only.

Run `node check.cjs` from this folder. It uses simulated DOM controls for both quick endings and their progress indicators, 27 three-request decision paths, both private replies, shift totals, changing the dispatch rule, replay, undo, resuming from help, preserving a draft, all-self assignments and canceling a restart. It checks specified color pairs with the relative luminance formula in [WCAG 2.2](https://www.w3.org/TR/WCAG22/). The test thresholds are 4.5:1 for normal text and 3:1 for controls and focus indicators.

| Text or indicator | Background | Ratio |
| --- | --- | ---: |
| Ink #13110F | Cream #FFF3EA | 17.28:1 |
| Ink #13110F | Active yellow #FFE000 | 14.28:1 |
| Ink #13110F | Hover blue #71CEDC | 10.37:1 |
| Ink #13110F | Coral #FF9394 | 8.84:1 |
| White route label | Red #942F30 | 7.75:1 |
| Focus ring #30146D | Cream #FFF3EA | 13.31:1 |

These are palette and logic checks. Full conformance has not been assessed. Remaining manual checks include mobile reflow at 320 CSS pixels, 200% zoom, keyboard focus visibility with the bottom bar, screen reader announcements, and playback in a signed-out browser. Figma demonstrates visual states. Use the HTML version for keyboard and reading preferences.
