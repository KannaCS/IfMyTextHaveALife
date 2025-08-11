// Content validation and error handling system for "If My Text Have A Life"
// Ensures story integrity, validates character references, and handles content errors

import type { 
  CompleteStoryContent,
  ChapterContentFull, 
  StorySceneContent,
  StoryCharacter,
  ContentValidation 
} from '@/types/storyContent';
import type { AnimationType, InteractionType, EmotionalState } from '@/types/animation';
import { CHARACTER_REGISTRY } from '@/data/characters';

export interface ValidationRule {
  id: string;
  name: string;
  description: string;
  severity: 'error' | 'warning' | 'info';
  validate: (content: any, context?: ValidationContext) => ValidationIssue[];
}

export interface ValidationIssue {
  ruleId: string;
  severity: 'error' | 'warning' | 'info';
  message: string;
  location: {
    chapter?: number;
    scene?: string;
    characterId?: string;
    interactionId?: string;
  };
  suggestion?: string;
  autoFixAvailable: boolean;
}

export interface ValidationContext {
  characters: Record<string, StoryCharacter>;
  chapters: ChapterContentFull[];
  currentChapter?: ChapterContentFull;
  currentScene?: StorySceneContent;
}

export interface ValidationReport {
  isValid: boolean;
  errors: ValidationIssue[];
  warnings: ValidationIssue[];
  info: ValidationIssue[];
  summary: {
    totalIssues: number;
    errorCount: number;
    warningCount: number;
    infoCount: number;
    validatedItems: {
      characters: number;
      chapters: number;
      scenes: number;
      interactions: number;
    };
  };
  performance: {
    validationTime: number;
    rulesExecuted: number;
  };
}

export class ContentValidator {
  private static instance: ContentValidator;
  private validationRules: Map<string, ValidationRule> = new Map();
  private cache: Map<string, ValidationReport> = new Map();

  private constructor() {
    this.initializeValidationRules();
  }

  public static getInstance(): ContentValidator {
    if (!ContentValidator.instance) {
      ContentValidator.instance = new ContentValidator();
    }
    return ContentValidator.instance;
  }

  private initializeValidationRules(): void {
    const rules: ValidationRule[] = [
      // Character validation rules
      {
        id: 'character-existence',
        name: 'Character Existence',
        description: 'Validates that all referenced characters exist',
        severity: 'error',
        validate: (content: ChapterContentFull, context: ValidationContext) => {
          const issues: ValidationIssue[] = [];
          
          // Check primary characters
          content.metadata.primaryCharacters.forEach(charId => {
            if (!context.characters[charId]) {
              issues.push({
                ruleId: 'character-existence',
                severity: 'error',
                message: `Primary character "${charId}" does not exist`,
                location: { chapter: content.id },
                suggestion: `Add character definition for "${charId}" or remove from primaryCharacters`,
                autoFixAvailable: false,
              });
            }
          });

          // Check dialogue characters
          content.scenes.forEach(scene => {
            scene.content.characterDialogues.forEach(dialogue => {
              if (!context.characters[dialogue.characterId]) {
                issues.push({
                  ruleId: 'character-existence',
                  severity: 'error',
                  message: `Dialogue character "${dialogue.characterId}" does not exist`,
                  location: { chapter: content.id, scene: scene.id },
                  suggestion: `Add character definition for "${dialogue.characterId}"`,
                  autoFixAvailable: false,
                });
              }
            });
          });

          return issues;
        },
      },

      // Animation validation rules
      {
        id: 'animation-reference',
        name: 'Animation Reference Validation',
        description: 'Validates animation types and references',
        severity: 'warning',
        validate: (content: ChapterContentFull) => {
          const issues: ValidationIssue[] = [];
          const validAnimationTypes: AnimationType[] = ['breathing', 'awakening', 'interaction', 'morphing', 'transition'];
          
          content.scenes.forEach(scene => {
            scene.animationSequence.characterAnimations.forEach(animation => {
              if (!validAnimationTypes.includes(animation.animation)) {
                issues.push({
                  ruleId: 'animation-reference',
                  severity: 'warning',
                  message: `Unknown animation type "${animation.animation}" for character "${animation.characterId}"`,
                  location: { chapter: content.id, scene: scene.id, characterId: animation.characterId },
                  suggestion: `Use one of: ${validAnimationTypes.join(', ')}`,
                  autoFixAvailable: true,
                });
              }
            });
          });

          return issues;
        },
      },

      // Interaction validation rules
      {
        id: 'interaction-consistency',
        name: 'Interaction Consistency',
        description: 'Validates interaction definitions and requirements',
        severity: 'warning',
        validate: (content: ChapterContentFull) => {
          const issues: ValidationIssue[] = [];
          const validInteractionTypes: InteractionType[] = ['hover', 'click', 'drag', 'gesture', 'scroll'];
          
          content.scenes.forEach(scene => {
            scene.interactions.forEach(interaction => {
              // Check interaction type
              if (!validInteractionTypes.includes(interaction.type)) {
                issues.push({
                  ruleId: 'interaction-consistency',
                  severity: 'warning',
                  message: `Unknown interaction type "${interaction.type}"`,
                  location: { chapter: content.id, scene: scene.id, interactionId: interaction.id },
                  suggestion: `Use one of: ${validInteractionTypes.join(', ')}`,
                  autoFixAvailable: true,
                });
              }

              // Check required interactions have proper responses
              if (interaction.required && !interaction.response.progressIncrement) {
                issues.push({
                  ruleId: 'interaction-consistency',
                  severity: 'warning',
                  message: `Required interaction "${interaction.id}" should have progress increment`,
                  location: { chapter: content.id, scene: scene.id, interactionId: interaction.id },
                  suggestion: 'Add progressIncrement to response object',
                  autoFixAvailable: true,
                });
              }

              // Check accessibility labels
              if (!interaction.accessibilityLabel || interaction.accessibilityLabel.length < 10) {
                issues.push({
                  ruleId: 'interaction-consistency',
                  severity: 'info',
                  message: `Interaction "${interaction.id}" needs better accessibility label`,
                  location: { chapter: content.id, scene: scene.id, interactionId: interaction.id },
                  suggestion: 'Provide descriptive accessibility label (10+ characters)',
                  autoFixAvailable: false,
                });
              }
            });
          });

          return issues;
        },
      },

      // Timing validation rules
      {
        id: 'timing-conflicts',
        name: 'Timing Conflict Detection',
        description: 'Detects overlapping or conflicting timing in scenes',
        severity: 'warning',
        validate: (content: ChapterContentFull) => {
          const issues: ValidationIssue[] = [];
          
          content.scenes.forEach(scene => {
            // Check dialogue timing conflicts
            const dialogueTimes = scene.content.characterDialogues.map(d => d.timing);
            const duplicateTimes = dialogueTimes.filter((time, index) => 
              dialogueTimes.indexOf(time) !== index
            );
            
            if (duplicateTimes.length > 0) {
              issues.push({
                ruleId: 'timing-conflicts',
                severity: 'warning',
                message: `Scene "${scene.id}" has overlapping dialogue at times: ${duplicateTimes.join(', ')}`,
                location: { chapter: content.id, scene: scene.id },
                suggestion: 'Adjust dialogue timing to prevent overlaps',
                autoFixAvailable: true,
              });
            }

            // Check animation timing
            scene.animationSequence.characterAnimations.forEach(animation => {
              if (animation.startTime + animation.duration > scene.duration) {
                issues.push({
                  ruleId: 'timing-conflicts',
                  severity: 'warning',
                  message: `Animation for "${animation.characterId}" extends beyond scene duration`,
                  location: { chapter: content.id, scene: scene.id, characterId: animation.characterId },
                  suggestion: 'Reduce animation duration or extend scene duration',
                  autoFixAvailable: true,
                });
              }
            });
          });

          return issues;
        },
      },

      // Content completeness rules
      {
        id: 'content-completeness',
        name: 'Content Completeness',
        description: 'Ensures all content sections are properly filled',
        severity: 'info',
        validate: (content: ChapterContentFull) => {
          const issues: ValidationIssue[] = [];
          
          content.scenes.forEach(scene => {
            // Check for empty narration
            if (!scene.content.mainNarration || scene.content.mainNarration.length < 50) {
              issues.push({
                ruleId: 'content-completeness',
                severity: 'info',
                message: `Scene "${scene.id}" has very short main narration`,
                location: { chapter: content.id, scene: scene.id },
                suggestion: 'Expand main narration to provide richer story content',
                autoFixAvailable: false,
              });
            }

            // Check accessibility adaptations
            if (!scene.adaptations.screenReader.detailedDescriptions.length) {
              issues.push({
                ruleId: 'content-completeness',
                severity: 'warning',
                message: `Scene "${scene.id}" lacks screen reader descriptions`,
                location: { chapter: content.id, scene: scene.id },
                suggestion: 'Add detailed descriptions for screen reader users',
                autoFixAvailable: false,
              });
            }
          });

          return issues;
        },
      },

      // Performance validation rules
      {
        id: 'performance-optimization',
        name: 'Performance Optimization',
        description: 'Checks for potential performance issues',
        severity: 'warning',
        validate: (content: ChapterContentFull) => {
          const issues: ValidationIssue[] = [];
          
          content.scenes.forEach(scene => {
            const maxAnimations = scene.technical.performanceHints.maxSimultaneousAnimations;
            const actualAnimations = scene.animationSequence.characterAnimations.length + 
                                   scene.animationSequence.backgroundAnimations.length;
            
            if (actualAnimations > maxAnimations) {
              issues.push({
                ruleId: 'performance-optimization',
                severity: 'warning',
                message: `Scene "${scene.id}" exceeds recommended animation limit (${actualAnimations}/${maxAnimations})`,
                location: { chapter: content.id, scene: scene.id },
                suggestion: 'Reduce simultaneous animations or increase performance hint limit',
                autoFixAvailable: false,
              });
            }

            // Check for missing preload assets
            const referencedAssets = new Set<string>();
            scene.animationSequence.characterAnimations.forEach(anim => {
              referencedAssets.add(anim.characterId);
            });
            
            const missingPreloads = Array.from(referencedAssets).filter(asset => 
              !scene.technical.preloadAssets.includes(asset)
            );
            
            if (missingPreloads.length > 0) {
              issues.push({
                ruleId: 'performance-optimization',
                severity: 'info',
                message: `Scene "${scene.id}" may benefit from preloading: ${missingPreloads.join(', ')}`,
                location: { chapter: content.id, scene: scene.id },
                suggestion: 'Add missing assets to preloadAssets list',
                autoFixAvailable: true,
              });
            }
          });

          return issues;
        },
      },
    ];

    rules.forEach(rule => {
      this.validationRules.set(rule.id, rule);
    });

    console.log(`✅ Initialized ${rules.length} validation rules`);
  }

  public async validateStoryContent(content: CompleteStoryContent): Promise<ValidationReport> {
    const startTime = performance.now();
    const cacheKey = `story-${content.metadata.version}-${content.metadata.lastUpdated}`;
    
    // Check cache
    const cached = this.cache.get(cacheKey);
    if (cached) {
      return cached;
    }

    const context: ValidationContext = {
      characters: content.characters,
      chapters: content.chapters,
    };

    const allIssues: ValidationIssue[] = [];
    let rulesExecuted = 0;

    // Validate each chapter
    for (const chapter of content.chapters) {
      const chapterIssues = await this.validateChapter(chapter, context);
      allIssues.push(...chapterIssues);
    }

    // Validate story-level consistency
    const storyIssues = await this.validateStoryConsistency(content);
    allIssues.push(...storyIssues);

    // Categorize issues
    const errors = allIssues.filter(issue => issue.severity === 'error');
    const warnings = allIssues.filter(issue => issue.severity === 'warning');
    const info = allIssues.filter(issue => issue.severity === 'info');

    // Calculate statistics
    const totalScenes = content.chapters.reduce((sum, chapter) => sum + chapter.scenes.length, 0);
    const totalInteractions = content.chapters.reduce((sum, chapter) => 
      sum + chapter.scenes.reduce((sceneSum, scene) => sceneSum + scene.interactions.length, 0), 0
    );

    const report: ValidationReport = {
      isValid: errors.length === 0,
      errors,
      warnings,
      info,
      summary: {
        totalIssues: allIssues.length,
        errorCount: errors.length,
        warningCount: warnings.length,
        infoCount: info.length,
        validatedItems: {
          characters: Object.keys(content.characters).length,
          chapters: content.chapters.length,
          scenes: totalScenes,
          interactions: totalInteractions,
        },
      },
      performance: {
        validationTime: performance.now() - startTime,
        rulesExecuted: this.validationRules.size * content.chapters.length,
      },
    };

    // Cache result
    this.cache.set(cacheKey, report);

    console.log(`🔍 Validation completed in ${report.performance.validationTime.toFixed(2)}ms:`, 
      `${errors.length} errors, ${warnings.length} warnings, ${info.length} info`);

    return report;
  }

  public async validateChapter(chapter: ChapterContentFull, context: ValidationContext): Promise<ValidationIssue[]> {
    const issues: ValidationIssue[] = [];
    context.currentChapter = chapter;

    // Run all validation rules
    for (const rule of this.validationRules.values()) {
      try {
        const ruleIssues = rule.validate(chapter, context);
        issues.push(...ruleIssues);
      } catch (error) {
        console.error(`Error running validation rule ${rule.id}:`, error);
        issues.push({
          ruleId: rule.id,
          severity: 'error',
          message: `Validation rule "${rule.id}" failed: ${error}`,
          location: { chapter: chapter.id },
          suggestion: 'Check validation rule implementation',
          autoFixAvailable: false,
        });
      }
    }

    return issues;
  }

  private async validateStoryConsistency(content: CompleteStoryContent): Promise<ValidationIssue[]> {
    const issues: ValidationIssue[] = [];

    // Check character consistency across chapters
    const allReferencedCharacters = new Set<string>();
    content.chapters.forEach(chapter => {
      chapter.metadata.primaryCharacters.forEach(charId => allReferencedCharacters.add(charId));
      chapter.scenes.forEach(scene => {
        scene.content.characterDialogues.forEach(dialogue => {
          allReferencedCharacters.add(dialogue.characterId);
        });
      });
    });

    const definedCharacters = new Set(Object.keys(content.characters));
    const missingCharacters = Array.from(allReferencedCharacters).filter(id => !definedCharacters.has(id));
    const unusedCharacters = Array.from(definedCharacters).filter(id => !allReferencedCharacters.has(id));

    missingCharacters.forEach(charId => {
      issues.push({
        ruleId: 'story-consistency',
        severity: 'error',
        message: `Character "${charId}" is referenced but not defined`,
        location: {},
        suggestion: `Add character definition for "${charId}"`,
        autoFixAvailable: false,
      });
    });

    unusedCharacters.forEach(charId => {
      issues.push({
        ruleId: 'story-consistency',
        severity: 'info',
        message: `Character "${charId}" is defined but never used`,
        location: { characterId: charId },
        suggestion: `Consider using character "${charId}" in story or remove definition`,
        autoFixAvailable: false,
      });
    });

    // Check chapter progression
    const chapterIds = content.chapters.map(ch => ch.id).sort((a, b) => a - b);
    for (let i = 0; i < chapterIds.length - 1; i++) {
      if (chapterIds[i + 1] - chapterIds[i] !== 1) {
        issues.push({
          ruleId: 'story-consistency',
          severity: 'warning',
          message: `Chapter sequence gap between ${chapterIds[i]} and ${chapterIds[i + 1]}`,
          location: {},
          suggestion: 'Ensure chapters are numbered sequentially',
          autoFixAvailable: false,
        });
      }
    }

    return issues;
  }

  // Auto-fix functionality
  public async applyAutoFixes(content: CompleteStoryContent, report: ValidationReport): Promise<CompleteStoryContent> {
    const fixedContent = JSON.parse(JSON.stringify(content)); // Deep clone
    let fixesApplied = 0;

    const autoFixableIssues = [...report.errors, ...report.warnings, ...report.info]
      .filter(issue => issue.autoFixAvailable);

    for (const issue of autoFixableIssues) {
      try {
        const fixed = await this.applyAutoFix(fixedContent, issue);
        if (fixed) {
          fixesApplied++;
        }
      } catch (error) {
        console.error(`Failed to apply auto-fix for issue ${issue.ruleId}:`, error);
      }
    }

    console.log(`🔧 Applied ${fixesApplied} automatic fixes`);
    return fixedContent;
  }

  private async applyAutoFix(content: CompleteStoryContent, issue: ValidationIssue): Promise<boolean> {
    switch (issue.ruleId) {
      case 'animation-reference':
        // Fix unknown animation types
        if (issue.location.chapter && issue.location.scene && issue.location.characterId) {
          const chapter = content.chapters.find(ch => ch.id === issue.location.chapter);
          const scene = chapter?.scenes.find(sc => sc.id === issue.location.scene);
          const animation = scene?.animationSequence.characterAnimations.find(
            anim => anim.characterId === issue.location.characterId
          );
          
          if (animation) {
            animation.animation = 'interaction'; // Default safe animation
            return true;
          }
        }
        break;

      case 'timing-conflicts':
        // Fix dialogue timing conflicts
        if (issue.location.chapter && issue.location.scene) {
          const chapter = content.chapters.find(ch => ch.id === issue.location.chapter);
          const scene = chapter?.scenes.find(sc => sc.id === issue.location.scene);
          
          if (scene) {
            // Adjust overlapping dialogue times
            scene.content.characterDialogues.sort((a, b) => a.timing - b.timing);
            for (let i = 1; i < scene.content.characterDialogues.length; i++) {
              if (scene.content.characterDialogues[i].timing <= scene.content.characterDialogues[i - 1].timing) {
                scene.content.characterDialogues[i].timing = scene.content.characterDialogues[i - 1].timing + 5;
              }
            }
            return true;
          }
        }
        break;

      case 'performance-optimization':
        // Add missing preload assets
        if (issue.location.chapter && issue.location.scene) {
          const chapter = content.chapters.find(ch => ch.id === issue.location.chapter);
          const scene = chapter?.scenes.find(sc => sc.id === issue.location.scene);
          
          if (scene && issue.message.includes('preloading')) {
            // Extract asset names from message
            const matches = issue.message.match(/preloading: (.+)$/);
            if (matches) {
              const assets = matches[1].split(', ');
              assets.forEach(asset => {
                if (!scene.technical.preloadAssets.includes(asset)) {
                  scene.technical.preloadAssets.push(asset);
                }
              });
              return true;
            }
          }
        }
        break;
    }

    return false;
  }

  // Validation utilities
  public validateScene(scene: StorySceneContent, context: ValidationContext): ValidationIssue[] {
    const issues: ValidationIssue[] = [];
    context.currentScene = scene;

    // Custom scene validation logic can be added here
    
    return issues;
  }

  public getValidationRule(ruleId: string): ValidationRule | undefined {
    return this.validationRules.get(ruleId);
  }

  public addValidationRule(rule: ValidationRule): void {
    this.validationRules.set(rule.id, rule);
    this.clearCache(); // Clear cache when rules change
  }

  public removeValidationRule(ruleId: string): boolean {
    const removed = this.validationRules.delete(ruleId);
    if (removed) {
      this.clearCache();
    }
    return removed;
  }

  public clearCache(): void {
    this.cache.clear();
  }

  // Error handling utilities
  public createErrorRecoveryPlan(report: ValidationReport): Array<{
    priority: number;
    action: string;
    description: string;
    issues: ValidationIssue[];
  }> {
    const plan = [];

    // High priority: Fix errors that prevent story from running
    const criticalErrors = report.errors.filter(error => 
      error.ruleId === 'character-existence' || error.ruleId === 'story-consistency'
    );
    if (criticalErrors.length > 0) {
      plan.push({
        priority: 1,
        action: 'Fix Critical Errors',
        description: 'Resolve character references and story consistency issues',
        issues: criticalErrors,
      });
    }

    // Medium priority: Fix warnings that affect user experience
    const uxWarnings = report.warnings.filter(warning =>
      warning.ruleId === 'timing-conflicts' || warning.ruleId === 'interaction-consistency'
    );
    if (uxWarnings.length > 0) {
      plan.push({
        priority: 2,
        action: 'Fix User Experience Issues',
        description: 'Resolve timing conflicts and interaction problems',
        issues: uxWarnings,
      });
    }

    // Low priority: Optimize performance and accessibility
    const optimizationIssues = [...report.warnings, ...report.info].filter(issue =>
      issue.ruleId === 'performance-optimization' || issue.ruleId === 'content-completeness'
    );
    if (optimizationIssues.length > 0) {
      plan.push({
        priority: 3,
        action: 'Optimize and Polish',
        description: 'Improve performance and content completeness',
        issues: optimizationIssues,
      });
    }

    return plan;
  }
}

// Export singleton instance
export const contentValidator = ContentValidator.getInstance();

// Export utility functions
export const validateContent = async (content: CompleteStoryContent): Promise<ValidationReport> => {
  return contentValidator.validateStoryContent(content);
};

export default ContentValidator;