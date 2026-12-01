// 
import React from 'react';
import { LogoPlaceholder } from '../../../components/onboarding/LogoPlaceholder';
import { OnboardingIllustration } from '../../../components/onboarding/OnboardingIllustration';
import { OnboardingNavigation } from '../../../components/onboarding/OnboardingNavigation';

interface OnboardingWelcomeProps {
  onGetStarted: () => void;
}

export const OnboardingWelcome: React.FC<OnboardingWelcomeProps> = ({
  onGetStarted,
}) => {
  return (
    <div
      className="flex-1 min-h-0 flex flex-col items-center text-center pt-2 pb-2 animate-fadeIn"
      id="onboarding-step-welcome"
    >
      {/* Brand */}
      <div className="mt-4 mb-2 shrink-0">
        <LogoPlaceholder
          size="md"
          showTagline={false}
        />
      </div>

      {/* Illustration */}
      <div className="w-full flex justify-center items-center shrink-0 mt-3">
        <OnboardingIllustration
          illustrationType="welcome"
          alt="Student enjoying fresh mess meal with FlexiMeal"
          className="w-full max-w-[260px]"
        />
      </div>

      {/* Headline & Description */}
      <div className="w-full px-2 mt-3 mb-5 flex flex-col gap-3 shrink-0">
        <h1
          className="text-2xl sm:text-[28px] font-extrabold text-[#111827] tracking-tight leading-tight"
          style={{ fontFamily: 'var(--font-family-heading)' }}
        >
          Your Mess.<br />
          <span className="text-[#FF6B00]">Your Choice.</span>
        </h1>

        <p
          className="w-full max-w-[310px] mx-auto text-center text-sm text-[#4B5563] leading-relaxed"
          style={{ fontFamily: 'var(--font-family-body)' }}
        >
          Discover, choose and enjoy meals from the best messes around you.
        </p>
      </div>

      {/* Bottom CTA */}
      <div className="w-full flex flex-col gap-4 mt-auto shrink-0">
        <OnboardingNavigation
          onNext={onGetStarted}
          nextLabel="Get Started"
          nextIcon="fa-solid fa-arrow-right"
          isFullWidthNext={true}
          idPrefix="welcome"
        />
      </div>
    </div>
  );
};
