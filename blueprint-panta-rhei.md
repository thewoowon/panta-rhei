# 판타레이(Panta Rhei) — AI 정보 과식 시대를 위한 개인 정보 흡수 웹앱 Blueprint

## 0. 한 줄 정의

**판타레이**는 X, 뉴스레터, YouTube, 자체 큐레이션 콘텐츠를 한곳에 모아 매일 출근/퇴근 시간에 빠르게 읽고, 요약하고, 이메일로 받아보는 개인용 AI 정보 피드 웹앱이다.

> 모든 것은 흐른다. 중요한 것은 모든 정보를 잡는 것이 아니라, 매일 흐름의 방향을 놓치지 않는 것이다.

---

## 1. 제품 목적

### 1.1 문제

AI 정보는 너무 빠르게 증가한다.

- X에는 실시간 정보가 빠르게 올라온다.
- 뉴스레터는 깊이가 있지만 흩어져 있다.
- YouTube는 인사이트가 좋지만 소비 시간이 길다.
- OpenAI, Anthropic, Google AI 같은 공식 채널은 반드시 봐야 하지만 매번 직접 확인하기 어렵다.
- 개인이 직접 콘텐츠를 생산할 수도 있지만, 지금 당장은 **빠르게 올라오는 고품질 소스를 구독하고 압축해서 흡수하는 것**이 우선이다.

### 1.2 해결

판타레이는 다음을 제공한다.

1. 지정한 소스의 최신 콘텐츠 수집
2. 출근/퇴근 시간 기준 데일리 브리핑
3. AI 요약/분류/중요도 평가
4. 이메일 발송
5. 사용자가 직접 작성한 자체 콘텐츠 발송
6. 추후 개인 지식베이스 및 블로그/뉴스레터 발행으로 확장

---

## 2. 제품명

### 판타레이

그리스어 **Panta Rhei**: “모든 것은 흐른다.”

AI 정보 시대의 핵심은 정적인 지식 축적이 아니라, 계속 흐르는 정보를 감지하고, 선별하고, 자기 사고 체계로 흡수하는 것이다.

---

## 3. 핵심 사용자

### Primary User

- AI, 스타트업, 개발, 제품, LLM 트렌드를 빠르게 따라가야 하는 개인
- 출근/퇴근 시간에 빠르게 최신 정보를 흡수하고 싶은 사람
- X, Substack, YouTube를 따로 확인하기 귀찮은 사람
- 직접 콘텐츠 발행까지 염두에 둔 개발자/빌더

### 초기 타깃

- 원 본인
- AI/LLM 제품 개발자
- 1인 빌더
- 스타트업/프로덕트 기획자
- 테크 블로거

---

## 4. MVP 범위

### 4.1 반드시 포함

- 소스 관리
- 최신 콘텐츠 수집
- 카드형 피드
- 카테고리 분류
- 중요도 점수
- AI 요약
- 데일리 브리핑 페이지
- 이메일 발송
- 관리자용 수동 콘텐츠 작성
- Resend 기반 메일 발송
- Cron 기반 자동 수집/발송

### 4.2 MVP에서 제외

- 모바일 앱
- 복잡한 협업 기능
- 유료 결제
- 다중 사용자 권한
- 완전 자동 웹 스크래핑 우회
- 댓글/커뮤니티 기능
- 벡터 DB 기반 장기 기억 검색

---

## 5. 구독 소스 목록

## 5.1 X

| 이름 | URL | 우선순위 | 비고 |
|---|---|---:|---|
| 루카스 | https://x.com/lucas_flatwhite | 높음 | 국내 AI/빌더 감각 |
| Geek News | https://x.com/GeekNewsHada | 높음 | 개발/기술 뉴스 큐레이션 |
| Claude | https://x.com/claudeai | 높음 | Anthropic 공식 |
| Claude Code Community | https://x.com/claude_code | 높음 | Claude Code 생태계 |
| Google AI | https://x.com/GoogleAI | 높음 | Google AI 공식 |
| OpenAI | https://x.com/OpenAI | 높음 | OpenAI 공식 |
| OpenAI Developers | https://x.com/OpenAIDevs | 높음 | API/개발자 업데이트 |
| Journey | https://x.com/atmostbeautiful | 중간 | AI/창작/제품 감각 |

## 5.2 뉴스레터

| 이름 | URL | 우선순위 | 비고 |
|---|---|---:|---|
| Lenny’s Newsletter | https://www.lennysnewsletter.com/ | 높음 | 제품/성장/스타트업 |
| Ali Afridi | https://www.sandhill.io/ | 높음 | AI/VC/스타트업 |
| Chamath | https://chamath.substack.com/ | 중간 | 시장/투자/거시 관점 |

## 5.3 YouTube

| 이름 | URL | 우선순위 | 비고 |
|---|---|---:|---|
| 빌더조쉬 | https://www.youtube.com/@builderjoshkim | 높음 | 국내 빌더/AI |
| OpenAI | https://www.youtube.com/@OpenAI | 높음 | 공식 영상 |
| Anthropic | https://www.youtube.com/anthropic-ai | 높음 | 공식 영상 |
| Species | https://www.youtube.com/@AISpecies | 중간 | AI 콘텐츠 |
| Mo Bitar | https://www.youtube.com/@atmoio | 중간 | 빌더/AI 제품 감각 |

---

## 6. 기술 스택

## 6.1 Frontend / Fullstack

- Next.js App Router
- TypeScript
- Tailwind CSS
- shadcn/ui
- lucide-react
- React Server Components
- Server Actions

## 6.2 Backend

Next.js Route Handler 기반으로 시작한다.

초기에는 별도 FastAPI 서버를 두지 않는다. 이유는 다음과 같다.

- 수집/요약/메일 발송 중심 서비스라 Next.js 하나로 충분하다.
- 배포 복잡도를 낮춘다.
- Vercel Cron과 잘 맞는다.
- 추후 수집 파이프라인이 커지면 `apps/api` 또는 FastAPI로 분리한다.

## 6.3 Database

추천 순서:

1. Supabase Postgres
2. Neon Postgres
3. Railway Postgres

ORM:

- Prisma 또는 Drizzle

초기 추천:

- Drizzle ORM
- 이유: 타입 안정성, SQL 친화성, 가벼움

## 6.4 Email

- Resend
- React Email

용도:

- 데일리 브리핑 발송
- 사용자가 작성한 자체 콘텐츠 발송
- 테스트 메일 발송
- 향후 뉴스레터 발행

## 6.5 AI 요약

초기:

- OpenAI API 또는 Anthropic API 중 하나

추천:

- 요약/분류는 비용과 속도를 고려해 저비용 모델 사용
- 중요한 글만 고급 모델로 재요약

## 6.6 Scheduler

- Vercel Cron
- 또는 GitHub Actions Cron
- 또는 Supabase Scheduled Functions

초기 추천:

- Vercel Cron

---

## 7. 법적/운영적 원칙

## 7.1 X 수집 원칙

X는 무단 스크래핑보다 다음 순서를 따른다.

1. 공식 API 사용 가능 여부 확인
2. RSS/서드파티 피드 가능 여부 확인
3. 공개 임베드/링크 메타데이터 중심 수집
4. 본문 전문 복제 금지
5. 원문 링크 중심 저장
6. AI 요약은 개인 사용 범위에서 제한적으로 저장

초기 MVP에서는 X 전문 수집을 무리하지 않는다.

초기 전략:

- source URL 저장
- 수동 등록 기능 제공
- 가능하면 X API 또는 합법적 feed provider 사용
- 본문이 없으면 title/author/url/createdAt 중심으로 카드 생성

## 7.2 뉴스레터 수집 원칙

- Substack 계열은 RSS가 제공되는 경우 RSS 우선 사용
- 전문 복제보다 제목/요약/링크 중심
- 사용자가 직접 구독한 이메일을 Gmail API로 가져오는 방식은 2차 버전에서 검토

## 7.3 YouTube 수집 원칙

- YouTube Data API 또는 RSS feed 사용
- 영상 transcript는 공식/허용 방식이 있을 때만 사용
- 초기에는 제목/설명/업로드일/링크/썸네일 중심
- transcript가 없으면 AI 요약 대신 “시청 전 요약 후보”로 처리

---

## 8. 핵심 화면

## 8.1 Home — Today Flow

경로: `/`

목적:

- 오늘 봐야 할 정보만 보여준다.
- 출근/퇴근 중 빠르게 읽는다.

구성:

- 오늘의 핵심 5개
- 공식 업데이트
- 빌더/인사이트
- 제품/스타트업
- 영상 큐
- 읽음 처리
- 나중에 보기

카드 필드:

- 제목
- 출처
- 플랫폼
- 요약
- 중요도
- 태그
- 읽는 데 걸리는 시간
- 원문 링크
- 저장 버튼

## 8.2 Sources

경로: `/sources`

목적:

- 수집 소스를 관리한다.

기능:

- 소스 추가
- 소스 수정
- 소스 활성/비활성
- 우선순위 설정
- 플랫폼 타입 설정
- 마지막 수집 시각 확인

## 8.3 Briefing

경로: `/briefing`

목적:

- 출근/퇴근용 브리핑을 생성한다.

기능:

- 오늘 브리핑 생성
- 최근 24시간 기준 생성
- 출근용/퇴근용 톤 선택
- 이메일 미리보기
- Resend 발송

브리핑 타입:

- Morning Brief
- Evening Brief
- Weekly Digest

## 8.4 Write

경로: `/write`

목적:

- 자체 콘텐츠를 작성하고 이메일로 발송한다.

기능:

- 마크다운 에디터
- 제목
- 부제
- 본문
- CTA
- 수신자 그룹 선택
- 테스트 발송
- 실제 발송

## 8.5 Archive

경로: `/archive`

목적:

- 과거 콘텐츠 검색 및 재열람

기능:

- 날짜 필터
- 소스 필터
- 태그 필터
- 중요도 필터
- 읽음/저장됨 필터

---

## 9. 데이터 모델

## 9.1 Source

```ts
type SourcePlatform = "x" | "newsletter" | "youtube" | "manual";
type SourceStatus = "active" | "inactive" | "error";

interface Source {
  id: string;
  name: string;
  platform: SourcePlatform;
  url: string;
  handle?: string;
  priority: number;
  status: SourceStatus;
  fetchStrategy: "rss" | "api" | "manual" | "metadata";
  lastFetchedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}
```

## 9.2 ContentItem

```ts
type ContentPlatform = "x" | "newsletter" | "youtube" | "manual";
type ContentStatus = "new" | "read" | "saved" | "ignored";

interface ContentItem {
  id: string;
  sourceId: string;
  platform: ContentPlatform;

  externalId?: string;
  url: string;

  title: string;
  author?: string;
  rawText?: string;
  summary?: string;

  thumbnailUrl?: string;
  publishedAt?: Date;
  fetchedAt: Date;

  importanceScore: number;
  noveltyScore?: number;
  urgencyScore?: number;

  tags: string[];
  status: ContentStatus;

  createdAt: Date;
  updatedAt: Date;
}
```

## 9.3 Briefing

```ts
type BriefingType = "morning" | "evening" | "weekly";
type BriefingStatus = "draft" | "sent";

interface Briefing {
  id: string;
  type: BriefingType;
  title: string;
  bodyMarkdown: string;
  itemIds: string[];
  status: BriefingStatus;
  sentAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}
```

## 9.4 EmailLog

```ts
interface EmailLog {
  id: string;
  briefingId?: string;
  subject: string;
  to: string;
  resendMessageId?: string;
  status: "pending" | "sent" | "failed";
  errorMessage?: string;
  sentAt?: Date;
  createdAt: Date;
}
```

## 9.5 ManualPost

```ts
interface ManualPost {
  id: string;
  title: string;
  subtitle?: string;
  bodyMarkdown: string;
  status: "draft" | "sent";
  sentAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}
```

---

## 10. DB Schema 초안

```sql
CREATE TABLE sources (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  platform TEXT NOT NULL,
  url TEXT NOT NULL,
  handle TEXT,
  priority INTEGER NOT NULL DEFAULT 3,
  status TEXT NOT NULL DEFAULT 'active',
  fetch_strategy TEXT NOT NULL DEFAULT 'metadata',
  last_fetched_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE content_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  source_id UUID REFERENCES sources(id),
  platform TEXT NOT NULL,
  external_id TEXT,
  url TEXT NOT NULL,
  title TEXT NOT NULL,
  author TEXT,
  raw_text TEXT,
  summary TEXT,
  thumbnail_url TEXT,
  published_at TIMESTAMPTZ,
  fetched_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  importance_score INTEGER NOT NULL DEFAULT 0,
  novelty_score INTEGER,
  urgency_score INTEGER,
  tags TEXT[] NOT NULL DEFAULT '{}',
  status TEXT NOT NULL DEFAULT 'new',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),

  CONSTRAINT unique_content_url UNIQUE (url)
);

CREATE TABLE briefings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  type TEXT NOT NULL,
  title TEXT NOT NULL,
  body_markdown TEXT NOT NULL,
  item_ids UUID[] NOT NULL DEFAULT '{}',
  status TEXT NOT NULL DEFAULT 'draft',
  sent_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE email_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  briefing_id UUID REFERENCES briefings(id),
  subject TEXT NOT NULL,
  recipient TEXT NOT NULL,
  resend_message_id TEXT,
  status TEXT NOT NULL DEFAULT 'pending',
  error_message TEXT,
  sent_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE manual_posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  subtitle TEXT,
  body_markdown TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'draft',
  sent_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
```

---

## 11. 프로젝트 구조

```txt
panta-rhei/
  app/
    page.tsx
    sources/
      page.tsx
    briefing/
      page.tsx
    write/
      page.tsx
    archive/
      page.tsx

    api/
      collect/
        route.ts
      collect/x/
        route.ts
      collect/newsletter/
        route.ts
      collect/youtube/
        route.ts
      summarize/
        route.ts
      briefing/
        route.ts
      email/
        send/
          route.ts
      cron/
        morning/
          route.ts
        evening/
          route.ts

  components/
    content/
      ContentCard.tsx
      ContentList.tsx
      ImportanceBadge.tsx
      SourceBadge.tsx
    briefing/
      BriefingPreview.tsx
      BriefingControls.tsx
    sources/
      SourceForm.tsx
      SourceTable.tsx
    write/
      MarkdownEditor.tsx
      EmailPreview.tsx
    layout/
      AppShell.tsx
      Sidebar.tsx
      Header.tsx

  db/
    schema.ts
    client.ts
    seed.ts

  lib/
    collectors/
      collectAll.ts
      collectX.ts
      collectNewsletter.ts
      collectYoutube.ts
    ai/
      summarizeContent.ts
      classifyContent.ts
      scoreImportance.ts
      generateBriefing.ts
    email/
      resend.ts
      templates/
        DailyBriefingEmail.tsx
        ManualPostEmail.tsx
    rss/
      parseFeed.ts
    metadata/
      fetchMetadata.ts
    utils/
      date.ts
      url.ts

  config/
    sources.ts

  scripts/
    seed-sources.ts

  drizzle/
    migrations/

  .env.example
  package.json
  README.md
```

---

## 12. 초기 소스 Seed

`config/sources.ts`

```ts
export const initialSources = [
  {
    name: "루카스",
    platform: "x",
    url: "https://x.com/lucas_flatwhite",
    handle: "lucas_flatwhite",
    priority: 5,
    fetchStrategy: "metadata",
  },
  {
    name: "Geek News",
    platform: "x",
    url: "https://x.com/GeekNewsHada",
    handle: "GeekNewsHada",
    priority: 5,
    fetchStrategy: "metadata",
  },
  {
    name: "Claude",
    platform: "x",
    url: "https://x.com/claudeai",
    handle: "claudeai",
    priority: 5,
    fetchStrategy: "metadata",
  },
  {
    name: "Claude Code Community",
    platform: "x",
    url: "https://x.com/claude_code",
    handle: "claude_code",
    priority: 5,
    fetchStrategy: "metadata",
  },
  {
    name: "Google AI",
    platform: "x",
    url: "https://x.com/GoogleAI",
    handle: "GoogleAI",
    priority: 5,
    fetchStrategy: "metadata",
  },
  {
    name: "OpenAI",
    platform: "x",
    url: "https://x.com/OpenAI",
    handle: "OpenAI",
    priority: 5,
    fetchStrategy: "metadata",
  },
  {
    name: "OpenAI Developers",
    platform: "x",
    url: "https://x.com/OpenAIDevs",
    handle: "OpenAIDevs",
    priority: 5,
    fetchStrategy: "metadata",
  },
  {
    name: "Journey",
    platform: "x",
    url: "https://x.com/atmostbeautiful",
    handle: "atmostbeautiful",
    priority: 3,
    fetchStrategy: "metadata",
  },
  {
    name: "Lenny’s Newsletter",
    platform: "newsletter",
    url: "https://www.lennysnewsletter.com/",
    priority: 5,
    fetchStrategy: "rss",
  },
  {
    name: "Ali Afridi",
    platform: "newsletter",
    url: "https://www.sandhill.io/",
    priority: 5,
    fetchStrategy: "rss",
  },
  {
    name: "Chamath",
    platform: "newsletter",
    url: "https://chamath.substack.com/",
    priority: 3,
    fetchStrategy: "rss",
  },
  {
    name: "빌더조쉬",
    platform: "youtube",
    url: "https://www.youtube.com/@builderjoshkim",
    priority: 5,
    fetchStrategy: "rss",
  },
  {
    name: "OpenAI YouTube",
    platform: "youtube",
    url: "https://www.youtube.com/@OpenAI",
    priority: 5,
    fetchStrategy: "rss",
  },
  {
    name: "Anthropic YouTube",
    platform: "youtube",
    url: "https://www.youtube.com/anthropic-ai",
    priority: 5,
    fetchStrategy: "rss",
  },
  {
    name: "Species",
    platform: "youtube",
    url: "https://www.youtube.com/@AISpecies",
    priority: 3,
    fetchStrategy: "rss",
  },
  {
    name: "Mo Bitar",
    platform: "youtube",
    url: "https://www.youtube.com/@atmoio",
    priority: 3,
    fetchStrategy: "rss",
  },
] as const;
```

---

## 13. 수집 전략

## 13.1 전체 수집 흐름

```txt
Cron Trigger
  -> collectAll()
  -> active sources 조회
  -> platform별 collector 실행
  -> normalize
  -> deduplicate by url/externalId
  -> DB 저장
  -> AI 요약/분류/점수화
  -> briefing 후보 생성
```

## 13.2 Collector Interface

```ts
export interface CollectedItem {
  sourceId: string;
  platform: "x" | "newsletter" | "youtube" | "manual";
  externalId?: string;
  url: string;
  title: string;
  author?: string;
  rawText?: string;
  thumbnailUrl?: string;
  publishedAt?: Date;
}

export interface Collector {
  collect(source: Source): Promise<CollectedItem[]>;
}
```

## 13.3 Newsletter Collector

우선순위:

1. RSS Feed 탐색
2. Substack RSS 패턴 적용
3. 페이지 metadata fallback

Substack RSS 예시:

```txt
https://{subdomain}.substack.com/feed
```

Lenny:

```txt
https://www.lennysnewsletter.com/feed
```

Chamath:

```txt
https://chamath.substack.com/feed
```

## 13.4 YouTube Collector

YouTube는 채널 RSS 사용 가능.

일반 패턴:

```txt
https://www.youtube.com/feeds/videos.xml?channel_id={channelId}
```

문제:

- handle URL만으로 channel_id를 바로 알기 어려울 수 있다.

초기 구현:

- 수동으로 channel_id 저장 컬럼 추가 가능
- 또는 첫 실행 시 HTML metadata에서 channel id 탐색
- 실패하면 사용자가 직접 channel_id를 입력

Source에 `externalFeedUrl` 필드를 추가해도 된다.

```ts
interface Source {
  externalFeedUrl?: string;
}
```

## 13.5 X Collector

초기에는 세 단계로 간다.

### Phase 1

- X 계정 목록만 관리
- 직접 최신 링크를 수동 등록
- X 원문 링크의 metadata만 수집

### Phase 2

- X API 도입
- 계정별 최신 트윗 수집
- 본문, timestamp, engagement 수집

### Phase 3

- 중요 트윗만 요약
- thread 감지
- thread 요약
- 인용/링크 추출

---

## 14. AI 처리

## 14.1 요약

입력:

- title
- rawText
- source
- platform
- url

출력:

```ts
interface SummaryResult {
  summary: string;
  oneLine: string;
  tags: string[];
  importanceScore: number;
  urgencyScore: number;
  noveltyScore: number;
}
```

## 14.2 중요도 점수 기준

총점: 0~100

```txt
공식 발표 여부: 0~25
기술적 실용성: 0~20
시장/제품 영향: 0~20
원의 현재 관심사 관련성: 0~20
신규성: 0~15
```

### 우선순위 상향 키워드

- OpenAI
- Anthropic
- Claude Code
- agents
- MCP
- AI coding
- product
- startup
- inference
- model release
- API
- developer tools
- automation
- workflow
- builder
- revenue
- growth

## 14.3 분류 태그

초기 태그:

- `official-update`
- `ai-model`
- `ai-coding`
- `agent`
- `mcp`
- `startup`
- `product`
- `growth`
- `youtube`
- `newsletter`
- `x`
- `must-read`
- `watch-later`
- `deep-dive`

---

## 15. 브리핑 생성

## 15.1 Morning Brief

목적:

- 출근길 10분 흡수
- 지금 당장 알아야 하는 흐름
- 공식 업데이트 우선

구성:

```md
# 오늘의 AI 흐름

## 1. 반드시 볼 것
- ...

## 2. 공식 업데이트
- ...

## 3. 빌더/제품 인사이트
- ...

## 4. 나중에 볼 영상
- ...

## 5. 오늘의 판단
오늘은 무엇을 봐야 하는가?
```

## 15.2 Evening Brief

목적:

- 퇴근길 정리
- 오늘 놓친 정보 압축
- 내일 액션으로 연결

구성:

```md
# 오늘 놓치면 안 되는 AI 흐름

## 1. 오늘의 핵심 변화
- ...

## 2. 읽을 가치 있는 글
- ...

## 3. 볼 만한 영상
- ...

## 4. 내일 확인할 것
- ...

## 5. 개인 메모
- ...
```

## 15.3 Weekly Digest

목적:

- 일요일 밤 또는 월요일 아침
- 한 주의 구조적 흐름 파악

구성:

```md
# 이번 주 AI 흐름 요약

## 1. 모델/플랫폼 변화
## 2. AI 코딩 생태계
## 3. 스타트업/제품 전략
## 4. 빌더들이 반복해서 말한 것
## 5. 다음 주 관찰 포인트
```

---

## 16. 이메일 발송

## 16.1 Resend 설정

`.env.example`

```env
DATABASE_URL=
RESEND_API_KEY=
RESEND_FROM_EMAIL=
BRIEFING_TO_EMAIL=
OPENAI_API_KEY=
ANTHROPIC_API_KEY=
CRON_SECRET=
```

## 16.2 Email API

`POST /api/email/send`

요청:

```ts
interface SendEmailRequest {
  to: string;
  subject: string;
  markdown: string;
  type: "briefing" | "manual";
}
```

응답:

```ts
interface SendEmailResponse {
  ok: boolean;
  messageId?: string;
  error?: string;
}
```

## 16.3 React Email Template

```tsx
interface DailyBriefingEmailProps {
  title: string;
  bodyHtml: string;
  generatedAt: string;
}

export function DailyBriefingEmail({
  title,
  bodyHtml,
  generatedAt,
}: DailyBriefingEmailProps) {
  return (
    <html>
      <body>
        <main>
          <h1>{title}</h1>
          <p>{generatedAt}</p>
          <div dangerouslySetInnerHTML={{ __html: bodyHtml }} />
        </main>
      </body>
    </html>
  );
}
```

---

## 17. Cron

## 17.1 Morning

경로:

```txt
GET /api/cron/morning
```

동작:

```txt
1. CRON_SECRET 검증
2. collectAll()
3. summarize new items
4. generate morning briefing
5. send email
6. save email log
```

추천 실행 시간:

```txt
평일 오전 07:30 KST
```

## 17.2 Evening

경로:

```txt
GET /api/cron/evening
```

추천 실행 시간:

```txt
평일 오후 18:30 KST
```

## 17.3 vercel.json

```json
{
  "crons": [
    {
      "path": "/api/cron/morning",
      "schedule": "30 22 * * 0-4"
    },
    {
      "path": "/api/cron/evening",
      "schedule": "30 9 * * 1-5"
    }
  ]
}
```

주의:

- Vercel Cron은 UTC 기준이다.
- KST 07:30 = UTC 22:30 전날
- KST 18:30 = UTC 09:30

---

## 18. UI 설계

## 18.1 디자인 방향

키워드:

- 밀도 높음
- 빠름
- 차갑고 분석적
- 읽기 중심
- 정보 과식 방지
- “오늘 볼 것”만 강조

## 18.2 App Shell

왼쪽 Sidebar:

- Today
- Sources
- Briefing
- Write
- Archive
- Settings

상단 Header:

- 날짜
- 마지막 수집 시각
- 수동 수집 버튼
- 오늘 브리핑 생성 버튼
- 이메일 발송 버튼

## 18.3 Content Card

필드:

- source badge
- platform badge
- title
- one-line summary
- importance score
- tags
- published time
- open original
- save/read buttons

중요도 표현:

```txt
90~100: Critical
70~89: High
50~69: Medium
0~49: Low
```

## 18.4 Briefing Preview

- Markdown preview
- 이메일 미리보기
- 편집 가능
- 테스트 발송
- 실제 발송

---

## 19. API 설계

## 19.1 Collect All

```txt
POST /api/collect
```

요청:

```ts
interface CollectRequest {
  sourceIds?: string[];
  force?: boolean;
}
```

응답:

```ts
interface CollectResponse {
  ok: boolean;
  collectedCount: number;
  insertedCount: number;
  skippedCount: number;
}
```

## 19.2 Summarize

```txt
POST /api/summarize
```

요청:

```ts
interface SummarizeRequest {
  itemIds?: string[];
  limit?: number;
}
```

응답:

```ts
interface SummarizeResponse {
  ok: boolean;
  summarizedCount: number;
}
```

## 19.3 Generate Briefing

```txt
POST /api/briefing
```

요청:

```ts
interface GenerateBriefingRequest {
  type: "morning" | "evening" | "weekly";
  date?: string;
  sendEmail?: boolean;
}
```

응답:

```ts
interface GenerateBriefingResponse {
  ok: boolean;
  briefingId: string;
  title: string;
  bodyMarkdown: string;
}
```

## 19.4 Manual Post Send

```txt
POST /api/email/send-manual
```

요청:

```ts
interface SendManualPostRequest {
  postId: string;
  to: string;
}
```

---

## 20. 구현 순서

## Phase 1 — 뼈대

목표: 웹앱 기본 구조와 수동 정보 관리 가능

- Next.js 프로젝트 생성
- Tailwind/shadcn 설정
- DB 연결
- Source schema
- ContentItem schema
- 초기 source seed
- Sources 페이지
- Today 페이지
- 수동 콘텐츠 등록

완료 기준:

- 소스 목록이 DB에 저장된다.
- 콘텐츠를 수동 등록할 수 있다.
- Today 페이지에서 카드로 볼 수 있다.

## Phase 2 — RSS 수집

목표: 뉴스레터/YouTube 자동 수집

- RSS parser 구현
- newsletter collector
- youtube collector
- deduplication
- manual collect button
- cron collect route

완료 기준:

- Lenny/Substack/YouTube 소스에서 최신 콘텐츠가 DB에 들어온다.
- 중복 저장되지 않는다.

## Phase 3 — AI 요약

목표: 콘텐츠를 빠르게 읽을 수 있는 상태로 압축

- summarizeContent
- classifyContent
- scoreImportance
- 태그 저장
- importance sorting

완료 기준:

- 신규 콘텐츠에 요약/태그/중요도 점수가 붙는다.

## Phase 4 — 브리핑

목표: 출근/퇴근용 브리핑 생성

- generateMorningBriefing
- generateEveningBriefing
- briefing DB 저장
- briefing preview page

완료 기준:

- 오늘의 브리핑을 버튼으로 생성할 수 있다.

## Phase 5 — 이메일

목표: Resend로 브리핑 발송

- Resend 설정
- React Email template
- send email API
- email log
- test send
- manual post send

완료 기준:

- 브리핑을 이메일로 받을 수 있다.
- 자체 작성 콘텐츠도 이메일로 보낼 수 있다.

## Phase 6 — 자동화

목표: 매일 자동 수집/요약/발송

- Vercel Cron
- morning cron
- evening cron
- CRON_SECRET 검증
- 실패 로그 저장

완료 기준:

- 매일 출근/퇴근 시간에 이메일이 자동 발송된다.

---

## 21. Claude Code / Cursor용 구현 프롬프트

```md
You are building a production-quality Next.js App Router application called "판타레이(Panta Rhei)".

Goal:
Build a personal AI information briefing web app that aggregates selected X accounts, newsletters, and YouTube channels, summarizes content with AI, and sends daily morning/evening briefings via Resend.

Tech stack:
- Next.js App Router
- TypeScript
- Tailwind CSS
- shadcn/ui
- Drizzle ORM
- Postgres
- Resend
- React Email
- OpenAI or Anthropic API

Core requirements:
1. Implement database schema for sources, content_items, briefings, email_logs, manual_posts.
2. Implement initial seed sources from config/sources.ts.
3. Build pages:
   - /
   - /sources
   - /briefing
   - /write
   - /archive
4. Implement collectors:
   - newsletter RSS collector
   - YouTube RSS collector
   - X metadata/manual placeholder collector
5. Implement AI summarization:
   - summary
   - tags
   - importanceScore
   - urgencyScore
   - noveltyScore
6. Implement briefing generation:
   - morning
   - evening
   - weekly
7. Implement Resend email sending with React Email templates.
8. Implement Vercel Cron endpoints:
   - /api/cron/morning
   - /api/cron/evening
9. Use clean architecture:
   - app for routes/pages
   - components for UI
   - lib for business logic
   - db for schema/client
   - config for source definitions
10. Do not overbuild authentication yet. Assume single-user private app.
11. Avoid illegal scraping. Use RSS/API/metadata/manual registration first.
12. All UI should be dense, readable, and optimized for fast information consumption.

Deliver a working MVP with clear README and .env.example.
```

---

## 22. package.json 초안

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "db:generate": "drizzle-kit generate",
    "db:migrate": "drizzle-kit migrate",
    "db:studio": "drizzle-kit studio",
    "seed": "tsx scripts/seed-sources.ts"
  },
  "dependencies": {
    "@ai-sdk/openai": "latest",
    "@ai-sdk/anthropic": "latest",
    "@neondatabase/serverless": "latest",
    "@radix-ui/react-slot": "latest",
    "@react-email/components": "latest",
    "@react-email/render": "latest",
    "ai": "latest",
    "class-variance-authority": "latest",
    "clsx": "latest",
    "date-fns": "latest",
    "drizzle-orm": "latest",
    "feedparser": "latest",
    "lucide-react": "latest",
    "next": "latest",
    "postgres": "latest",
    "resend": "latest",
    "tailwind-merge": "latest",
    "tsx": "latest",
    "zod": "latest"
  },
  "devDependencies": {
    "@types/node": "latest",
    "@types/react": "latest",
    "@types/react-dom": "latest",
    "drizzle-kit": "latest",
    "eslint": "latest",
    "eslint-config-next": "latest",
    "tailwindcss": "latest",
    "typescript": "latest"
  }
}
```

---

## 23. 초기 CLI

```bash
npx create-next-app@latest panta-rhei \
  --ts \
  --tailwind \
  --eslint \
  --app \
  --src-dir false \
  --import-alias "@/*"

cd panta-rhei

npm install drizzle-orm postgres zod date-fns resend \
  @react-email/components @react-email/render \
  ai @ai-sdk/openai @ai-sdk/anthropic \
  lucide-react clsx tailwind-merge class-variance-authority \
  feedparser

npm install -D drizzle-kit tsx
```

shadcn:

```bash
npx shadcn@latest init
npx shadcn@latest add button card badge table input textarea select tabs dialog sheet separator scroll-area
```

---

## 24. README 핵심 문구

```md
# 판타레이

AI 정보 과식 시대를 위한 개인 정보 흡수 웹앱.

판타레이는 X, 뉴스레터, YouTube, 자체 콘텐츠를 한곳에 모아 매일 출근/퇴근 시간에 읽을 수 있는 AI 브리핑으로 압축합니다.

## Core Features

- Source management
- RSS-based collection
- AI summarization
- Importance scoring
- Morning/evening briefing
- Resend email delivery
- Manual post writing
- Archive
```

---

## 25. 향후 확장

## 25.1 Gmail Newsletter Ingestion

사용자가 실제로 구독 중인 뉴스레터 이메일을 Gmail API로 가져온다.

흐름:

```txt
Gmail search
  -> from newsletter domains
  -> extract content
  -> summarize
  -> archive
```

## 25.2 Vector Search

- 읽은 콘텐츠를 embedding
- 나중에 “Claude Code 관련 최근 변화 정리해줘” 같은 질의 가능

## 25.3 Personal Knowledge Base

- 저장한 글
- 직접 작성한 메모
- 요약본
- 브리핑
- 출처 링크

이들을 하나의 개인 AI 정보 레이어로 통합한다.

## 25.4 Public Newsletter

판타레이에서 생성한 브리핑을 외부 뉴스레터로 발행한다.

가능한 이름:

- 판타레이 레터
- AI Flow Brief
- 흐름의 기술
- 오늘의 AI 흐름

## 25.5 Chrome Extension

X/YouTube/Substack에서 버튼 하나로 판타레이에 저장한다.

---

## 26. 리스크

## 26.1 수집 안정성

- X 수집은 가장 불안정하다.
- API 정책 변화에 민감하다.
- 초기에는 X를 metadata/manual 중심으로 낮은 의존도로 둔다.

## 26.2 저작권

- 전문 복제 금지
- 원문 링크 유지
- 요약 중심
- 개인 사용 범위에서 시작
- 공개 뉴스레터로 전환 시 인용/요약 기준 엄격화

## 26.3 정보 과식 역효과

판타레이의 목적은 더 많이 보는 것이 아니다.

목적은 다음이다.

```txt
많이 수집한다.
적게 보여준다.
핵심만 남긴다.
매일 방향성을 잃지 않는다.
```

## 26.4 AI 요약 품질

- 원문이 짧거나 metadata만 있으면 요약 품질이 낮다.
- 이 경우 “원문 확인 필요” 상태를 둔다.
- 중요도 높은 글만 고급 모델로 재요약한다.

---

## 27. 최종 MVP 성공 기준

MVP는 다음을 만족하면 성공이다.

1. 매일 아침 이메일을 받는다.
2. 매일 저녁 이메일을 받는다.
3. 이메일 하나당 5~10분 안에 읽을 수 있다.
4. 공식 업데이트를 놓치지 않는다.
5. AI/제품/빌더 흐름을 빠르게 감지한다.
6. 웹에서 원문/요약/아카이브를 볼 수 있다.
7. 사용자가 직접 작성한 콘텐츠도 이메일로 보낼 수 있다.

---

## 28. 핵심 철학

판타레이는 뉴스앱이 아니다.

판타레이는 개인의 사고 흐름을 지키기 위한 정보 관문이다.

정보는 흐른다.  
그러나 판단은 축적되어야 한다.

