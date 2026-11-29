# The prototype's ballpark from above and down the lines (taken 29 Nov, BUILD 1040)

Stills for the Unity stadium work (section G). The owner: "Our ballpark looks really really good in the overhead shots even though it's really low poly. Would love for the Unity version to pick up where we left off with this look and take it up a notch." And on 29 Nov: Unity may take liberties and is expected to look better than this; these are so the layout, the levels down the lines and the decks are not guessed.

All at 1600 x 900, HUD hidden, from the web build with a hitter standing in. Coordinates are the prototype's (meters, home plate at the origin, center field toward -z, right field toward +x; Unity flips z). Camera position, then the point it looks at, then the lens (vertical field of view in degrees).

| File | Camera | Looks at | Lens | What to read from it |
|---|---|---|---|---|
| `stadium_01_straight_down_whole_park` | (0, 330, -70) | straight down | 38 | The whole footprint: the bowl, the open outfield, the cove (lava) in right, the props outside |
| `stadium_02_high_behind_home` | (0, 150, 95) | (0, 0, -60) | 42 | Lower bowl and upper deck round the infield, the outfield wall and scoreboard |
| `stadium_03_high_above_center_field_looking_home` | (0, 170, -175) | (0, 0, -25) | 42 | The decks wrapping from line to line, seen from the outfield side |
| `stadium_04_above_left_field_looking_down_the_line` | (-85, 125, -45) | (25, 0, -55) | 45 | The levels down the first-base side and how they end at the outfield |
| `stadium_05b_above_right_field_looking_down_the_line` | (85, 125, -45) | (-25, 0, -55) | 45 | The same for the third-base side |
| `stadium_06_third_base_stands_from_the_infield` | (14, 13, -26) | (-60, 13, 12) | 55 | The third-base stands from field level: rows, the ribbon board, the deck above |
| `stadium_07_first_base_stands_from_the_infield` | (-14, 13, -26) | (60, 13, 12) | 55 | The first-base stands the same way |
| `stadium_08_behind_home_stands_from_the_mound_side` | (0, 30, -55) | (0, 12, 30) | 50 | Behind home plate: the two levels and the ribbon board between them |
| `stadium_09_left_field_corner_decks` | (-40, 35, -40) | (-95, 10, -95) | 50 | The left-field corner: the foul pole, the wall's height change, where the deck meets the corner |
| `stadium_10_right_field_corner_decks` | (40, 35, -40) | (95, 10, -95) | 50 | The right-field corner: the arcade under the cove, the cove-shots counter |
| `stadium_11_center_field_and_batters_eye` | (0, 30, -30) | (0, 10, -125) | 50 | The batter's eye, the scoreboard above it, the wall and its distance markers |
| `stadium_12_third_base_side_from_the_right_field_corner` | (72, 26, -62) | (-60, 12, -8) | 48 | The whole third-base side in one view |
| `stadium_13_first_base_side_from_the_left_field_corner` | (-72, 26, -62) | (60, 12, -8) | 48 | The whole first-base side in one view |
| `stadium_14_straight_down_infield_and_lines` | (0, 150, -25) | straight down | 45 | How close the stands sit to the lines and behind home |
| `stadium_15_classic_high_home_view` | (0, 62, 42) | (0, 4, -62) | 45 | The broadcast view: both lines, the outfield, the light towers, the Earth and the mountains beyond |
| `stadium_16_down_the_left_field_line_from_home` | (2, 9, 4) | (-72, 13, -72) | 55 | From the plate down the left-field line |
| `stadium_17_down_the_right_field_line_from_home` | (-2, 9, 4) | (72, 13, -72) | 55 | From the plate down the right-field line |

Notes: the dark navy shapes at the edges of some stills are the outer shell of the stands (the web build never shows it; Unity's cameras should not either, or it needs a real exterior). The crowd is a flat texture here; the lettering on the ribbon boards and signs is the prototype's own made-up league and brands.
