// Animation Presets and Templates for "If My Text Have A Life"
// Provides pre-configured animation sequences for rapid content creation

import { gsap } from 'gsap';
import type { 
  EmotionalState,
  AnimationType,
  InteractionType,
  LetterPersonality,
  PunctuationPersonality 
} from '@/types/animation';
import type { StoryCharacter } from '@/types/storyContent';
import { ANIMATION_PRESETS } from './gsap-config';

export interface AnimationPreset {
  id: string;
  name: string;
  description: string;
  category: 'character' | 'scene' | 'interaction' | 'transition' | 'special';
  targetType: 'letter' | 'word' | 'sentence' | 'scene' | 'any';
  complexity: 'simple' | 'medium' | 'complex';
  duration: number;
  config: {
    keyframes: Array<{
      time: number; // 0-1 normalized time
      properties: Record<string, any>;
      ease?: string;
    }>;
    stagger?: number;
    repeat?: number;
    yoyo?: boolean;
    delay?: number;
    onStart?: () => void;
    onUpdate?: (progress: number) => void;
    onComplete?: () => void;
  };
  emotionalContext: EmotionalState[];
  compatibleCharacters: string[];
  prerequisites?: string[];
  variations?: AnimationVariation[];
}

export interface AnimationVariation {
  id: string;
  name: string;
  description: string;
  modifiers: Record<string, any>;
  emotionalState?: EmotionalState;
  intensity?: number;
}

export interface AnimationTemplate {
  id: string;
  name: string;
  description: string;
  category: 'story-moment' | 'character-intro' | 'emotional-transition' | 'interaction-response';
  components: Array<{
    elementType: 'letter' | 'word' | 'sentence' | 'background';
    presetId: string;
    delay: number;
    duration?: number;
    options?: Record<string, any>;
  }>;
  totalDuration: number;
  emotionalArc: EmotionalState[];
  interactionPoints?: Array<{
    time: number;
    type: InteractionType;
    response: string; // preset ID for response animation
  }>;
}

export interface CharacterAnimationProfile {
  characterId: string;
  personalityType: 'energetic' | 'calm' | 'wise' | 'playful' | 'mysterious';
  defaultAnimations: Record<AnimationType, string>; // preset IDs
  emotionalAnimations: Record<EmotionalState, string>;
  interactionAnimations: Record<InteractionType, string>;
  specialAbilities: Array<{
    name: string;
    presetId: string;
    triggerConditions: string[];
  }>;
}

// Character Animation Presets
export const CHARACTER_ANIMATION_PRESETS: Record<string, AnimationPreset> = {
  // Letter Consciousness Birth
  'letter-awakening-gentle': {
    id: 'letter-awakening-gentle',
    name: 'Gentle Awakening',
    description: 'A soft, organic awakening animation for letters gaining consciousness',
    category: 'character',
    targetType: 'letter',
    complexity: 'simple',
    duration: 2.0,
    config: {
      keyframes: [
        {
          time: 0,
          properties: { opacity: 0, scale: 0.3, rotation: -15, y: 10 },
        },
        {
          time: 0.3,
          properties: { opacity: 0.7, scale: 0.8, rotation: -5 },
          ease: 'power2.out',
        },
        {
          time: 0.7,
          properties: { scale: 1.1, rotation: 2, y: -2 },
          ease: 'back.out(1.7)',
        },
        {
          time: 1,
          properties: { opacity: 1, scale: 1, rotation: 0, y: 0 },
          ease: 'elastic.out(1, 0.5)',
        },
      ],
      stagger: 0.1,
    },
    emotionalContext: ['neutral', 'contemplative', 'excited'],
    compatibleCharacters: ['protagonist-i', 'any-letter'],
  },

  'letter-breathing-life': {
    id: 'letter-breathing-life',
    name: 'Living Breath',
    description: 'Continuous breathing animation that shows letter consciousness',
    category: 'character',
    targetType: 'letter',
    complexity: 'simple',
    duration: 3.0,
    config: {
      keyframes: [
        {
          time: 0,
          properties: { scale: 1, opacity: 1 },
        },
        {
          time: 0.5,
          properties: { scale: 1.03, opacity: 0.95 },
          ease: 'sine.inOut',
        },
        {
          time: 1,
          properties: { scale: 1, opacity: 1 },
          ease: 'sine.inOut',
        },
      ],
      repeat: -1,
      yoyo: false,
    },
    emotionalContext: ['neutral', 'contemplative', 'melancholic'],
    compatibleCharacters: ['any'],
  },

  // Punctuation Personalities
  'punctuation-wisdom-pulse': {
    id: 'punctuation-wisdom-pulse',
    name: 'Wisdom Pulse',
    description: 'Period character showing deep wisdom and finality',
    category: 'character',
    targetType: 'letter',
    complexity: 'medium',
    duration: 1.5,
    config: {
      keyframes: [
        {
          time: 0,
          properties: { scale: 1, filter: 'brightness(1)' },
        },
        {
          time: 0.3,
          properties: { scale: 1.4, filter: 'brightness(1.3)' },
          ease: 'power2.out',
        },
        {
          time: 0.6,
          properties: { 
            scale: 1.2, 
            filter: 'brightness(1.5) drop-shadow(0 0 10px rgba(139, 69, 19, 0.8))' 
          },
          ease: 'power2.inOut',
        },
        {
          time: 1,
          properties: { scale: 1, filter: 'brightness(1)' },
          ease: 'power2.out',
        },
      ],
    },
    emotionalContext: ['contemplative', 'neutral'],
    compatibleCharacters: ['period-wise'],
  },

  'punctuation-excitement-bounce': {
    id: 'punctuation-excitement-bounce',
    name: 'Excitement Bounce',
    description: 'Exclamation mark showing enthusiasm and energy',
    category: 'character',
    targetType: 'letter',
    complexity: 'medium',
    duration: 1.0,
    config: {
      keyframes: [
        {
          time: 0,
          properties: { y: 0, scale: 1, rotation: 0 },
        },
        {
          time: 0.3,
          properties: { y: -15, scale: 1.2, rotation: 5 },
          ease: 'power2.out',
        },
        {
          time: 0.6,
          properties: { y: -20, scale: 1.3, rotation: -3 },
          ease: 'power2.out',
        },
        {
          time: 0.8,
          properties: { y: 2, scale: 0.9, rotation: 2 },
          ease: 'power2.in',
        },
        {
          time: 1,
          properties: { y: 0, scale: 1, rotation: 0 },
          ease: 'bounce.out',
        },
      ],
    },
    emotionalContext: ['excited', 'joyful'],
    compatibleCharacters: ['exclamation-enthusiast'],
  },

  // Word Morphing Effects
  'word-morph-dissolve': {
    id: 'word-morph-dissolve',
    name: 'Dissolve Morph',
    description: 'Word transformation through particle dissolution',
    category: 'special',
    targetType: 'word',
    complexity: 'complex',
    duration: 1.8,
    config: {
      keyframes: [
        {
          time: 0,
          properties: { opacity: 1, scale: 1, filter: 'blur(0px)' },
        },
        {
          time: 0.4,
          properties: { 
            opacity: 0.3, 
            scale: 0.8, 
            filter: 'blur(2px)',
            rotationY: 90,
          },
          ease: 'power2.in',
        },
        {
          time: 0.6,
          properties: { 
            opacity: 0.3, 
            scale: 0.8, 
            filter: 'blur(2px)',
            rotationY: 90,
          },
        },
        {
          time: 1,
          properties: { 
            opacity: 1, 
            scale: 1, 
            filter: 'blur(0px)',
            rotationY: 0,
          },
          ease: 'back.out(1.7)',
        },
      ],
    },
    emotionalContext: ['contemplative', 'excited', 'anxious'],
    compatibleCharacters: ['any'],
  },

  // Scene Transitions
  'scene-entrance-spiral': {
    id: 'scene-entrance-spiral',
    name: 'Spiral Entrance',
    description: 'Characters spiral into view with consciousness awakening',
    category: 'scene',
    targetType: 'any',
    complexity: 'medium',
    duration: 2.5,
    config: {
      keyframes: [
        {
          time: 0,
          properties: { 
            opacity: 0, 
            scale: 0.1, 
            rotation: -540,
            transformOrigin: 'center center',
          },
        },
        {
          time: 0.6,
          properties: { 
            opacity: 0.8, 
            scale: 1.1, 
            rotation: -180,
          },
          ease: 'power2.out',
        },
        {
          time: 1,
          properties: { 
            opacity: 1, 
            scale: 1, 
            rotation: 0,
          },
          ease: 'back.out(1.7)',
        },
      ],
      stagger: 0.15,
    },
    emotionalContext: ['excited', 'contemplative'],
    compatibleCharacters: ['any'],
  },

  // Interaction Responses
  'interaction-hover-lift': {
    id: 'interaction-hover-lift',
    name: 'Gentle Lift',
    description: 'Character lifts slightly on hover with breathing enhancement',
    category: 'interaction',
    targetType: 'any',
    complexity: 'simple',
    duration: 0.5,
    config: {
      keyframes: [
        {
          time: 0,
          properties: { y: 0, scale: 1, filter: 'brightness(1)' },
        },
        {
          time: 1,
          properties: { 
            y: -3, 
            scale: 1.05, 
            filter: 'brightness(1.2) drop-shadow(0 2px 8px rgba(255,255,255,0.3))' 
          },
          ease: 'power2.out',
        },
      ],
    },
    emotionalContext: ['neutral', 'excited', 'joyful'],
    compatibleCharacters: ['any'],
  },

  'interaction-click-pulse': {
    id: 'interaction-click-pulse',
    name: 'Click Pulse',
    description: 'Energetic pulse response to click interactions',
    category: 'interaction',
    targetType: 'any',
    complexity: 'medium',
    duration: 0.8,
    config: {
      keyframes: [
        {
          time: 0,
          properties: { scale: 1 },
        },
        {
          time: 0.2,
          properties: { scale: 0.9 },
          ease: 'power2.out',
        },
        {
          time: 0.6,
          properties: { scale: 1.15 },
          ease: 'back.out(2)',
        },
        {
          time: 1,
          properties: { scale: 1 },
          ease: 'power2.out',
        },
      ],
    },
    emotionalContext: ['excited', 'joyful'],
    compatibleCharacters: ['any'],
  },

  // Emotional State Transitions
  'emotion-to-joyful': {
    id: 'emotion-to-joyful',
    name: 'Transition to Joy',
    description: 'Character becomes joyful with bouncing and brightening',
    category: 'character',
    targetType: 'any',
    complexity: 'medium',
    duration: 1.2,
    config: {
      keyframes: [
        {
          time: 0,
          properties: { y: 0, scale: 1, filter: 'brightness(1) hue-rotate(0deg)' },
        },
        {
          time: 0.4,
          properties: { 
            y: -8, 
            scale: 1.1, 
            filter: 'brightness(1.3) hue-rotate(20deg)' 
          },
          ease: 'power2.out',
        },
        {
          time: 0.7,
          properties: { y: 1, scale: 0.95 },
          ease: 'power2.in',
        },
        {
          time: 1,
          properties: { 
            y: 0, 
            scale: 1, 
            filter: 'brightness(1.2) hue-rotate(15deg)' 
          },
          ease: 'bounce.out',
        },
      ],
    },
    emotionalContext: ['joyful'],
    compatibleCharacters: ['any'],
  },

  'emotion-to-melancholic': {
    id: 'emotion-to-melancholic',
    name: 'Transition to Melancholy',
    description: 'Character becomes melancholic with gentle fading and settling',
    category: 'character',
    targetType: 'any',
    complexity: 'simple',
    duration: 2.0,
    config: {
      keyframes: [
        {
          time: 0,
          properties: { y: 0, scale: 1, opacity: 1, filter: 'brightness(1)' },
        },
        {
          time: 1,
          properties: { 
            y: 3, 
            scale: 0.95, 
            opacity: 0.8, 
            filter: 'brightness(0.7) saturate(0.6)' 
          },
          ease: 'power2.out',
        },
      ],
    },
    emotionalContext: ['melancholic'],
    compatibleCharacters: ['any'],
  },

  // Special Effect Presets
  'cosmic-consciousness-birth': {
    id: 'cosmic-consciousness-birth',
    name: 'Cosmic Consciousness Birth',
    description: 'Epic awakening with cosmic particles and energy',
    category: 'special',
    targetType: 'any',
    complexity: 'complex',
    duration: 4.0,
    config: {
      keyframes: [
        {
          time: 0,
          properties: { 
            opacity: 0, 
            scale: 0.1, 
            filter: 'brightness(0.5)',
            boxShadow: '0 0 0 rgba(255,255,255,0)',
          },
        },
        {
          time: 0.3,
          properties: { 
            opacity: 0.6, 
            scale: 0.7, 
            filter: 'brightness(1.5)',
            boxShadow: '0 0 20px rgba(255,255,255,0.3)',
          },
          ease: 'power2.out',
        },
        {
          time: 0.7,
          properties: { 
            opacity: 1, 
            scale: 1.3, 
            filter: 'brightness(2) hue-rotate(180deg)',
            boxShadow: '0 0 40px rgba(255,255,255,0.8)',
          },
          ease: 'power2.out',
        },
        {
          time: 1,
          properties: { 
            scale: 1, 
            filter: 'brightness(1.2)',
            boxShadow: '0 0 10px rgba(255,255,255,0.4)',
          },
          ease: 'elastic.out(1, 0.8)',
        },
      ],
    },
    emotionalContext: ['excited', 'contemplative'],
    compatibleCharacters: ['protagonist-i', 'space-librarian'],
  },
};

// Animation Templates for Story Moments
export const ANIMATION_TEMPLATES: Record<string, AnimationTemplate> = {
  'chapter-1-awakening': {
    id: 'chapter-1-awakening',
    name: 'Chapter 1: First Awakening',
    description: 'Complete animation sequence for the protagonist\'s first consciousness moment',
    category: 'story-moment',
    components: [
      {
        elementType: 'background',
        presetId: 'scene-entrance-spiral',
        delay: 0,
        duration: 2.5,
      },
      {
        elementType: 'letter',
        presetId: 'letter-awakening-gentle',
        delay: 1.0,
        options: { targetCharacter: 'protagonist-i' },
      },
      {
        elementType: 'letter',
        presetId: 'cosmic-consciousness-birth',
        delay: 2.5,
        options: { targetCharacter: 'protagonist-i' },
      },
    ],
    totalDuration: 6.5,
    emotionalArc: ['neutral', 'contemplative', 'excited'],
  },

  'punctuation-parliament-intro': {
    id: 'punctuation-parliament-intro',
    name: 'Punctuation Parliament Introduction',
    description: 'Coordinated entrance of all punctuation characters',
    category: 'character-intro',
    components: [
      {
        elementType: 'letter',
        presetId: 'punctuation-wisdom-pulse',
        delay: 0,
        options: { targetCharacter: 'period-wise' },
      },
      {
        elementType: 'letter',
        presetId: 'punctuation-excitement-bounce',
        delay: 0.8,
        options: { targetCharacter: 'exclamation-enthusiast' },
      },
      {
        elementType: 'letter',
        presetId: 'letter-awakening-gentle',
        delay: 1.6,
        options: { targetCharacter: 'comma-connector' },
      },
      {
        elementType: 'letter',
        presetId: 'letter-awakening-gentle',
        delay: 2.4,
        options: { targetCharacter: 'question-curious' },
      },
    ],
    totalDuration: 4.4,
    emotionalArc: ['neutral', 'excited'],
  },

  'emotional-mirror-moment': {
    id: 'emotional-mirror-moment',
    name: 'Emotional Mirror Moment',
    description: 'Characters reflecting and sharing emotional states',
    category: 'emotional-transition',
    components: [
      {
        elementType: 'letter',
        presetId: 'emotion-to-melancholic',
        delay: 0,
      },
      {
        elementType: 'letter',
        presetId: 'emotion-to-melancholic',
        delay: 0.5,
      },
      {
        elementType: 'letter',
        presetId: 'emotion-to-joyful',
        delay: 3.0,
      },
      {
        elementType: 'letter',
        presetId: 'emotion-to-joyful',
        delay: 3.3,
      },
    ],
    totalDuration: 5.5,
    emotionalArc: ['neutral', 'melancholic', 'contemplative', 'joyful'],
    interactionPoints: [
      {
        time: 2.0,
        type: 'click',
        response: 'emotion-to-joyful',
      },
    ],
  },
};

// Character Animation Profiles
export const CHARACTER_PROFILES: Record<string, CharacterAnimationProfile> = {
  'protagonist-i': {
    characterId: 'protagonist-i',
    personalityType: 'curious',
    defaultAnimations: {
      breathing: 'letter-breathing-life',
      awakening: 'cosmic-consciousness-birth',
      morphing: 'word-morph-dissolve',
      interaction: 'interaction-click-pulse',
      transition: 'scene-entrance-spiral',
    },
    emotionalAnimations: {
      neutral: 'letter-breathing-life',
      excited: 'emotion-to-joyful',
      contemplative: 'letter-breathing-life',
      anxious: 'letter-breathing-life',
      joyful: 'emotion-to-joyful',
      melancholic: 'emotion-to-melancholic',
    },
    interactionAnimations: {
      hover: 'interaction-hover-lift',
      click: 'interaction-click-pulse',
      drag: 'word-morph-dissolve',
      gesture: 'interaction-click-pulse',
      scroll: 'scene-entrance-spiral',
    },
    specialAbilities: [
      {
        name: 'consciousness-birth',
        presetId: 'cosmic-consciousness-birth',
        triggerConditions: ['first-awakening', 'story-climax'],
      },
    ],
  },

  'period-wise': {
    characterId: 'period-wise',
    personalityType: 'wise',
    defaultAnimations: {
      breathing: 'letter-breathing-life',
      awakening: 'letter-awakening-gentle',
      morphing: 'word-morph-dissolve',
      interaction: 'punctuation-wisdom-pulse',
      transition: 'scene-entrance-spiral',
    },
    emotionalAnimations: {
      neutral: 'letter-breathing-life',
      excited: 'punctuation-wisdom-pulse',
      contemplative: 'punctuation-wisdom-pulse',
      anxious: 'letter-breathing-life',
      joyful: 'punctuation-wisdom-pulse',
      melancholic: 'emotion-to-melancholic',
    },
    interactionAnimations: {
      hover: 'interaction-hover-lift',
      click: 'punctuation-wisdom-pulse',
      drag: 'punctuation-wisdom-pulse',
      gesture: 'punctuation-wisdom-pulse',
      scroll: 'scene-entrance-spiral',
    },
    specialAbilities: [
      {
        name: 'wisdom-pulse',
        presetId: 'punctuation-wisdom-pulse',
        triggerConditions: ['important-moment', 'provides-wisdom'],
      },
    ],
  },
};

export class AnimationPresetManager {
  private static instance: AnimationPresetManager;
  private presets: Map<string, AnimationPreset> = new Map();
  private templates: Map<string, AnimationTemplate> = new Map();
  private profiles: Map<string, CharacterAnimationProfile> = new Map();

  private constructor() {
    this.loadDefaultPresets();
  }

  public static getInstance(): AnimationPresetManager {
    if (!AnimationPresetManager.instance) {
      AnimationPresetManager.instance = new AnimationPresetManager();
    }
    return AnimationPresetManager.instance;
  }

  private loadDefaultPresets(): void {
    // Load default presets
    Object.values(CHARACTER_ANIMATION_PRESETS).forEach(preset => {
      this.presets.set(preset.id, preset);
    });

    // Load templates
    Object.values(ANIMATION_TEMPLATES).forEach(template => {
      this.templates.set(template.id, template);
    });

    // Load character profiles
    Object.values(CHARACTER_PROFILES).forEach(profile => {
      this.profiles.set(profile.characterId, profile);
    });
  }

  public getPreset(id: string): AnimationPreset | undefined {
    return this.presets.get(id);
  }

  public getTemplate(id: string): AnimationTemplate | undefined {
    return this.templates.get(id);
  }

  public getCharacterProfile(characterId: string): CharacterAnimationProfile | undefined {
    return this.profiles.get(characterId);
  }

  public createAnimationFromPreset(
    presetId: string, 
    element: HTMLElement, 
    options: Record<string, any> = {}
  ): GSAPTimeline | null {
    const preset = this.getPreset(presetId);
    if (!preset) {
      console.warn(`Animation preset not found: ${presetId}`);
      return null;
    }

    const timeline = gsap.timeline();

    // Apply keyframes
    preset.config.keyframes.forEach((keyframe, index) => {
      const time = keyframe.time * preset.duration;
      const properties = { ...keyframe.properties, ...options };
      
      if (index === 0) {
        // Set initial properties
        timeline.set(element, properties, time);
      } else {
        timeline.to(element, {
          ...properties,
          duration: time - timeline.duration(),
          ease: keyframe.ease || 'power2.out',
        });
      }
    });

    // Apply additional config
    if (preset.config.repeat) {
      timeline.repeat(preset.config.repeat);
    }
    if (preset.config.yoyo) {
      timeline.yoyo(true);
    }
    if (preset.config.delay) {
      timeline.delay(preset.config.delay);
    }

    // Add callbacks
    if (preset.config.onStart) {
      timeline.call(preset.config.onStart);
    }
    if (preset.config.onComplete) {
      timeline.eventCallback('onComplete', preset.config.onComplete);
    }
    if (preset.config.onUpdate) {
      timeline.eventCallback('onUpdate', () => {
        preset.config.onUpdate!(timeline.progress());
      });
    }

    return timeline;
  }

  public createAnimationFromTemplate(
    templateId: string,
    elements: Record<string, HTMLElement[]>,
    options: Record<string, any> = {}
  ): GSAPTimeline | null {
    const template = this.getTemplate(templateId);
    if (!template) {
      console.warn(`Animation template not found: ${templateId}`);
      return null;
    }

    const masterTimeline = gsap.timeline();

    template.components.forEach(component => {
      const targetElements = elements[component.elementType] || [];
      
      targetElements.forEach((element, index) => {
        const preset = this.createAnimationFromPreset(
          component.presetId,
          element,
          { ...component.options, ...options }
        );

        if (preset) {
          const delay = component.delay + (index * 0.1); // Small stagger
          masterTimeline.add(preset, delay);
        }
      });
    });

    return masterTimeline;
  }

  public getPresetsForCharacter(characterId: string): AnimationPreset[] {
    return Array.from(this.presets.values()).filter(preset =>
      preset.compatibleCharacters.includes(characterId) ||
      preset.compatibleCharacters.includes('any')
    );
  }

  public getPresetsForCategory(category: AnimationPreset['category']): AnimationPreset[] {
    return Array.from(this.presets.values()).filter(preset =>
      preset.category === category
    );
  }

  public getPresetsForEmotion(emotion: EmotionalState): AnimationPreset[] {
    return Array.from(this.presets.values()).filter(preset =>
      preset.emotionalContext.includes(emotion)
    );
  }

  public addCustomPreset(preset: AnimationPreset): void {
    this.presets.set(preset.id, preset);
  }

  public addCustomTemplate(template: AnimationTemplate): void {
    this.templates.set(template.id, template);
  }

  public exportPresets(): string {
    return JSON.stringify({
      presets: Object.fromEntries(this.presets),
      templates: Object.fromEntries(this.templates),
      profiles: Object.fromEntries(this.profiles),
    }, null, 2);
  }

  public importPresets(jsonData: string): void {
    try {
      const data = JSON.parse(jsonData);
      
      if (data.presets) {
        Object.values(data.presets as AnimationPreset[]).forEach(preset => {
          this.presets.set(preset.id, preset);
        });
      }
      
      if (data.templates) {
        Object.values(data.templates as AnimationTemplate[]).forEach(template => {
          this.templates.set(template.id, template);
        });
      }
      
      if (data.profiles) {
        Object.values(data.profiles as CharacterAnimationProfile[]).forEach(profile => {
          this.profiles.set(profile.characterId, profile);
        });
      }
    } catch (error) {
      console.error('Failed to import presets:', error);
    }
  }

  // Utility methods
  public createVariation(
    basePresetId: string,
    variation: AnimationVariation
  ): AnimationPreset | null {
    const basePreset = this.getPreset(basePresetId);
    if (!basePreset) return null;

    const variationPreset: AnimationPreset = {
      ...basePreset,
      id: `${basePreset.id}-${variation.id}`,
      name: `${basePreset.name} (${variation.name})`,
      description: variation.description,
      config: {
        ...basePreset.config,
        keyframes: basePreset.config.keyframes.map(keyframe => ({
          ...keyframe,
          properties: {
            ...keyframe.properties,
            ...variation.modifiers,
          },
        })),
      },
    };

    this.addCustomPreset(variationPreset);
    return variationPreset;
  }

  public getAllPresets(): AnimationPreset[] {
    return Array.from(this.presets.values());
  }

  public getAllTemplates(): AnimationTemplate[] {
    return Array.from(this.templates.values());
  }

  public getAllProfiles(): CharacterAnimationProfile[] {
    return Array.from(this.profiles.values());
  }
}

// Export singleton instance
export const presetManager = AnimationPresetManager.getInstance();

export default AnimationPresetManager;