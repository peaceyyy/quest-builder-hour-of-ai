import type { Page, SlideMeta } from '@open-slide/core';
import type { CSSProperties, ReactNode } from 'react';

import facilitatorQuestionsImage from './assets/03-facilitator-questions.png';
import originalDescribeAndDrawImage from './assets/04-partner-drawing.png';
import originalLessonFlowImage from './assets/05-hq-lesson-flow.png';
import originalIntroVideoImage from './assets/06-hq-intro-video.png';
import originalWarmUpDividerImage from './assets/10-hq-warm-up.png';
import originalActivityDividerImage from './assets/21-hq-activity.png';
import levelsMakeAndPlayImage from './assets/26-levels-make-and-play.png';
import levelsBuildTheQuestImage from './assets/27-levels-build-the-quest.png';
import discussAIImagesImage from './assets/29-discuss-ai-images.png';
import accuracyAppendixImage from './assets/31-hq-ai-accuracy.png';
import discussEventsImage from './assets/35-hq-discuss-events.png';
import originalReflectionImage from './assets/41-hq-reflection.png';
import fairnessAppendixImage from './assets/49-hq-ai-fairness.png';

export const meta: SlideMeta = {
  title: 'Hour of AI | Quest Builder Facilitator Reference',
  createdAt: '2026-12-16T14:35:08Z',
};

const sourceFrame: CSSProperties = {
  position: 'relative',
  width: '100%',
  height: '100%',
  overflow: 'hidden',
  backgroundColor: '#FFFFFF',
};

const sourceImage: CSSProperties = {
  display: 'block',
  width: '100%',
  height: '100%',
  objectFit: 'contain',
};

function SourcePage({ image, description, children }: {
  image: string;
  description: string;
  children?: ReactNode;
}) {
  return (
    <main style={sourceFrame}>
      <img src={image} alt={description} style={sourceImage} />
      {children}
    </main>
  );
}

function ImageLink({ href, label, area }: {
  href: string;
  label: string;
  area: [left: number, top: number, width: number, height: number];
}) {
  const [left, top, width, height] = area;

  return (
    <a
      href={href}
      aria-label={label}
      title={label}
      target="_blank"
      rel="noreferrer"
      style={{ position: 'absolute', left, top, width, height, borderRadius: 8 }}
    />
  );
}

// Google Slides page 3
const FacilitatorQuestions: Page = () => (
  <SourcePage image={facilitatorQuestionsImage} description="Questions for facilitators to consider" />
);

// Google Slides page 4
const OriginalDescribeAndDraw: Page = () => (
  <SourcePage image={originalDescribeAndDrawImage} description="Describe It, Then Draw It partner exercise" />
);

// Google Slides page 5
const OriginalLessonFlow: Page = () => (
  <SourcePage image={originalLessonFlowImage} description="The original one-hour Quest Builder lesson flow" />
);

// Google Slides page 6
const OriginalIntroVideo: Page = () => (
  <SourcePage image={originalIntroVideoImage} description="Tina’s Quest Builder introductory video">
    <ImageLink href="https://www.youtube.com/watch?v=SxokS1UMVmk" label="Watch Tina’s Quest Builder introduction" area={[128, 293, 1029, 579]} />
  </SourcePage>
);

// Google Slides page 10
const OriginalWarmUpDivider: Page = () => (
  <SourcePage image={originalWarmUpDividerImage} description="Warm-up divider" />
);

// Google Slides page 21
const OriginalActivityDivider: Page = () => (
  <SourcePage image={originalActivityDividerImage} description="Original activity divider with the one-hour lesson timing" />
);

// Google Slides page 26
const LevelsMakeAndPlay: Page = () => (
  <SourcePage image={levelsMakeAndPlayImage} description="Facilitator reference table for Quest Builder Levels 2–7" />
);

// Google Slides page 27
const LevelsBuildTheQuest: Page = () => (
  <SourcePage image={levelsBuildTheQuestImage} description="Facilitator reference table for Quest Builder Levels 8–14" />
);

// Google Slides page 29
const DiscussAIImages: Page = () => (
  <SourcePage image={discussAIImagesImage} description="Optional Level 3 image discussion prompts for Grades 3–5 and 6–8" />
);

// Google Slides page 31
const AccuracyAppendix: Page = () => (
  <SourcePage image={accuracyAppendixImage} description="Teacher appendix on verifying AI output and predictions" />
);

// Google Slides page 35
const DiscussEvents: Page = () => (
  <SourcePage image={discussEventsImage} description="Optional event questions for Grades 3–5 and Grades 6–8" />
);

// Google Slides page 41
const OriginalReflection: Page = () => (
  <SourcePage image={originalReflectionImage} description="Optional reflection prompts for Grades 3–5 and Grades 6–8" />
);

// Google Slides page 49
const FairnessAppendix: Page = () => (
  <SourcePage image={fairnessAppendixImage} description="Teacher appendix on fairness and representation" />
);

// Entries follow the Page order below.
export const notes: (string | undefined)[] = [
];

export default [
  FacilitatorQuestions,
  OriginalDescribeAndDraw,
  OriginalLessonFlow,
  OriginalIntroVideo,
  OriginalWarmUpDivider,
  OriginalActivityDivider,
  LevelsMakeAndPlay,
  LevelsBuildTheQuest,
  DiscussAIImages,
  AccuracyAppendix,
  DiscussEvents,
  OriginalReflection,
  FairnessAppendix,
] satisfies Page[];
