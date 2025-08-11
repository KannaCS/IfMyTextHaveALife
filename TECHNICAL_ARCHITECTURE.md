# "If My Text Have A Life" - Technical Architecture Document

## Executive Summary

This document defines the comprehensive technical architecture for "If My Text Have A Life," an interactive storytelling experience featuring 6 chapters of animated, conscious text. The architecture prioritizes balanced performance (60fps across devices), accessibility-first design, and maintainable code structure while supporting complex text animations and user interactions.

## Technology Stack

### Core Framework
- **Next.js 15** with App Router for optimized routing and server-side rendering
- **TypeScript** for type safety across animations, data structures, and API contracts
- **Tailwind CSS 4** for responsive styling with animation utilities

### Animation & Interaction
- **GSAP Professional** for primary text animations with balanced DOM/WebGL approach
- **Three.js/React Three Fiber** for selective WebGL effects (Chapter 6 cosmic library)
- **Framer Motion** for UI transitions and gesture handling

### Database & Backend
- **Supabase** for real-time database, authentication, and edge functions
- **Prisma ORM** for type-safe database operations
- **PostgreSQL** for story content, user progress, and interaction analytics

### State Management
- **Zustand** for global animation states and chapter progression
- **React Context** for accessibility preferences and user settings
- **SWR/TanStack Query** for server state synchronization

---

## Next.js Project Structure

```
src/
├── app/                          # Next.js App Router
│   ├── (auth)/                   # Authentication route group
│   │   ├── login/
│   │   └── register/
│   ├── chapter/                  # Chapter routing
│   │   ├── [id]/                 # Dynamic chapter routes (1-6)
│   │   │   ├── page.tsx
│   │   │   ├── loading.tsx
│   │   │   └── error.tsx
│   │   └── page.tsx              # Chapter selection
│   ├── api/                      # API routes
│   │   ├── chapters/
│   │   │   ├── [id]/
│   │   │   └── route.ts
│   │   ├── progress/
│   │   │   └── route.ts
│   │   └── analytics/
│   │       └── route.ts
│   ├── globals.css               # Global styles and CSS variables
│   ├── layout.tsx                # Root layout with providers
│   └── page.tsx                  # Landing page
├── components/                   # Reusable components
│   ├── text/                     # Text animation components
│   │   ├── AnimatedLetter.tsx
│   │   ├── MorphingWord.tsx
│   │   ├── InteractiveText.tsx
│   │   ├── PunctuationCharacter.tsx
│   │   ├── FontFamilyGroup.tsx
│   │   ├── DeleteKey.tsx
│   │   └── SpaceBetween.tsx
│   ├── scenes/                   # Chapter-specific scene components
│   │   ├── Chapter1/
│   │   ├── Chapter2/
│   │   ├── Chapter3/
│   │   ├── Chapter4/
│   │   ├── Chapter5/
│   │   └── Chapter6/
│   ├── layout/                   # Layout components
│   │   ├── Navigation.tsx
│   │   ├── ProgressIndicator.tsx
│   │   └── AccessibilityControls.tsx
│   └── ui/                       # Basic UI components
│       ├── Button.tsx
│       ├── Modal.tsx
│       └── LoadingSpinner.tsx
├── lib/                          # Utilities and configurations
│   ├── animations/               # Animation system
│   │   ├── AnimationManager.ts
│   │   ├── CharacterAnimations.ts
│   │   ├── SceneTransitions.ts
│   │   └── PerformanceOptimizer.ts
│   ├── database/                 # Database utilities
│   │   ├── prisma.ts
│   │   └── queries.ts
│   ├── stores/                   # State management
│   │   ├── storyProgressStore.ts
│   │   ├── animationStore.ts
│   │   ├── userPreferencesStore.ts
│   │   └── interactionStore.ts
│   └── utils/                    # General utilities
│       ├── deviceDetection.ts
│       ├── accessibilityUtils.ts
│       └── performanceUtils.ts
├── types/                        # TypeScript definitions
│   ├── animation.ts
│   ├── story.ts
│   ├── user.ts
│   └── database.ts
└── hooks/                        # Custom React hooks
    ├── useChapterProgress.ts
    ├── useAnimationTimeline.ts
    ├── useAccessibility.ts
    └── useDeviceCapabilities.ts
```

---

## GSAP Animation Architecture

### Animation Manager System

```typescript
// lib/animations/AnimationManager.ts
interface AnimationManager {
  createTimeline(config: TimelineConfig): GSAPTimeline;
  playCharacterAnimation(character: CharacterType, animation: AnimationType): void;
  pauseAll(): void;
  resumeAll(): void;
  cleanup(): void;
}

interface TimelineConfig {
  chapter: number;
  scene: string;
  duration: number;
  performanceLevel: 'low' | 'medium' | 'high';
  accessibilityMode: boolean;
}
```

### Character Animation Classes

```typescript
// Character-specific animation systems
abstract class BaseCharacterAnimation {
  protected element: HTMLElement;
  protected timeline: GSAPTimeline;
  protected personality: CharacterPersonality;
  
  abstract playIdle(): void;
  abstract playInteraction(type: InteractionType): void;
  abstract playTransition(to: EmotionalState): void;
}

class LetterAnimation extends BaseCharacterAnimation {
  playBreathing(): void; // Subtle scale animation (0.98-1.02)
  playAwakening(): void; // Opacity + rotation sequence
  playMorphing(targetLetter: string): void; // Transform animation
}

class PunctuationAnimation extends BaseCharacterAnimation {
  // Period: wise, measured movements
  // Comma: quick, connecting gestures  
  // Exclamation: bouncy, enthusiastic
  // Question: tilting, curious movements
}
```

### Performance Optimization

```typescript
// Animation pooling for repeated elements
class AnimationPool {
  private pools: Map<string, GSAPTimeline[]> = new Map();
  
  getTimeline(type: string): GSAPTimeline {
    // Reuse existing timelines to reduce memory allocation
  }
  
  returnTimeline(type: string, timeline: GSAPTimeline): void {
    // Clean and return timeline to pool
  }
}

// Device-adaptive animation complexity
class PerformanceOptimizer {
  static getAnimationLevel(): 'low' | 'medium' | 'high' {
    const capabilities = this.detectDeviceCapabilities();
    // Return appropriate complexity level
  }
  
  static optimizeForDevice(animation: GSAPTimeline): GSAPTimeline {
    // Adjust particle counts, effects complexity
  }
}
```

---

## Component Hierarchy

### Core Text Components

```typescript
// components/text/AnimatedLetter.tsx
interface AnimatedLetterProps {
  letter: string;
  personality: LetterPersonality;
  emotionalState: EmotionalState;
  interactionHandlers: InteractionHandlers;
  accessibilityLabel: string;
  onAnimationComplete?: () => void;
}

// components/text/MorphingWord.tsx
interface MorphingWordProps {
  initialWord: string;
  targetWords: string[];
  morphingTrigger: 'hover' | 'click' | 'scroll' | 'timeline';
  transitionDuration: number;
}

// components/text/InteractiveText.tsx
interface InteractiveTextProps {
  content: string;
  interactionType: 'drag' | 'click' | 'hover' | 'gesture';
  responseAnimations: ResponseAnimation[];
  accessibilityMode: boolean;
}
```

### Scene Components

```typescript
// Chapter-specific scene containers
// components/scenes/Chapter1/FirstFlutter.tsx
interface SceneProps {
  onSceneComplete: () => void;
  userPreferences: UserPreferences;
  progressCallback: (progress: number) => void;
}

// Specialized characters
// components/text/DeleteKey.tsx
interface DeleteKeyProps {
  threatLevel: 'low' | 'high';
  transformationMode: boolean;
  onDeletionComplete: (deletedElements: string[]) => void;
}
```

---

## State Management System

### Zustand Store Architecture

```typescript
// lib/stores/storyProgressStore.ts
interface StoryProgressState {
  currentChapter: number;
  currentScene: string;
  completedChapters: number[];
  userChoices: Record<string, any>;
  overallProgress: number;
  
  // Actions
  setCurrentChapter: (chapter: number) => void;
  markChapterComplete: (chapter: number) => void;
  updateProgress: (progress: number) => void;
}

// lib/stores/animationStore.ts
interface AnimationState {
  activeTimelines: Map<string, GSAPTimeline>;
  isPaused: boolean;
  performanceLevel: 'low' | 'medium' | 'high';
  
  // Actions
  registerTimeline: (id: string, timeline: GSAPTimeline) => void;
  pauseAll: () => void;
  resumeAll: () => void;
  cleanup: () => void;
}

// lib/stores/userPreferencesStore.ts
interface UserPreferencesState {
  reducedMotion: boolean;
  highContrast: boolean;
  fontSize: 'small' | 'medium' | 'large';
  audioEnabled: boolean;
  
  // Actions
  updatePreferences: (prefs: Partial<UserPreferencesState>) => void;
}
```

### Context Providers

```typescript
// Accessibility context for components
const AccessibilityContext = createContext<{
  preferences: AccessibilityPreferences;
  announceToScreenReader: (message: string) => void;
  focusElement: (elementId: string) => void;
}>({});
```

---

## Database Schema (Prisma)

```prisma
// prisma/schema.prisma

model User {
  id        String   @id @default(cuid())
  email     String   @unique
  createdAt DateTime @default(now())
  
  progress     UserProgress[]
  preferences  UserPreferences?
  interactions UserInteraction[]
}

model Chapter {
  id           Int      @id
  title        String
  duration     Int      // estimated duration in seconds
  emotionalTone String
  contentJson  Json     // Rich content with animation metadata
  
  scenes       Scene[]
  userProgress UserProgress[]
}

model Scene {
  id              String @id @default(cuid())
  chapterId       Int
  sceneOrder      Int
  animationConfig Json   // GSAP configuration
  interactionPoints Json // User interaction definitions
  
  chapter Chapter @relation(fields: [chapterId], references: [id])
}

model Character {
  id               String @id @default(cuid())
  name             String
  personalityTraits Json
  animationPresets Json
}

model UserProgress {
  userId    String
  chapterId Int
  completionPercentage Float
  interactionData Json
  lastAccessedAt DateTime @default(now())
  
  user    User    @relation(fields: [userId], references: [id])
  chapter Chapter @relation(fields: [chapterId], references: [id])
  
  @@id([userId, chapterId])
}

model UserPreferences {
  userId       String  @id
  reducedMotion Boolean @default(false)
  highContrast Boolean @default(false)
  fontSize     String  @default("medium")
  audioEnabled Boolean @default(true)
  
  user User @relation(fields: [userId], references: [id])
}

model UserInteraction {
  id          String   @id @default(cuid())
  userId      String
  chapterId   Int
  interactionType String
  timestamp   DateTime @default(now())
  data        Json
  
  user User @relation(fields: [userId], references: [id])
}
```

---

## Responsive Design System

### Fluid Typography System

```css
/* globals.css */
:root {
  /* Fluid typography using clamp() */
  --font-size-letter: clamp(1rem, 4vw, 3rem);
  --font-size-word: clamp(1.2rem, 5vw, 4rem);
  --font-size-title: clamp(1.5rem, 6vw, 5rem);
  
  /* Animation scaling factors */
  --animation-scale-mobile: 0.7;
  --animation-scale-tablet: 0.85;
  --animation-scale-desktop: 1;
  
  /* Performance settings */
  --particle-count-mobile: 50;
  --particle-count-tablet: 150;
  --particle-count-desktop: 300;
}

@media (max-width: 768px) {
  :root {
    --animation-complexity: low;
  }
}

@media (min-width: 769px) and (max-width: 1024px) {
  :root {
    --animation-complexity: medium;
  }
}

@media (min-width: 1025px) {
  :root {
    --animation-complexity: high;
  }
}
```

### Container Queries for Component Responsiveness

```typescript
// Component-level responsive behavior
const useResponsiveAnimations = () => {
  const [containerSize, setContainerSize] = useState<'small' | 'medium' | 'large'>('medium');
  
  useEffect(() => {
    // Container query logic
    const observer = new ResizeObserver(entries => {
      const { width } = entries[0].contentRect;
      if (width < 480) setContainerSize('small');
      else if (width < 768) setContainerSize('medium');
      else setContainerSize('large');
    });
    
    return () => observer.disconnect();
  }, []);
  
  return containerSize;
};
```

---

## Performance Optimization Strategies

### Animation Optimization

```typescript
// lib/animations/PerformanceOptimizer.ts
class PerformanceOptimizer {
  private static animationPool = new Map<string, GSAPTimeline[]>();
  private static activeAnimations = new Set<GSAPTimeline>();
  
  static optimizeTimeline(timeline: GSAPTimeline): void {
    // Enable hardware acceleration
    timeline.set(timeline.getChildren(), {
      force3D: true,
      transformOrigin: 'center center'
    });
    
    // Use will-change for performance
    timeline.set(timeline.getChildren(), { willChange: 'transform' });
  }
  
  static cullAnimations(viewport: DOMRect): void {
    // Pause animations outside viewport
    this.activeAnimations.forEach(timeline => {
      const element = timeline.targets()[0] as HTMLElement;
      const rect = element.getBoundingClientRect();
      const isInViewport = this.isInViewport(rect, viewport);
      
      if (!isInViewport && timeline.isActive()) {
        timeline.pause();
      } else if (isInViewport && timeline.paused()) {
        timeline.resume();
      }
    });
  }
  
  private static isInViewport(rect: DOMRect, viewport: DOMRect): boolean {
    return rect.bottom >= 0 && rect.top <= viewport.height;
  }
}
```

### Memory Management

```typescript
// Cleanup system for animation instances
class AnimationCleanup {
  private static timelines = new WeakMap<HTMLElement, GSAPTimeline[]>();
  
  static register(element: HTMLElement, timeline: GSAPTimeline): void {
    const existing = this.timelines.get(element) || [];
    existing.push(timeline);
    this.timelines.set(element, existing);
  }
  
  static cleanup(element: HTMLElement): void {
    const timelines = this.timelines.get(element);
    if (timelines) {
      timelines.forEach(timeline => {
        timeline.kill();
      });
      this.timelines.delete(element);
    }
  }
}
```

### Lazy Loading Strategy

```typescript
// Chapter-specific animation loading
const useChapterAnimations = (chapterId: number) => {
  const [animationsLoaded, setAnimationsLoaded] = useState(false);
  
  useEffect(() => {
    const loadAnimations = async () => {
      const chapterAnimations = await import(`@/lib/animations/Chapter${chapterId}`);
      // Initialize chapter-specific animations
      setAnimationsLoaded(true);
    };
    
    loadAnimations();
  }, [chapterId]);
  
  return animationsLoaded;
};
```

---

## API Structure

### REST API Endpoints

```typescript
// app/api/chapters/[id]/route.ts
export async function GET(request: Request, { params }: { params: { id: string } }) {
  const chapterId = parseInt(params.id);
  const chapter = await getChapter(chapterId);
  
  return NextResponse.json({
    chapter,
    scenes: chapter.scenes,
    characters: getChapterCharacters(chapterId)
  });
}

// app/api/progress/route.ts
export async function POST(request: Request) {
  const { userId, chapterId, progress, interactionData } = await request.json();
  
  await updateUserProgress({
    userId,
    chapterId,
    completionPercentage: progress,
    interactionData
  });
  
  return NextResponse.json({ success: true });
}
```

### Real-time Features with Supabase

```typescript
// lib/database/realtime.ts
export const subscribeToProgress = (userId: string, callback: (progress: any) => void) => {
  const subscription = supabase
    .channel('user_progress')
    .on('postgres_changes', 
      { event: '*', schema: 'public', table: 'UserProgress', filter: `userId=eq.${userId}` },
      callback
    )
    .subscribe();
    
  return subscription;
};
```

### Analytics API

```typescript
// app/api/analytics/route.ts
export async function POST(request: Request) {
  const { userId, eventType, chapterId, data } = await request.json();
  
  // Track user interactions for improving experience
  await logInteraction({
    userId,
    chapterId,
    interactionType: eventType,
    data: JSON.stringify(data)
  });
  
  return NextResponse.json({ recorded: true });
}
```

---

## Accessibility Features

### Motion Preferences

```typescript
// hooks/useAccessibility.ts
export const useAccessibility = () => {
  const [reducedMotion, setReducedMotion] = useState(false);
  
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mediaQuery.matches);
    
    const handleChange = (e: MediaQueryListEvent) => {
      setReducedMotion(e.matches);
    };
    
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);
  
  return { reducedMotion };
};
```

### Screen Reader Support

```typescript
// components/text/AnimatedLetter.tsx
const AnimatedLetter: React.FC<AnimatedLetterProps> = ({ 
  letter, 
  personality, 
  accessibilityLabel 
}) => {
  return (
    <span
      className="animated-letter"
      aria-label={accessibilityLabel}
      role="img"
      aria-describedby={`${letter}-description`}
    >
      {letter}
      <span id={`${letter}-description`} className="sr-only">
        {`Letter ${letter} with ${personality} personality, currently ${emotionalState}`}
      </span>
    </span>
  );
};
```

### Keyboard Navigation

```typescript
// lib/utils/keyboardNavigation.ts
export const setupKeyboardNavigation = () => {
  const keyMap = {
    ArrowRight: () => navigateToNext(),
    ArrowLeft: () => navigateToPrevious(),
    Space: () => triggerInteraction(),
    Enter: () => confirmAction(),
    Escape: () => showAccessibilityMenu()
  };
  
  document.addEventListener('keydown', (e) => {
    const action = keyMap[e.code];
    if (action) {
      e.preventDefault();
      action();
    }
  });
};
```

### Alternative Text Experience

```typescript
// components/accessibility/StaticTextMode.tsx
const StaticTextMode: React.FC<{ chapter: Chapter }> = ({ chapter }) => {
  return (
    <article className="static-text-mode">
      <h1>{chapter.title}</h1>
      {chapter.scenes.map(scene => (
        <section key={scene.id}>
          <p>{scene.staticText}</p>
          <details>
            <summary>Animation Description</summary>
            <p>{scene.animationDescription}</p>
          </details>
        </section>
      ))}
    </article>
  );
};
```

---

## Build and Deployment Strategy

### Next.js Optimization Configuration

```typescript
// next.config.ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Optimize for animation performance
  experimental: {
    optimizeCss: true,
    scrollRestoration: true,
  },
  
  // Code splitting by chapter
  webpack: (config, { buildId, dev, isServer }) => {
    if (!dev) {
      config.optimization.splitChunks = {
        ...config.optimization.splitChunks,
        cacheGroups: {
          ...config.optimization.splitChunks.cacheGroups,
          chapter: {
            name: 'chapter',
            test: /[\\/]scenes[\\/]/,
            chunks: 'all',
            priority: 10,
          },
          animations: {
            name: 'animations',
            test: /[\\/]animations[\\/]/,
            chunks: 'all',
            priority: 20,
          },
        },
      };
    }
    
    return config;
  },
  
  // Progressive Web App configuration
  pwa: {
    dest: 'public',
    register: true,
    skipWaiting: true,
    runtimeCaching: [
      {
        urlPattern: /^https:\/\/cdn\..*\.js$/,
        handler: 'CacheFirst',
        options: {
          cacheName: 'gsap-cache',
          expiration: {
            maxEntries: 10,
            maxAgeSeconds: 60 * 60 * 24 * 30, // 30 days
          },
        },
      },
    ],
  },
};

export default nextConfig;
```

### Deployment Configuration

```yaml
# .github/workflows/deploy.yml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'npm'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Run tests
        run: npm test
      
      - name: Build application
        run: npm run build
        env:
          DATABASE_URL: ${{ secrets.DATABASE_URL }}
          DIRECT_URL: ${{ secrets.DIRECT_URL }}
      
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
          vercel-args: '--prod'
```

### Performance Monitoring

```typescript
// lib/monitoring/performance.ts
export const trackPerformance = () => {
  // Core Web Vitals tracking
  import('web-vitals').then(({ getCLS, getFID, getFCP, getLCP, getTTFB }) => {
    getCLS(console.log);
    getFID(console.log);
    getFCP(console.log);
    getLCP(console.log);
    getTTFB(console.log);
  });
  
  // Animation performance tracking
  const observer = new PerformanceObserver((list) => {
    list.getEntries().forEach((entry) => {
      if (entry.entryType === 'measure' && entry.name.startsWith('animation-')) {
        console.log(`Animation ${entry.name}: ${entry.duration}ms`);
      }
    });
  });
  
  observer.observe({ entryTypes: ['measure'] });
};
```

---

## Implementation Roadmap

### Phase 1: Foundation (Weeks 1-2)
- ✅ Set up Next.js 15 project with TypeScript and Tailwind CSS 4
- ✅ Configure Supabase and Prisma with database schema
- ✅ Implement basic project structure and routing
- ✅ Create core animation system architecture
- ✅ Develop Chapter 1 as proof of concept

### Phase 2: Character Development (Weeks 3-4)
- 🔲 Build [`AnimatedLetter`](src/components/text/AnimatedLetter.tsx), [`MorphingWord`](src/components/text/MorphingWord.tsx), and [`InteractiveText`](src/components/text/InteractiveText.tsx) components
- 🔲 Implement [`PunctuationCharacter`](src/components/text/PunctuationCharacter.tsx) system for Parliament characters
- 🔲 Create [`FontFamilyGroup`](src/components/text/FontFamilyGroup.tsx) distinction systems
- 🔲 Develop [`SpaceBetween`](src/components/text/SpaceBetween.tsx) (Librarian) character
- 🔲 Complete Chapters 2-3 with full interactions

### Phase 3: Advanced Interactions (Weeks 5-6)
- 🔲 Build emotion detection and response systems
- 🔲 Implement reader-text empathy connections in Chapter 4
- 🔲 Create [`DeleteKey`](src/components/text/DeleteKey.tsx) character system
- 🔲 Develop therapeutic interaction patterns
- 🔲 Complete Chapter 4 with full emotional range

### Phase 4: Crisis and Transcendence (Weeks 7-8)
- 🔲 Build deletion/transformation animation systems for Chapter 5
- 🔲 Implement dramatic tension and resolution sequences
- 🔲 Develop cosmic library visualization for Chapter 6
- 🔲 Create Three.js integration for WebGL effects
- 🔲 Complete Chapters 5-6 with full transcendent conclusion

### Phase 5: Optimization and Polish (Weeks 9-10)
- 🔲 Implement comprehensive accessibility features
- 🔲 Optimize animations for 60fps performance across devices
- 🔲 Add audio design and implementation
- 🔲 Cross-browser testing and fixes
- 🔲 User experience testing and refinement

### Phase 6: Launch Preparation (Weeks 11-12)
- 🔲 Final performance optimization and bug fixes
- 🔲 Documentation and user guide creation
- 🔲 SEO optimization and social media preparation
- 🔲 Production deployment and monitoring setup
- 🔲 Launch strategy implementation

---

## Technical Success Metrics

### Performance Metrics
- **Animation Frame Rate**: Maintain 60fps across all supported devices
- **Load Time**: Chapter transitions < 500ms
- **Memory Usage**: < 100MB peak memory consumption
- **Bundle Size**: < 2MB initial bundle, < 500KB per chapter

### Accessibility Metrics
- **WCAG Compliance**: AA level compliance
- **Screen Reader Compatibility**: 100% content accessible via screen readers
- **Keyboard Navigation**: Complete story navigable without mouse
- **Motion Sensitivity**: Graceful fallbacks for `prefers-reduced-motion`

### User Experience Metrics
- **Completion Rate**: > 80% users complete all 6 chapters
- **Interaction Depth**: > 50 interactions per user per session
- **Cross-Platform Consistency**: Visual parity across Chrome, Safari, Firefox
- **Mobile Performance**: Smooth experience on devices with 4GB+ RAM

---

This technical architecture provides a comprehensive foundation for building "If My Text Have A Life" as a performant, accessible, and engaging interactive storytelling experience. The architecture supports the complex animation requirements while maintaining code maintainability and user experience excellence across all devices and accessibility needs.