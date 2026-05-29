# 판타레이(Panta Rhei) Design System & Interaction Blueprint

## 0. Design Thesis

**판타레이는 뉴스 피드가 아니다.**  
판타레이는 사용자가 매일 흐르는 AI 정보 우주를 항해하는 **개인용 지성 항법 시스템(Intelligence Navigation System)**이다.

디자인 목표는 다음이다.

```txt
정보는 빠르게 흐른다.
화면은 깊이를 가진다.
사용자는 조종석에 앉는다.
모든 카드, 빛, 입자, 궤도는 “정보의 흐름”을 표현한다.
```

핵심 디자인 문장:

> A cosmic intelligence cockpit for navigating the daily flow of AI signals.

---

## 1. Reference Direction

## 1.1 Visual References

아래 레퍼런스들은 직접 복제 대상이 아니라, 구현 방향을 정하기 위한 디자인 언어다.

### Awwwards — Three.js / 3D Websites

참고 방향:

- WebGL 기반의 몰입형 랜딩
- 3D 오브젝트와 스크롤 내러티브 결합
- 화면을 “페이지”가 아니라 “공간”으로 다루는 방식
- 인터랙션에 따른 카메라 이동
- 깊이감 있는 배경 레이어

적용 방식:

- 판타레이 홈 배경에 `CosmicField` Three.js 씬 적용
- 주요 브리핑 카드를 궤도 위에 떠 있는 패널처럼 배치
- 사용자의 스크롤/마우스 이동에 따라 별, 궤도, 광원이 미세하게 반응

### Dribbble — Glassmorphism Dashboard

참고 방향:

- 반투명 패널
- 블러 처리된 배경광
- 깊이감 있는 레이어
- 어두운 배경 위의 고휘도 포인트 컬러
- dashboard + sci-fi HUD 감성

적용 방식:

- Content Card를 투명한 우주선 HUD 패널처럼 표현
- Sidebar는 glass dock 형태
- Briefing Preview는 중앙 command panel로 표현

### Futuristic Dark UI / Cosmic UI

참고 방향:

- black/navy 기반
- cyan, violet, indigo 계열 glow
- grid line
- orbital rings
- radial gradient
- constellation node
- scan line
- subtle noise texture

적용 방식:

- 전체 UI는 dark-only 우선
- 배경은 deep-space gradient + star particles
- 정보 카드는 glass + inner glow + border highlight
- 선택 상태는 neon edge로 표현

### 2026 UI Motion Trend

참고 방향:

- 단순 장식 애니메이션보다 목적 있는 motion
- 상태 변화, 우선순위, 흐름을 motion으로 설명
- 정적인 UI보다 살아 있는 인터페이스
- AI 시대의 과도한 평면성을 피하고, 질감/깊이/반응성을 강화

적용 방식:

- 새로운 콘텐츠 유입 시 “signal arrival” 애니메이션
- 중요도 높은 콘텐츠는 미세한 orbital pulse
- 읽음 처리 시 카드가 먼 우주로 사라지는 듯한 fade/scale/blur
- 브리핑 생성 시 정보 입자들이 중앙 코어로 모이는 애니메이션

---

## 2. Brand Concept

## 2.1 Product Metaphor

판타레이의 핵심 은유:

```txt
AI 정보 = 우주에 떠도는 신호
Source = 관측 위성
Content Item = 포착된 신호
Briefing = 항법 보고서
Archive = 별자리 지도
Manual Post = 사용자가 직접 쏘아 올리는 메시지
Email = 지구로 전송되는 압축 신호
```

## 2.2 Tone

- 이지적
- 차갑다
- 고급스럽다
- 미래지향적
- 우주적
- 압축적
- 정보 밀도가 높다
- 장난스럽지 않다
- 싸구려 사이버펑크는 금지

## 2.3 Keywords

```txt
cosmic
orbital
intelligence
signal
flow
navigation
observatory
glass
dark matter
starlight
deep space
command center
```

---

## 3. Visual Identity

## 3.1 Color System

### Base

```css
--space-black: #03040A;
--deep-navy: #070B18;
--void-blue: #0A1024;
--panel-dark: rgba(10, 16, 36, 0.58);
--panel-deep: rgba(5, 8, 18, 0.72);
```

### Primary Glow

```css
--cosmic-cyan: #67E8F9;
--ion-blue: #38BDF8;
--quantum-violet: #A78BFA;
--nebula-purple: #7C3AED;
```

### Accent

```css
--signal-green: #5EEAD4;
--solar-gold: #FBBF24;
--danger-red: #FB7185;
--plasma-pink: #F472B6;
```

### Text

```css
--text-primary: #F8FAFC;
--text-secondary: #CBD5E1;
--text-muted: #64748B;
--text-faint: #334155;
```

### Border / Line

```css
--line-soft: rgba(148, 163, 184, 0.18);
--line-bright: rgba(103, 232, 249, 0.46);
--line-violet: rgba(167, 139, 250, 0.42);
```

## 3.2 Gradient System

### Background Gradient

```css
background:
  radial-gradient(circle at 20% 15%, rgba(124, 58, 237, 0.22), transparent 34%),
  radial-gradient(circle at 80% 20%, rgba(56, 189, 248, 0.18), transparent 30%),
  radial-gradient(circle at 50% 90%, rgba(94, 234, 212, 0.10), transparent 40%),
  linear-gradient(180deg, #03040A 0%, #070B18 48%, #03040A 100%);
```

### Panel Gradient

```css
background:
  linear-gradient(
    135deg,
    rgba(15, 23, 42, 0.76),
    rgba(15, 23, 42, 0.36)
  );
```

### Neon Border

```css
border: 1px solid rgba(103, 232, 249, 0.22);
box-shadow:
  0 0 0 1px rgba(255, 255, 255, 0.04) inset,
  0 0 28px rgba(56, 189, 248, 0.10);
```

## 3.3 Typography

추천:

- Primary: `Inter`
- Display: `Space Grotesk`
- Mono: `JetBrains Mono`

Next.js 적용:

```ts
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";

export const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
export const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space" });
export const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });
```

Typography Usage:

```txt
Display Title: Space Grotesk / 48~72px / -0.04em
Section Title: Space Grotesk / 24~32px
Body: Inter / 14~16px
Metadata: JetBrains Mono / 11~12px
Score / System Label: JetBrains Mono
```

## 3.4 Shape

```txt
Main Card Radius: 24px
Small Card Radius: 18px
Button Radius: 999px or 14px
Panel Radius: 28px
Orbital Widget Radius: 999px
```

## 3.5 Texture

반드시 적용:

- subtle noise overlay
- scanline layer
- cosmic dust particles
- faint grid
- radial glow

CSS 예시:

```css
.noise-layer {
  pointer-events: none;
  position: fixed;
  inset: 0;
  opacity: 0.045;
  mix-blend-mode: screen;
  background-image: url("/noise.png");
}

.grid-layer {
  background-image:
    linear-gradient(rgba(148, 163, 184, 0.06) 1px, transparent 1px),
    linear-gradient(90deg, rgba(148, 163, 184, 0.06) 1px, transparent 1px);
  background-size: 48px 48px;
  mask-image: radial-gradient(circle at center, black, transparent 72%);
}
```

---

## 4. Motion Philosophy

## 4.1 Motion Principle

애니메이션은 장식이 아니다.

판타레이의 motion은 다음 정보를 전달해야 한다.

```txt
무엇이 새로 들어왔는가?
무엇이 중요한가?
무엇을 먼저 봐야 하는가?
어떤 정보가 브리핑으로 압축되는가?
사용자의 조작이 시스템에 반영되었는가?
```

## 4.2 Motion Vocabulary

| 상태 | Motion |
|---|---|
| 새 콘텐츠 유입 | Signal Arrival |
| 중요 콘텐츠 | Orbital Pulse |
| 카드 hover | Magnetic Lift |
| 카드 클릭 | Focus Warp |
| 읽음 처리 | Deep Space Fade |
| 저장 | Star Pin |
| 브리핑 생성 | Particle Convergence |
| 이메일 발송 | Beam Transmission |
| 소스 오류 | Red Distortion Flicker |
| 로딩 | Orbital Loader |

---

## 5. Animation Stack

## 5.1 Required Libraries

```bash
npm install framer-motion three @react-three/fiber @react-three/drei maath
```

선택:

```bash
npm install lenis
npm install zustand
```

## 5.2 Use Cases

### Framer Motion

사용 대상:

- page transition
- card entrance
- hover/tap interaction
- list reorder
- modal/sheet/dialog animation
- briefing generation sequence
- sidebar active indicator

### React Three Fiber

사용 대상:

- cosmic background
- particles
- orbit rings
- floating intelligence core
- signal beams
- hover-reactive 3D object
- briefing convergence visual

### CSS Animation

사용 대상:

- low-cost glow
- scanline
- noise
- shimmer
- pulse
- background gradient drift

---

## 6. Layout System

## 6.1 Global App Layout

```txt
┌───────────────────────────────────────────────────────────────┐
│ Top System Bar                                                 │
├──────────────┬────────────────────────────────────────────────┤
│ Glass Dock   │ Main Intelligence Surface                       │
│ Sidebar      │                                                │
│              │  Today Flow / Briefing / Sources / Archive      │
│              │                                                │
└──────────────┴────────────────────────────────────────────────┘
```

## 6.2 Dimensions

```txt
Sidebar width: 280px
Top bar height: 72px
Main max width: none
Content padding: 24px desktop / 16px tablet / 12px mobile
Card gap: 16px
```

## 6.3 Responsive Rules

Desktop:

- full sidebar
- 3-column intelligence grid
- Three.js background enabled

Tablet:

- compact sidebar
- 2-column grid
- particle count reduced

Mobile:

- bottom nav
- 1-column feed
- Three.js background replaced with CSS gradient + low particle canvas
- heavy 3D interactions disabled

---

## 7. Screen-Level Design

# 7.1 Today Flow `/`

## Concept

오늘 들어온 AI 정보 신호를 관측하는 메인 조종석.

## Layout

```txt
Top:
  - Panta Rhei wordmark
  - current date
  - last synced
  - Collect Now
  - Generate Briefing
  - Send Email

Hero:
  - "Today Flow"
  - "17 signals captured from 8 active sources"
  - animated Intelligence Core

Main:
  Left: Critical Signals
  Center: Feed
  Right: Orbit Queue / Watch Later / Source Health
```

## Hero Visual

중앙에 작은 3D core.

- sphere
- orbit rings
- particles
- slow rotation
- mouse parallax

상태:

```txt
idle: slow breathing glow
collecting: rings spin faster
summarizing: particles move into core
email sent: vertical beam flash
```

## Content Cards

Card Variant:

- `CriticalSignalCard`
- `OfficialUpdateCard`
- `BuilderInsightCard`
- `VideoQueueCard`
- `NewsletterCard`

카드 구조:

```txt
[Source Badge] [Platform] [Time]
Title
One-line summary
Tags
Importance Score
Actions: Read / Save / Open / Add to Briefing
```

Hover:

```txt
translateY(-6px)
rotateX(1.5deg)
rotateY(mouseX based)
border glow increase
background opacity increase
```

Framer variant:

```ts
export const cardMotion = {
  initial: {
    opacity: 0,
    y: 24,
    scale: 0.98,
    filter: "blur(8px)",
  },
  animate: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: {
      duration: 0.55,
      ease: [0.16, 1, 0.3, 1],
    },
  },
  exit: {
    opacity: 0,
    y: -12,
    scale: 0.96,
    filter: "blur(10px)",
    transition: {
      duration: 0.28,
    },
  },
};
```

---

# 7.2 Sources `/sources`

## Concept

정보 관측 위성 제어실.

각 source는 하나의 satellite node로 표현한다.

## Layout

```txt
Header:
  "Observation Network"
  active sources count
  error sources count
  Add Source

Main:
  Left: Source Table
  Right: Source Orbit Map
```

## Source Orbit Map

Three/R3F 또는 CSS/SVG로 구현.

- 중심: Panta Rhei Core
- 주변: X / Newsletter / YouTube source nodes
- active: cyan
- inactive: slate
- error: red flicker
- high priority: larger orbital radius glow

Node click:

- 해당 source detail panel open

## Source Card

```txt
Name
Platform
Priority
Fetch Strategy
Last Fetched
Status
```

Status animation:

```txt
active: soft pulse
inactive: static dim
error: low-frequency red flicker
fetching: rotating small ring
```

---

# 7.3 Briefing `/briefing`

## Concept

여러 신호가 하나의 항법 보고서로 압축되는 화면.

## Layout

```txt
Left:
  Briefing Type Selector
  Candidate Items
  Importance Threshold
  Time Range

Center:
  Briefing Preview
  Markdown Editor

Right:
  Email Preview
  Send Controls
  Transmission Log
```

## Signature Animation: Particle Convergence

브리핑 생성 버튼 클릭 시:

```txt
1. Feed cards emit tiny light particles
2. Particles fly toward center briefing panel
3. Center panel glows
4. Markdown sections appear sequentially
5. Send Email button becomes active
```

Implementation:

- lightweight: Framer Motion absolute particles
- premium: R3F particle system

Framer pseudo:

```tsx
<motion.div
  initial={{ opacity: 0, scale: 0.8, x: sourceX, y: sourceY }}
  animate={{ opacity: [0, 1, 0], scale: [0.8, 1.2, 0.4], x: targetX, y: targetY }}
  transition={{ duration: 1.2, ease: "easeInOut" }}
/>
```

## Email Send Animation

```txt
button press
  -> panel border charges
  -> horizontal beam crosses preview
  -> toast: "Transmission complete"
  -> email log row appears
```

---

# 7.4 Write `/write`

## Concept

사용자가 직접 신호를 생성하는 송신실.

## Layout

```txt
Left:
  Metadata
  Title
  Subtitle
  Recipient

Center:
  Markdown Editor

Right:
  Live Email Preview
  Send Test
  Send Actual
```

## Visual Treatment

- Editor는 어두운 glass slab
- Markdown syntax는 mono font
- Email preview는 bright white-ish panel이 아니라, dark email capsule
- Send button은 beam launcher처럼 표현

---

# 7.5 Archive `/archive`

## Concept

과거 신호들이 별자리처럼 축적된 지식 지도.

## Layout

```txt
Top:
  Search
  Filters
  Date Range
  Tags

Main:
  Timeline Feed
  Constellation View Toggle
```

## Constellation View

R3F or SVG:

- content items = stars
- tags = constellations
- source = color group
- importance = star size
- saved = ring around star
- click star = content detail

MVP에서는 SVG로 시작 가능.

---

## 8. Component Design Specs

## 8.1 `CosmicBackground`

역할:

- 앱 전체의 깊이감
- 우주 배경
- 파티클
- 마우스 반응

기술:

- R3F Canvas
- Stars
- Points
- custom particle field
- slow camera parallax

구현 파일:

```txt
components/visual/CosmicBackground.tsx
```

Pseudo:

```tsx
"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Stars } from "@react-three/drei";

export function CosmicBackground() {
  return (
    <div className="fixed inset-0 -z-10">
      <Canvas camera={{ position: [0, 0, 6], fov: 60 }}>
        <color attach="background" args={["#03040A"]} />
        <ambientLight intensity={0.4} />
        <Stars radius={80} depth={50} count={1800} factor={4} fade speed={0.35} />
        <CosmicDust />
        <OrbitalRings />
      </Canvas>
    </div>
  );
}
```

Performance rules:

```txt
Desktop: 1500~2500 particles
Tablet: 700~1200 particles
Mobile: disable Canvas or use <=300 particles
Respect prefers-reduced-motion
```

## 8.2 `IntelligenceCore`

역할:

- Today 화면의 시각적 중심
- 정보가 모이고 브리핑으로 압축되는 은유

기술:

- R3F sphere
- meshStandardMaterial
- emissive glow
- orbit rings
- mouse parallax

States:

```ts
type CoreState = "idle" | "collecting" | "summarizing" | "transmitting" | "error";
```

Visual State:

```txt
idle: calm cyan glow
collecting: faster rings
summarizing: particles inward
transmitting: beam upward
error: violet/red distortion
```

## 8.3 `GlassPanel`

Base UI primitive.

```tsx
interface GlassPanelProps {
  intensity?: "soft" | "medium" | "strong";
  glow?: "none" | "cyan" | "violet" | "gold";
  interactive?: boolean;
}
```

Tailwind base:

```tsx
<div className="
  relative overflow-hidden rounded-[24px]
  border border-cyan-200/15
  bg-slate-950/45
  backdrop-blur-2xl
  shadow-[0_0_40px_rgba(56,189,248,0.08)]
  before:absolute before:inset-0 before:bg-gradient-to-br before:from-white/8 before:to-transparent before:pointer-events-none
">
```

## 8.4 `SignalCard`

```tsx
interface SignalCardProps {
  title: string;
  source: string;
  platform: "x" | "newsletter" | "youtube" | "manual";
  summary: string;
  importanceScore: number;
  tags: string[];
  publishedAt?: string;
  url: string;
  status: "new" | "read" | "saved" | "ignored";
}
```

Variants:

```txt
default
critical
official
video
newsletter
saved
```

Motion:

- entrance stagger
- hover magnetic lift
- tap compression
- read exit

## 8.5 `OrbitalLoader`

사용 위치:

- collect
- summarize
- generate briefing
- send email

형태:

- 3 rings
- different rotation speeds
- central dot
- glow

CSS:

```css
@keyframes orbit-spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
```

## 8.6 `SourceBadge`

Platform별 표현:

```txt
X: dark + cyan edge
Newsletter: violet
YouTube: red/pink but muted
Manual: gold
Official: cyan + white edge
```

## 8.7 `ImportanceMeter`

형태:

- 숫자만 표시하지 않는다.
- 작은 radial meter 또는 horizontal plasma bar.

Rules:

```txt
90+: critical pulse
70~89: active glow
50~69: static line
<50: dim
```

---

## 9. Interaction Specs

## 9.1 Page Transition

```tsx
const pageTransition = {
  initial: { opacity: 0, y: 18, filter: "blur(10px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)" },
  exit: { opacity: 0, y: -18, filter: "blur(10px)" },
  transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] },
};
```

## 9.2 Sidebar Active Indicator

- active menu item 뒤에 cyan beam
- layoutId 기반 shared transition

```tsx
<motion.div layoutId="active-nav-beam" />
```

## 9.3 Magnetic Card Hover

구현:

- mouse position 추적
- rotateX / rotateY 계산
- glare overlay 이동

```tsx
const rotateX = useTransform(mouseY, [0, height], [4, -4]);
const rotateY = useTransform(mouseX, [0, width], [-4, 4]);
```

주의:

- 과하면 싸구려 포트폴리오 느낌이 난다.
- 최대 회전 4deg 이내.

## 9.4 New Signal Arrival

새 콘텐츠가 추가될 때:

```txt
small flash
card appears from lower depth
source badge glows
importance meter charges
```

Motion:

```ts
{
  opacity: [0, 1],
  y: [32, 0],
  scale: [0.94, 1],
  filter: ["blur(12px)", "blur(0px)"]
}
```

## 9.5 Read Action

읽음 처리:

```txt
card dim
border glow off
content shifts to archive layer
```

Motion:

```ts
{
  opacity: 0,
  scale: 0.96,
  y: -8,
  filter: "blur(8px)"
}
```

## 9.6 Save Action

저장:

```txt
small star appears
card gets tiny orbital ring
toast: "Pinned to constellation"
```

## 9.7 Generate Briefing

```txt
Button label: "Compress Flow"
State 1: Collecting signals
State 2: Synthesizing
State 3: Generating report
State 4: Ready for transmission
```

UI copy:

```txt
Compress Flow
Transmit Briefing
Signal Captured
Transmission Complete
```

## 9.8 Reduced Motion

반드시 지원.

```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.001ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.001ms !important;
    scroll-behavior: auto !important;
  }
}
```

R3F:

```ts
const prefersReducedMotion = useReducedMotion();
if (prefersReducedMotion) return <StaticCosmicBackground />;
```

---

## 10. Implementation Architecture

## 10.1 Component Folder Additions

```txt
components/
  visual/
    CosmicBackground.tsx
    StaticCosmicBackground.tsx
    IntelligenceCore.tsx
    OrbitalLoader.tsx
    SignalParticles.tsx
    ConstellationMap.tsx
    ScanlineOverlay.tsx
    NoiseOverlay.tsx

  motion/
    MotionProvider.tsx
    PageTransition.tsx
    AnimatedList.tsx
    MagneticCard.tsx
    useMouseTilt.ts
    variants.ts

  primitives/
    GlassPanel.tsx
    GlowButton.tsx
    SourceBadge.tsx
    ImportanceMeter.tsx
    SystemLabel.tsx
```

## 10.2 Tailwind Config Extension

```ts
import type { Config } from "tailwindcss";

const config: Config = {
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)"],
        display: ["var(--font-space)"],
        mono: ["var(--font-mono)"],
      },
      colors: {
        space: {
          black: "#03040A",
          navy: "#070B18",
          void: "#0A1024",
        },
        cosmic: {
          cyan: "#67E8F9",
          blue: "#38BDF8",
          violet: "#A78BFA",
          purple: "#7C3AED",
          green: "#5EEAD4",
          gold: "#FBBF24",
        },
      },
      boxShadow: {
        "cosmic-soft": "0 0 40px rgba(56, 189, 248, 0.10)",
        "cosmic-strong": "0 0 72px rgba(103, 232, 249, 0.18)",
        "violet-soft": "0 0 48px rgba(167, 139, 250, 0.14)",
      },
      backgroundImage: {
        "cosmic-radial": "radial-gradient(circle at center, rgba(103,232,249,0.16), transparent 55%)",
      },
      keyframes: {
        "slow-spin": {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        "glow-pulse": {
          "0%, 100%": { opacity: "0.55" },
          "50%": { opacity: "1" },
        },
        "scan": {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100%)" },
        },
      },
      animation: {
        "slow-spin": "slow-spin 18s linear infinite",
        "glow-pulse": "glow-pulse 3.6s ease-in-out infinite",
        "scan": "scan 6s linear infinite",
      },
    },
  },
};

export default config;
```

## 10.3 Global CSS

```css
html {
  background: #03040A;
}

body {
  min-height: 100vh;
  background:
    radial-gradient(circle at 20% 15%, rgba(124, 58, 237, 0.22), transparent 34%),
    radial-gradient(circle at 80% 20%, rgba(56, 189, 248, 0.18), transparent 30%),
    radial-gradient(circle at 50% 90%, rgba(94, 234, 212, 0.10), transparent 40%),
    linear-gradient(180deg, #03040A 0%, #070B18 48%, #03040A 100%);
  color: #F8FAFC;
}

::selection {
  background: rgba(103, 232, 249, 0.28);
  color: #F8FAFC;
}

.cosmic-border {
  position: relative;
}

.cosmic-border::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  padding: 1px;
  background: linear-gradient(
    135deg,
    rgba(103, 232, 249, 0.54),
    rgba(167, 139, 250, 0.18),
    rgba(255, 255, 255, 0.06)
  );
  mask:
    linear-gradient(#000 0 0) content-box,
    linear-gradient(#000 0 0);
  mask-composite: exclude;
  pointer-events: none;
}
```

---

## 11. R3F Scene Specs

## 11.1 `CosmicDust`

목적:

- 느린 입자 흐름
- 정보가 계속 흐르는 감각

Implementation:

- random points
- small size
- transparent
- slow movement on z-axis
- pointer parallax

Performance:

- useMemo for geometry
- no React state per frame
- mutate refs inside useFrame

## 11.2 `OrbitalRings`

목적:

- 시스템 중심성
- 정보 궤도 은유

Implementation:

- torusGeometry
- transparent material
- 3 rings with different rotations
- low opacity

## 11.3 `SignalBeam`

목적:

- email sending
- source sync
- briefing compression

Implementation:

- cylinder or line mesh
- emissive material
- appears briefly
- fades out

## 11.4 `ConstellationMap`

Archive용.

Data mapping:

```txt
x = time
y = importance
z = source cluster
size = importance
color = platform
```

초기에는 정확한 3D 데이터 시각화보다 감각적 지도 우선.

---

## 12. Copywriting Guide

## 12.1 Product Terms

| 일반 표현 | 판타레이 표현 |
|---|---|
| 새 글 | Signal |
| 수집 | Capture |
| 요약 | Compress |
| 브리핑 | Navigation Brief |
| 이메일 발송 | Transmit |
| 저장 | Pin to Constellation |
| 아카이브 | Star Map |
| 소스 | Observatory |
| 오류 | Signal Distortion |
| 중요 콘텐츠 | Critical Signal |

## 12.2 Button Labels

```txt
Collect Now -> Capture Signals
Generate Briefing -> Compress Flow
Send Email -> Transmit Briefing
Save -> Pin
Read -> Mark as Absorbed
Open Original -> Open Source
Add Source -> Add Observatory
```

## 12.3 Empty States

```txt
No signals captured yet.
Start by adding observatories or running a manual capture.

The flow is quiet.
No critical signals detected in this cycle.

No briefing generated.
Compress today's flow into a navigation brief.
```

## 12.4 Loading States

```txt
Capturing signals...
Compressing flow...
Synthesizing briefing...
Preparing transmission...
```

---

## 13. Performance Budget

## 13.1 Hard Rules

```txt
Initial JS must not explode because of Three.js.
Three.js components must be dynamic imported.
Do not render heavy Canvas on every page if not needed.
Disable or simplify Canvas on mobile.
Use Suspense fallback.
Use prefers-reduced-motion.
```

## 13.2 Dynamic Import

```tsx
import dynamic from "next/dynamic";

const CosmicBackground = dynamic(
  () => import("@/components/visual/CosmicBackground").then((m) => m.CosmicBackground),
  { ssr: false }
);
```

## 13.3 R3F Optimization

- useMemo geometry
- useFrame ref mutation
- avoid setState inside frame loop
- cap DPR

```tsx
<Canvas dpr={[1, 1.5]}>
```

- mobile particle count reduced
- use `frameloop="demand"` for mostly static scenes where possible
- keep postprocessing out of MVP unless necessary

## 13.4 Accessibility

- All buttons must be keyboard accessible
- Focus ring must be visible
- Color cannot be the only status signal
- Important cards need textual labels
- Animation must not block reading
- Reduced motion must work

---

## 14. MVP Design Implementation Order

## Phase D1 — Visual Foundation

- fonts
- Tailwind tokens
- global background
- noise overlay
- scanline overlay
- glass panel
- glow button
- sidebar shell

완료 기준:

- 앱을 켰을 때 즉시 “판타레이”의 세계관이 보인다.

## Phase D2 — Motion Foundation

- page transition
- card entrance
- hover lift
- active nav beam
- toast animation
- loading orbit

완료 기준:

- 앱이 정적 CRUD처럼 보이지 않는다.

## Phase D3 — Cosmic Background

- R3F Canvas
- stars
- cosmic dust
- orbital rings
- reduced motion fallback
- mobile fallback

완료 기준:

- 화면 뒤에 정보 우주의 깊이가 생긴다.

## Phase D4 — Intelligence Core

- Today hero core
- idle/collecting/summarizing/transmitting states
- collect button과 상태 연결

완료 기준:

- 사용자가 “시스템이 작동 중”이라고 느낀다.

## Phase D5 — Briefing Compression Animation

- particle convergence
- preview sequential reveal
- email beam transmission

완료 기준:

- 브리핑 생성이 판타레이의 대표 경험이 된다.

## Phase D6 — Archive Constellation

- saved items constellation view
- tag/source grouping
- hover detail

완료 기준:

- 아카이브가 단순 목록이 아니라 “지식 지도”가 된다.

---

## 15. Claude Code Implementation Prompt

```md
You are implementing the visual design system for "판타레이(Panta Rhei)", a futuristic cosmic intelligence briefing app built with Next.js App Router.

Design goal:
Create a highly polished, intelligent, futuristic, space-inspired interface. The app should feel like a personal AI intelligence cockpit, not a generic dashboard. Use dark cosmic backgrounds, glass panels, neon cyan/violet glows, orbital motion, particle systems, and purposeful animations.

Tech stack:
- Next.js App Router
- TypeScript
- Tailwind CSS
- shadcn/ui
- Framer Motion
- Three.js
- @react-three/fiber
- @react-three/drei
- lucide-react

Install:
npm install framer-motion three @react-three/fiber @react-three/drei maath

Create these folders:
- components/visual
- components/motion
- components/primitives

Implement:
1. Global cosmic theme:
   - deep black/navy background
   - radial cyan/violet glow
   - subtle grid
   - noise overlay
   - scanline overlay
   - Inter, Space Grotesk, JetBrains Mono fonts

2. Tailwind token extension:
   - space colors
   - cosmic colors
   - glow shadows
   - keyframe animations

3. Components:
   - CosmicBackground
   - StaticCosmicBackground
   - IntelligenceCore
   - OrbitalLoader
   - ScanlineOverlay
   - NoiseOverlay
   - GlassPanel
   - GlowButton
   - SourceBadge
   - ImportanceMeter
   - MagneticCard
   - PageTransition

4. Motion:
   - page transitions
   - card stagger entrance
   - hover magnetic lift
   - active sidebar beam using layoutId
   - read/save animations
   - briefing generation particle convergence
   - email transmission beam

5. Today page:
   - top system bar
   - glass sidebar
   - hero section with IntelligenceCore
   - critical signal section
   - feed grid
   - source health panel
   - all cards animated

6. Sources page:
   - source table with glass panels
   - source status animation
   - optional source orbit map

7. Briefing page:
   - candidate item panel
   - central briefing preview
   - email preview
   - Compress Flow button
   - Transmit Briefing button
   - particle convergence animation when briefing is generated

8. Archive page:
   - list view first
   - optional constellation map placeholder

Strict rules:
- Do not create cheap cyberpunk UI.
- Avoid excessive rainbow colors.
- Use cyan/violet/gold sparingly.
- Keep typography clean and intelligent.
- Keep information density high but readable.
- Use animation to express state, not decoration only.
- Disable or reduce heavy animation under prefers-reduced-motion.
- Dynamically import Three.js/R3F components with ssr:false.
- Do not use React state inside useFrame loops.
- Keep the app performant on laptops.
- Mobile should fallback to simplified background.

Deliver production-grade components with clean TypeScript types.
```

---

## 16. Example Component: GlassPanel

```tsx
import { cn } from "@/lib/utils";

interface GlassPanelProps extends React.HTMLAttributes<HTMLDivElement> {
  glow?: "none" | "cyan" | "violet" | "gold";
  interactive?: boolean;
}

const glowMap = {
  none: "",
  cyan: "shadow-[0_0_44px_rgba(56,189,248,0.10)]",
  violet: "shadow-[0_0_44px_rgba(167,139,250,0.12)]",
  gold: "shadow-[0_0_44px_rgba(251,191,36,0.10)]",
};

export function GlassPanel({
  className,
  glow = "cyan",
  interactive = false,
  children,
  ...props
}: GlassPanelProps) {
  return (
    <div
      className={cn(
        "cosmic-border relative overflow-hidden rounded-[24px]",
        "border border-white/8 bg-slate-950/45 backdrop-blur-2xl",
        "before:pointer-events-none before:absolute before:inset-0 before:bg-gradient-to-br before:from-white/8 before:to-transparent",
        glowMap[glow],
        interactive && "transition duration-300 hover:-translate-y-1 hover:border-cyan-200/30 hover:bg-slate-900/55",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
```

---

## 17. Example Component: GlowButton

```tsx
import { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface GlowButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "danger";
}

export function GlowButton({
  className,
  variant = "primary",
  children,
  ...props
}: GlowButtonProps) {
  return (
    <button
      className={cn(
        "group relative inline-flex h-11 items-center justify-center overflow-hidden rounded-full px-5",
        "font-mono text-[12px] uppercase tracking-[0.18em]",
        "transition duration-300 active:scale-[0.98]",
        variant === "primary" &&
          "border border-cyan-200/35 bg-cyan-300/10 text-cyan-100 shadow-[0_0_32px_rgba(56,189,248,0.18)] hover:bg-cyan-300/15",
        variant === "secondary" &&
          "border border-white/10 bg-white/5 text-slate-200 hover:bg-white/10",
        variant === "danger" &&
          "border border-rose-300/30 bg-rose-400/10 text-rose-100",
        className
      )}
      {...props}
    >
      <span className="absolute inset-0 translate-x-[-120%] bg-gradient-to-r from-transparent via-white/20 to-transparent transition duration-700 group-hover:translate-x-[120%]" />
      <span className="relative">{children}</span>
    </button>
  );
}
```

---

## 18. Example Component: MagneticCard

```tsx
"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ReactNode } from "react";

interface MagneticCardProps {
  children: ReactNode;
  className?: string;
}

export function MagneticCard({ children, className }: MagneticCardProps) {
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);

  const rotateX = useSpring(useTransform(y, [0, 1], [4, -4]), {
    stiffness: 160,
    damping: 22,
  });

  const rotateY = useSpring(useTransform(x, [0, 1], [-4, 4]), {
    stiffness: 160,
    damping: 22,
  });

  return (
    <motion.div
      className={className}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      onMouseMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        x.set((event.clientX - rect.left) / rect.width);
        y.set((event.clientY - rect.top) / rect.height);
      }}
      onMouseLeave={() => {
        x.set(0.5);
        y.set(0.5);
      }}
      whileHover={{ y: -6, scale: 1.012 }}
      transition={{ type: "spring", stiffness: 220, damping: 24 }}
    >
      {children}
    </motion.div>
  );
}
```

---

## 19. Example Component: OrbitalLoader

```tsx
export function OrbitalLoader() {
  return (
    <div className="relative h-12 w-12">
      <div className="absolute inset-0 rounded-full border border-cyan-200/20" />
      <div className="absolute inset-1 animate-[slow-spin_3s_linear_infinite] rounded-full border-t border-cyan-200/80" />
      <div className="absolute inset-2 animate-[slow-spin_5s_linear_infinite_reverse] rounded-full border-r border-violet-300/70" />
      <div className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-200 shadow-[0_0_18px_rgba(103,232,249,0.9)]" />
    </div>
  );
}
```

---

## 20. Example Component: CosmicBackground

```tsx
"use client";

import { Canvas } from "@react-three/fiber";
import { Stars } from "@react-three/drei";
import { Suspense } from "react";

function CosmicScene() {
  return (
    <>
      <color attach="background" args={["#03040A"]} />
      <ambientLight intensity={0.35} />
      <Stars radius={90} depth={48} count={1800} factor={4} saturation={0} fade speed={0.35} />
    </>
  );
}

export function CosmicBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10">
      <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 6], fov: 60 }}>
        <Suspense fallback={null}>
          <CosmicScene />
        </Suspense>
      </Canvas>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(124,58,237,0.22),transparent_32%),radial-gradient(circle_at_80%_30%,rgba(56,189,248,0.16),transparent_28%)]" />
    </div>
  );
}
```

---

## 21. Visual QA Checklist

디자인 구현 후 아래 기준을 통과해야 한다.

```txt
[ ] 첫 화면이 일반 SaaS 대시보드처럼 보이지 않는가?
[ ] 배경에 깊이감이 있는가?
[ ] 카드가 glass HUD처럼 보이는가?
[ ] 중요 콘텐츠가 시각적으로 구분되는가?
[ ] 애니메이션이 과하지 않고 목적이 있는가?
[ ] 버튼 클릭 시 확실한 반응이 있는가?
[ ] 브리핑 생성이 기억에 남는 경험인가?
[ ] 이메일 발송이 “전송”처럼 느껴지는가?
[ ] 모바일에서 무겁지 않은가?
[ ] reduced motion에서 문제 없는가?
[ ] 텍스트 가독성이 충분한가?
[ ] 색상이 싸구려 네온처럼 보이지 않는가?
[ ] 정보 밀도와 고급감이 동시에 유지되는가?
```

---

## 22. Final Design North Star

판타레이의 최종 디자인은 다음 질문에 답해야 한다.

```txt
이 앱을 켰을 때,
나는 단순히 뉴스를 읽는가?

아니면
AI 시대의 흐름을 관측하는 조종석에 앉았다고 느끼는가?
```

후자여야 한다.

