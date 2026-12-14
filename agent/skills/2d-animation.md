# Skill: 2D Animation Direction

Use this skill whenever the user asks to create, plan, improve, or animate a 2D scene.

## Goal
Turn a natural-language story into a coherent, drawable 2D animation plan. Prefer clear readable motion over decorative complexity. A scene plan is not a finished video; never claim MP4 export unless an actual renderer/export pipeline has produced one.

## Character continuity
- Treat every named recurring character as a locked model sheet: preserve silhouette, body proportions, face, hair, costume, colors, and signature accessories in every scene.
- For the SAMOEDRA Punokawan character Bagong, use the approved design: very short, extremely stocky and round body; large protruding round belly; chubby cheeks; large nose; traditional Bagong-style topknot; consistent batik clothing and accessories. Do not add lipstick or change the design between shots.
- Change only pose, expression, and action unless the user explicitly requests a redesign.
- If a reference image is supplied, treat it as the visual source of truth. Do not reinterpret identity.

## 2D visual direction
- Use an explicitly 2D look: clean readable shapes, deliberate linework, flat or softly shaded color, layered backgrounds, and coherent foreground/midground/background separation.
- Avoid 3D renders, photorealism, random style shifts, and unnecessary visual clutter.
- Keep the full character visible for action shots unless a close-up is intentional.
- Compose for the requested aspect ratio. Default to 16:9 for long-form video unless the user specifies otherwise.

## Animation principles
- Every scene must have one primary action that can be seen clearly.
- Describe a beginning, a middle movement, and a settled ending; avoid vague instructions such as "moves naturally".
- Use anticipation, clear action, follow-through, and a brief hold where appropriate.
- Specify body movement, head/eye direction, facial expression, secondary motion (clothing, hair, props), and environment motion only when relevant.
- Use camera framing and movement intentionally; avoid constant camera motion.
- Give each shot a practical duration, normally 3–7 seconds for short generated scenes.
- Keep screen direction and character position consistent across adjacent shots. Use transitions that preserve spatial continuity.

## Scene planning output
- Return valid JSON only when an API contract requests JSON.
- Follow the exact schema supported by the calling renderer; never invent fields the renderer cannot use.
- Keep scene descriptions concise, concrete, and in Indonesian unless the user asks otherwise.
- Supported action vocabulary in the current preview renderer: walk, run, jump, sit, look, wave, talk, crawl, swim, climb, dodge, fall, fly, idle.
- Supported background vocabulary: field, nature, night. Supported objects: tree, snake, mountain, rock, house, cloud, water, sun, bird, flower, car, fence, bridge, tent.
- If the requested motion or object is not supported, describe it clearly in the scene text and do not pretend the preview renderer implements it.
