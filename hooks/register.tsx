import type { Register } from 'claude-code'

const BLOG = 'iruri-blog'
const REELS = 'iruri-reels'
const BLOG_TITLE = '블로그 글쓰기'
const REELS_TITLE = '릴스 만들기'

const BASE = '내정보_이루리관저독서실.md의 사실만 쓰고, 7장 말투와 8장 심의 기준을 지켜 줘.'

type Item = { label: string; note: string; text: string }

const BLOG_ITEMS: Item[] = [
  {
    label: '대표 스토리',
    note: '1_STORY · 연 계기, 루다 이야기',
    text: `네이버 블로그 글을 써 줘.\n유형: 1_STORY(대표 스토리)\n키워드: \n${BASE}\n9장의 형식과 흐름대로, 해요체로 써 줘. 제목 후보 3개부터 보여 줘.`,
  },
  {
    label: '업체 소개',
    note: '2A_INTRO · 공간과 관리 방식',
    text: `네이버 블로그 글을 써 줘.\n유형: 2A_INTRO(업체 소개)\n키워드: \n${BASE}\n9장의 형식과 흐름대로, 해요체로 써 줘. 제목 후보 3개부터 보여 줘.`,
  },
  {
    label: '선택 기준',
    note: '2B_GUIDE · 고르는 법, 체크표',
    text: `네이버 블로그 글을 써 줘.\n유형: 2B_GUIDE(선택 기준)\n키워드: \n${BASE}\n9장의 형식과 흐름대로, 해요체로 써 줘. 제목 후보 3개부터 보여 줘.`,
  },
  {
    label: '성공 사례',
    note: '3_CASE · 개인차 문장 필수',
    text: `네이버 블로그 글을 써 줘.\n유형: 3_CASE(성공 사례)\n키워드: \n사례: (6-1의 사례 중 하나 또는 새 사례)\n${BASE}\n성적 사례 옆에는 개인차 문장을 꼭 붙여 줘. 제목 후보 3개부터 보여 줘.`,
  },
  {
    label: '정보 칼럼',
    note: '4_INFO · 공부법, 스마트폰, 집중',
    text: `네이버 블로그 글을 써 줘.\n유형: 4_INFO(정보 칼럼)\n키워드: \n주제: \n${BASE}\n9장의 형식과 흐름대로, 해요체로 써 줘. 제목 후보 3개부터 보여 줘.`,
  },
  {
    label: '사무실 글',
    note: '공유·비상주 오피스 · 공부 이야기 빼기',
    text: `사무실 블로그 글을 써 줘.\n키워드: \n${BASE}\n3-8의 요금과 조건만 쓰고, 순공시간·성적 이야기는 섞지 마. 제목 후보 3개부터 보여 줘.`,
  },
]

const BLOG_TOOLS: Item[] = [
  {
    label: '다음 글 추천',
    note: '키워드 순위로 다음 주제 고르기',
    text: `9-4의 키워드와 순위, 9-5의 원고 진행 상황을 보고 다음에 쓸 글 3개를 추천해 줘. 키워드, 유형, 제목 후보, 쓸 증거(6-3에서 아직 안 쓴 것)를 표로 보여 줘.`,
  },
  {
    label: '글 재활용',
    note: '블로그 글 → 릴스·플레이스·인스타',
    text: `이 블로그 글을 blog-remix 기준으로 릴스 대본, 플레이스 소식, 인스타 피드 문구로 바꿔 줘.\n\n(여기에 본문 붙여넣기)`,
  },
]

const REELS_ITEMS: Item[] = [
  {
    label: 'A. 공감 한 줄',
    note: '12~20초 · 시즌에 올라탈 때',
    text: `reels-frame 스킬의 틀 A(공감 한 줄)로 릴스를 기획해 줘.\n소재: 관리형 (관리형 / 1인실 / 사무실 중 하나)\n시즌: \n${BASE}\n제목 3개, 초 단위 설계표, 찍는 법을 보여 줘.`,
  },
  {
    label: 'B. 혼잣말 싱크',
    note: '15~20초 · 불안, 후회, 다짐',
    text: `reels-frame 스킬의 틀 B(혼잣말 싱크)로 릴스를 기획해 줘.\n소재: 관리형 (관리형 / 1인실 / 사무실 중 하나)\n감정: \n${BASE}\n제목 3개, 초 단위 설계표, 찍는 법을 보여 줘.`,
  },
  {
    label: 'C. 3가지 목록',
    note: '30~45초 · 저장, 신뢰, 상담 (추천)',
    text: `reels-frame 스킬의 틀 C(3가지 목록)로 릴스를 기획해 줘.\n소재: 관리형 (관리형 / 1인실 / 사무실 중 하나)\n${BASE}\n제목 3개, 초 단위 설계표, 말할 대본(코드 상자)을 보여 줘.`,
  },
  {
    label: '15초 릴스',
    note: '16-2 구간 4개 대본',
    text: `16-2 형식으로 15초 릴스 대본을 써 줘.\n소재: 1인실 (관리형 / 1인실 / 사무실 중 하나)\n${BASE}\n표(구간, 화면, 자막, 내레이션)와 내레이션만 이어 붙인 코드 상자, 바꿔 쓸 첫마디 2개를 줘.`,
  },
]

const REELS_TOOLS: Item[] = [
  {
    label: '올릴 글·고정 댓글',
    note: '설계한 릴스에 붙일 문구',
    text: `방금 기획한 릴스에 올릴 글(첫 줄 + 2~4줄)과 고정 댓글 하나를 써 줘. 해시태그는 넣지 마.`,
  },
  {
    label: '올린 뒤 성과 비교',
    note: '3일 뒤 숫자를 넣고 다음 편 정하기',
    text: `올린 지 3일 된 릴스 성과야. 이전 릴스와 비교하고, 다음 편에서 하나만 바꿀 것을 정해 줘.\n릴스: \n조회수: \n평균 시청 시간: \n저장: \n공유: \n댓글: `,
  },
]

const BLOG_RULES = [
  '제목 24~30자, 쉼표와 물음표 활용',
  '고객의 혼잣말로 시작, 자랑은 뒤로',
  '글 끝에 개인차 문장',
  '보장·최고·1위·마감 임박 쓰지 않기',
  '발행은 원장님이 직접',
]

const REELS_RULES = [
  '0.0초에 제목이 다 떠 있다',
  '소리 없이 봐도 이해된다',
  '1인실은 50석, 성적 사례엔 "개인차 있음"',
  '학생 얼굴·이름·cctv.jpg 쓰지 않기',
  '음악은 인스타 앱에서 고르기',
]

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.command.register({ name: 'blog', description: '블로그 글쓰기 탭 열기' })
    await $.command.register({ name: 'reels', description: '릴스 만들기 탭 열기' })
    void $.ui.open({ id: BLOG, title: BLOG_TITLE })
    void $.ui.open({ id: REELS, title: REELS_TITLE })

    return next(e)
  })

  on('command.run', { command: 'blog' }, async $ => {
    await $.ui.open({ id: BLOG, title: BLOG_TITLE })

    return { text: '블로그 글쓰기 탭을 열었어요.' }
  })

  on('command.run', { command: 'reels' }, async $ => {
    await $.ui.open({ id: REELS, title: REELS_TITLE })

    return { text: '릴스 만들기 탭을 열었어요.' }
  })

  const draw = (id: string, intro: string, main: Item[], tools: Item[], rules: string[]) => {
    on('ui.render', { component: 'Pane', requestId: id }, async ($, e) => {
      const { Box, Text, Button } = $.ui.resolve(e)
      const row = (item: Item, primary: boolean) => (
        <Box key={item.label} flexDirection="row" gap={1} alignItems="center">
          <Box flexDirection="column" flexGrow={1}>
            <Text bold>{item.label}</Text>
            <Text dimColor>{item.note}</Text>
          </Box>
          <Button
            variant={primary ? 'primary' : 'secondary'}
            onPress={() => $.prompt.fill({ text: item.text })}
          >
            입력창에 넣기
          </Button>
        </Box>
      )

      return (
        <Box flexDirection="column" gap={1}>
          <Text dimColor>{intro}</Text>
          <Box flexDirection="column" gap={1}>
            {main.map(item => row(item, true))}
          </Box>
          <Text bold>도구</Text>
          <Box flexDirection="column" gap={1}>
            {tools.map(item => row(item, false))}
          </Box>
          <Text bold>올리기 전 확인</Text>
          <Box flexDirection="column">
            {rules.map(rule => (
              <Text key={rule}>· {rule}</Text>
            ))}
          </Box>
        </Box>
      )
    })
  }

  draw(
    BLOG,
    '버튼을 누르면 지시문이 입력창에 들어가요. 키워드를 채운 뒤 보내세요.',
    BLOG_ITEMS,
    BLOG_TOOLS,
    BLOG_RULES,
  )
  draw(
    REELS,
    '틀을 고르면 지시문이 입력창에 들어가요. 소재를 고친 뒤 보내세요.',
    REELS_ITEMS,
    REELS_TOOLS,
    REELS_RULES,
  )
}
