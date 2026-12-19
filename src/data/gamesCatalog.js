import discoveredGames from './discoveredGames.json';

/**
 * Curated metadata keyed by the discovered folder name inside Games-all/.
 * Every entry preserves the exact game title, gameplay mechanics, controls,
 * instructions, and features inspected directly from the original source files.
 */
const GAME_METADATA = {
  'Stack Ball Smash': {
    id: 'stack-ball-smash',
    name: 'Stack Ball Smash',
    subtitle: 'Spiral Smash 3D',
    category: 'Arcade',
    secondaryTag: '3D Action',
    shortDescription:
      'Dive a bouncing soccer ball straight through spinning colorful spiral platforms and unleash Fever Mode to shatter hazard blocks.',
    description:
      'Stack Ball Smash (Spiral Smash 3D) is a crisp, high-speed Three.js helix crusher. Hold to slam your glossy soccer ball downward through rotating rings of beveled platforms in lime, mint, cyan, coral, and violet. Dodge dark hazard segments, charge the circular Fever ring to smash right through obstacles, and paint your way to the checkered finish!',
    image: '/images/stack-ball-smash.jpg',
    accent: {
      bg: 'bg-cyan-50',
      border: 'border-cyan-200/80',
      text: 'text-cyan-700',
      dot: 'bg-cyan-500',
      softGradient: 'from-cyan-50 via-emerald-50 to-white',
    },
    featured: true,
    isHero: false,
    recentlyAdded: true,
    addedRank: 1,
    levelsLabel: 'Progressive Stages',
    playersLabel: 'Single Player',
    difficulty: 'Easy – Hard',
    tech: 'Three.js · WebGL',
    controls: [
      { keys: ['Hold Click / Touch'], label: 'Smash downward through colorful slabs' },
      { keys: ['Hold Space', '↓'], label: 'Keyboard smash control' },
      { keys: ['R'], label: 'Restart current level' },
      { keys: ['Enter'], label: 'Start / Advance level' },
    ],
    instructions: [
      'Hold mouse click, touch, Space, or Down Arrow to dive straight down through bright spiral platform segments.',
      'Release right before hitting dark hazard wedges so your ball bounces safely until the gap rotates beneath you.',
      'Build continuous smash combos to fill the projected circular Fever ring around your ball.',
      'When Fever Mode activates, smash cleanly through even hazard blocks in a burst of glowing sparks and paint splatters.',
      'Reach the checkered finish disc at the bottom of the tower to trigger confetti and advance to the next color theme.',
    ],
    features: [
      'Vibrant rotating color themes from lime-mint-cyan to coral-rose-violet',
      'Projected circular Fever charge ring with unstoppable smash mode',
      'Glossy soccer ball texture, dynamic motion trail, and paint splatter bursts',
      'Smooth camera tracking, edge-flash impacts, and celebratory confetti',
      'Procedural popping, cracking, and shatter WebAudio sound effects',
      'Instant restart and responsive desktop/touch hold controls',
    ],
  },
  'Hexa Ring Sort': {
    id: 'hexa-ring-sort',
    name: 'Hexa Ring Sort',
    subtitle: '3D Hexa Cylinder Sort',
    category: 'Puzzle',
    secondaryTag: '3D Sort',
    shortDescription:
      'Sort candy-bright beveled hexagonal ring stacks across vertical 3D towers with crisp zipper-flip cascading animations.',
    description:
      'Hexa Ring Sort (Hexa Cylinder Sort) blends tactile 3D sheen with smart color-sorting logic. Tap towers to pick up matching top runs of glossy pink, yellow, blue, lime, orange, purple, crimson, cyan, and emerald beveled hex rings, flipping them cleanly onto empty pegs or matching colors until every tower is completely uniform.',
    image: '/images/hexa-ring-sort.jpg',
    accent: {
      bg: 'bg-fuchsia-50',
      border: 'border-fuchsia-200/80',
      text: 'text-fuchsia-700',
      dot: 'bg-fuchsia-500',
      softGradient: 'from-fuchsia-50 via-purple-50 to-white',
    },
    featured: true,
    isHero: false,
    recentlyAdded: true,
    addedRank: 2,
    levelsLabel: 'Infinite Levels',
    playersLabel: 'Single Player',
    difficulty: 'Progressive',
    tech: 'Three.js · WebGL',
    controls: [
      { keys: ['Click / Tap'], label: 'Select a tower and flip its top matching hex rings' },
      { keys: ['A / D', '← / →'], label: 'Shift focus between towers' },
    ],
    instructions: [
      'Tap any tower peg to lift its top contiguous stack of matching colored hexagonal rings.',
      'Tap another peg that is either empty or topped with the same color and has room to hold the stack.',
      'Enjoy smooth cascading zipper-flip animations as every ring arcs cleanly into place.',
      'Plan a few moves ahead so empty pegs stay open for tricky layered colors.',
      'Complete every single uniform tower to clear the level and unlock deeper infinite layouts.',
    ],
    features: [
      'Candy-glossy beveled 3D hexagonal ring geometry with studio environment lighting',
      'Solver-verified procedural generator guaranteeing every board is solvable',
      'Signature ascending-pitch plastic zipper-flip WebAudio cascade',
      'Smooth multi-ring flip arcs and soft contact shadows',
      'Infinite progressive scaling introducing up to 9 vivid colors',
      'Saved level progress with instant restart and mute toggles',
    ],
  },
  'Balloon Tower Sort': {
    id: 'balloon-tower-sort',
    name: 'Balloon Tower Sort',
    subtitle: '3D Latex Balloon Stack Puzzle',
    category: 'Puzzle',
    secondaryTag: '3D Sort',
    shortDescription:
      'Sort ultra-glossy 3D latex balloons into matching vertical columns over a sunlit wood table and sage studio wall.',
    description:
      'Balloon Tower Sort delivers a charming, ultra-tactile twist on classic sorting puzzles. Presented on a warm wooden tabletop against a serene sage-forest green backdrop, pick and move shiny 3D balloons in royal blue, sky blue, yellow, orange, red, green, pink, purple, peach, and teal until every column holds a single cheerful color.',
    image: '/images/balloon-tower-sort.jpg',
    accent: {
      bg: 'bg-rose-50',
      border: 'border-rose-200/80',
      text: 'text-rose-700',
      dot: 'bg-rose-500',
      softGradient: 'from-rose-50 via-emerald-50 to-white',
    },
    featured: false,
    isHero: false,
    recentlyAdded: true,
    addedRank: 3,
    levelsLabel: 'Infinite Levels',
    playersLabel: 'Single Player',
    difficulty: 'Casual – Medium',
    tech: 'Three.js · WebGL',
    controls: [
      { keys: ['Click / Tap'], label: 'Pick a balloon column, then tap target column' },
      { keys: ['← / →', 'A / D'], label: 'Pan camera view gently if needed' },
      { keys: ['Esc'], label: 'Cancel current balloon selection' },
    ],
    instructions: [
      'Inspect the tightly packed vertical columns of glossy colored latex balloons.',
      'Click or tap a column to lift the top balloon (or matching group) smoothly upward.',
      'Click an empty column or one whose top balloon matches the same color to drop them in.',
      'Use spare columns strategically to uncover trapped colors underneath.',
      'Match every column to a single solid balloon color to trigger the confetti celebration!',
    ],
    features: [
      'Custom procedural balloon matcap shading for realistic latex sheen and soft highlights',
      'Cozy warm wood tabletop and calming sage-green studio palette',
      '11 vibrant balloon colors with clean toon-3D specular depth',
      'Confetti celebration canvas and playful procedural audio cues',
      'Minimal clutter-free HUD with level and column counters',
      'Persistent level progress with quick restart and sound toggle',
    ],
  },
  'Melon Roll 3D': {
    id: 'melon-roll-3d',
    name: 'Melon Roll 3D',
    subtitle: '3D Valley Watermelon Runner',
    category: 'Arcade',
    secondaryTag: '3D Runner',
    shortDescription:
      'Roll a glossy striped watermelon down a sunny emerald valley track, grabbing pickups and racing to the finish arch.',
    description:
      'Melon Roll 3D drops you into a bright sunlit valley beneath drifting clouds and turquoise skies. Steer your plump striped watermelon smoothly across an elevated green runway, dodge hazards, scoop up glowing collectibles with floating score popups, and launch across the finish line in a shower of confetti.',
    image: '/images/melon-roll-3d.jpg',
    accent: {
      bg: 'bg-lime-50',
      border: 'border-lime-200/80',
      text: 'text-lime-700',
      dot: 'bg-lime-500',
      softGradient: 'from-lime-50 via-emerald-50 to-white',
    },
    featured: false,
    isHero: false,
    recentlyAdded: true,
    addedRank: 4,
    levelsLabel: 'Infinite Seeded',
    playersLabel: 'Single Player',
    difficulty: 'Casual',
    tech: 'Three.js · WebGL',
    controls: [
      { keys: ['Drag / Swipe'], label: 'Steer watermelon smoothly across the track' },
      { keys: ['A / D', '← / →'], label: 'Steer left & right' },
      { keys: ['Space', 'Enter'], label: 'Start / Continue to next level' },
      { keys: ['R'], label: 'Restart current level' },
      { keys: ['M'], label: 'Mute / Unmute audio' },
    ],
    instructions: [
      'Start rolling and drag or press A/D (Arrow keys) to steer your striped watermelon down the lane.',
      'Stay centered on the elevated green track and avoid knocking off the edges.',
      'Collect pickups along the run to trigger glowing popup boosts.',
      'Maintain smooth momentum through curves and platforms as you climb toward the finish arch.',
      'Cross the arch to celebrate with confetti and advance through infinite seeded valley levels.',
    ],
    features: [
      'Procedural striped watermelon skin texture with mottled rind and glossy highlights',
      'Cheerful sunny sky, clouds, and rolling green valley scenery',
      'Deterministic seeded PRNG generating endless replayable courses',
      'Confetti burst canvas, floating pickup popups, and procedural WebAudio',
      'Full keyboard shortcuts (R restart, M mute, Space/Enter advance)',
      'Saved progress across desktop and mobile browsers',
    ],
  },
  'Red Light Rush': {
    id: 'red-light-rush',
    name: 'Red Light Rush',
    subtitle: 'Red Light, Green Light 3D',
    category: 'Action',
    secondaryTag: 'Survival',
    shortDescription:
      'Sprint across a sunlit desert courtyard on green light and freeze dead in your tracks before the giant doll turns on red.',
    description:
      'Red Light Rush brings the tense classic reflex challenge to 3D. Guide your green-tracksuit runner across a sandy courtyard watched over by a giant rotating doll and pink-suited guards. Dash forward when the light turns green, stop immediately on red before the warning vignette locks in, and cross the finish line before time runs out!',
    image: '/images/red-light-rush.jpg',
    accent: {
      bg: 'bg-red-50',
      border: 'border-red-200/80',
      text: 'text-red-700',
      dot: 'bg-red-500',
      softGradient: 'from-red-50 via-amber-50 to-white',
    },
    featured: false,
    isHero: false,
    recentlyAdded: true,
    addedRank: 5,
    levelsLabel: 'Infinite Scaling',
    playersLabel: 'Single Player',
    difficulty: 'Medium – Hard',
    tech: 'Three.js · WebGL',
    controls: [
      { keys: ['Hold Click / Touch'], label: 'Sprint forward during Green Light' },
      { keys: ['Space', 'W', '↑'], label: 'Hold to run, release to freeze instantly' },
      { keys: ['A / D', '← / →'], label: 'Weave laterally between runners' },
      { keys: ['R'], label: 'Restart level' },
      { keys: ['M'], label: 'Toggle sound' },
    ],
    instructions: [
      'Hold Space, W, Up Arrow, or touch the screen to dash forward across the golden courtyard during Green Light.',
      'Listen for the rising mechanical whirr and warning double-tone cue signaling Red Light is coming.',
      'Release every movement control immediately when the red signal locks in — even a slight twitch triggers elimination.',
      'Steer left or right with A/D or Arrow keys while running to navigate around other runners.',
      'Cross the finish line before the timer expires to earn confetti and beat your saved best time!',
    ],
    features: [
      'Playful sunlit 3D courtyard with giant turning doll, guards, clouds, and horizon trees',
      'Clear audio-visual telegraphing with rising whirr, warning tone, and red vignette',
      'Procedural infinite level generator scaling track distance from 54 to 76 units',
      'Persistent level progress and personal best completion times',
      'Zero external asset dependencies with crisp procedural WebAudio',
      'Responsive hold-to-run controls for both keyboard and mobile touch',
    ],
  },
  'Crowd Clash 3D': {
    id: 'crowd-clash-3d',
    name: 'Crowd Clash 3D',
    subtitle: 'Night City Crowd Multiplier Runner',
    category: 'Action',
    secondaryTag: '3D Runner',
    shortDescription:
      'Lead a blue stickman squad across a neon night-city bridge through multiplier gates to overpower red rival crowds.',
    description:
      'Crowd Clash 3D puts you in command of an energetic blue stickman army racing across an elevated wood bridge framed by a dramatic neon-lit night city skyline. Pick the smartest green multiplier gates to grow your squad, survive clashes against crimson defenders, and charge across the checkered finish line with the biggest crowd possible.',
    image: '/images/crowd-clash-3d.jpg',
    accent: {
      bg: 'bg-sky-50',
      border: 'border-sky-200/80',
      text: 'text-sky-700',
      dot: 'bg-sky-600',
      softGradient: 'from-sky-50 via-indigo-50 to-white',
    },
    featured: true,
    isHero: false,
    recentlyAdded: true,
    addedRank: 6,
    levelsLabel: 'Infinite Levels',
    playersLabel: 'Single Player',
    difficulty: 'Easy – Medium',
    tech: 'Three.js · WebGL',
    controls: [
      { keys: ['Drag / Swipe'], label: 'Steer your blue crowd left & right' },
      { keys: ['A / D', '← / →'], label: 'Move squad laterally' },
      { keys: ['Space', 'Enter'], label: 'Start / Advance level' },
      { keys: ['R'], label: 'Restart current level' },
    ],
    instructions: [
      'Steer your running blue crowd toward the highest-value glowing green math gates (+ and ×).',
      'Avoid shrinking red gates and traps that subtract runners from your squad.',
      'Watch live floating 3D crowd count badges as your army swells across the bridge.',
      'Clash straight into opposing red crowds — outnumber them to clear the lane with paint splatters.',
      'Carry as many runners as possible past the checkered finish arch to celebrate with confetti!',
    ],
    features: [
      'Atmospheric starry night skyline with illuminated skyscrapers and rooftop beacons',
      'Dynamic live 3D crowd count badges and floating gate math popups',
      'Crisp light-wood elevated bridge track with glossy stickman runner physics',
      'Paint splatter clash effects and celebratory confetti bursts',
      'Seeded procedural level progression with clean minimal HUD',
      'Full keyboard and touch-drag support',
    ],
  },
  'Color Pour': {
    id: 'color-pour',
    name: 'Color Pour',
    subtitle: 'Potion Bottle Sort Puzzle',
    category: 'Puzzle',
    secondaryTag: 'Logic',
    shortDescription:
      'Pour glowing layered alchemy liquids between glass potion bottles until every bottle shines with one pure color.',
    description:
      'Color Pour is a mesmerizing liquid-sorting puzzle set against a deep midnight royal-indigo glow. Tilt sleek glass potion bottles topped with wooden cork stoppers to pour vivid royal blue, neon lime, hot pink, orange, gold, crimson, purple, and aqua layers smoothly into matching bottles until every flask is perfectly organized.',
    image: '/images/color-pour.jpg',
    accent: {
      bg: 'bg-violet-50',
      border: 'border-violet-200/80',
      text: 'text-violet-700',
      dot: 'bg-violet-500',
      softGradient: 'from-violet-50 via-indigo-50 to-white',
    },
    featured: false,
    isHero: false,
    recentlyAdded: true,
    addedRank: 7,
    levelsLabel: 'Infinite Levels',
    playersLabel: 'Single Player',
    difficulty: 'Progressive',
    tech: 'HTML5 Canvas',
    controls: [
      { keys: ['Click / Tap'], label: 'Select source bottle, then destination bottle' },
      { keys: ['Z'], label: 'Undo last pour move' },
      { keys: ['R'], label: 'Restart current level' },
    ],
    instructions: [
      'Tap a glass bottle to lift it, then tap another bottle with matching top liquid color or empty space.',
      'Only matching colors can be poured together, and the destination bottle must have room available.',
      'Use empty bottles thoughtfully as temporary mixing space for deeply layered potions.',
      'Hit Z anytime to undo a tricky move or tap Restart (R) for a fresh attempt.',
      'Fill every bottle with a single radiant glowing color to cork it cleanly and advance!',
    ],
    features: [
      'Gleaming curved glass potion bottles with realistic specular highlights and wooden corks',
      '9 luminous liquid color shades with silky pouring streams and sparkles',
      'Deep midnight indigo bokeh aesthetic for crisp high-contrast color clarity',
      'Built-in Undo (Z) history and instant level Restart (R)',
      'Minimal glassmorphic HUD with level indicator and sound toggle',
      'Zero external assets — crisp responsive HTML5 Canvas rendering',
    ],
  },
  'Glow Road': {
    id: 'glow-road',
    name: 'Glow Road',
    subtitle: '3D Neon Ball Runner',
    category: 'Endless Runner',
    secondaryTag: '3D Neon',
    shortDescription:
      'Speed an electric neon-green ball down a glowing sky road through pulsing speed gates and radiant ring hoops.',
    description:
      'Glow Road launches a blazing neon-lime sphere down an elevated futuristic track bathed in emerald energy. Steer cleanly past dark contrast obstacles, thread through pulsing geometric gates, keep your rhythm as velocity climbs, and trigger neon confetti showers across level finishes.',
    image: '/images/glow-road.jpg',
    accent: {
      bg: 'bg-emerald-50',
      border: 'border-emerald-200/80',
      text: 'text-emerald-700',
      dot: 'bg-emerald-500',
      softGradient: 'from-emerald-50 via-lime-50 to-white',
    },
    featured: false,
    isHero: false,
    recentlyAdded: true,
    addedRank: 8,
    levelsLabel: 'Infinite Seeded',
    playersLabel: 'Single Player',
    difficulty: 'Medium',
    tech: 'Three.js · WebGL',
    controls: [
      { keys: ['Drag / Swipe'], label: 'Steer glowing ball left & right' },
      { keys: ['A / D', '← / →'], label: 'Keyboard lane steering' },
      { keys: ['P', 'Esc'], label: 'Pause / Resume run' },
    ],
    instructions: [
      'Steer the luminous neon-lime ball smoothly along the elevated glowing road.',
      'Pass through glowing green bonus gates and avoid dark hazard obstacles that trigger a hit flash.',
      'Stay sharp as the track twists and pace accelerates across seeded procedural stages.',
      'Use the Pause button anytime for a quick break without losing your run.',
      'Cross each stage finish line to burst emerald confetti and advance further down Glow Road.',
    ],
    features: [
      'High-contrast electric neon-lime palette with glowing rails and sky backdrop',
      'Dynamic green/red feedback screen flashes and confetti celebration canvas',
      'Deterministic seeded procedural level generator',
      'Dedicated pause & sound toggle controls in a sleek minimal HUD',
      'Smooth responsive touch drag and keyboard steering',
      'Fast 60fps WebGL rendering inside a single lightweight bundle',
    ],
  },
  'Find the Gold': {
    id: 'find-the-gold',
    name: 'Find the Gold',
    subtitle: 'Cup Shuffle Precision Game',
    category: 'Skill',
    secondaryTag: 'Focus',
    shortDescription:
      'Keep your eyes locked on the radiant golden ball as sleek shuffling cups trade places faster each round.',
    description:
      'Find the Gold is a sleek, high-drama spotlight shell-shuffle challenge. Watch the dazzling golden sphere hide beneath a metallic cup on a dark-teal stage, track rapid crisscrossing swaps with sharp focus, and pick the winning cup to advance as shuffle speed and complexity ramp up.',
    image: '/images/find-the-gold.jpg',
    accent: {
      bg: 'bg-amber-50',
      border: 'border-amber-200/80',
      text: 'text-amber-700',
      dot: 'bg-amber-500',
      softGradient: 'from-amber-50 via-teal-50 to-white',
    },
    featured: false,
    isHero: false,
    recentlyAdded: true,
    addedRank: 9,
    levelsLabel: 'Progressive Rounds',
    playersLabel: 'Single Player',
    difficulty: 'Easy – Expert',
    tech: 'HTML5 Canvas',
    controls: [
      { keys: ['Click / Tap'], label: 'Choose the cup hiding the gold ball' },
      { keys: ['Enter', 'Space'], label: 'Start next round or retry quickly' },
    ],
    instructions: [
      'Watch closely as the cup lifts to reveal the radiant golden sphere underneath.',
      'Keep your eyes locked on that exact cup as the rapid shuffle sequence weaves left and right.',
      'When motion stops, click or tap the cup you believe hides the golden ball.',
      'Correct picks burst golden-and-cyan sparks and raise the swap speed on the next level.',
      'Use Restart or Space/Enter between rounds to sharpen your streak!',
    ],
    features: [
      'Moody dark-teal spotlight stage with soft floor shadows and gleaming reflections',
      'Radiant golden sphere and celebratory gold & aqua particle bursts',
      'Smart procedural move-plan generator avoiding repetitive back-to-back swaps',
      'Escalating shuffle speed and tricky fake-out rhythms across levels',
      'Instant restart and mute buttons in a clean glassmorphic top HUD',
      'Ultra-responsive pointer, touch, and keyboard input',
    ],
  },
  'Runner-Game': {
    id: 'starlight-hop',
    name: 'Starlight Hop',
    subtitle: '3D Endless Tile Runner',
    category: 'Endless Runner',
    secondaryTag: '3D WebGL',
    shortDescription:
      'Hop across glowing floating tiles over a moonlit fantasy river, collect golden diamonds, and chase high scores.',
    description:
      'Starlight Hop is a vibrant Three.js 3D endless tile-hopping runner set beneath a starry moonlit sky. Guide your adventurer across cyan-rimmed and lavender floating platforms above reflective canyon waters, chain PERFECT center landings for bonus points, and gather glowing golden diamonds while the pace builds.',
    image: '/images/starlight-hop.jpg',
    accent: {
      bg: 'bg-indigo-50',
      border: 'border-indigo-200/80',
      text: 'text-indigo-700',
      dot: 'bg-indigo-500',
      softGradient: 'from-indigo-50 via-blue-50 to-white',
    },
    featured: true,
    isHero: true,
    recentlyAdded: false,
    addedRank: 11,
    levelsLabel: 'Endless',
    playersLabel: 'Single Player',
    difficulty: 'Easy – Hard',
    tech: 'Three.js · WebGL',
    controls: [
      { keys: ['A', 'D'], label: 'Move Left / Right' },
      { keys: ['←', '→'], label: 'Steer Between Tiles' },
      { keys: ['Space', '↑'], label: 'Jump (Hold for higher arc)' },
      { keys: ['Swipe', 'Tap'], label: 'Touch Controls on Mobile' },
    ],
    instructions: [
      'Press Play Now to start hopping along the glowing floating tile path.',
      'Steer left or right with A/D, Arrow keys, or swipe/on-screen D-pad on mobile.',
      'Press Space or tap to leap cleanly onto upcoming cyan and purple tiles — hold briefly for a longer jump.',
      'Land close to the center of a tile to trigger PERFECT bonus callouts and build higher scores.',
      'Collect floating golden diamonds to increase your total treasure and beat your saved best score.',
    ],
    features: [
      'Smooth 60fps Three.js 3D world with dynamic moonlight reflections',
      'Glowing tile pool with fireflies, crystal clusters, and mushroom forests',
      'Variable jump height, jump buffering, and responsive air steering',
      'Persistent Best Score and Total Diamonds tracking',
      'Full mobile swipe and on-screen directional controls',
      'Procedural sound effects with instant mute toggle and pause menu',
    ],
  },
  'Wood Screw Puzzle': {
    id: 'wood-screw-puzzle',
    name: 'Wood Screw Puzzle',
    subtitle: 'Tactile Physics Unscrew Puzzle',
    category: 'Puzzle',
    secondaryTag: 'Physics',
    shortDescription:
      'Remove and relocate brushed-steel screws to swing and drop colorful layered wooden plates off the board.',
    description:
      'Wood Screw Puzzle brings satisfying workshop mechanics to your browser. Unfasten shiny metal screws pinning vibrant red, green, yellow, purple, teal, and blue wooden bars, crosses, and rings onto a crafted walnut board. Move screws into open holes so gravity swings, pivots, and drops every overlapping plate cleanly away.',
    image: '/images/wood-screw-puzzle.jpg',
    accent: {
      bg: 'bg-amber-50',
      border: 'border-amber-200/80',
      text: 'text-amber-700',
      dot: 'bg-amber-500',
      softGradient: 'from-amber-50 via-orange-50 to-white',
    },
    featured: true,
    isHero: false,
    recentlyAdded: false,
    addedRank: 10,
    levelsLabel: 'Infinite Levels',
    playersLabel: 'Single Player',
    difficulty: 'Progressive',
    tech: 'HTML5 Canvas · Physics',
    controls: [
      { keys: ['Click / Tap'], label: 'Select a screw, then tap an open hole to move it' },
      { keys: ['P', 'Esc'], label: 'Pause / Resume Game' },
      { keys: ['R'], label: 'Restart Current Level' },
    ],
    instructions: [
      'Study which wooden plates overlap and look for open circular mounting holes on the board.',
      'Click or tap a screw to unscrew it, then click any unobstructed open hole to place it.',
      'Watch real-time physics swing and drop loosened wooden bars, crosses, and rings off the board.',
      'Make sure plates clear the hole edges completely before placing a screw inside.',
      'Clear every single plate before the optional countdown timer expires — tap the timer pill anytime to toggle it ON/OFF.',
    ],
    features: [
      'Handcrafted milestone levels plus infinite guaranteed-solvable procedural layouts',
      'Realistic wood grain, beveled edges, shadows, and spark particle effects',
      'Accurate pivot and gravity simulation for overlapping wooden plates',
      'Optional 2-minute countdown timer that can be toggled right from the HUD',
      'Synthesized procedural audio effects with mute support',
      'Clean pause overlay, instant restart, and saved level progress',
    ],
  },
  'Arrow Escape': {
    id: 'arrow-escape',
    name: 'Arrow Escape',
    subtitle: 'Minimalist Grid Logic Puzzle',
    category: 'Puzzle',
    secondaryTag: 'Strategy',
    shortDescription:
      'Untangle interlocking snake-like directional arrows across a crisp dot grid without colliding into blockers.',
    description:
      'Arrow Escape is a calm, sharp, minimalist logic puzzle set on a pure-white dot grid. Every puzzle is built in reverse to guarantee 100% solvability. Tap unblocked dark-navy directional arrows to watch them glide smoothly off the grid in electric cobalt blue — but tap a blocked path and you lose one of your lives!',
    image: '/images/arrow-escape.jpg',
    accent: {
      bg: 'bg-blue-50',
      border: 'border-blue-200/80',
      text: 'text-blue-700',
      dot: 'bg-blue-600',
      softGradient: 'from-blue-50 via-slate-50 to-white',
    },
    featured: true,
    isHero: false,
    recentlyAdded: false,
    addedRank: 12,
    levelsLabel: 'Infinite (up to 16×16)',
    playersLabel: 'Single Player',
    difficulty: 'Progressive',
    tech: 'HTML5 Canvas',
    controls: [
      { keys: ['Click / Tap'], label: 'Launch an arrow along its facing direction' },
      { keys: ['Enter', 'Space'], label: 'Advance to next level or retry' },
    ],
    instructions: [
      'Inspect the arrowhead direction of each interlocking snake path on the white dot grid.',
      'Find an arrow whose forward path to the edge of the board is completely clear.',
      'Tap or click it to watch it turn cobalt blue and slide smoothly off the board.',
      'Avoid tapping blocked arrows — each bump costs one heart life.',
      'Clear every arrow on the grid to trigger celebratory confetti and advance to a larger, trickier board.',
    ],
    features: [
      'Reverse-built procedural generator guaranteeing every level is solvable',
      'Smooth snake-slide polyline animations with crisp dot-ripple feedback',
      'Infinite difficulty scaling up to dense 16×16 interlocking grids',
      'Progressive arrow exit speed as you advance across levels',
      'Clean distraction-free aesthetic with persistent level progress',
      'Built-in lives indicator with satisfying win and retry dialogs',
    ],
  },
  'Run to Fit': {
    id: 'run-to-fit',
    name: 'Run to Fit',
    subtitle: 'Body 3D Runway Runner',
    category: 'Arcade',
    secondaryTag: '3D Runner',
    shortDescription:
      'Steer along a sunny sky-blue runway, pick veggies and workouts over junk food, and hit the green scale target.',
    description:
      'Run to Fit (Body 3D Runner) is a playful, upbeat 3D runner set high above the clouds. Steer your runner left and right across a crisp white-and-sky-blue striped runway, choosing healthy pickups like broccoli, tomatoes, cucumbers, dumbbells, jump ropes, and treadmills — while dodging burgers, hot dogs, cola, and sundaes to land inside the green target zone on the finish scale!',
    image: '/images/run-to-fit.jpg',
    accent: {
      bg: 'bg-sky-50',
      border: 'border-sky-200/80',
      text: 'text-sky-700',
      dot: 'bg-sky-500',
      softGradient: 'from-sky-50 via-cyan-50 to-white',
    },
    featured: true,
    isHero: false,
    recentlyAdded: false,
    addedRank: 13,
    levelsLabel: 'Infinite Levels',
    playersLabel: 'Single Player',
    difficulty: 'Casual',
    tech: 'Three.js · WebGL',
    controls: [
      { keys: ['Drag / Swipe'], label: 'Steer runner smoothly across the runway' },
      { keys: ['A', 'D'], label: 'Move Left / Right' },
      { keys: ['←', '→'], label: 'Steer with Arrow Keys' },
      { keys: ['Space', 'Enter'], label: 'Start / Continue Level' },
      { keys: ['P', 'Esc'], label: 'Pause Game' },
    ],
    instructions: [
      'Tap or press Space/Enter to start running down the sunny sky-blue runway.',
      'Steer toward healthy pickups (broccoli, cucumbers, tomatoes, dumbbells, jump ropes, treadmills) to slim down.',
      'Dodge heavy fast-food treats (burgers, stacked burgers, hot dogs, cola, ice cream sundaes).',
      'Watch your runner morph dynamically in real time as you approach the 0–200 weigh-in scale.',
      'Land inside the green "Up to standard" zone at the finish to earn +200 coins and unlock outfits!',
    ],
    features: [
      'Dynamic real-time 3D character body morphing and outfit unlocks',
      'Deterministic seeded infinite levels with varied food & fitness layouts',
      'Working finish scale dial (52–190) with green target arc indicator',
      'Reward coin bank (+200 per win) and rainbow confetti celebration',
      'Procedural WebAudio sound effects with zero external asset loading',
      'Smooth touch drag, keyboard, and pause support across all screens',
    ],
  },
  'Ring Rush': {
    id: 'ring-rush',
    name: 'Ring Rush',
    subtitle: '3D Glossy Pool Obstacle Runner',
    category: 'Arcade',
    secondaryTag: '3D Runner',
    shortDescription:
      'Race a bouncy blue ring character across a sunny pool track, dodging spiked balls, pipes, and swinging gates.',
    description:
      'Ring Rush is a bright, glossy hyper-casual 3D runner set above shimmering pool water with cellular caustic ripples. Dash along the icy-white elevated track as a cheerful blue ring character with tiny antennae, shifting between thin, medium, and thick ring sizes while weaving past yellow pink-spiked spheres, curved blue pipes, spinning poles, and chevron gates.',
    image: '/images/ring-rush.jpg',
    accent: {
      bg: 'bg-pink-50',
      border: 'border-pink-200/80',
      text: 'text-pink-700',
      dot: 'bg-pink-500',
      softGradient: 'from-pink-50 via-sky-50 to-white',
    },
    featured: false,
    isHero: false,
    recentlyAdded: false,
    addedRank: 14,
    levelsLabel: 'Multi-Stage',
    playersLabel: 'Single Player',
    difficulty: 'Medium',
    tech: 'Three.js · WebGL',
    controls: [
      { keys: ['Drag / Swipe'], label: 'Steer left & right across the runway' },
      { keys: ['A', 'D'], label: 'Steer Left / Right' },
      { keys: ['←', '→'], label: 'Steer with Arrow Keys' },
    ],
    instructions: [
      'Hold and drag horizontally (or use A/D and Arrow keys) to guide your blue ring runner forward.',
      'Weave between giant curved blue side pipes and parallel tube sets lining the water track.',
      'Dodge yellow spiked spheres, swinging pink-striped double chevron gates, floor bars, and spinner poles.',
      'Adapt to your ring character’s dynamic thin, medium, and thick size changes.',
      'Cross the checkered finish line cleanly to advance to the next level!',
    ],
    features: [
      'Vibrant glossy daylight pool visuals with animated Voronoi water caustics',
      'Expressive 3D ring character with swinging arms, bouncy feet, and antennae',
      'Varied obstacle courses: spiked balls, curved pipes, floor bars, and spinner poles',
      'Dynamic player size scaling (thin, medium, and thick states)',
      'Instant restart and seamless level progression',
      'Responsive pointer drag and keyboard steering',
    ],
  },
  'Sky Neck Run': {
    id: 'sky-neck-run',
    name: 'Sky Neck Run',
    subtitle: 'Long Neck Ring Runner',
    category: 'Endless Runner',
    secondaryTag: '3D Action',
    shortDescription:
      'Stack glowing colored rings to stretch your neck sky-high, activate Fever Mode ziplines, and beat giant landmarks.',
    description:
      'Sky Neck Run (Long Neck Ring Runner) turns bright daylight platforming into a towering challenge. Steer along an orange-railed sky track above sparkling caustic pool water, scoop up electric blue, orange, and green rings to grow your neck impossibly tall, avoid coral brick hazards, grab 3 golden keys, and launch into purple-and-cyan Fever Mode to compare your height with a Giraffe, T-Rex, and Moai statue!',
    image: '/images/sky-neck-run.jpg',
    accent: {
      bg: 'bg-emerald-50',
      border: 'border-emerald-200/80',
      text: 'text-emerald-700',
      dot: 'bg-emerald-500',
      softGradient: 'from-emerald-50 via-sky-50 to-white',
    },
    featured: false,
    isHero: false,
    recentlyAdded: false,
    addedRank: 15,
    levelsLabel: 'Progressive Levels',
    playersLabel: 'Single Player',
    difficulty: 'Easy – Medium',
    tech: 'Three.js · WebGL',
    controls: [
      { keys: ['Drag / Swipe'], label: 'Steer left & right to collect rings' },
      { keys: ['A', 'D'], label: 'Move Left / Right' },
      { keys: ['←', '→'], label: 'Move with Arrow Keys' },
      { keys: ['Enter', 'Space'], label: 'Continue / Retry after a run' },
    ],
    instructions: [
      'Run forward along the elevated sky track and steer left or right to collect glowing blue, orange, and green rings.',
      'Each matching ring extends your runner’s neck taller — dodge coral brick walls that knock rings away.',
      'Fill the tapered vertical FEVER gauge on the left to trigger speed-boosting Fever Mode and soar down the zipline.',
      'Gather all 3 golden keys along the course to fill your top-right key counter.',
      'At the finish pedestal, watch your neck height measure up against giant icons like a Giraffe, T-Rex, and Moai statue!',
    ],
    features: [
      'Dynamic sky-high stacked ring neck physics and cap-wearing 3D runner',
      'Full Fever Mode transformation shifting sky, fog, city skyline, and rails to neon purple & cyan',
      'Zipline bonus sections with radial speed lines and floating popups',
      'Collectible 3-key badge tracker and level progress bar with checkered flag',
      'Fun height-comparison finale featuring Giraffe, T-Rex, and Moai monuments',
      'Procedural caustic water textures and WebAudio sound effects',
    ],
  },
};

function humanizeFolderName(folderName) {
  return folderName
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, (ch) => ch.toUpperCase());
}

/**
 * Merges auto-discovered Games-all entries with curated metadata.
 * Any newly dropped folder inside Games-all automatically appears in the hub
 * with sensible defaults without breaking the app.
 */
export const GAMES_CATALOG = discoveredGames
  .map((entry) => {
    const meta = GAME_METADATA[entry.folderName];
    if (meta) {
      return {
        ...meta,
        folderName: entry.folderName,
        slug: meta.id || entry.slug,
        playUrl: entry.playUrl,
        buildType: entry.buildType,
        lastModified: entry.lastModified,
        htmlTitle: entry.htmlTitle,
      };
    }

    return {
      id: entry.slug,
      slug: entry.slug,
      folderName: entry.folderName,
      name: humanizeFolderName(entry.folderName),
      subtitle: 'Original Browser Game',
      category: 'Arcade',
      secondaryTag: 'HTML5',
      shortDescription: `Play ${humanizeFolderName(entry.folderName)} directly inside Aarhi Games.`,
      description: `Discovered automatically inside Games-all/${entry.folderName}. Launch the game below to play the original version.`,
      image: '/images/hub-hero.jpg',
      accent: {
        bg: 'bg-slate-50',
        border: 'border-slate-200',
        text: 'text-slate-700',
        dot: 'bg-slate-500',
        softGradient: 'from-slate-50 to-white',
      },
      featured: false,
      isHero: false,
      recentlyAdded: true,
      addedRank: 99,
      levelsLabel: 'Standard',
      playersLabel: 'Single Player',
      difficulty: 'Varies',
      tech: 'HTML5',
      controls: [{ keys: ['Mouse / Touch'], label: 'Standard game controls' }],
      instructions: ['Click Play Now to launch the original game.'],
      features: ['Auto-discovered directly from Games-all folder'],
      playUrl: entry.playUrl,
      buildType: entry.buildType,
      lastModified: entry.lastModified,
      htmlTitle: entry.htmlTitle,
    };
  })
  .sort((a, b) => a.addedRank - b.addedRank);

export const CATEGORIES = [
  'All',
  ...Array.from(new Set(GAMES_CATALOG.map((g) => g.category))),
];

export const HERO_GAME =
  GAMES_CATALOG.find((g) => g.isHero) || GAMES_CATALOG[0] || null;

export const FEATURED_GAMES = GAMES_CATALOG.filter((g) => g.featured);

export const RECENTLY_ADDED_GAMES = [...GAMES_CATALOG]
  .sort((a, b) => a.addedRank - b.addedRank)
  .slice(0, 6);

export function getGameBySlug(slug) {
  return GAMES_CATALOG.find((g) => g.slug === slug) || null;
}

export function getRelatedGames(game, limit = 3) {
  if (!game) return [];
  const sameCategory = GAMES_CATALOG.filter(
    (g) => g.slug !== game.slug && g.category === game.category
  );
  const others = GAMES_CATALOG.filter(
    (g) => g.slug !== game.slug && g.category !== game.category
  );
  return [...sameCategory, ...others].slice(0, limit);
}
