// Recorded music and effects. Music: loop end (a whole number of bars), crossfade length, both in seconds.
// The crossfade blends the end of the loop back into its own opening, so there is no seam.
export const TRACKS={main:{end:22.5,x:.5},vex:{end:10.45,x:.4},volt:{end:12.79,x:.4},gold:{end:17.87,x:.4},jack:{end:14.28,x:.35},king:{end:16.37,x:.45},titan:{end:13.71,x:.45},phantom:{end:13.85,x:.45},crowd:{end:18.2,x:1.5}};
// Cues inside sfx.mp3: start and length. The reel has no usable recruitment sound (its window is silent), so that one stays synthesised.
export const CUES={punch:[.018,.58],slam:[.852,1.45],bell:[2.61,.72],power:[3.612,1.14],finisher:[5.012,3.0],menu:[8.385,.17],victory:[8.848,1.35]};
