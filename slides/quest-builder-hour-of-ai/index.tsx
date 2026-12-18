import { Step, Steps } from '@open-slide/core';
import type { DesignSystem, Page, SlideMeta } from '@open-slide/core';
import type { CSSProperties, ReactNode } from 'react';

import workshopMasthead from './assets/workshop-masthead.png';
import workshopFooter from './assets/workshop-footer.png';
import coverImage from './assets/01-cover.png';
import hourOfAIWelcomeImage from './assets/07-hour-of-ai-welcome.png';
import preTestImage from './assets/08-pre-test.png';
import generativeAIImage from './assets/11-generative-ai.png';
import imagineADragonImage from './assets/12-imagine-a-dragon.png';
import dragonExampleImage from './assets/13-dragon-example.png';
import threePartsImage from './assets/17-three-parts.png';
import decomposeAndAlgorithmImage from './assets/19-decompose-and-algorithm.png';
import aIAndPromptImage from './assets/20-ai-and-prompt.png';
import walkthroughOneImage from './assets/23-sample-quest.png';
import howAIImagesWorkImage from './assets/28-how-ai-images-work.png';
import anAISurpriseImage from './assets/30-ai-surprise.png';
import eventsAndBehaviorsImage from './assets/33-events-and-behaviors.png';
import spritesAndScenesImage from './assets/34-sprites-and-scenes.png';
import questBuilderLinkImage from './assets/36-quest-builder-link.png';
import projectSubmissionQr from './assets/project-submission-qr.png';
import postTestImage from './assets/43-post-test.png';
import certificateImage from './assets/44-certificate.png';
import keepLearningImage from './assets/45-keep-learning.png';
import thankYouImage from './assets/47-thank-you.png';
import image from './assets/image.png';


export const meta: SlideMeta = {
  title: 'Hour of AI • Quest Builder Workshop',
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

export const design: DesignSystem = {
  palette: { bg: '#FFFCF7', text: '#22182C', accent: '#4B38AB' },
  fonts: {
    display: 'Arial, system-ui, sans-serif',
    body: 'Arial, system-ui, sans-serif',
  },
  typeScale: { hero: 76, body: 42 },
  radius: 18,
};

const workshopCanvas: CSSProperties = {
  position: 'relative',
  isolation: 'isolate',
  boxSizing: 'border-box',
  width: '100%',
  height: '100%',
  overflow: 'hidden',
  padding: '214px 104px 116px',
  backgroundColor: 'var(--osd-bg)',
  color: 'var(--osd-text)',
  fontFamily: 'var(--osd-font-body)',
};

const masthead: CSSProperties = {
  position: 'absolute',
  zIndex: -1,
  top: 0,
  left: 0,
  width: 680,
  height: 176,
  pointerEvents: 'none',
  mixBlendMode: 'multiply',
};

const footer: CSSProperties = {
  position: 'absolute',
  zIndex: -1,
  bottom: 0,
  left: 0,
  width: '100%',
  height: 184,
  pointerEvents: 'none',
  mixBlendMode: 'multiply',
};

const titleStyle: CSSProperties = {
  margin: '0 0 36px',
  fontFamily: 'var(--osd-font-display)',
  fontSize: 'var(--osd-size-hero)',
  fontWeight: 750,
  lineHeight: 1.06,
  letterSpacing: '-0.028em',
};

const rows: CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: 16,
};

const contextLine: CSSProperties = {
  maxWidth: 1520,
  margin: '0 0 26px',
  fontSize: 'var(--osd-size-body)',
  lineHeight: 1.22,
};

const point: CSSProperties = {
  margin: 0,
  borderLeft: '5px solid #BEAFE8',
  padding: '10px 0 10px 24px',
  fontSize: 'var(--osd-size-body)',
  lineHeight: 1.24,
};

const labeledRow: CSSProperties = {
  display: 'grid',
  gridTemplateColumns: '460px minmax(0, 1fr)',
  alignItems: 'baseline',
  gap: 24,
  padding: '12px 26px',
  borderRadius: 'var(--osd-radius)',
  backgroundColor: '#F1EDF8',
  fontSize: 'var(--osd-size-body)',
  lineHeight: 1.2,
};

const rowLabel: CSSProperties = {
  fontWeight: 730,
  color: 'var(--osd-accent)',
};

const featureQuestion: CSSProperties = {
  maxWidth: 1480,
  margin: '0 0 32px',
  color: 'var(--osd-accent)',
  fontSize: 56,
  fontWeight: 730,
  lineHeight: 1.15,
};

const phase: CSSProperties = {
  margin: '0 0 18px',
  color: 'var(--osd-accent)',
  fontSize: 34,
  fontWeight: 700,
  lineHeight: 1.16,
};

const prompt: CSSProperties = {
  ...contextLine,
  boxSizing: 'border-box',
  maxWidth: 1600,
  padding: '22px 26px',
  borderRadius: 'var(--osd-radius)',
  backgroundColor: '#EBE4FC',
  color: '#332575',
  fontSize: 49,
  fontWeight: 650,
};

const callout: CSSProperties = {
  ...contextLine,
  margin: '20px 0 0',
  color: 'var(--osd-accent)',
};

const actionRow: CSSProperties = {
  display: 'flex',
  gap: 24,
  alignItems: 'center',
};

const actionLink: CSSProperties = {
  display: 'inline-block',
  padding: '17px 24px',
  border: '2px solid #C6B8EA',
  borderRadius: 'var(--osd-radius)',
  backgroundColor: '#F1EDF8',
  color: 'var(--osd-accent)',
  fontSize: 36,
  fontWeight: 700,
  lineHeight: 1.2,
  textDecoration: 'underline',
  textUnderlineOffset: '0.16em',
};

function WorkshopPage({ title, children }: { title?: string; children?: ReactNode }) {
  return (
    <main style={workshopCanvas}>
      <img src={workshopMasthead} alt="" aria-hidden="true" style={masthead} />
      <img src={workshopFooter} alt="" aria-hidden="true" style={footer} />
      {title && <h1 style={titleStyle}>{title}</h1>}
      {children}
    </main>
  );
}

function Point({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  return <p style={{ ...point, ...style }}>{children}</p>;
}

function LabeledRow({ label, children, color }: {
  label: string;
  children: ReactNode;
  color?: string;
}) {
  return (
    <div style={labeledRow}>
      <strong style={{ ...rowLabel, color: color ?? rowLabel.color }}>{label}</strong>
      <span>{children}</span>
    </div>
  );
}

function ActionLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    null
  );
}

// Google Slides page 1
const Cover: Page = () => (
  <SourcePage image={coverImage} description="Hour of AI · Quest Builder title and event partner logos" />
);

// Google Slides page 2
const ZoomAdmission: Page = () => (
  <WorkshopPage title="Welcome, Quest Builders!">
    <p style={contextLine}>All times are Philippine time.</p>
    <div style={rows}>
      <LabeledRow label="12:50 PM">Join Zoom and check your audio.</LabeledRow>
      <LabeledRow label="1:00 PM">Workshop starts.</LabeledRow>
    </div>
    <p style={callout}>Say hello and introduce yourself in chat while you wait!</p>
  </WorkshopPage>
);

// Google Slides page 7
const HourOfAIWelcome: Page = () => (
  <SourcePage image={hourOfAIWelcomeImage} description="Welcome to Hour of AI, a worldwide event" />
);

// Google Slides page 8
const PreTest: Page = () => (
  <SourcePage image={preTestImage} description="Student pre-test with a QR code">
    <ImageLink href="https://forms.gle/wmYWpmQKkMLCHNpy6" label="Open the student pre-test" area={[51, 808, 1480, 96]} />
  </SourcePage>
);

const Page39: Page = () => <SourcePage image={preTestImage} description="Student pre-test with a QR code"></SourcePage>;

const Page38: Page = () => <SourcePage image={preTestImage} description="Student pre-test with a QR code"></SourcePage>;

// Google Slides page 9
const DrawAlong: Page = () => (
  <WorkshopPage title="Describe It, Then Draw It">
    <p style={prompt}>Draw a small crab carrying a lantern.</p>
    <div style={rows}>
      <Steps>
        <Step><Point>Open the board from chat. Pick an empty spot. Paint or paper works too!</Point></Step>
        <Step><Point>Take two to three minutes to draw your crab.</Point></Step>
        <Step><Point>What did you add to your crab or lantern?</Point></Step>
        <Step><Point style={{ fontStyle: 'italic' }}><span style={{ fontStyle: 'italic' }}><span style={{ fontStyle: 'normal' }}>Participate in the chat</span>{': “I added ___ because ___.” '}</span></Point></Step>
      </Steps>
    </div>
  </WorkshopPage>
);

// Google Slides page 11
const GenerativeAI: Page = () => (
  <SourcePage image={generativeAIImage} description="Three examples illustrate imagining, generating, and deciding" />
);

// Google Slides page 12
const dragonSlideLayer: CSSProperties = {
  ...sourceImage,
  position: 'absolute',
  inset: 0,
};

const ImagineADragon: Page = () => (
  <main style={sourceFrame}>
    <img
      src={imagineADragonImage}
      alt="My imagination. Instruction: Imagine a friendly dragon wearing a crown."
      style={{ ...dragonSlideLayer, clipPath: 'inset(0 0 52% 0)' }}
    />
    <img src={imagineADragonImage} alt="" aria-hidden="true" style={{ ...dragonSlideLayer, clipPath: 'inset(82% 0 0 0)' }} />
    <Steps>
      <Step>
        <img
          src={imagineADragonImage}
          alt="I picture a little lavender dragon with mint-green wings and a gold crown that keeps slipping over one eye. It grins and puffs a tiny heart-shaped cloud of smoke."
          style={{ ...dragonSlideLayer, clipPath: 'inset(48% 0 18% 0)' }}
        />
      </Step>
    </Steps>
  </main>
);

// Google Slides page 13
const DragonExample: Page = () => (
  <SourcePage image={dragonExampleImage} description="A lavender dragon wearing a crown, with questions about improving the image" />
);

// Google Slides page 14
const QuestionOfTheDay: Page = () => (
  <WorkshopPage title="Does the Picture Match My Idea?">
    <p style={contextLine}>Check the picture against the details that matter to your quest.</p>
    <div style={rows}>
      <Steps>
        <Step><Point>What did I ask for?</Point></Step>
        <Step><Point>Which details in the picture match?</Point></Step>
        <Step><Point>What’s missing, different, or surprising?</Point></Step>
        <Step><Point>Would I keep it, change my prompt, or draw my own?</Point></Step>
      </Steps>
    </div>
  </WorkshopPage>
);

// Google Slides page 15
const LessonObjectives: Page = () => (
  <WorkshopPage title="Lesson Objectives">
    <p style={contextLine}>By the end of the workshop, you’ll be able to:</p>
    <div style={rows}>
      <Steps>
        <Step><Point>Get started with Quest Builder and block-based coding.</Point></Step>
        <Step><Point>Break a game into smaller parts.</Point></Step>
        <Step><Point>Use events to make things happen in the game.</Point></Step>
        <Step><Point>Check whether AI artwork fits your idea.</Point></Step>
        <Step><Point>Explain a choice you made in your game.</Point></Step>
      </Steps>
    </div>
  </WorkshopPage>
);

// Google Slides page 16
const ComputingExamples: Page = () => (
  <WorkshopPage title="Thank You, Kuyas and Ates!">
    <p style={contextLine}>Our USC volunteers come from DCISM. Here are some things they do in computing.</p>
    <div style={rows}>
      <Steps>
        <Step><LabeledRow label="Computer Science">Write instructions that make things happen.</LabeledRow></Step>
        <Step><LabeledRow label="Information Technology">Set up tools and help people use them.</LabeledRow></Step>
        <Step><LabeledRow label="Information Systems">Organize information so people can solve problems together.</LabeledRow></Step>
      </Steps>
    </div>
    <p style={callout}>Give your kuya or ate a wave or a thank-you in chat.</p>
  </WorkshopPage>
);

// Google Slides page 17
const ThreeParts: Page = () => (
  <SourcePage image={threePartsImage} description="Quest Builder is built with images, world design, and code" />
);

// Google Slides page 18
const BuildInParts: Page = () => (
  <WorkshopPage title="Build It in Parts">
    <div style={rows}>
      <Steps>
        <Step><LabeledRow label="Artwork">Make a hero, an object, a background, and another character. Choose an image or draw your own.</LabeledRow></Step>
        <Step><LabeledRow label="First event">Decide what happens when the hero reaches the object.</LabeledRow></Step>
        <Step><LabeledRow label="World">Place the object and blocks so the hero can reach the goal.</LabeledRow></Step>
        <Step><LabeledRow label="Another event">Make something happen when the characters meet.</LabeledRow></Step>
        <Step><LabeledRow label="Scenes">Add a scene to continue the quest.</LabeledRow></Step>
      </Steps>
    </div>
  </WorkshopPage>
);

// Google Slides page 19
const DecomposeAndAlgorithm: Page = () => (
  <SourcePage image={decomposeAndAlgorithmImage} description="Illustrated definitions of decompose and algorithm" />
);

// Google Slides page 20
const AIAndPrompt: Page = () => (
  <SourcePage image={aIAndPromptImage} description="Illustrated definitions of AI and prompt" />
);

// Google Slides page 22
const TinaVideo: Page = () => (
  <WorkshopPage title="Watch Tina Introduce Quest Builder">
    <p style={featureQuestion}>How did games inspire Tina?</p>
    <p style={contextLine}>Think about what your own player could try to do.</p>
    <div style={actionRow}>
      <ActionLink href="https://www.youtube.com/watch?v=SxokS1UMVmk">Open Tina’s video</ActionLink>
      <ActionLink href="https://studio.code.org/courses/quest-builder-2026/units/1/lessons/1/levels/1">Open Quest Builder Level 1</ActionLink>
    </div>
  </WorkshopPage>
);

// Google Slides page 23
const WalkthroughOne: Page = () => (
  <SourcePage image={walkthroughOneImage} description="The sample quest and a screenshot of the crystal" />
);

const DemoHandoff: Page = () => (
  <WorkshopPage title="Walkthrough 1 • Let’s Build a World">
    <p style={phase}>Levels 1–6</p>
    <p style={featureQuestion}>How can we give our hero a goal and a path to reach it?</p>
    <div style={rows}>
      <Steps>
        <Step><Point>Follow along as our facilitator builds a hero, an object, and a path between them.</Point></Step>
      </Steps>
    </div>
  </WorkshopPage>
);

const FirstBreakoutBrief: Page = () => (
  <WorkshopPage title="Your Quest Challenge!">
    <p style={{ ...contextLine, fontSize: 36 }}>Choose a theme to guide what you build next.</p>
    <div style={{ ...rows, gap: 10 }}>
      <Steps>
        <Step><Point><strong>Planet Protectors</strong> · Reef Rescue — collect plastic before it reaches the reef.</Point></Step>
        <Step><Point><strong>Safer Communities</strong> · Find the Safe Spot — guide a player to an evacuation center.</Point></Step>
        <Step><Point><strong>Better Together</strong> · The New Classmate — help a new student explore school.</Point></Step>
        <Step><Point>Choose one theme for your game. Build, test, and explain your choices. Each theme has a <strong>₱500</strong> prize.</Point></Step>
      </Steps>
    </div>
  </WorkshopPage>
);

// Google Slides page 24
const FirstBreakout: Page = () => (
  <WorkshopPage title="Breakout Session #1 • Make Your World">
    <p style={phase}>Level 6 Checkpoint · 5–10 minutes</p>
    <p style={featureQuestion}>Can your hero reach the object?</p>
    <div style={rows}>
      <Point>Show your Ate or Kuya what you’ve built so far.</Point>
      <Point>Test your path or get help getting unstuck. Pause at Level 6.</Point>
    </div>
  </WorkshopPage>
);

// Google Slides page 25
const checkpointResponse: CSSProperties = {
  margin: 0,
  border: '2px solid #C6B8EA',
  borderRadius: 'var(--osd-radius)',
  padding: '26px 44px',
  backgroundColor: '#F1EDF8',
  color: 'var(--osd-accent)',
  fontSize: 78,
  fontWeight: 750,
  textAlign: 'center',
};

const CheckYourArtwork: Page = () => (
  <WorkshopPage title="Welcome Back, Quest Builders!">
    <p style={featureQuestion}>So, can your hero reach the object?</p>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 280px)', gap: 24 }}>
      <p style={{ ...(checkpointResponse), translate: '459.98px 72.54px', textAlign: undefined, minWidth: '0px', minHeight: '0px', maxWidth: 'none', maxHeight: 'none', flexShrink: '0', flexGrow: '0', flexBasis: 'auto', width: '292.39px', height: '172.33px' }}>YES?</p>
      <p style={{ ...(checkpointResponse), translate: '589.14px 72.54px' }}>NO?</p>
    </div>
  </WorkshopPage>
);

// Google Slides page 28
const HowAIImagesWork: Page = () => (
  <SourcePage image={howAIImagesWorkImage} description="Four illustrations of how an AI image is made and why results vary" />
);

// Google Slides page 30
const AnAISurprise: Page = () => (
  <WorkshopPage title="When AI Surprises You">
    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 630px', gap: 44, alignItems: 'start' }}>
      <div>
        <p style={prompt}>An aquatic fox wearing a crown.</p>
        <div style={rows}>
          <Steps>
            <Step><Point>What did the picture add on its own?</Point></Step>
            <Step><Point>The fox has two tails! Would that fit your game?</Point></Step>
            <Step><Point>An <strong>AI hallucination</strong> happens when AI makes something up and presents it as real. Check facts with a trusted source.</Point></Step>
          </Steps>
        </div>
      </div>
      <div style={{ position: 'relative', width: 630, height: 630, overflow: 'hidden', borderRadius: 'var(--osd-radius)' }}>
        <img
          src={anAISurpriseImage}
          alt="Pixel art of an aquatic fox wearing a crown"
          style={{ position: 'absolute', left: -1118, top: -230, width: 1920, height: 1080, maxWidth: 'none' }}
        />
      </div>
    </div>
  </WorkshopPage>
);

// Google Slides page 32
const WalkthroughTwo: Page = () => (
  <WorkshopPage title="Walkthrough 2 • Make It Interactive">
    <p style={phase}>Levels 7–14 · Events, characters, and scenes</p>
    <p style={featureQuestion}>How can your quest respond to what the player does?</p>
    <div style={rows}>
      <Steps>
        <Step><Point>Choose what starts the code. That’s the <strong>event</strong>.</Point></Step>
        <Step><Point>Choose what the game does next. That’s the <strong>action</strong>.</Point></Step>
        <Step><Point>Bring your quest to life with new characters, behaviors, or scenes!</Point></Step>
      </Steps>
    </div>
  </WorkshopPage>
);

// Google Slides page 33
const EventsAndBehaviors: Page = () => (
  <SourcePage image={eventsAndBehaviorsImage} description="An illustrated comparison of events and behaviors" />
);

// Google Slides page 34
const SpritesAndScenes: Page = () => (
  <SourcePage image={spritesAndScenesImage} description="An illustrated comparison of sprites and scenes" />
);

// Google Slides page 36
const QuestBuilderLink: Page = () => (
  <SourcePage image={questBuilderLinkImage} description="Quest Builder activity link and QR code">
    <ImageLink href="https://studio.code.org/courses/quest-builder-2026/units/1/lessons/1" label="Open Quest Builder" area={[309, 888, 1107, 72]} />
  </SourcePage>
);

const ReadyToBuild: Page = () => (
  <WorkshopPage title="Welcome Back, Ready to Build?">
    <p style={featureQuestion}>Ready to turn your world into a quest someone else can play?</p>
    <div style={rows}>
      <Steps>
        <Step><Point>Start with your world and add one working touch event.</Point></Step>
        <Step><Point>Choose a showcase theme before heading back to your breakout room.</Point></Step>
      </Steps>
    </div>
  </WorkshopPage>
);

// Google Slides page 37
const ShowcaseTracks: Page = () => (
  <WorkshopPage title="Choose a Showcase Track">
    <p style={contextLine}>Pick one theme for your quest.</p>
    <div style={rows}>
      <Steps>
        <Step><LabeledRow label="Planet Protectors" color="#2D6C33">Help protect an animal, a habitat, or the environment.</LabeledRow></Step>
        <Step><LabeledRow label="Safer Communities" color="#A34410">Spot a hazard, find a safe place, or help someone make a safer choice.</LabeledRow></Step>
        <Step><LabeledRow label="Better Together">Help someone feel welcome, learn, or take part.</LabeledRow></Step>
        <Step><p style={callout}>The best learner game in each track earns <strong>₱500</strong>.</p></Step>
      </Steps>
    </div>
  </WorkshopPage>
);

// Google Slides page 38
const ShowcaseRubric: Page = () => (
  <WorkshopPage title="How Your Quest Will Be Judged">
    <p style={contextLine}>The judges will score each game out of <strong>100 points</strong>.</p>
    <div style={rows}>
      <Steps>
        <Step><LabeledRow label="30 points">Problem and theme. Connect your quest to a real-world problem.</LabeledRow></Step>
        <Step><LabeledRow label="25 points">Events and gameplay. Make it playable from start to finish.</LabeledRow></Step>
        <Step><LabeledRow label="25 points">Creativity. Bring your own ideas to the story, characters, and design.</LabeledRow></Step>
        <Step><LabeledRow label="20 points">Creator’s choices and explanation. Tell us how you built it and why.</LabeledRow></Step>
      </Steps>
    </div>
  </WorkshopPage>
);

// Google Slides page 39
const BuildOff: Page = () => (
  <WorkshopPage title="Quest Build-Off">
    <p style={phase}>Build, test, and get ready to share</p>
    <p style={featureQuestion}>Make one playable world with one working Level 7 touch event.</p>
    <div style={rows}>
      <Steps>
        <Step><Point>Return to your assigned breakout room.</Point></Step>
        <Step><Point>Have your quest ready to show when we return.</Point></Step>
      </Steps>
    </div>
  </WorkshopPage>
);

const projectSubmissionUrl = 'https://forms.gle/J4XjjpfcqdbzA5167';

const ProjectSubmission: Page = () => (
  <WorkshopPage title="Submit Your Quest">
    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 544px', gap: 84, alignItems: 'center' }}>
      <div>
        <p style={featureQuestion}>Ready to share your game?</p>
        <p style={contextLine}>Scan the QR code or open the form. Have your shareable Quest Builder link ready.</p>
        <ActionLink href={projectSubmissionUrl}>Open the project submission form</ActionLink>
      </div>
      <img
        src={projectSubmissionQr}
        alt="QR code for the Quest Builder project submission form"
        width={544}
        height={544}
        style={{ display: 'block', border: '2px solid #DED7ED', borderRadius: 'var(--osd-radius)', imageRendering: 'pixelated' }}
      />
    </div>
  </WorkshopPage>
);

// Google Slides page 40
const ShowcaseAndReflection: Page = () => (
  <WorkshopPage title="Quest Showcase and Reflection">
    <p style={contextLine}>Three creators will show one interaction and explain one choice.</p>
    <div style={rows}>
      <Steps>
        <Step><Point>While you watch, think of something you tried or changed.</Point></Step>
        <Step><p style={prompt}>In chat, finish this thought. “Before I keep an AI image, I should ___.”</p></Step>
      </Steps>
    </div>
  </WorkshopPage>
);

// Google Slides page 42
const LearningRecap: Page = () => (
  <WorkshopPage title="Today, You Learned About…">
    <div style={rows}>
      <Steps>
        <Step><Point><strong>1.</strong> Break a game into parts you can build and test.</Point></Step>
        <Step><Point><strong>2.</strong> Tell your program what happens and when.</Point></Step>
        <Step><Point><strong>3.</strong> Decide whether a suggested image fits your idea.</Point></Step>
        <Step><Point><strong>4.</strong> Make your own design choices and explain them.</Point></Step>
        <Step><p style={callout}><strong>Question of the Day:</strong> How do you decide if an AI image is right for your idea?</p></Step>
      </Steps>
    </div>
  </WorkshopPage>
);

// Google Slides page 43
const PostTest: Page = () => (
  <SourcePage image={postTestImage} description="Student post-test with a QR code">
    <ImageLink href="https://forms.gle/6FNTFemiQqBudX848" label="Open the student post-test" area={[53, 781, 1656, 117]} />
  </SourcePage>
);

// Google Slides page 44
const Certificate: Page = () => (
  <SourcePage image={certificateImage} description="Course completion and Hour of AI certificate screenshots" />
);

// Google Slides page 45
const KeepLearning: Page = () => (
  <SourcePage image={keepLearningImage} description="More Hour of AI activities, with a link to the activity catalog">
    <ImageLink href="https://code.org" label="Open Code.org" area={[485, 848, 110, 32]} />
    <ImageLink href="https://hourofai.org/en-US/activities" label="Open the Hour of AI activity catalog" area={[207, 901, 1446, 102]} />
  </SourcePage>
);

// Google Slides page 46
const Congratulations: Page = () => (
  <WorkshopPage title="You’re a Quest Builder!">
    <p style={featureQuestion}>A game starts with an idea. You’ve learned how to build and test yours.</p>
    <div style={rows}>
      <Steps>
        <Step><Point>Tell us one thing you made work or one choice you’re proud of.</Point></Step>
        <Step><Point>What would you add if you had one more level?</Point></Step>
      </Steps>
    </div>
  </WorkshopPage>
);

const ClosingRemarks: Page = () => (
  <WorkshopPage>
    <div style={{ height: 600, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 24, textAlign: 'center' }}>
      <h1 style={{ ...titleStyle, margin: 0, fontSize: 108 }}>Closing Remarks</h1>
      <p style={{ ...featureQuestion, margin: 0 }}>USC CISCO President</p>
      <p style={{ ...contextLine, margin: 0 }}>Celebrating today’s builders and looking ahead to more tech adventures.</p>
    </div>
  </WorkshopPage>
);

// Google Slides page 47
const ThankYou: Page = () => (
  <SourcePage image={thankYouImage} description="Thanks for joining DEVCON Kids, with event partner logos" />
);

const BlankWorkshopTemplate: Page = () => (
  <WorkshopPage>
    {/* Duplicate this slide and add your content here. */}
    <div style={{ position: 'absolute', left: 750, top: 504, fontSize: '120px', lineHeight: 1.2, minWidth: '0px', minHeight: '0px', maxWidth: 'none', maxHeight: 'none', flexShrink: '0', flexGrow: '0', flexBasis: 'auto', width: '808.88px', height: '142.41px', translate: '-536.02px -35.22px' }}>What is AI?</div>
    <img src={image} alt="" style={{ position: 'absolute', left: 662, top: 384, width: '784.77px', height: '561.7px', objectFit: 'cover', objectPosition: '50% 50%', minWidth: '0px', minHeight: '0px', maxWidth: 'none', maxHeight: 'none', flexShrink: '0', flexGrow: '0', flexBasis: 'auto', translate: '297.98px -124.9px' }} />
  </WorkshopPage>
);

// Entries follow the Page order below.
export const notes: (string | undefined)[] = [
];

export default [
  ZoomAdmission,
  Cover,
  HourOfAIWelcome,
  PreTest,
  BlankWorkshopTemplate,
  DrawAlong,
  AIAndPrompt,
  GenerativeAI,
  ImagineADragon,
  DragonExample,
  QuestionOfTheDay,
  LessonObjectives,
  ThreeParts,
  BuildInParts,
  DecomposeAndAlgorithm,
  WalkthroughOne,
  DemoHandoff,
  FirstBreakoutBrief,
  FirstBreakout,
  CheckYourArtwork,
  HowAIImagesWork,
  AnAISurprise,
  EventsAndBehaviors,
  SpritesAndScenes,
  WalkthroughTwo,
  ReadyToBuild,
  ShowcaseTracks,
  ShowcaseRubric,
  BuildOff,
  ProjectSubmission,
  ShowcaseAndReflection,
  LearningRecap,
  PostTest,
  Certificate,
  KeepLearning,
  Congratulations,
  ComputingExamples,
  ClosingRemarks,
  ThankYou,
] satisfies Page[];
