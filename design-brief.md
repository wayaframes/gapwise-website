# Gapwise design: brief for the pictures and the page (round 3)

Round 2 gave cartoon-like pictures. This round asks for **photorealistic pictures in natural sunlight**.

## First, which tool makes the photos

Claude Design draws with code, so its pictures tend to come out as flat illustrations, however the prompt is worded. For real-looking photos, make the **pictures** in an image generator, then bring them into Claude Design for the **page layout**:

- **Pictures**: an image generator such as Midjourney, Adobe Firefly, Google Gemini (Imagen), ChatGPT's image tool, or Figma's or Canva's image generator. Each prompt below is self-contained, so paste one at a time.
- **Layout**: Claude Design, with Prompt 7, using the photos you picked.

Generate three or four of each and keep the best. If a result has odd details (warped hands, melted text, extra chair arms), regenerate. Don't try to fix it.

---

## The photo prompts

Each prompt ends with the same style line and the same "avoid" line. Keep them: they are what make the set look like one photo shoot.

**Style line (in every prompt):**
> Photorealistic editorial photograph, shot on a full-frame camera with a 35mm lens at f/2.8, natural morning sunlight through large windows, soft warm highlights and gentle shadows, shallow depth of field, clean modern Scandinavian interior, white walls, pale wood, soft pale blue accents (#f2f7fb and ocean blue #0a6aa1), airy, calm and inviting, high detail, true-to-life colours, no filters.

**Avoid line (in every prompt):**
> Avoid: illustration, cartoon, 3D render, CGI look, plastic surfaces, oversaturated colours, dark or moody lighting, clutter, visible brand names or logos, readable text except where asked, recognisable faces, distorted hands, watermarks.

### Prompt 1: hero, the treatment room (1600 x 1000, landscape 16:10)

> A bright, modern dental treatment room on a sunny morning, the dental chair empty, clean and ready for the next patient. Sunlight streams through a large window on the right, casting soft light across the chair and a light wood floor. A small green plant on the counter, neatly arranged instruments under a cover, white cabinets with pale blue details. The left third of the frame is calm and uncluttered: a soft white wall in gentle light, room for a heading. Eye-level view, wide composition. [Style line] [Avoid line]

### Prompt 2: hero, the front desk (1600 x 1000, landscape 16:10)

> The welcoming front desk of a small, independent dental practice on a sunny morning. A tidy pale-wood counter with a small vase of fresh flowers, a calm waiting area softly out of focus behind it, morning sunlight through tall windows. On the counter, a smartphone lies face up, its screen glowing with a short text message thread (the text itself blurred and unreadable). A receptionist is partly visible from behind or at the edge of the frame, face not visible, in a pale blue top. The left third of the frame is open and bright, room for a heading. [Style line] [Avoid line]

### Prompt 3: hero, the phone in hand (1600 x 1000, landscape 16:10)

> Close-up of a hand holding a modern smartphone in a sunlit dental practice waiting room, the background softly blurred into warm light, white walls and pale wood. The phone screen shows a single clean text message bubble reading exactly: "A 2:30 pm slot just opened today. Reply YES to take it." The screen is crisp and readable, the hand natural and relaxed, the face out of frame. The phone sits in the right half of the frame and the left half is bright and calm. [Style line] [Avoid line]

(Image generators often garble text on screens. If the message comes out wrong, ask for "a blank glowing message screen". The real words can be laid over it in Claude Design.)

### Prompt 4: How it works, three photos (each 1200 x 900, landscape 4:3)

Make all three with the same style and light so they look like one set:

> **Step 1, "A patient cancels":** A desk in a sunlit dental office. A paper appointment book or a tablet shows a day's schedule with one slot crossed out. A cup of coffee beside it, morning light, shallow depth of field, close view from slightly above. [Style line] [Avoid line]

> **Step 2, "We text the waiting patients":** A person at home in soft morning light, seen from the shoulder down, looking at a smartphone that has just received a text, a kitchen table with a mug and a window behind, warm and calm, face not visible. [Style line] [Avoid line]

> **Step 3, "The first yes gets the slot":** The same sunlit dental treatment room, now with a patient settling into the chair, seen from behind or the side so no face shows, a friendly hygienist's gloved hand adjusting the light, calm and reassuring. [Style line] [Avoid line]

### Prompt 5: closing band (1600 x 600, wide 8:3)

> A very soft, bright, out-of-focus view of a sunlit dental practice waiting area: white walls, pale wood, a plant, warm morning light, heavily blurred bokeh. Very low contrast and mostly white and pale blue, so dark text reads clearly on top. [Style line] [Avoid line]

### Prompt 6: share image (1200 x 630)

Use the hero photo you picked. In Claude Design (or Canva), place "Gapwise" and "Keep your chairs full when patients cancel." in large dark text on the calm left side, with 60 pixels of margin on every side. Don't ask the image generator to write the words: it garbles them.

---

## Prompt 7: the page in Claude Design, with the photos you picked

Upload the photos to Claude Design, then paste:

> Lay out a landing page for Gapwise, a service for independent dental practices: when a patient cancels, the practice sends the empty slot to Gapwise, and patients on the waiting list are texted until one of them takes it. Use the photos I uploaded, at desktop and phone width. It should feel like a modern, premium practice website: bright, warm and inviting, not like a form.
>
> - **Hero**: the hero photo full-width or large on the right. "For independent dental practices" in small caps above the heading "Keep your chairs full when patients cancel.", then the paragraph, one solid ocean-blue (#0a6aa1) "Book a call" button, and the price line under it: "$149 per practice per month. Month to month, no contract, no setup fee." If the text sits over the photo, use a soft white fade behind the text so it stays readable.
> - **How it works**: three cards side by side, each with its photo on top (rounded 12 pixel corners), a number, a short title and one sentence.
> - **Who it is for**: text beside a soft pale blue panel.
> - **What Gapwise does not do**: a calm list in a pale blue panel with small blue check icons.
> - **Price**: one white card with a soft shadow: "$149 per practice per month", three lines (Month to month, no contract / No setup fee / Stop whenever you want) and the "Book a call" button.
> - **Questions people ask**: open-and-close questions.
> - **Closing**: "Ready to try it at your practice?" over the band photo, with the button.
> - **Logo**: the word Gapwise in a bold, friendly sans-serif in ocean blue, with a simple mark of a short row of rounded slots where one is filled. Also a 64 x 64 favicon of the mark, white on ocean blue.
>
> Type: Plus Jakarta Sans (or Inter) from Google Fonts, large bold headings, plain body text. Generous space between sections, 12 pixel corners, soft shadows on cards. Mostly white, with pale blue (#f2f7fb) bands and ocean blue only for buttons, links and icons.
>
> Then write the design as a short list I can copy: the colours (hex), the fonts and weights, the heading sizes on desktop and phone, the corner radius, the shadow, the section spacing, and how each photo is placed and cropped.

---

## Files to bring back to Claude Code

| File | Size | Where it goes |
|---|---|---|
| `hero.webp` (or `.jpg`) | 1600 wide, under 400 KB | top of the page |
| `step-1.webp`, `step-2.webp`, `step-3.webp` | 1200 x 900, under 150 KB each | How it works |
| `band.webp` | 1600 x 600, under 200 KB | behind the closing section |
| `logo.svg` | vector | top bar |
| `favicon.png` | 64 x 64 | browser tab |
| `share.png` | 1200 x 630, under 300 KB | the picture shown when the link is posted |
| a screenshot of the full-page mockup | any | so the page can be matched to it |
| the design list from Prompt 7 | text | pasted in the chat |

Photos straight from a generator are often 2 to 5 MB. Drop them in as they are, and I'll resize and compress them. Because browsers keep old images, the new files are saved with new names (`logo-2.svg`, `share-2.png`, `favicon-2.png`).

A note on the photos: they are made to set the mood. They must not be presented as a real Gapwise customer's practice or a real patient, and they show no recognisable faces.
