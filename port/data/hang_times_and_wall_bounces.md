# Hang times and wall bounces: measured in the prototype

Made 28 Nov from the prototype's own `simulate()` (BUILD 1004), ball leaving from 1 m up, **no spin**, every random draw pinned to 0.75. 100 flights: five directions x four exit speeds x five launch angles. Real batted balls also carry side spin and lift, so these are the plain-physics baseline, not every ball you will see.

How to read it: "In the air" is the time to the first touch of ground. "Up the wall" is how high it met the wall and when. "Off the wall at" is its speed just after the carom (rough: measured over the next 0.05 s). "Comes down from the wall" is how far back toward the plate it first touches grass after the carom. "Ball dead at" is when the recorded flight ends and how far from the plate.

### left-center gap (-22 deg)
| Exit speed | Launch | Result | In the air | First touch | Up the wall | Off the wall at | Comes down from the wall | Ball dead at |
|---|---|---|---|---|---|---|---|---|
| 85 mph | 8 deg | lands in the park | 1.22 s | 137 ft |  |  |  | 5.0 s, 288 ft out |
| 85 mph | 14 deg | lands in the park | 1.90 s | 201 ft |  |  |  | 5.7 s, 349 ft out |
| 85 mph | 20 deg | bounces, then to the wall | 2.57 s | 253 ft | 0 ft at 5.43 s | 2 mph | 0 ft back, 0.02 s later | 5.5 s, 378 ft out |
| 85 mph | 28 deg | bounces, then to the wall | 3.42 s | 304 ft | 0 ft at 4.78 s | 8 mph | 4 ft back, 0.38 s later | 5.7 s, 372 ft out |
| 85 mph | 38 deg | bounces, then to the wall | 4.37 s | 335 ft | 11 ft at 5.32 s | 8 mph | 8 ft back, 0.75 s later | 7.3 s, 361 ft out |
| 95 mph | 8 deg | lands in the park | 1.32 s | 164 ft |  |  |  | 5.4 s, 334 ft out |
| 95 mph | 14 deg | bounces, then to the wall | 2.07 s | 239 ft | 0 ft at 5.23 s | 1 mph | 0 ft back, 0.02 s later | 5.3 s, 379 ft out |
| 95 mph | 20 deg | bounces, then to the wall | 2.82 s | 301 ft | 0 ft at 4.01 s | 9 mph | 4 ft back, 0.30 s later | 4.9 s, 371 ft out |
| 95 mph | 28 deg | bounces, then to the wall | 3.74 s | 358 ft | 6 ft at 4.10 s | 11 mph | 13 ft back, 0.93 s later | 6.2 s, 355 ft out |
| 95 mph | 38 deg | HOME RUN | - | 398 ft homer |  |  |  | - |
| 105 mph | 8 deg | bounces, then to the wall | 1.42 s | 191 ft | 0 ft at 5.46 s |  | 0 ft back, 0.00 s later | 5.5 s, 379 ft out |
| 105 mph | 14 deg | bounces, then to the wall | 2.26 s | 280 ft | 0 ft at 3.66 s | 8 mph | 0 ft back, 0.02 s later | 4.2 s, 375 ft out |
| 105 mph | 20 deg | bounces, then to the wall | 3.06 s | 349 ft | 5 ft at 3.49 s | 12 mph | 12 ft back, 0.70 s later | 5.4 s, 355 ft out |
| 105 mph | 28 deg | HOME RUN | - | 412 ft homer |  |  |  | - |
| 105 mph | 38 deg | HOME RUN | - | 438 ft homer |  |  |  | - |
| 115 mph | 8 deg | bounces, then to the wall | 1.52 s | 220 ft | 0 ft at 3.79 s | 7 mph | 0 ft back, 0.02 s later | 4.3 s, 376 ft out |
| 115 mph | 14 deg | bounces, then to the wall | 2.42 s | 320 ft | 3 ft at 3.14 s | 14 mph | 6 ft back, 0.28 s later | 4.5 s, 362 ft out |
| 115 mph | 20 deg | OFF THE WALL on the fly | 3.35 s | the wall | 8 ft at 3.11 s | 27 mph | 5 ft back, 0.23 s later | 5.5 s, 343 ft out |
| 115 mph | 28 deg | HOME RUN | - | 445 ft homer |  |  |  | - |
| 115 mph | 38 deg | HOME RUN | - | 476 ft homer |  |  |  | - |

### dead center (0)
| Exit speed | Launch | Result | In the air | First touch | Up the wall | Off the wall at | Comes down from the wall | Ball dead at |
|---|---|---|---|---|---|---|---|---|
| 85 mph | 8 deg | lands in the park | 1.22 s | 137 ft |  |  |  | 5.0 s, 288 ft out |
| 85 mph | 14 deg | lands in the park | 1.90 s | 201 ft |  |  |  | 5.7 s, 349 ft out |
| 85 mph | 20 deg | lands in the park | 2.57 s | 253 ft |  |  |  | 6.1 s, 385 ft out |
| 85 mph | 28 deg | bounces, then to the wall | 3.42 s | 304 ft | 0 ft at 5.28 s | 6 mph | 0 ft back, 0.03 s later | 5.8 s, 397 ft out |
| 85 mph | 38 deg | bounces, then to the wall | 4.37 s | 335 ft | 6 ft at 5.78 s | 12 mph | 4 ft back, 0.33 s later | 7.2 s, 388 ft out |
| 95 mph | 8 deg | lands in the park | 1.32 s | 164 ft |  |  |  | 5.4 s, 334 ft out |
| 95 mph | 14 deg | lands in the park | 2.07 s | 239 ft |  |  |  | 5.7 s, 382 ft out |
| 95 mph | 20 deg | bounces, then to the wall | 2.82 s | 301 ft | 0 ft at 4.44 s | 7 mph | 1 ft back, 0.10 s later | 5.0 s, 396 ft out |
| 95 mph | 28 deg | bounces, then to the wall | 3.74 s | 358 ft | 8 ft at 4.47 s | 10 mph | 10 ft back, 0.72 s later | 6.4 s, 379 ft out |
| 95 mph | 38 deg | bounces, then to the wall | 4.78 s | 391 ft | 5 ft at 4.96 s | 13 mph | 15 ft back, 1.26 s later | 7.4 s, 376 ft out |
| 105 mph | 8 deg | lands in the park | 1.42 s | 191 ft |  |  |  | 5.7 s, 380 ft out |
| 105 mph | 14 deg | bounces, then to the wall | 2.26 s | 280 ft | 0 ft at 4.16 s | 6 mph | 0 ft back, 0.02 s later | 4.6 s, 398 ft out |
| 105 mph | 20 deg | bounces, then to the wall | 3.06 s | 349 ft | 5 ft at 3.79 s | 12 mph | 8 ft back, 0.49 s later | 5.4 s, 380 ft out |
| 105 mph | 28 deg | OFF THE WALL on the fly | 4.10 s | the wall | 8 ft at 3.91 s | 31 mph | 4 ft back, 0.19 s later | 6.4 s, 368 ft out |
| 105 mph | 38 deg | HOME RUN | - | 447 ft homer |  |  |  | - |
| 115 mph | 8 deg | bounces, then to the wall | 1.52 s | 220 ft | 0 ft at 4.38 s | 5 mph | 0 ft back, 0.02 s later | 4.7 s, 398 ft out |
| 115 mph | 14 deg | bounces, then to the wall | 2.42 s | 320 ft | 0 ft at 3.42 s | 11 mph | 4 ft back, 0.27 s later | 4.4 s, 389 ft out |
| 115 mph | 20 deg | bounces, then to the wall | 3.28 s | 396 ft | 1 ft at 3.34 s | 15 mph | 16 ft back, 0.89 s later | 5.3 s, 372 ft out |
| 115 mph | 28 deg | HOME RUN | - | 464 ft homer |  |  |  | - |
| 115 mph | 38 deg | HOME RUN | - | 483 ft homer |  |  |  | - |

### Triples Alley corner (+10 deg)
| Exit speed | Launch | Result | In the air | First touch | Up the wall | Off the wall at | Comes down from the wall | Ball dead at |
|---|---|---|---|---|---|---|---|---|
| 85 mph | 8 deg | lands in the park | 1.22 s | 137 ft |  |  |  | 5.0 s, 288 ft out |
| 85 mph | 14 deg | lands in the park | 1.90 s | 201 ft |  |  |  | 5.7 s, 349 ft out |
| 85 mph | 20 deg | lands in the park | 2.57 s | 253 ft |  |  |  | 6.1 s, 385 ft out |
| 85 mph | 28 deg | bounces, then to the wall | 3.42 s | 304 ft | 0 ft at 5.93 s | 4 mph | 0 ft back, 0.02 s later | 6.2 s, 419 ft out |
| 85 mph | 38 deg | bounces, then to the wall | 4.37 s | 335 ft | 2 ft at 6.28 s | 7 mph | 3 ft back, 0.40 s later | 7.3 s, 414 ft out |
| 95 mph | 8 deg | lands in the park | 1.32 s | 164 ft |  |  |  | 5.4 s, 334 ft out |
| 95 mph | 14 deg | lands in the park | 2.07 s | 239 ft |  |  |  | 5.7 s, 382 ft out |
| 95 mph | 20 deg | bounces, then to the wall | 2.82 s | 301 ft | 0 ft at 4.98 s | 6 mph | 0 ft back, 0.02 s later | 5.4 s, 418 ft out |
| 95 mph | 28 deg | bounces, then to the wall | 3.74 s | 358 ft | 6 ft at 4.82 s | 12 mph | 5 ft back, 0.43 s later | 6.5 s, 407 ft out |
| 95 mph | 38 deg | ground-rule double | 4.78 s | 391 ft |  |  |  | 5.9 s, 424 ft out |
| 105 mph | 8 deg | lands in the park | 1.42 s | 191 ft |  |  |  | 5.7 s, 380 ft out |
| 105 mph | 14 deg | bounces, then to the wall | 2.26 s | 280 ft | 0 ft at 4.79 s | 4 mph | 0 ft back, 0.02 s later | 5.1 s, 419 ft out |
| 105 mph | 20 deg | bounces, then to the wall | 3.06 s | 349 ft | 3 ft at 4.08 s | 15 mph | 3 ft back, 0.22 s later | 5.5 s, 408 ft out |
| 105 mph | 28 deg | bounces, then to the wall | 4.05 s | 411 ft | 3 ft at 4.19 s | 15 mph | 13 ft back, 1.08 s later | 6.5 s, 399 ft out |
| 105 mph | 38 deg | HOME RUN | - | 443 ft homer |  |  |  | - |
| 115 mph | 8 deg | bounces, then to the wall | 1.52 s | 220 ft | 0 ft at 5.25 s | 2 mph | 0 ft back, 0.02 s later | 5.4 s, 419 ft out |
| 115 mph | 14 deg | bounces, then to the wall | 2.42 s | 320 ft | 0 ft at 3.73 s | 12 mph | 1 ft back, 0.06 s later | 4.6 s, 414 ft out |
| 115 mph | 20 deg | bounces, then to the wall | 3.28 s | 396 ft | 5 ft at 3.61 s | 15 mph | 11 ft back, 0.81 s later | 5.7 s, 398 ft out |
| 115 mph | 28 deg | HOME RUN | - | 450 ft homer |  |  |  | - |
| 115 mph | 38 deg | HOME RUN | - | 508 ft homer |  |  |  | - |

### right field, the Arcade (+30 deg)
| Exit speed | Launch | Result | In the air | First touch | Up the wall | Off the wall at | Comes down from the wall | Ball dead at |
|---|---|---|---|---|---|---|---|---|
| 85 mph | 8 deg | lands in the park | 1.22 s | 137 ft |  |  |  | 5.0 s, 288 ft out |
| 85 mph | 14 deg | bounces, then to the wall | 1.90 s | 201 ft | 0 ft at 5.04 s | 3 mph | 0 ft back, 0.02 s later | 5.2 s, 343 ft out |
| 85 mph | 20 deg | bounces, then to the wall | 2.57 s | 253 ft | 0 ft at 4.12 s | 9 mph | 0 ft back, 0.07 s later | 4.8 s, 341 ft out |
| 85 mph | 28 deg | bounces, then to the wall | 3.42 s | 304 ft | 7 ft at 4.12 s | 12 mph | 5 ft back, 0.64 s later | 6.1 s, 333 ft out |
| 85 mph | 38 deg | bounces, then to the wall | 4.37 s | 335 ft | 5 ft at 4.56 s | 14 mph | 7 ft back, 1.16 s later | 7.0 s, 332 ft out |
| 95 mph | 8 deg | lands in the park | 1.32 s | 164 ft |  |  |  | 5.4 s, 334 ft out |
| 95 mph | 14 deg | bounces, then to the wall | 2.07 s | 239 ft | 0 ft at 3.74 s | 8 mph | 0 ft back, 0.02 s later | 4.3 s, 341 ft out |
| 95 mph | 20 deg | bounces, then to the wall | 2.82 s | 301 ft | 5 ft at 3.45 s | 15 mph | 4 ft back, 0.50 s later | 5.2 s, 333 ft out |
| 95 mph | 28 deg | OFF THE WALL on the fly | 3.80 s | the wall | 10 ft at 3.56 s | 31 mph | 3 ft back, 0.24 s later | 6.1 s, 328 ft out |
| 95 mph | 38 deg | HOME RUN | - | 379 ft homer |  |  |  | - |
| 105 mph | 8 deg | bounces, then to the wall | 1.42 s | 191 ft | 0 ft at 3.77 s | 8 mph | 0 ft back, 0.02 s later | 4.3 s, 341 ft out |
| 105 mph | 14 deg | bounces, then to the wall | 2.26 s | 280 ft | 1 ft at 3.07 s | 18 mph | 1 ft back, 0.12 s later | 4.5 s, 335 ft out |
| 105 mph | 20 deg | OFF THE WALL on the fly | 3.07 s | the wall | 2 ft at 3.01 s | 30 mph | 1 ft back, 0.07 s later | 5.2 s, 329 ft out |
| 105 mph | 28 deg | HOME RUN | - | 386 ft homer |  |  |  | - |
| 105 mph | 38 deg | HOME RUN | - | 438 ft homer |  |  |  | - |
| 115 mph | 8 deg | bounces, then to the wall | 1.52 s | 220 ft | 0 ft at 3.08 s | 13 mph | 0 ft back, 0.02 s later | 4.0 s, 339 ft out |
| 115 mph | 14 deg | bounces, then to the wall | 2.42 s | 320 ft | 3 ft at 2.71 s | 19 mph | 7 ft back, 0.60 s later | 4.7 s, 330 ft out |
| 115 mph | 20 deg | OFF THE WALL on the fly (OFF THE ARCADE) | 3.41 s | the wall | 23 ft at 2.75 s | 29 mph | 9 ft back, 0.66 s later | 6.0 s, 320 ft out |
| 115 mph | 28 deg | HOME RUN | - | 438 ft homer |  |  |  | - |
| 115 mph | 38 deg | HOME RUN | - | 501 ft homer |  |  |  | - |

### left field, the Porch (-35 deg)
| Exit speed | Launch | Result | In the air | First touch | Up the wall | Off the wall at | Comes down from the wall | Ball dead at |
|---|---|---|---|---|---|---|---|---|
| 85 mph | 8 deg | lands in the park | 1.22 s | 137 ft |  |  |  | 5.0 s, 288 ft out |
| 85 mph | 14 deg | lands in the park | 1.90 s | 201 ft |  |  |  | 5.7 s, 349 ft out |
| 85 mph | 20 deg | bounces, then to the wall | 2.57 s | 253 ft | 0 ft at 4.30 s | 6 mph | 0 ft back, 0.02 s later | 4.7 s, 348 ft out |
| 85 mph | 28 deg | bounces, then to the wall | 3.42 s | 304 ft | 7 ft at 4.25 s | 10 mph | 7 ft back, 0.54 s later | 5.9 s, 334 ft out |
| 85 mph | 38 deg | bounces, then to the wall | 4.37 s | 335 ft | 7 ft at 4.70 s | 11 mph | 13 ft back, 1.12 s later | 7.0 s, 329 ft out |
| 95 mph | 8 deg | lands in the park | 1.32 s | 164 ft |  |  |  | 5.4 s, 334 ft out |
| 95 mph | 14 deg | bounces, then to the wall | 2.07 s | 239 ft | 0 ft at 3.94 s | 5 mph | 0 ft back, 0.02 s later | 4.3 s, 348 ft out |
| 95 mph | 20 deg | bounces, then to the wall | 2.82 s | 301 ft | 4 ft at 3.56 s | 12 mph | 7 ft back, 0.41 s later | 5.0 s, 333 ft out |
| 95 mph | 28 deg | OFF THE WALL on the fly | 3.77 s | the wall | 5 ft at 3.65 s | 29 mph | 2 ft back, 0.12 s later | 5.9 s, 323 ft out |
| 95 mph | 38 deg | HOME RUN | - | 389 ft homer |  |  |  | - |
| 105 mph | 8 deg | bounces, then to the wall | 1.42 s | 191 ft | 0 ft at 3.97 s | 5 mph | 0 ft back, 0.02 s later | 4.3 s, 348 ft out |
| 105 mph | 14 deg | bounces, then to the wall | 2.26 s | 280 ft | 0 ft at 3.16 s | 11 mph | 0 ft back, 0.02 s later | 4.1 s, 340 ft out |
| 105 mph | 20 deg | bounces, then to the wall | 3.06 s | 349 ft | 1 ft at 3.09 s | 15 mph | 15 ft back, 0.84 s later | 5.0 s, 325 ft out |
| 105 mph | 28 deg | OFF THE WALL on the fly (OFF THE PORCH) | 4.20 s | the wall | 38 ft at 3.31 s | 25 mph | 18 ft back, 0.89 s later | 6.9 s, 298 ft out |
| 105 mph | 38 deg | HOME RUN | - | 428 ft homer |  |  |  | - |
| 115 mph | 8 deg | bounces, then to the wall | 1.52 s | 220 ft | 0 ft at 3.21 s | 9 mph | 0 ft back, 0.02 s later | 3.8 s, 345 ft out |
| 115 mph | 14 deg | bounces, then to the wall | 2.42 s | 320 ft | 4 ft at 2.79 s | 14 mph | 11 ft back, 0.55 s later | 4.5 s, 326 ft out |
| 115 mph | 20 deg | OFF THE WALL on the fly (OFF THE PORCH) | 3.40 s | the wall | 20 ft at 2.82 s | 25 mph | 14 ft back, 0.58 s later | 5.7 s, 302 ft out |
| 115 mph | 28 deg | HOME RUN | - | 432 ft homer |  |  |  | - |
| 115 mph | 38 deg | HOME RUN | - | 466 ft homer |  |  |  | - |
