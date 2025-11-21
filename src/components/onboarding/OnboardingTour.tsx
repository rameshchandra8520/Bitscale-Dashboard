'use client';

import React, { useEffect, useState, useRef, useCallback } from 'react';
import { X, ChevronLeft, ChevronRight, SkipForward } from 'lucide-react';
import { cn } from '@/lib/utils';
import { onboardingSteps, type TourStep } from '@/config/onboardingTour';

interface OnboardingTourProps {
  isOpen: boolean;
  onClose: () => void;
  onComplete: () => void;
}

const STORAGE_KEY = 'bitscale-onboarding-completed';

export const isOnboardingCompleted = (): boolean => {
  if (typeof window === 'undefined') return false;
  return localStorage.getItem(STORAGE_KEY) === 'true';
};

export const markOnboardingCompleted = (): void => {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, 'true');
};

export const resetOnboarding = (): void => {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(STORAGE_KEY);
};

export const OnboardingTour: React.FC<OnboardingTourProps> = ({
  isOpen,
  onClose,
  onComplete,
}) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [targetElement, setTargetElement] = useState<HTMLElement | null>(null);
  const [tooltipPosition, setTooltipPosition] = useState<{ top: number; left: number } | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [highlightOverlay, setHighlightOverlay] = useState<{
    top: number;
    left: number;
    width: number;
    height: number;
  } | null>(null);
  const [overlaySections, setOverlaySections] = useState<{
    top: React.CSSProperties;
    bottom: React.CSSProperties;
    left: React.CSSProperties;
    right: React.CSSProperties;
  } | null>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  // Check if mobile
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Update highlight overlay position
  const updateHighlightOverlay = useCallback((element: HTMLElement) => {
    const rect = element.getBoundingClientRect();
    setHighlightOverlay({
      top: rect.top,
      left: rect.left,
      width: rect.width,
      height: rect.height,
    });
  }, []);

  // Calculate tooltip position
  const calculateTooltipPosition = useCallback((element: HTMLElement, step: TourStep) => {
    if (isMobile) {
      setTooltipPosition(null);
      return;
    }

    const rect = element.getBoundingClientRect();
    const tooltip = tooltipRef.current;
    if (!tooltip) {
      return;
    }

    // Get tooltip dimensions
    const tooltipRect = tooltip.getBoundingClientRect();
    const padding = 16;
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;

    // Use estimated dimensions if tooltip not yet measured (first render)
    const tooltipWidth = tooltipRect.width || 384; // max-w-md = 384px
    const tooltipHeight = tooltipRect.height || 200; // estimated height

    let top = 0;
    let left = 0;

    const preferredPosition = step.position || 'bottom';

    // Calculate position based on preferred position and available space
    switch (preferredPosition) {
      case 'top':
        top = rect.top - tooltipHeight - padding;
        left = rect.left + rect.width / 2 - tooltipWidth / 2;
        // If not enough space on top, use bottom
        if (top < 0) {
          top = rect.bottom + padding;
        }
        break;
      case 'bottom':
        top = rect.bottom + padding;
        left = rect.left + rect.width / 2 - tooltipWidth / 2;
        // If not enough space on bottom, use top
        if (top + tooltipHeight > viewportHeight) {
          top = rect.top - tooltipHeight - padding;
        }
        break;
      case 'left':
        top = rect.top + rect.height / 2 - tooltipHeight / 2;
        left = rect.left - tooltipWidth - padding;
        // If not enough space on left, use right
        if (left < 0) {
          left = rect.right + padding;
        }
        break;
      case 'right':
        top = rect.top + rect.height / 2 - tooltipHeight / 2;
        left = rect.right + padding;
        // If not enough space on right, use left
        if (left + tooltipWidth > viewportWidth) {
          left = rect.left - tooltipWidth - padding;
        }
        break;
      case 'center':
        top = viewportHeight / 2 - tooltipHeight / 2;
        left = viewportWidth / 2 - tooltipWidth / 2;
        break;
    }

    // Ensure tooltip stays within viewport
    left = Math.max(padding, Math.min(left, viewportWidth - tooltipWidth - padding));
    top = Math.max(padding, Math.min(top, viewportHeight - tooltipHeight - padding));

    setTooltipPosition({ top, left });
  }, [isMobile]);

  // Find and highlight target element
  const updateTargetElement = useCallback((step: TourStep) => {
    const element = document.querySelector(step.selector) as HTMLElement;
    if (!element) {
      console.warn(`Tour step "${step.id}": Element not found with selector "${step.selector}"`);
      return null;
    }

    // Scroll element into view
    element.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'center' });

    // Wait for scroll to complete
    setTimeout(() => {
      setTargetElement(element);
      updateHighlightOverlay(element);
      calculateTooltipPosition(element, step);
    }, 300);

    return element;
  }, [updateHighlightOverlay, calculateTooltipPosition]);

  // Update target when step changes
  useEffect(() => {
    if (!isOpen) return;

    const step = onboardingSteps[currentStep];
    if (!step) return;

    // Reset position first
    setTooltipPosition(null);
    setTargetElement(null);

    // Small delay to ensure DOM is ready
    const timer = setTimeout(() => {
      const element = updateTargetElement(step);
      
      // Recalculate position after tooltip renders
      if (element && !isMobile) {
        // Use requestAnimationFrame to ensure tooltip is rendered
        requestAnimationFrame(() => {
          setTimeout(() => {
            calculateTooltipPosition(element, step);
          }, 50);
        });
      }
    }, 100);

    // Recalculate position on resize
    const handleResize = () => {
      const element = document.querySelector(step.selector) as HTMLElement;
      if (element) {
        updateHighlightOverlay(element);
        calculateTooltipPosition(element, step);
      }
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('scroll', handleResize, true);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleResize, true);
    };
  }, [currentStep, isOpen, updateTargetElement, calculateTooltipPosition, updateHighlightOverlay, isMobile]);

  // Handle keyboard navigation
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleSkip();
      } else if (e.key === 'ArrowLeft' && currentStep > 0) {
        handlePrevious();
      } else if (e.key === 'ArrowRight' && currentStep < onboardingSteps.length - 1) {
        handleNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, currentStep]);

  // Focus management for accessibility
  useEffect(() => {
    if (isOpen && tooltipRef.current) {
      const focusableElement = tooltipRef.current.querySelector<HTMLElement>(
        'button:not([disabled])'
      );
      focusableElement?.focus();
    }
  }, [isOpen, currentStep]);

  // Calculate overlay sections to create a "cutout" effect
  useEffect(() => {
    if (!highlightOverlay || typeof window === 'undefined') {
      setOverlaySections(null);
      return;
    }

    const updateOverlaySections = () => {
      const viewportHeight = window.innerHeight;
      const viewportWidth = window.innerWidth;

      setOverlaySections({
        top: {
          top: 0,
          left: 0,
          width: '100%',
          height: Math.max(0, highlightOverlay.top),
        },
        bottom: {
          top: highlightOverlay.top + highlightOverlay.height,
          left: 0,
          width: '100%',
          height: Math.max(0, viewportHeight - (highlightOverlay.top + highlightOverlay.height)),
        },
        left: {
          top: highlightOverlay.top,
          left: 0,
          width: Math.max(0, highlightOverlay.left),
          height: highlightOverlay.height,
        },
        right: {
          top: highlightOverlay.top,
          left: highlightOverlay.left + highlightOverlay.width,
          width: Math.max(0, viewportWidth - (highlightOverlay.left + highlightOverlay.width)),
          height: highlightOverlay.height,
        },
      });
    };

    updateOverlaySections();

    // Update on resize
    window.addEventListener('resize', updateOverlaySections);
    window.addEventListener('scroll', updateOverlaySections, true);

    return () => {
      window.removeEventListener('resize', updateOverlaySections);
      window.removeEventListener('scroll', updateOverlaySections, true);
    };
  }, [highlightOverlay]);

  const handleNext = () => {
    if (currentStep < onboardingSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      handleComplete();
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSkip = () => {
    markOnboardingCompleted();
    onComplete();
    onClose();
  };

  const handleComplete = () => {
    markOnboardingCompleted();
    onComplete();
    onClose();
  };

  if (!isOpen) return null;

  const step = onboardingSteps[currentStep];
  if (!step) return null;

  const isFirstStep = currentStep === 0;
  const isLastStep = currentStep === onboardingSteps.length - 1;

  return (
    <>
      {/* Overlay with dimmed background - split into sections to avoid blurring highlighted element */}
      {overlaySections ? (
        <>
          {/* Top overlay */}
          <div
            className="fixed left-0 right-0 z-[9998] bg-black/60 transition-opacity duration-300"
            style={overlaySections.top}
            aria-hidden="true"
            onClick={handleSkip}
          />
          {/* Bottom overlay */}
          <div
            className="fixed left-0 right-0 z-[9998] bg-black/60 transition-opacity duration-300"
            style={overlaySections.bottom}
            aria-hidden="true"
            onClick={handleSkip}
          />
          {/* Left overlay */}
          <div
            className="fixed z-[9998] bg-black/60 transition-opacity duration-300"
            style={overlaySections.left}
            aria-hidden="true"
            onClick={handleSkip}
          />
          {/* Right overlay */}
          <div
            className="fixed z-[9998] bg-black/60 transition-opacity duration-300"
            style={overlaySections.right}
            aria-hidden="true"
            onClick={handleSkip}
          />
        </>
      ) : (
        <div
          ref={overlayRef}
          className="fixed inset-0 z-[9998] bg-black/60 transition-opacity duration-300"
          aria-hidden="true"
          onClick={(e) => {
            // Only close on overlay click, not on tooltip click
            if (e.target === overlayRef.current) {
              handleSkip();
            }
          }}
        />
      )}

      {/* Highlight overlay for target element - clear and unblurred */}
      {highlightOverlay && (
        <div
          className="fixed z-[9999] rounded-lg border-2 border-blue-500 bg-transparent transition-all duration-300"
          style={{
            top: `${highlightOverlay.top}px`,
            left: `${highlightOverlay.left}px`,
            width: `${highlightOverlay.width}px`,
            height: `${highlightOverlay.height}px`,
            pointerEvents: 'none',
            boxShadow: '0 0 0 0 rgba(59, 130, 246, 0.5), 0 0 20px rgba(59, 130, 246, 0.3)',
          }}
          aria-hidden="true"
        />
      )}

      {/* Tooltip */}
      <div
        ref={tooltipRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="tour-title"
        aria-describedby="tour-description"
        className={cn(
          'fixed z-[10000] w-[90vw] max-w-md rounded-2xl bg-white shadow-2xl transition-all duration-300 dark:bg-gray-900',
          isMobile
            ? 'bottom-0 left-0 right-0 mx-auto rounded-b-none'
            : tooltipPosition
            ? 'opacity-0'
            : 'opacity-0'
        )}
        style={
          isMobile
            ? {}
            : tooltipPosition
            ? {
                top: `${tooltipPosition.top}px`,
                left: `${tooltipPosition.left}px`,
                opacity: 1,
              }
            : { opacity: 0 }
        }
        onClick={(e) => e.stopPropagation()}
      >
        {/* Mobile bottom sheet handle */}
        {isMobile && (
          <div className="flex justify-center pt-3 pb-2">
            <div className="h-1 w-12 rounded-full bg-gray-300 dark:bg-gray-700" />
          </div>
        )}

        <div className="p-5 sm:p-6">
          {/* Header */}
          <div className="mb-4 flex items-start justify-between">
            <div className="flex-1">
              <h3
                id="tour-title"
                className="text-lg font-semibold text-gray-900 dark:text-white"
              >
                {step.title}
              </h3>
              <p
                id="tour-description"
                className="mt-1.5 text-sm text-gray-600 dark:text-gray-400"
              >
                {step.description}
              </p>
            </div>
            {!isMobile && (
              <button
                onClick={handleSkip}
                className="ml-4 rounded-lg p-1 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-gray-800 dark:hover:text-gray-300"
                aria-label="Skip tour"
              >
                <X className="h-5 w-5" />
              </button>
            )}
          </div>

          {/* Progress indicator */}
          <div className="mb-5">
            <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
              <span>
                Step {currentStep + 1} of {onboardingSteps.length}
              </span>
              <span>{Math.round(((currentStep + 1) / onboardingSteps.length) * 100)}%</span>
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-gray-200 dark:bg-gray-800">
              <div
                className="h-full rounded-full bg-gradient-to-r from-blue-500 to-purple-600 transition-all duration-300"
                style={{ width: `${((currentStep + 1) / onboardingSteps.length) * 100}%` }}
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-between gap-3">
            <div className="flex gap-2">
              <button
                onClick={handlePrevious}
                disabled={isFirstStep}
                className={cn(
                  'flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition-colors disabled:cursor-not-allowed disabled:opacity-50 hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700',
                  isFirstStep && 'opacity-50'
                )}
                aria-label="Previous step"
              >
                <ChevronLeft className="h-4 w-4" />
                <span className="hidden sm:inline">Back</span>
              </button>
              <button
                onClick={handleSkip}
                className="flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
                aria-label="Skip tour"
              >
                <SkipForward className="h-4 w-4" />
                <span className="hidden sm:inline">Skip</span>
              </button>
            </div>
            <button
              onClick={isLastStep ? handleComplete : handleNext}
              className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 px-4 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              aria-label={isLastStep ? 'Complete tour' : 'Next step'}
            >
              <span>{isLastStep ? 'Finish' : 'Next'}</span>
              {!isLastStep && <ChevronRight className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

