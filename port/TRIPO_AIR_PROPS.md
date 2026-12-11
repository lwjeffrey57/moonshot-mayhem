# Tripo prompts: air props outside the park (PRELAUNCH 102, owner 10 Dec; v2 11 Dec)

Owner, 11 Dec: "let's make them look as good as possible without killing frames ... I don't want them to necessarily clog up the sky either but I do want them hittable on certain big homers."

Rules for every prompt: original design, no real logo, letter, number or agency mark (no NASA, no flags); plain panels only, we paint any words or the made-up sponsor in the game. Throw away any try that reads like a real brand or a known film ship.

## Tripo settings (looks good, cheap on frames)
- **Face limit: 4,000 to 6,000** (use the face-limit / smart low-poly option; the satellite and crane may need 6,000, the rest 4,000). They're seen far away; more faces don't show on a phone.
- **Texture: 1024, PBR on.** One material per prop if it offers it.
- **Quad / clean topology on** if offered.
- If a try comes back noisy or lumpy: add `smooth surfaces, low detail, large shapes` to the end and generate again.

## The prompts (all end with the same style line so they match each other)
Style line (already inside each prompt): `stylized hand-painted PBR game prop, bold clean shapes, chunky readable silhouette from below and from far away, bright accent colors, glowing emissive lights, no logos, no text, no numbers`

| # | File name | Prompt |
|---|---|---|
| 1 | `air_lander.glb` | `Original retro-futuristic lunar lander hovering, compact body, four splayed landing legs with round foot pads, gold foil wrapped core, white panels, glowing orange thruster nozzles underneath, small round windows, stylized hand-painted PBR game prop, bold clean shapes, chunky readable silhouette from below and from far away, bright accent colors, glowing emissive lights, no logos, no text, no numbers` |
| 2 | `air_drone.glb` | `Original heavy cargo drone with four ducted rotors on short arms, hanging a metal supply crate on two cables, white and safety-orange panels, blue running lights, stylized hand-painted PBR game prop, bold clean shapes, chunky readable silhouette from below and from far away, bright accent colors, glowing emissive lights, no logos, no text, no numbers` |
| 3 | `air_satellite.glb` | `Original communications satellite, boxy gold-foil core, two long blue solar panel wings with a simple grid, one large white dish antenna, small thruster pods, stylized hand-painted PBR game prop, bold clean shapes, chunky readable silhouette from below and from far away, bright accent colors, glowing emissive lights, no logos, no text, no numbers` |
| 4 | `air_balloon.glb` | `Original small sci-fi advertising blimp, rounded white and navy envelope, four tail fins, small gondola underneath with lit windows, one large BLANK flat rectangular banner panel along the side, stylized hand-painted PBR game prop, bold clean shapes, chunky readable silhouette from below and from far away, bright accent colors, glowing emissive lights, no logos, no text, no numbers` |
| 5 | `air_shuttle.glb` | `Original chunky cargo space shuttle, long boxy hull with two side cargo pods, stubby wings, three glowing blue engines at the rear, white and gunmetal panels with orange stripes, stylized hand-painted PBR game prop, bold clean shapes, chunky readable silhouette from below and from far away, bright accent colors, glowing emissive lights, no logos, no text, no numbers` |
| 6 | `air_crane.glb` | `Original tall lunar mining crane, simple lattice steel tower with a long angled boom arm, hanging hook and ore bucket, yellow and gray industrial paint, red warning lights on top, stylized hand-painted PBR game prop, bold clean shapes, chunky readable silhouette from below and from far away, bright accent colors, glowing emissive lights, no logos, no text, no numbers` |
| 7 | `air_rover.glb` | `Original six-wheeled moon rover caught mid-air in a jump, big chunky tires, open roll-cage frame, small dish antenna, white and orange body, headlights on, no driver, stylized hand-painted PBR game prop, bold clean shapes, chunky readable silhouette from below and from far away, bright accent colors, glowing emissive lights, no logos, no text, no numbers` |

## Set 2 (owner, 11 Dec: "more believable and/or unbelievable and fun"), the top five
Same settings: LOW POLY start, face limit 4,000 (whale 6,000), texture 1024, PBR on. Each has its own payoff when hit (SHOWS).

| # | File name | Prompt | When hit |
|---|---|---|---|
| 8 | `air_camdrone.glb` | `Original broadcast camera drone, compact round body with a big front camera lens, three small rotors, red recording light, short antenna, white and dark-gray panels, stylized hand-painted PBR game prop, bold clean shapes, chunky readable silhouette from below and from far away, bright accent colors, glowing emissive lights, no logos, no text, no numbers` | screen glitches for a split second, "WE LOST THE FEED!" |
| 9 | `air_whale.glb` | `Original giant friendly space whale floating, smooth deep-blue body with a pale belly, glowing cyan spots along its sides, small gentle eyes, wide tail flukes, long side fins, stylized hand-painted PBR game creature, bold clean shapes, chunky readable silhouette from below and from far away, bright accent colors, glowing emissive spots, no text` | slow roll, a deep whale song |
| 10 | `air_hotdog.glb` | `Original floating hot dog vendor ship, small hover cart with a striped awning, a giant hot dog sculpture with mustard on top, little thrusters underneath, red, yellow and white colors, stylized hand-painted PBR game prop, bold clean shapes, chunky readable silhouette from below and from far away, bright accent colors, glowing emissive lights, no logos, no text, no numbers` | hot dogs rain down |
| 11 | `air_fireworks.glb` | `Original floating fireworks barge, flat hover platform with rows of colorful firework launch tubes and rockets, string lights around the edge, small thrusters underneath, red, blue and gold colors, stylized hand-painted PBR game prop, bold clean shapes, chunky readable silhouette from below and from far away, bright accent colors, glowing emissive lights, no logos, no text, no numbers` | sets off a short fireworks show |
| 12 | `air_tug.glb` | `Original small space tugboat ship towing a lumpy gray space rock on a thick cable, chunky rounded tug hull, big rear thruster, headlights, orange and white panels, stylized hand-painted PBR game prop, bold clean shapes, chunky readable silhouette from below and from far away, bright accent colors, glowing emissive lights, no logos, no text, no numbers` | the rock breaks free and tumbles off |

## Set 3, the big showpieces (owner, 11 Dec: "let's go bigger")
Rare events, far out past the wall, hittable only by the biggest moonshots. Low poly, face limit 6,000, 1024, PBR on.
13 `air_starliner` cruise starship (lights flicker, horn); 14 `air_kraken` colossal space squid (tentacle slap, sinks); 15 `air_mech` mining mech walker (stumbles, ground shake); 16 `air_ringstation` ring station (speeds up, "INTO ORBIT!"); 17 `air_mothership` saucer with beam (beam flickers, backs off; could open a boss game). Prompts as given in chat 11 Dec.

## Received (11 Dec evening, owner's Google Drive)
- `air mothership.glb` (20 MB), `air ringstation.glb` (23 MB), `air lander.zip` (100 MB, PBR set). Too heavy as is: SHOWS decimates to target and cuts textures to 1024 before they go in.

Notes:
- Balloon: the banner MUST be blank. Our made-up sponsor goes on in the game (Canva art).
- Crane is ground-standing (tall, past the wall); the rover is a rare "launched off a ramp" moment, not a regular.
- No rig needed.

## How to export
1. Download as **GLB** with textures inside (1024). FBX is fine too.
2. Name each file as in the table.
3. Drop them in **`~/Downloads/tripo_new/`** on the Mac.
4. Send one line: "tripo_new is in: air 1, 2, 3".
5. Never paste a Tripo key anywhere.

## How the game uses them (for SHOWS)
- **Never clog the sky:** at most ONE air prop in the sky at a time (two only on a rare special night), never in the batter's sight line over center field / the batter's eye, never crossing the pitch path from the hitting view. Most at-bats have none on screen near the zone.
- **They drift through on a slow path and leave;** a new one shows up every few innings, not every pitch. Variety: a different one each time.
- **Hittable only on big homers:** each sits on a path that only a no-doubter can reach (about 430 ft and up, high launch, to that part of the park). The hit checks the REAL flight (Earned Rule): no steering the ball into it.
- **When hit:** a short reward beat (spark, wobble or a spin, its own sound, a call), a little bonus (rocks / HR Challenge points), and a trophy step "hit every air prop". Never a long show; skippable.
- **Frames:** each prop under ~6k faces, one 1024 texture, no realtime lights (glows are emissive), culled when off screen; Foreman checks phone frame time with one in view.
