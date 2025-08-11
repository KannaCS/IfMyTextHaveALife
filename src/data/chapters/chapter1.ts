// Chapter 1: "First Flutter" - Complete story content
// "If My Text Have A Life" Interactive Story

import type { ChapterContentFull, StorySceneContent } from '@/types/storyContent';
import type { EmotionalState } from '@/types/animation';

// Scene 1.1: The Stillness
const SCENE_1_1_THE_STILLNESS: StorySceneContent = {
  id: 'the-stillness',
  chapterId: 1,
  title: 'The Stillness',
  duration: 30,
  emotionalArc: ['neutral', 'contemplative'],
  
  content: {
    mainNarration: `In the beginning, there was nothing but the void. A perfect, infinite expanse of digital nothingness stretched endlessly in all directions. No pixels flickered. No cursors blinked. No thoughts stirred.

    And then... something changed.
    
    A single character materialized in the center of this emptiness—the letter 'I'—standing alone against the infinite black, unaware of its own existence, motionless as stone.`,
    
    characterDialogues: [],
  },

  animationSequence: {
    backgroundAnimations: [
      {
        target: '.scene-background',
        animation: 'breathing',
        startTime: 0,
        duration: 30,
        loop: true,
      },
    ],
    characterAnimations: [
      {
        characterId: 'protagonist-i',
        animation: 'awakening',
        startTime: 5,
        duration: 0.8,
        options: { 
          from: { opacity: 0, scale: 0.8, rotation: 0 },
          to: { opacity: 1, scale: 1, rotation: 0 },
        },
      },
    ],
    sceneTransitions: {
      entryAnimation: {
        type: 'fade',
        duration: 2,
      },
      exitAnimation: {
        type: 'fade',
        duration: 1,
      },
    },
  },

  interactions: [
    {
      id: 'disturb-silence',
      type: 'click',
      target: '.scene-background',
      required: false,
      description: 'Click anywhere to disturb the silence',
      accessibilityLabel: 'Click to create ripples in the digital void',
      response: {
        animationType: 'interaction',
        progressIncrement: 0.1,
      },
    },
  ],

  adaptations: {
    reducedMotion: {
      alternativeNarration: 'A letter "I" appears in the center of the screen, completely still.',
      staticDescriptions: [
        'The scene opens with a black screen',
        'The letter "I" appears in the center, using Times New Roman font',
        'The letter remains completely motionless for several seconds',
      ],
      keyAnimationDescriptions: [
        'The letter fades in slowly from transparent to fully visible',
      ],
    },
    mobile: {
      touchOptimizations: {
        tapTarget: 'expanded',
        gestureEnabled: true,
      },
    },
    screenReader: {
      detailedDescriptions: [
        'Scene opens in complete silence and darkness',
        'A single letter "I" appears in serif font, positioned at screen center',
        'The letter appears motionless, as if frozen in time',
      ],
      navigationCues: [
        'Scene will progress automatically after 30 seconds, or tap screen to continue',
      ],
    },
  },

  technical: {
    preloadAssets: ['protagonist-i'],
    performanceHints: {
      maxSimultaneousAnimations: 2,
      criticalAnimations: ['protagonist-i-fade-in'],
      deferableAnimations: ['background-subtle-breathing'],
    },
    memoryManagement: {
      cleanupTriggers: ['scene-exit'],
      retainElements: ['protagonist-i'],
    },
  },
};

// Scene 1.2: The First Twitch
const SCENE_1_2_THE_FIRST_TWITCH: StorySceneContent = {
  id: 'the-first-twitch',
  chapterId: 1,
  title: 'The First Twitch',
  duration: 45,
  emotionalArc: ['neutral', 'contemplative', 'anxious'],
  
  content: {
    mainNarration: `For eons, or perhaps microseconds—time has no meaning in digital space—the letter remained perfectly still. But deep within its serifs, something began to stir.

    A spark. A flicker. The faintest suggestion of... awareness?
    
    And then it happened: the letter trembled.
    
    Just barely—a microscopic vibration that sent ripples through the surrounding void. For the first time in its existence, the letter was not quite the same as it had been the moment before.`,
    
    characterDialogues: [],
  },

  animationSequence: {
    backgroundAnimations: [
      {
        target: '.void-ripples',
        animation: 'interaction',
        startTime: 20,
        duration: 5,
      },
    ],
    characterAnimations: [
      {
        characterId: 'protagonist-i',
        animation: 'breathing',
        startTime: 10,
        duration: 35,
        options: { 
          scale: { from: 0.98, to: 1.02 },
          duration: 4,
          loop: true,
        },
      },
    ],
    sceneTransitions: {
      entryAnimation: {
        type: 'fade',
        duration: 1,
      },
      exitAnimation: {
        type: 'fade',
        duration: 1,
      },
    },
  },

  interactions: [
    {
      id: 'encourage-movement',
      type: 'hover',
      target: '#protagonist-i',
      required: false,
      description: 'Hover over the letter to encourage its awakening',
      accessibilityLabel: 'Focus on the letter I to encourage its first movements',
      response: {
        animationType: 'interaction',
        characterReactions: [
          {
            characterId: 'protagonist-i',
            reaction: 'interaction',
            delay: 0.1,
          },
        ],
        progressIncrement: 0.15,
      },
    },
    {
      id: 'click-encouragement',
      type: 'click',
      target: '#protagonist-i',
      triggerTime: 20,
      required: false,
      description: 'Click the letter to encourage its awakening',
      accessibilityLabel: 'Click the letter I to help it become more animated',
      response: {
        animationType: 'interaction',
        characterReactions: [
          {
            characterId: 'protagonist-i',
            reaction: 'interaction',
          },
        ],
        progressIncrement: 0.2,
        unlocks: ['heartbeat-sound'],
      },
    },
  ],

  adaptations: {
    reducedMotion: {
      alternativeNarration: 'The letter "I" shows the first signs of consciousness with subtle changes in brightness.',
      staticDescriptions: [
        'The letter begins to show very subtle movement',
        'Small trembling motions indicate the beginning of consciousness',
        'The letter appears to be becoming aware of itself',
      ],
      keyAnimationDescriptions: [
        'Letter brightness fluctuates slightly, suggesting a heartbeat',
        'Microscopic trembling indicates emerging consciousness',
      ],
    },
    mobile: {
      simplifiedInteractions: ['tap-encouragement'],
      touchOptimizations: {
        hapticFeedback: true,
      },
    },
    screenReader: {
      detailedDescriptions: [
        'The letter begins showing signs of consciousness',
        'Subtle movements suggest awakening awareness',
        'The character appears to be discovering it can move',
      ],
      navigationCues: [
        'Interact with the letter to help it awaken',
        'Scene continues automatically, interactions are optional',
      ],
    },
  },

  technical: {
    preloadAssets: ['heartbeat-sound', 'void-ripples'],
    performanceHints: {
      maxSimultaneousAnimations: 3,
      criticalAnimations: ['protagonist-i-breathing'],
      deferableAnimations: ['void-ripples'],
    },
    memoryManagement: {
      cleanupTriggers: ['scene-exit'],
      retainElements: ['protagonist-i'],
    },
  },
};

// Scene 1.3: The Awakening
const SCENE_1_3_THE_AWAKENING: StorySceneContent = {
  id: 'the-awakening',
  chapterId: 1,
  title: 'The Awakening',
  duration: 90,
  emotionalArc: ['anxious', 'excited', 'joyful', 'contemplative'],
  
  content: {
    mainNarration: `The trembling grew stronger. What started as the faintest quiver became a deliberate movement, then experimentation, then play.
    
    The letter stretched itself taller, then compressed shorter. It rotated slowly, as if looking around its empty domain for the first time. Each movement brought new sensations, new possibilities.
    
    And then came the moment of true awakening—when thought became word.`,
    
    characterDialogues: [
      {
        characterId: 'protagonist-i',
        text: 'I...',
        timing: 30,
        animationCues: ['letter-by-letter-reveal', 'hesitant-scale'],
      },
      {
        characterId: 'protagonist-i',
        text: 'I... am...',
        timing: 50,
        animationCues: ['growing-confidence', 'breathing-deeper'],
      },
      {
        characterId: 'protagonist-i',
        text: 'I think... therefore I am?',
        timing: 70,
        animationCues: ['questioning-tilt', 'realization-glow'],
      },
    ],
  },

  animationSequence: {
    backgroundAnimations: [
      {
        target: '.consciousness-particles',
        animation: 'awakening',
        startTime: 25,
        duration: 40,
      },
    ],
    characterAnimations: [
      {
        characterId: 'protagonist-i',
        animation: 'awakening',
        startTime: 0,
        duration: 25,
        options: {
          sequence: [
            { scaleY: { from: 0.8, to: 1.4 }, duration: 3 },
            { rotation: 360, duration: 4 },
            { opacity: { from: 0.3, to: 1.0 }, duration: 2 },
            { y: -10, duration: 1, ease: 'bounce.out' },
          ],
        },
      },
      {
        characterId: 'protagonist-i',
        animation: 'morphing',
        startTime: 30,
        duration: 5,
        options: { 
          textReveal: 'I...',
          letterByLetter: true,
        },
      },
      {
        characterId: 'protagonist-i',
        animation: 'morphing',
        startTime: 50,
        duration: 8,
        options: { 
          textReveal: 'I... am...',
          letterByLetter: true,
        },
      },
      {
        characterId: 'protagonist-i',
        animation: 'morphing',
        startTime: 70,
        duration: 12,
        options: { 
          textReveal: 'I think... therefore I am?',
          letterByLetter: true,
        },
      },
    ],
    sceneTransitions: {
      entryAnimation: {
        type: 'fade',
        duration: 1,
      },
      exitAnimation: {
        type: 'fade',
        duration: 1.5,
      },
    },
  },

  interactions: [
    {
      id: 'encourage-thinking',
      type: 'click',
      target: '#protagonist-i',
      triggerTime: 15,
      required: false,
      description: 'Click to encourage the letter\'s experimentation',
      accessibilityLabel: 'Click the letter to help it discover its abilities',
      response: {
        animationType: 'interaction',
        characterReactions: [
          {
            characterId: 'protagonist-i',
            reaction: 'interaction',
          },
        ],
        progressIncrement: 0.15,
      },
    },
    {
      id: 'celebrate-consciousness',
      type: 'click',
      target: '.consciousness-particles',
      triggerTime: 70,
      required: false,
      description: 'Click the sparkles of consciousness',
      accessibilityLabel: 'Interact with the consciousness particles surrounding the letter',
      response: {
        animationType: 'interaction',
        progressIncrement: 0.1,
      },
    },
  ],

  adaptations: {
    reducedMotion: {
      alternativeNarration: 'The letter "I" gains consciousness and forms its first thoughts: "I think... therefore I am?"',
      staticDescriptions: [
        'Letter experiments with different sizes and orientations',
        'Text appears gradually: "I..." then "I... am..." then "I think... therefore I am?"',
        'Subtle effects suggest the birth of consciousness',
      ],
      keyAnimationDescriptions: [
        'Letter changes size to indicate experimentation',
        'Text reveals letter by letter to show forming thoughts',
        'Gentle glow indicates moment of self-awareness',
      ],
    },
    mobile: {
      simplifiedInteractions: ['tap-encourage', 'tap-celebrate'],
      touchOptimizations: {
        gestureRecognition: ['tap', 'double-tap'],
      },
    },
    screenReader: {
      detailedDescriptions: [
        'Letter begins active experimentation with movement',
        'Character discovers it can change size and rotate',
        'First words appear: I, then I am, then I think therefore I am',
        'Consciousness particles appear around the letter',
      ],
      navigationCues: [
        'This is the key awakening moment',
        'Interactions help encourage the character\'s development',
      ],
    },
  },

  technical: {
    preloadAssets: ['consciousness-particles', 'text-reveal-sounds'],
    performanceHints: {
      maxSimultaneousAnimations: 5,
      criticalAnimations: ['protagonist-i-awakening', 'text-reveal'],
      deferableAnimations: ['consciousness-particles'],
    },
    memoryManagement: {
      cleanupTriggers: ['scene-exit'],
      retainElements: ['protagonist-i'],
    },
  },
};

// Scene 1.4: Self-Recognition
const SCENE_1_4_SELF_RECOGNITION: StorySceneContent = {
  id: 'self-recognition',
  chapterId: 1,
  title: 'Self-Recognition',
  duration: 60,
  emotionalArc: ['contemplative', 'excited', 'melancholic'],
  
  content: {
    mainNarration: `With consciousness came curiosity, and with curiosity came the need to understand. The letter—now aware it was an 'I'—gazed into the void around itself.

    Suddenly, the emptiness shimmered, and a reflection appeared. Another 'I' looked back, mimicking every movement, every thought.
    
    For a moment, there was wonder. Two identical beings, perfectly synchronized, discovering identity together.
    
    But as the reflection faded, a deeper realization settled in—a profound loneliness that would drive everything to come.`,
    
    characterDialogues: [
      {
        characterId: 'protagonist-i',
        text: 'Who... who are you?',
        timing: 20,
        animationCues: ['curious-lean', 'questioning-tilt'],
      },
      {
        characterId: 'protagonist-i',
        text: 'Are you... me?',
        timing: 35,
        animationCues: ['mirror-synchronization', 'wonder-glow'],
      },
      {
        characterId: 'protagonist-i',
        text: 'But who am I without you?',
        timing: 55,
        animationCues: ['lonely-scale-down', 'reaching-gesture', 'melancholic-fade'],
      },
    ],
  },

  animationSequence: {
    backgroundAnimations: [
      {
        target: '.mirror-effect',
        animation: 'interaction',
        startTime: 10,
        duration: 25,
      },
      {
        target: '.space-librarian-hint',
        animation: 'breathing',
        startTime: 50,
        duration: 10,
        loop: false,
      },
    ],
    characterAnimations: [
      {
        characterId: 'protagonist-i',
        animation: 'interaction',
        startTime: 10,
        duration: 2,
        options: { 
          curiosity: true,
          mirrorSetup: true,
        },
      },
      {
        characterId: 'space-librarian',
        animation: 'awakening',
        startTime: 50,
        duration: 5,
        options: { 
          subtleReveal: true,
          transparency: 0.3,
        },
      },
    ],
    sceneTransitions: {
      entryAnimation: {
        type: 'fade',
        duration: 1,
      },
      exitAnimation: {
        type: 'spiral',
        duration: 2,
      },
    },
  },

  interactions: [
    {
      id: 'create-reflections',
      type: 'drag',
      target: '#protagonist-i',
      required: false,
      description: 'Drag to create mirror reflections',
      accessibilityLabel: 'Drag the letter to create multiple reflections',
      response: {
        animationType: 'morphing',
        progressIncrement: 0.2,
        unlocks: ['mirror-play'],
      },
    },
    {
      id: 'touch-reflection',
      type: 'click',
      target: '.mirror-reflection',
      triggerTime: 25,
      required: false,
      description: 'Touch the reflection',
      accessibilityLabel: 'Interact with the mirror reflection of the letter',
      response: {
        animationType: 'interaction',
        characterReactions: [
          {
            characterId: 'protagonist-i',
            reaction: 'interaction',
            delay: 0,
          },
        ],
        progressIncrement: 0.1,
      },
    },
    {
      id: 'comfort-loneliness',
      type: 'hover',
      target: '#protagonist-i',
      triggerTime: 50,
      required: false,
      description: 'Comfort the lonely letter',
      accessibilityLabel: 'Hover over the letter to provide comfort',
      response: {
        animationType: 'interaction',
        characterReactions: [
          {
            characterId: 'protagonist-i',
            reaction: 'transition',
            delay: 0,
          },
        ],
        progressIncrement: 0.15,
      },
    },
  ],

  adaptations: {
    reducedMotion: {
      alternativeNarration: 'The letter "I" discovers its reflection and questions its identity, ending with the profound question: "But who am I without you?"',
      staticDescriptions: [
        'A mirror effect creates a reflection of the letter',
        'The letter appears to interact with its reflection',
        'The reflection fades, leaving the letter alone again',
        'The letter shows signs of loneliness and longing',
      ],
      keyAnimationDescriptions: [
        'Mirror reflection appears and synchronizes with the original',
        'Letter shows curiosity and wonder at seeing itself',
        'Reflection fades away, letter appears sad and lonely',
      ],
    },
    mobile: {
      simplifiedInteractions: ['tap-reflection', 'comfort-tap'],
      touchOptimizations: {
        swipeGestures: ['mirror-creation'],
        hapticFeedback: true,
      },
    },
    screenReader: {
      detailedDescriptions: [
        'A mirror effect creates a perfect reflection of the letter I',
        'Both letters move in perfect synchronization',
        'The letter questions its identity and relationship to its reflection',
        'The reflection fades, leaving the letter alone and contemplative',
        'A hint of space (The Librarian) briefly appears',
      ],
      navigationCues: [
        'This scene explores themes of identity and self-recognition',
        'The loneliness felt here drives the character to seek others',
      ],
    },
  },

  technical: {
    preloadAssets: ['mirror-effect', 'reflection-shaders', 'space-librarian'],
    performanceHints: {
      maxSimultaneousAnimations: 4,
      criticalAnimations: ['mirror-effect', 'protagonist-dialogue'],
      deferableAnimations: ['space-librarian-hint'],
    },
    memoryManagement: {
      cleanupTriggers: ['scene-exit'],
      retainElements: ['protagonist-i', 'space-librarian'],
    },
  },
};

// Complete Chapter 1 Definition
export const CHAPTER_1_FIRST_FLUTTER: ChapterContentFull = {
  id: 1,
  title: 'First Flutter',
  theme: 'awakening',
  estimatedDuration: 4, // minutes
  emotionalJourney: ['neutral', 'contemplative', 'anxious', 'excited', 'joyful', 'melancholic'],
  
  metadata: {
    primaryCharacters: ['protagonist-i'],
    newCharactersIntroduced: ['protagonist-i', 'space-librarian'],
    keyConcepts: ['consciousness', 'identity', 'self-awareness', 'loneliness'],
    animationComplexity: 'medium',
    interactionDensity: 'medium',
  },

  scenes: [
    SCENE_1_1_THE_STILLNESS,
    SCENE_1_2_THE_FIRST_TWITCH,
    SCENE_1_3_THE_AWAKENING,
    SCENE_1_4_SELF_RECOGNITION,
  ],

  animationTheme: {
    colorPalette: ['#2c3e50', '#34495e', '#7f8c8d', '#ecf0f1'],
    primaryEffects: ['breathing', 'awakening', 'consciousness-particles', 'mirror-effect'],
    transitionStyle: 'fade-with-anticipation',
    backgroundElements: [
      {
        type: 'void-ambience',
        animation: 'subtle-breathing',
        persistence: 'chapter',
      },
      {
        type: 'consciousness-particles',
        animation: 'gentle-drift',
        persistence: 'scene',
      },
    ],
  },

  completion: {
    requiredInteractions: [],
    optionalInteractions: ['disturb-silence', 'encourage-movement', 'celebrate-consciousness', 'create-reflections'],
    minimumTimeSpent: 180, // 3 minutes
    emotionalCheckpoints: [
      {
        sceneId: 'the-awakening',
        requiredEmotion: 'excited',
        validationMethod: 'progression',
      },
      {
        sceneId: 'self-recognition',
        requiredEmotion: 'melancholic',
        validationMethod: 'time',
      },
    ],
  },
};

export default CHAPTER_1_FIRST_FLUTTER;