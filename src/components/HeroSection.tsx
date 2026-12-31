import { ArrowRight, Download, Mail, MapPin, User } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { BlueprintScenario, ProfileData, SiteContentData } from '../types/portfolio.ts';
import { WorkflowIllustration } from './WorkflowIllustration.tsx';

interface HeroSectionProps {
  profile: ProfileData;
  siteContent: SiteContentData;
  blueprints: BlueprintScenario[];
  onExploreProjects: () => void;
  onContactMe: () => void;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

function isSafeCvUrl(url?: string): boolean {
  if (!url || !url.trim()) return false;
  const trimmed = url.trim();
  if (trimmed.startsWith('/assets/') || trimmed.startsWith('/api/uploads/')) {
    return true;
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function HeroSection({
  profile,
  siteContent,
  blueprints,
  onExploreProjects,
  onContactMe,
}: HeroSectionProps) {
  const [imgError, setImgError] = useState(false);
  const [showCvNotice, setShowCvNotice] = useState(false);
  const hasCvUrl = isSafeCvUrl(profile.cvUrl);

  return (
    <section
      id="top"
      className="bg-[#F8F5ED] dark:bg-[#0D0D0F] pt-10 pb-16 sm:pt-14 sm:pb-24 transition-colors duration-200 overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Split-Screen Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Typographic Hierarchy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
            className="lg:col-span-7 flex flex-col justify-between py-2"
          >
            <div>
              {/* Quiet unboxed location & role metadata */}
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs sm:text-sm text-[#A85D2E] dark:text-[#C5A46D] font-medium mb-4">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-[#C47745] shrink-0" />
                  {profile.location}
                </span>
                <span aria-hidden="true" className="text-[#C5A46D]">·</span>
                <span>n8n · Make.com · Zapier · APIs &amp; Webhooks</span>
              </div>

              {/* Primary Name & Role Headline */}
              <h1 className="font-display text-3xl sm:text-5xl lg:text-[3.25rem] font-bold tracking-tight text-[#242424] dark:text-[#F8F5ED] leading-[1.12] text-balance max-w-2xl">
                {siteContent.heroHeadline}
              </h1>

              {/* Required Subtitle */}
              <p className="mt-5 text-base sm:text-lg text-[#242424]/80 dark:text-[#E8DFD0]/80 leading-relaxed max-w-2xl">
                {siteContent.heroSupportingText}
              </p>

              {/* Brief Honest Summary */}
              <p className="mt-3 text-sm sm:text-base text-[#242424]/70 dark:text-[#E8DFD0]/70 leading-relaxed max-w-xl">
                Electrical Engineer (HND IMT Enugu) building practical workflows for lead qualification, document-grounded Q&amp;A (RAG), feedback tracking, and daily reporting — with error alerts and human review points.
              </p>

              {/* Primary CTAs: View Projects, Download CV, Contact Me */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onExploreProjects}
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#C47745] hover:bg-[#AE602E] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#242424] dark:focus-visible:outline-[#F8F5ED]"
                >
                  View Projects
                  <ArrowRight className="w-4 h-4" />
                </button>

                {hasCvUrl ? (
                  <a
                    href={profile.cvUrl}
                    download="Chukwuma_Jefferson_Nnaji_CV.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-semibold text-[#242424] dark:text-[#F8F5ED] bg-[#FFFDF9] dark:bg-[#161618] hover:border-[#C47745] border border-[#C5A46D]/60 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C47745]"
                  >
                    <Download className="w-4 h-4 text-[#C47745]" />
                    Download CV
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => setShowCvNotice((prev) => !prev)}
                    className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-semibold text-[#242424] dark:text-[#F8F5ED] bg-[#FFFDF9] dark:bg-[#161618] hover:border-[#C47745] border border-[#C5A46D]/60 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C47745]"
                  >
                    <Download className="w-4 h-4 text-[#C47745]" />
                    Download CV
                  </button>
                )}

                <button
                  type="button"
                  onClick={onContactMe}
                  className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-semibold text-[#242424] dark:text-[#F8F5ED] bg-[#E8DFD0]/70 dark:bg-[#161618] hover:bg-[#E8DFD0] dark:hover:bg-[#222226] border border-[#242424]/15 dark:border-[#2A2A2E] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C47745]"
                >
                  <Mail className="w-4 h-4 text-[#A85D2E] dark:text-[#C5A46D]" />
                  Contact Me
                </button>
              </div>

              {!hasCvUrl && showCvNotice && (
                <p
                  role="status"
                  className="mt-3 text-xs sm:text-sm text-[#242424]/80 dark:text-[#E8DFD0]/80 bg-[#FFFDF9] dark:bg-[#161618] border border-[#E8DFD0] dark:border-[#2A2A2E] rounded-lg px-4 py-2.5 max-w-xl"
                >
                  The CV PDF is not linked yet. You can request the latest copy directly via{' '}
                  <a
                    href={`mailto:${profile.email}?subject=${encodeURIComponent('CV Request — Chukwuma Jefferson Nnaji')}`}
                    className="font-semibold text-[#A85D2E] dark:text-[#C5A46D] underline underline-offset-2"
                  >
                    {profile.email}
                  </a>
                  .
                </p>
              )}
            </div>

            {/* Identity Anchor Footer within Left Column */}
            <div className="mt-10 pt-5 border-t border-[#E8DFD0] dark:border-[#2A2A2E] flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm text-[#242424]/75 dark:text-[#E8DFD0]/75">
              <span>Remote · US / Europe time-zone overlap</span>
              <span className="font-medium text-[#A85D2E] dark:text-[#C5A46D]">
                Available to start immediately
              </span>
            </div>
          </motion.div>

          {/* Right Column: Editorial Portrait Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: EASE_OUT_EXPO }}
            className="lg:col-span-5 flex"
          >
            <div className="relative w-full rounded-2xl overflow-hidden bg-[#242424] border border-[#E8DFD0] dark:border-[#2A2A2E] min-h-[380px] sm:min-h-[430px] lg:min-h-[480px] flex flex-col justify-end">
              {!imgError && profile.portraitUrl ? (
                <img
                  src={profile.portraitUrl}
                  alt={`${profile.fullName} — ${profile.title}`}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="absolute inset-0 w-full h-full object-cover object-top"
                />
              ) : (
                <div className="absolute inset-0 bg-gradient-to-br from-[#242424] via-[#2F2A24] to-[#1A1A1A] flex flex-col items-center justify-center p-8 text-center">
                  <div className="w-20 h-20 rounded-full bg-[#C47745]/20 border border-[#C5A46D]/40 flex items-center justify-center mb-4">
                    <User className="w-9 h-9 text-[#C5A46D]" />
                  </div>
                  <p className="font-display text-lg font-semibold text-[#F8F5ED]">{profile.fullName}</p>
                  <p className="text-sm text-[#E8DFD0]/75 mt-1">{profile.title}</p>
                </div>
              )}

              {/* Crisp, well-spaced caption scrim */}
              <div className="relative z-10 bg-gradient-to-t from-[#181818]/95 via-[#181818]/70 to-transparent pt-24 pb-6 px-6 sm:px-7">
                <p className="font-display text-lg sm:text-xl font-semibold text-[#F8F5ED] leading-snug">
                  {profile.fullName}
                </p>
                <p className="text-xs sm:text-sm text-[#E8DFD0]/90 mt-1.5 leading-relaxed">
                  {profile.title} · {profile.location}
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width Interactive Workflow Architecture Band Below Hero Split */}
        <div className="mt-12 sm:mt-16">
          <WorkflowIllustration blueprints={blueprints} />
        </div>
      </div>
    </section>
  );
}
