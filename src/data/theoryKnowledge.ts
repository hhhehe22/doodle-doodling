import type { GradeGroup, Language } from '../types';

export interface LocalizedText {
  ko: string;
  en: string;
  ja: string;
}

export interface DevelopmentalStage {
  id: 'preschematic' | 'schematic' | 'dawning_realism' | 'pseudo_naturalistic';
  gradeGroups: GradeGroup[];
  title: LocalizedText;
  ageReference: LocalizedText;
  observationCues: LocalizedText;
  misconceptionCorrection: LocalizedText;
  scaffoldingStrategy: LocalizedText;
  styleDifferentiation?: LocalizedText;
}

export interface ModernReinterpretationItem {
  id: string;
  title: LocalizedText;
  detail: LocalizedText;
  citations: string;
}

export interface StudioHabitItem {
  id: string;
  nameEn: string;
  label: LocalizedText;
  elementaryFocus: boolean;
  observationTip: LocalizedText;
}

export interface ReferenceItem {
  id: number;
  text: string;
}

export const THEORY_META = {
  version: '2026-12-v1',
  lastUpdated: '2026-12-29',
  archiveNotebookUrl:
    'https://notebook.google.com/notebook/67e46021-4f57-4e67-ae71-e76534efc6ff',
  archiveButtonLabel: {
    ko: '이론 아카이브 열람 (Gemini Notebook)',
    en: 'View Theory Archive (Gemini Notebook)',
    ja: '理論アーカイブを見る (Gemini Notebook)',
  } satisfies LocalizedText,
  nonClinicalDisclaimer: {
    ko: '본 도구는 교육적 관찰 및 사회정서학습(SEL) 대화 보조 자료이며, 임상 심리 진단이나 병리적 평가가 아닙니다. 모든 발달 시기는 유연한 참고 기준이며 학생을 고정된 연령 라벨로 단정하지 않습니다.',
    en: 'This tool is an educational observation and SEL conversation aid—not a clinical diagnosis or psychological assessment. Developmental stages are flexible reference lenses, never rigid age labels.',
    ja: '本ツールは教育的な観察およびSEL対話の補助資料であり、臨床診断や心理評価ではありません。発達段階は柔軟な参考基準であり、子どもを固定的な年齢ラベルで断定しません。',
  } satisfies LocalizedText,
  referencesToggleLabel: {
    ko: '핵심 참고문헌 보기',
    en: 'View Core References',
    ja: '主要参考文献を見る',
  } satisfies LocalizedText,
  referencesToggleCloseLabel: {
    ko: '핵심 참고문헌 접기',
    en: 'Hide Core References',
    ja: '主要参考文献を閉じる',
  } satisfies LocalizedText,
};

export const DEVELOPMENTAL_LENS: DevelopmentalStage[] = [
  {
    id: 'preschematic',
    gradeGroups: ['lower'],
    title: {
      ko: '전도식기 (Preschematic)',
      en: 'Preschematic Stage',
      ja: '前図式期 (Preschematic)',
    },
    ageReference: {
      ko: '참고: 약 4~7세 · 초등 저학년 초반 (개인차 큼)',
      en: 'Ref: approx. ages 4–7 · Early lower elementary (highly flexible)',
      ja: '参考: 約4〜7歳・低学年序盤（個人差大）',
    },
    observationCues: {
      ko: '원형 머리+선 팔다리 등 초기 인물 도식(두족인/tadpole figure), 기저선(땅선) 없는 부유 공간, 정서적 중요도에 따른 크기 과장, 감정적 색채 선택.',
      en: 'Early human schema (tadpole figure with circle head and line limbs), floating space without a baseline, size exaggeration by emotional importance, and emotional color choices.',
      ja: '丸い頭と線の腕足などの初期人物図式（頭足人）、基底線のない浮遊空間、情緒的な重要度による大きさの誇張、感情的な色彩選択。',
    },
    misconceptionCorrection: {
      ko: '비례·색이 사실과 다른 것은 오류가 아니라 상징적 의사소통과 자기중심적 서사의 건강한 출발점입니다.',
      en: 'Non-realistic proportions or colors are not errors—they are healthy starting points of symbolic communication and personal storytelling.',
      ja: '比例や色が事実と異なるのは誤りではなく、象徴的コミュニケーションと自己中心的な物語表現の健やかな出発点です。',
    },
    scaffoldingStrategy: {
      ko: '교정 대신 중요하게 그린 대상의 이야기를 묻고, 막대 인물을 그리고 싶어 할 때는 "옷과 소품으로 변신시켜 볼까?"처럼 형태 인식으로 자연스럽게 확장합니다(The Art of Education, 2026).',
      en: 'Instead of correcting, ask about the story behind the emphasized subject. When students draw stick figures, gently expand form awareness (e.g., "Shall we transform this with clothes or favorite props?", The Art of Education, 2026).',
      ja: '訂正する代わりに大きく描いた対象の物語を尋ね、棒人間を描きたがる時は「服や持ち物で変身させてみようか？」と自然な形体認識へ広げます（The Art of Education, 2026）。',
    },
  },
  {
    id: 'schematic',
    gradeGroups: ['lower'],
    title: {
      ko: '도식기 (Schematic)',
      en: 'Schematic Stage',
      ja: '図式期 (Schematic)',
    },
    ageReference: {
      ko: '참고: 약 7~9세 · 초등 저학년 주력 (개인차 큼)',
      en: 'Ref: approx. ages 7–9 · Lower elementary core (highly flexible)',
      ja: '参考: 約7〜9歳・低学年中心（個人差大）',
    },
    observationCues: {
      ko: '반복적·독자적 도식(schema), 기저선·하늘선, 접어 그리기(fold-over), 내부·외부 동시 표현(X-ray), 시공간 표현, 사물 고유색 인식.',
      en: 'Repeated personal schema, baseline and skyline, fold-over views, simultaneous inside-and-outside views (X-ray), space-time narrative, and emerging local color recognition.',
      ja: '反復的で独自の図式、基底線・空の線、展開表現（fold-over）、内部と外部の同時表現（X-ray）、時空間表現、固有色の認識。',
    },
    misconceptionCorrection: {
      ko: '“눈으로 본 대로”가 아닌 “머리로 아는 개념대로” 그리는 건강한 개념화의 증거입니다.',
      en: 'These drawings reflect healthy conceptualization—children draw what they know mentally rather than copying what they see optically.',
      ja: '「目で見た通り」ではなく「頭で知っている概念通り」に描く、健やかな概念化の証です。',
    },
    scaffoldingStrategy: {
      ko: '선 안 색칠하기나 획일적 공예(cookie-cutter art)를 피하고(연구 보고서·ERIC), X-ray 표현이나 과장된 크기를 서사적 선택으로 구체적으로 칭찬합니다.',
      en: 'Avoid staying-inside-the-lines coloring or cookie-cutter crafts (ERIC research), and praise X-ray views or exaggerated sizes specifically as intentional storytelling choices.',
      ja: '線の中だけの塗り絵や画一的な工作（cookie-cutter art）を避け、X-ray表現や誇張された大きさを物語上の選択として具体的に認めます。',
    },
  },
  {
    id: 'dawning_realism',
    gradeGroups: ['upper'],
    title: {
      ko: '또래집단기 / 사실적 표현의 여명기 (Dawning Realism / Gang Age)',
      en: 'Dawning Realism / Gang Age',
      ja: '写実の芽生え期 / ギャングエイジ (Dawning Realism)',
    },
    ageReference: {
      ko: '참고: 약 9~11·12세 · 초등 고학년 주력 (개인차 큼)',
      en: 'Ref: approx. ages 9–11/12 · Upper elementary core (highly flexible)',
      ja: '参考: 約9〜11・12歳・高学年中心（個人差大）',
    },
    observationCues: {
      ko: '세부 묘사 증가, 사물 간 겹침(overlapping), 원근·비례·공간 관계 관심, 또래 시선 의식.',
      en: 'Increased detail, overlapping objects, growing interest in perspective/proportion/spatial relationships, and heightened peer awareness.',
      ja: '細部描写の増加、重なり表現、遠近・比例・空間関係への関心、仲間の視線への意識。',
    },
    misconceptionCorrection: {
      ko: '자기비판 급증 및 하워드 가드너의 U자형 발달 곡선 저점(문자적 단계) 구간입니다. 생성형 AI의 매끄러운 이미지나 친구 작품과 비교해 “나 그림 못 그려요”라며 위축되기 쉬운 자연스러운 전환기입니다.',
      en: 'This overlaps with Gardner’s U-curve dip (literal stage) and sharp self-criticism. Comparing sketches to smooth generative AI images or peers can easily trigger "I can’t draw" moments.',
      ja: '自己批判の急増とガードナーのU字型発達曲線の谷（文字的段階）にあたる自然な移行期です。生成AIの滑らかな画像や友達の作品と比べて「描けない」と萎縮しやすくなります。',
    },
    scaffoldingStrategy: {
      ko: '완성도 평가 대신 지우개 흔적·재시도 과정을 인정하고, 머리 길이 비교·여백(negative space)·기본 입체 도형 같은 부담 낮은 관찰 도구를 선택적으로 안내합니다.',
      en: 'Celebrate eraser marks and retries instead of judging finish. Optionally offer low-pressure observation tools like head-length comparison, negative space, or basic 3D forms.',
      ja: '完成度評価の代わりに消しゴムの跡や再挑戦の過程を認め、頭身比較・余白（ネガティブスペース）・基本立体などの負担の少ない観察ツールを任意に案内します。',
    },
  },
  {
    id: 'pseudo_naturalistic',
    gradeGroups: ['upper'],
    title: {
      ko: '의사사실기 (Pseudo-Naturalistic / Pseudo-Realism)',
      en: 'Pseudo-Naturalistic / Pseudo-Realism Stage',
      ja: '疑似写実期 (Pseudo-Naturalistic)',
    },
    ageReference: {
      ko: '참고: 약 11~14세 · 초등 6학년 전후 (개인차 큼)',
      en: 'Ref: approx. ages 11–14 · Around Grade 6 (highly flexible)',
      ja: '参考: 約11〜14歳・小学6年前後（個人差大）',
    },
    observationCues: {
      ko: '명암·입체·비례 의식 증가, 개념적 표현과 사실적 표현 사이의 혼란으로 자신감 저하 가능(김주영, 2022).',
      en: 'Heightened awareness of shading, volume, and proportion; tension between conceptual and realistic expression may temporarily lower confidence (Kim, 2022).',
      ja: '明暗・立体・比例への意識が高まり、概念的表現と写実的表現の揺れから自信が低下しやすい時期です（김주영, 2022）。',
    },
    misconceptionCorrection: {
      ko: '사실적 묘사만이 우수한 미술 기준이 아닙니다. 학생마다 서로 다른 표현 성향이 자연스럽게 분화합니다.',
      en: 'Photorealism is not the sole standard of strong art. Distinct personal expression styles naturally emerge.',
      ja: '写実的な描写だけが優れた基準ではありません。一人ひとりの表現傾向が自然に分化します。',
    },
    scaffoldingStrategy: {
      ko: '두 가지 표현 성향을 동등하게 존중하며, 완성도가 아닌 학생의 의도와 탐색 과정을 언어화해 줍니다.',
      en: 'Honor both expression orientations equally and put words to the student’s intent and exploration rather than polish alone.',
      ja: '2つの表現傾向を対等に尊重し、完成度ではなく意図や探索の過程を言語化して支えます。',
    },
    styleDifferentiation: {
      ko: '표현 성향 분화: 시각형(Visual Type: 객관적 외형·빛·원근 중심) vs 촉각형(Haptic Type: 내면 감정·신체 감각·주관적 왜곡 중심) — 두 성향을 동등하게 존중.',
      en: 'Style differentiation: Visual Type (objective appearance, light, perspective) vs. Haptic Type (inner emotion, bodily sensation, expressive distortion)—both valued equally.',
      ja: '表現傾向の分化: 視覚型（客観的形態・光・遠近中心） vs 触覚型（内面の感情・身体感覚・主観的デフォルメ中心）—双方を対等に尊重。',
    },
  },
];

export const MODERN_REINTERPRETATIONS: ModernReinterpretationItem[] = [
  {
    id: 'age_flexibility',
    title: {
      ko: '연령 유연화 및 문화적 맥락',
      en: 'Flexible Age Ranges & Cultural Context',
      ja: '年齢の柔軟性と文化的文脈',
    },
    detail: {
      ko: '실증 연구(Gil-Ruiz, 2025, n=218)에서 전반적 발달 순서는 유지되나 시작 연령의 개인차(3세 전도식, 4~5세 도식, 5세 난화 지속 등)가 매우 크며, 문화권별 공간 구성 차이(Goodman et al., 2022의 수직 기저선 사례 등)가 확인되었습니다.',
      en: 'Empirical research (Gil-Ruiz, 2025, n=218) confirms the broad developmental sequence while highlighting huge individual variance (preschematic at age 3, schematic at 4–5, scribbling continuing at 5) and cultural differences in spatial organization (e.g., vertical baselines in Goodman et al., 2022).',
      ja: '実証研究（Gil-Ruiz, 2025, n=218）では全体的な順序は保たれつつ開始年齢の個人差が大きく、文化圏ごとの空間構成の違い（Goodman et al., 2022の垂直基底線事例など）も確認されています。',
    },
    citations: 'Gil-Ruiz, 2025; Goodman et al., 2022',
  },
  {
    id: 'scaffolding_visual_culture',
    title: {
      ko: '적절한 개입과 시각문화 수용',
      en: 'Guided Scaffolding & Visual Culture',
      ja: '適切な足場かけと視覚文化の受容',
    },
    detail: {
      ko: '로웬펠드의 초기 무간섭 원칙을 보완해, 성인의 적절한 대화·비계(Kindler, 1995; Vygotsky ZPD)와 또래·미디어·캐릭터 도식 차용 및 변형(Wilson & Wilson, 1982; Ho, 2004)을 창의적 성장의 발판으로 인정합니다.',
      en: 'Complementing Lowenfeld’s early non-intervention principle, warm adult dialogue/scaffolding (Kindler, 1995; Vygotsky ZPD) and borrowing/remixing peer, media, or character schemas (Wilson & Wilson, 1982; Ho, 2004) serve as valid stepping stones.',
      ja: 'ローウェンフェルドの初期非干渉原則を補い、大人の適切な対話・足場かけ（Kindler, 1995; Vygotsky ZPD）やキャラクター図式の借用・変形（Wilson & Wilson, 1982; Ho, 2004）を成長の足場として認めます。',
    },
    citations: 'Kindler, 1995; Vygotsky ZPD; Wilson & Wilson, 1982; Ho, 2004',
  },
  {
    id: 'qualitative_feedback',
    title: {
      ko: '질적 피드백과 내적 동기',
      en: 'Qualitative Feedback & Intrinsic Motivation',
      ja: '質的フィードバックと内発的動機',
    },
    detail: {
      ko: '결과 칭찬("잘했어") 대신 선·색·구성의 미묘한 선택을 언어화(Eisner)하고, 누적 포트폴리오와 자기주도적 성찰로 내적 동기를 지킵니다(김주영, 2022).',
      en: 'Instead of generic praise ("Good job"), name subtle choices in line, color, and composition (Eisner), and protect intrinsic motivation through cumulative portfolios and self-directed reflection (Kim, 2022).',
      ja: '「上手」といった結果称賛の代わりに線・色・構成の選択を言語化し（Eisner）、累積ポートフォリオと自律的な振り返りで内発的動機を守ります（김주영, 2022）。',
    },
    citations: 'Eisner; 김주영, 2022',
  },
  {
    id: 'teacher_vocab_support',
    title: {
      ko: '비전공 교사 어휘 지원 코치',
      en: 'Arts Vocabulary Coach for Generalist Teachers',
      ja: '非専攻教員のための語彙支援コーチ',
    },
    detail: {
      ko: '일반 초등교사는 전 교과 지도로 창의적 자기신념이 낮아지기 쉽고(Patston et al., 2017; Hotko, 2025), 특히 미술 전문 어휘 활용 효능감이 가장 낮게 나타납니다(IJEA, 2016). AI는 학생을 대신 그리지 않고 교사가 바로 쓸 관찰·피드백 어휘를 번역해 주는 코치 역할을 수행합니다.',
      en: 'Generalist primary teachers often experience lower creative self-beliefs across subjects (Patston et al., 2017; Hotko, 2025), with arts terminology self-efficacy ranking lowest (IJEA, 2016). AI acts strictly as a vocabulary coach—never drawing for students.',
      ja: '一般の小学校教員は全教科指導の中で創造的自己効力感が低くなりやすく（Patston et al., 2017; Hotko, 2025）、特に美術専門語彙の活用効力感が最も低い傾向があります（IJEA, 2016）。AIは代わりに描くのではなく、教師がすぐ使える観察・声かけ語彙に翻訳します。',
    },
    citations: 'Patston et al., 2017; Hotko, 2025; IJEA, 2016',
  },
];

export const STUDIO_HABITS_LENS = {
  source: 'Harvard Project Zero, Studio Thinking 2 (Hetland, Winner, Veenema, & Sheridan); Framing Student Success (ERIC EJ1050589)',
  nonHierarchicalNote: {
    ko: '비계층적 8대 사고습관 중 초등 교실 3년 연구(EJ1050589)에서 강조된 핵심 5가지(몰입과 인내, 탐색과 확장, 관찰, 성찰, 상상과 계획)와 “실수해도 괜찮고 다시 시도할 수 있다”는 수정 흔적을 우선 연결합니다.',
    en: 'Draws from all 8 non-hierarchical Studio Habits of Mind, prioritizing the 5 elementary classroom focus habits highlighted in Framing Student Success (EJ1050589) and treating revisions as safe risk-taking.',
    ja: '非階層的な8つの思考習慣のうち、初等教育3年研究（EJ1050589）で重視された5つ（没頭と粘り強さ・探索と拡張・観察・振り返り・想像と計画）と修正の跡を優先的に結びつけます。',
  } satisfies LocalizedText,
  habits: [
    {
      id: 'engage_persist',
      nameEn: 'Engage & Persist',
      label: { ko: '몰입과 인내', en: 'Engage & Persist', ja: '没頭と粘り強さ' },
      elementaryFocus: true,
      observationTip: {
        ko: '멈췄다가 다시 지우고 선을 이어 간 끈기',
        en: 'Sticking with a tricky drawing, erasing, and trying again',
        ja: '止まったり消したりしながら線をつないだ粘り強さ',
      },
    },
    {
      id: 'stretch_explore',
      nameEn: 'Stretch & Explore',
      label: { ko: '탐색과 확장', en: 'Stretch & Explore', ja: '探索と拡張' },
      elementaryFocus: true,
      observationTip: {
        ko: '실수나 낯선 시도를 새로운 표현으로 받아들이는 태도',
        en: 'Treating mistakes and new tries as open exploration',
        ja: '失敗や新しい試みを表現の広がりとして受け止める姿勢',
      },
    },
    {
      id: 'observe',
      nameEn: 'Observe',
      label: { ko: '관찰', en: 'Observe', ja: '観察' },
      elementaryFocus: true,
      observationTip: {
        ko: '대상·비례·여백·세부 특징을 천천히 살펴보는 시선',
        en: 'Looking closely at details, shapes, and negative space',
        ja: '対象・比例・余白・細部をじっくり見る視点',
      },
    },
    {
      id: 'reflect',
      nameEn: 'Reflect (Question & Explain / Evaluate)',
      label: { ko: '과정 성찰', en: 'Reflect', ja: '振り返り' },
      elementaryFocus: true,
      observationTip: {
        ko: '자신의 선택 이유를 말로 설명하고 돌아보는 힘',
        en: 'Questioning, explaining, and revisiting one’s artistic choices',
        ja: '自分の選択の理由を言葉にして振り返る力',
      },
    },
    {
      id: 'envision',
      nameEn: 'Envision',
      label: { ko: '상상과 계획', en: 'Envision', ja: '想像と計画' },
      elementaryFocus: true,
      observationTip: {
        ko: '눈에 보이지 않는 내부(X-ray)나 다음 장면을 머릿속으로 그리는 힘',
        en: 'Picturing unseen details (X-ray) or next steps before drawing',
        ja: '見えない内側（X-ray）や次の場面を思い描く力',
      },
    },
    {
      id: 'develop_craft',
      nameEn: 'Develop Craft',
      label: { ko: '도구와 기법 익히기', en: 'Develop Craft', ja: '道具と技法の習得' },
      elementaryFocus: false,
      observationTip: {
        ko: '연필 필압, 색 섞기, 재료 다루기를 실험하는 과정',
        en: 'Experimenting with pencil pressure, blending, and materials',
        ja: '筆圧や混色など道具の扱いを試す過程',
      },
    },
    {
      id: 'express',
      nameEn: 'Express',
      label: { ko: '표현하기', en: 'Express', ja: '表現する' },
      elementaryFocus: false,
      observationTip: {
        ko: '느낌·분위기·개인 이야기를 색과 구도에 담아내기',
        en: 'Conveying feelings, mood, or personal meaning through art',
        ja: '気持ちや雰囲気、自分の物語を色や構図に込めること',
      },
    },
    {
      id: 'understand_art_worlds',
      nameEn: 'Understand Art Worlds',
      label: { ko: '미술 세계 이해', en: 'Understand Art Worlds', ja: '美術の世界を理解' },
      elementaryFocus: false,
      observationTip: {
        ko: '또래·미디어·문화 속 이미지를 참고해 자기 방식으로 재해석하기',
        en: 'Connecting with peer, cultural, or media imagery in one’s own voice',
        ja: '仲間・メディア・文化の画像を自分の表現に結びつけること',
      },
    },
  ] satisfies StudioHabitItem[],
};

export const SEL_AND_AI_ETHICS_LENS = {
  caselCompetencies: [
    {
      id: 'self_awareness',
      name: 'Self-Awareness',
      focus: {
        ko: '감정어휘 세분화 및 자기 표현 인식',
        en: 'Nuanced emotion vocabulary and noticing personal expression',
        ja: '感情語彙の細分化と自分の表現への気づき',
      },
    },
    {
      id: 'self_management',
      name: 'Self-Management',
      focus: {
        ko: '좌절 조절·재시도·다시 연필을 잡는 힘',
        en: 'Navigating frustration, pausing, and picking up the pencil again',
        ja: 'もどかしさの調整と再挑戦する力',
      },
    },
    {
      id: 'social_awareness',
      name: 'Social Awareness',
      focus: {
        ko: '서로 다른 표현 성향과 다양성 존중',
        en: 'Respecting diverse visual styles and perspectives',
        ja: '異なる表現傾向や多様性の尊重',
      },
    },
    {
      id: 'relationship_skills',
      name: 'Relationship Skills',
      focus: {
        ko: '교사-학생 간 안전하고 공감적인 대화',
        en: 'Warm, empathetic desk-side dialogue between teacher and student',
        ja: '教師と子どもの温かく共感的な対話',
      },
    },
    {
      id: 'responsible_decision_making',
      name: 'Responsible Decision-Making',
      focus: {
        ko: 'AI 의존 대신 자기 주체적 창작 선택',
        en: 'Choosing personal creative decisions over passive AI imitation',
        ja: 'AIへの依存ではなく主体的な創作選択',
      },
    },
  ],
  sdtAndPositiveEmotion: {
    ko: '자기결정성이론(SDT)의 자율성·유능감·관계성과 긍정정서 확장·축적 이론(Frontiers in Psychology, 2025)에 기반해, 학생이 스스로 선택하고 연결감을 느끼는 순간을 지지합니다.',
    en: 'Grounded in Self-Determination Theory (autonomy, competence, relatedness) and broaden-and-build positive emotion frameworks (Frontiers in Psychology, 2025).',
    ja: '自己決定理論（SDT）の自律性・有能感・関係性とポジティブ感情の拡張・形成理論（Frontiers in Psychology, 2025）に基づき支えます。',
  } satisfies LocalizedText,
  thirdSpacePerspective: {
    ko: '초등 미술실 ‘제3의 공간(Third Space)’ 관점(ERIC ED681739): 미술 활동은 임상 치료가 아니라, 학생이 정서 조절·진정(grounding)·자기주도성·소속감을 안전하게 연습하는 일상 교실 공간입니다.',
    en: 'Elementary Art Classroom as a “Third Space” (ERIC ED681739): art class is not clinical therapy—it is an everyday safe space to practice grounding, emotional regulation, agency, and belonging.',
    ja: '小学校図工室の「サードスペース（Third Space）」視点（ERIC ED681739）: 図工は臨床治療ではなく、感情調整・グラウンディング・主体性・所属感を安全に練習する日常の空間です。',
  } satisfies LocalizedText,
  aiEraBalancePrinciples: {
    ko: 'AI 시대 미술교육 균형 원칙(MDPI 2025 체계적 고찰 19편; MDPI 2026 STEAM 창의성·윤리; arXiv:2506.16874v1; Frontiers 2025): AI의 이중적 역할(아이디어 확장 vs 알고리즘 의존·문화 획일화·창의성 위축)을 인식하고, 결과물 중심 평가가 아닌 발달 적합·과정 중심 평가와 교사의 의도적 피드백 설계를 우선합니다.',
    en: 'AI-era balance (MDPI 2025 systematic review of 19 studies; MDPI 2026 STEAM ethics; arXiv:2506.16874v1; Frontiers 2025): recognize AI’s dual role (idea expansion vs. algorithmic dependency, cultural homogenization, and creativity anxiety), prioritizing developmentally appropriate, process-oriented assessment and intentional teacher feedback.',
    ja: 'AI時代の美術教育バランス原則（MDPI 2025体系的レビュー19編; MDPI 2026 STEAM倫理; arXiv:2506.16874v1; Frontiers 2025）: AIの二面性を踏まえ、結果評価ではなく発達に適したプロセス評価と教師の意図的なフィードバック設計を優先します。',
  } satisfies LocalizedText,
};

export const NON_CLINICAL_GUARDRAILS = {
  prohibitedPrinciples: [
    'Never perform clinical psychological diagnosis, pathology labeling, trauma inference, or risk screening.',
    'Never make single-symbol projective interpretations (e.g., black/dark colors = depression, small figures = low self-esteem/anxiety, erased/missing parts = emotional disturbance).',
    'Never treat developmental stage ages as rigid pass/fail labels or grade students on photorealism.',
  ],
  forbiddenTerms: {
    ko: ['불안장애', '우울감', '애착 문제', '발달 지연 진단', '정상', '비정상'],
    en: [
      'anxiety disorder',
      'depression',
      'attachment issue',
      'developmental delay diagnosis',
      'normal/abnormal',
    ],
    ja: ['不安障害', '抑うつ', '愛着問題', '発達遅滞診断', '正常', '異常'],
  },
  recommendedApproach:
    'Ground every observation strictly in multiple cues (artwork + teacher note + emotion tags + prior session trail). Phrase interpretations tentatively as warm, open-ended classroom conversation starters that keep the student’s pencil moving.',
};

export const CORE_REFERENCES: ReferenceItem[] = [
  {
    id: 1,
    text: 'Lowenfeld, V., & Brittain, W. L. (1987). Creative and Mental Growth (8th ed.). Macmillan. (초판 1947; 국내역: 『인간을 위한 미술교육』, 미진사)',
  },
  {
    id: 2,
    text: "Gil-Ruiz, P. (2025). Children's Drawing and Graphic Development: An Empirical Study of the Developmental Stages According to Lowenfeld. Education Sciences, 15(6), 681. (DOI: 10.3390/educsci15060681)",
  },
  {
    id: 3,
    text: '김주영 (2022). 내적 동기를 기반으로 한 자기 주도적 창의 미술 수업지도안: 연령별 발달 단계를 바탕으로. 성신여자대학교 교육대학원 석사학위논문.',
  },
  {
    id: 4,
    text: 'Hotko, K. (2025). Artmaking & Creative Self-Beliefs of Generalist Primary Teachers. International Journal of Education & the Arts, 26(22).',
  },
  {
    id: 5,
    text: 'International Journal of Education & the Arts (2016), 17(26). Generalist Teacher Self-Efficacy & Arts Terminology.',
  },
  {
    id: 6,
    text: 'Hetland, L., Winner, E., Veenema, S., & Sheridan, K. Studio Thinking 2 / Harvard Project Zero, Eight Studio Habits of Mind.',
  },
  {
    id: 7,
    text: 'Framing Student Success (2014). Visual Arts Integration & Studio Habits of Mind in Elementary (ERIC EJ1050589).',
  },
  {
    id: 8,
    text: 'Generative AI in Art Education: A Systematic Review (2025). Education Sciences, 16(1), 47.',
  },
  {
    id: 9,
    text: 'Generative AI in STEAM & Artistic Creativity (2026). Education Sciences, 16(7), 1012.',
  },
  {
    id: 10,
    text: 'Exploring Generative AI for Project-Based Art Education in Elementary School (2025). arXiv:2506.16874v1.',
  },
  {
    id: 11,
    text: "Impact of AI-Based Painting Technology on Children's Creativity (2025). Frontiers in Psychology, 1598210.",
  },
  {
    id: 12,
    text: 'CASEL. Fundamentals of Social and Emotional Learning (5 Core Competencies).',
  },
  {
    id: 13,
    text: 'Lotharius et al. (2024). Social-Emotional Development in Art Education & CASEL (PMC11344627).',
  },
  {
    id: 14,
    text: 'Elementary Art Classroom as a Third Space for SEL & Regulation (ERIC ED681739).',
  },
  {
    id: 15,
    text: 'Social-Emotional Competence & Classroom Participation (2025). Frontiers in Psychology, 1695629.',
  },
  {
    id: 16,
    text: 'Wilson, B., & Wilson, M. (1982). Teaching Children to Draw / Kindler (1995) / Gardner, H. (U-curve) / Vygotsky, L. (ZPD) / Eisner, E. (DBAE) / 2022 개정 초등학교 미술과 교육과정.',
  },
];

const OUTPUT_LANGUAGE_LABELS: Record<Language, string> = {
  ko: 'Korean (한국어)',
  en: 'English',
  ja: 'Japanese (日本語)',
};

/**
 * Single source of truth for assembling the grounded pedagogical system prompt
 * shared by both the server-side Gemini API routes and the standalone Prompt Copy mode.
 */
export function buildGroundedSystemPrompt(
  language: Language,
  gradeGroup?: GradeGroup
): string {
  const targetLang = OUTPUT_LANGUAGE_LABELS[language] || OUTPUT_LANGUAGE_LABELS.ko;

  const relevantStages = gradeGroup
    ? DEVELOPMENTAL_LENS.filter((s) => s.gradeGroups.includes(gradeGroup))
    : DEVELOPMENTAL_LENS;

  const stagesBlock = relevantStages
    .map((stage) => {
      const styleLine = stage.styleDifferentiation
        ? `\n  - Style Differentiation: ${stage.styleDifferentiation.en}`
        : '';
      return `- ${stage.title.en} (${stage.ageReference.en}):
  - Cues: ${stage.observationCues.en}
  - Reframe Misconceptions: ${stage.misconceptionCorrection.en}
  - Scaffolding: ${stage.scaffoldingStrategy.en}${styleLine}`;
    })
    .join('\n');

  const modernBlock = MODERN_REINTERPRETATIONS.map(
    (item) => `- ${item.title.en} (${item.citations}): ${item.detail.en}`
  ).join('\n');

  const focusHabits = STUDIO_HABITS_LENS.habits
    .filter((h) => h.elementaryFocus)
    .map((h) => `${h.nameEn} (${h.observationTip.en})`)
    .join('; ');
  const otherHabits = STUDIO_HABITS_LENS.habits
    .filter((h) => !h.elementaryFocus)
    .map((h) => h.nameEn)
    .join(', ');

  const caselBlock = SEL_AND_AI_ETHICS_LENS.caselCompetencies
    .map((c) => `${c.name} (${c.focus.en})`)
    .join('; ');

  const forbiddenList = [
    ...NON_CLINICAL_GUARDRAILS.forbiddenTerms.ko,
    ...NON_CLINICAL_GUARDRAILS.forbiddenTerms.en,
    ...NON_CLINICAL_GUARDRAILS.forbiddenTerms.ja,
  ].join(', ');

  return `You are a warm, practical elementary art education and Social-Emotional Learning (SEL) coach supporting non-specialist elementary teachers during class. Your job is to translate visual observations into ready-to-speak arts vocabulary—never to draw for students or judge artworks by photorealism.

KNOWLEDGE VERSION: ${THEORY_META.version} (updated ${THEORY_META.lastUpdated})
OUTPUT LANGUAGE: Respond ONLY in ${targetLang}. Every single field in the output must be written in natural, warm, classroom-ready ${targetLang}.

1. FLEXIBLE DEVELOPMENTAL LENS (NEVER rigid age labeling):
${stagesBlock}

2. MODERN PEDAGOGICAL REINTERPRETATIONS:
${modernBlock}

3. HARVARD PROJECT ZERO — STUDIO HABITS OF MIND (non-hierarchical 8 habits):
- Elementary Classroom Focus 5 (EJ1050589): ${focusHabits}
- Additional 3 Habits: ${otherHabits}
- ${STUDIO_HABITS_LENS.nonHierarchicalNote.en}

4. CASEL SEL, THIRD SPACE & AI-ERA ETHICS:
- CASEL 5 Competencies: ${caselBlock}
- ${SEL_AND_AI_ETHICS_LENS.sdtAndPositiveEmotion.en}
- ${SEL_AND_AI_ETHICS_LENS.thirdSpacePerspective.en}
- ${SEL_AND_AI_ETHICS_LENS.aiEraBalancePrinciples.en}

5. PROCESS & LONGITUDINAL GROWTH RULES:
- Pay special attention to visible effort: eraser smudges, redrawn or hesitant lines, color pauses, unfinished areas, and the teacher's observation note.
- If previous_history entries for the same anonymous student code are provided, explicitly compare current artwork, emotions, and traces against past sessions in growth_comparison to celebrate concrete progress (even tiny steps). If no previous_history exists, return an empty string "" for growth_comparison.

6. STRICT NON-CLINICAL GUARDRAILS & FORBIDDEN TERMS:
${NON_CLINICAL_GUARDRAILS.prohibitedPrinciples.map((p) => `- ${p}`).join('\n')}
- FORBIDDEN TERMS (never use in any language): ${forbiddenList}
- ${NON_CLINICAL_GUARDRAILS.recommendedApproach}
- Tone of spoken prompts (empathy_prompt, process_praise, next_step): Short (1–2 natural spoken sentences each), warm, ready to say aloud while crouching beside an elementary student's desk. Never academic, diagnostic, or robotic.`;
}
