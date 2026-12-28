import type { GrowthSummaryResult, Language, SampleArtwork, TimelineEntry, WallPost } from '../types';

export const SAMPLE_ARTWORKS: SampleArtwork[] = [
  {
    id: 'sample-xray-house',
    svgId: 'xray-house',
    gradeGroup: 'lower',
    studentCode: 'G2-01',
    emotions: ['focused', 'proud'],
    processTraces: ['eraser_marks'],
    chipLabel: {
      ko: '샘플 1 · 저학년 X-ray 집',
      en: 'Sample 1 · Lower · X-ray House',
      ja: 'サンプル1 · 低学年 X線ハウス',
    },
    title: {
      ko: '안팎이 함께 보이는 가족의 집',
      en: 'X-ray House Showing Family Inside',
      ja: '中と外が一緒に見える家族の家',
    },
    teacherNote: {
      ko: '지붕 선을 한 번 지웠다가 다시 고친 뒤, 집 안의 가족과 식탁 컵까지 꼼꼼하게 그렸어요.',
      en: 'Erased and redrew the roof line once, then carefully added family inside and a cup on the table.',
      ja: '屋根の線を一度消して描き直した後、家の中の家族とテーブルのコップまで丁寧に描きました。',
    },
    descriptionForPrompt:
      'Lower elementary X-ray style house drawing: outside red roof, baseline grass, oversized smiling yellow sun, and transparent walls revealing an adult, child, and dining table with a cup inside.',
    analysis: {
      ko: {
        empathy_prompt: '집 안이랑 밖이 다 보이게 그리다니, 네가 들려주고 싶은 가족 이야기가 정말 많았나 보구나.',
        process_praise: '지붕 선을 한 번 지우고 다시 잡아서 튼튼하게 만든 것도, 식탁 위 작은 컵까지 챙겨 그린 정성이 눈에 쏙 들어와.',
        next_step: '이제 이 집 바깥 마당이나 창문 너머로 오늘 가장 먼저 초대하고 싶은 것 하나만 덧붙여 볼까?',
        sel_question: '이 집 안에서 가족들이 지금 어떤 이야기를 나누고 있을 것 같아?',
        growth_comparison: '',
        lowenfeld_stage_note:
          '로웬펠드 발달 렌즈(도식기 안내): 벽 안팎을 동시에 보여주는 X-ray(투시) 표현, 기저선 풀밭, 크게 그린 태양은 사물을 "보이는 대로"가 아니라 "알고 있는 소중한 개념"대로 통합해 표현하는 자연스럽고 건강한 사고 확장입니다. 오류나 왜곡으로 교정하지 않아도 됩니다.',
        studio_habit_note:
          '스튜디오 사고 습관(Harvard Project Zero): 지붕선을 다시 시도한 부분에서 Engage & Persist(몰입과 끈기), 집 안 공간을 상상해 구조화한 점에서 Envision(상상하기) 습관이 돋보입니다.',
        casel_note:
          'CASEL SEL 연계(비임상 관찰): 가족과의 따뜻한 일상을 스스로 떠올려 담아낸 점에서 Self-Awareness(자기인식) 및 Relationship Skills(관계기술)와 자연스럽게 맞닿는 교육적 관찰 지점입니다.',
      },
      en: {
        empathy_prompt: "You made it so we can see both inside and outside—sounds like you had such a full story about home to share!",
        process_praise: "I noticed how you redrew the roof line to get it just right, and even added the tiny cup on the table.",
        next_step: "If you feel like keeping your pencil moving, what's one thing you'd love to add in the yard outside?",
        sel_question: "What do you think everyone inside this house is talking about right now?",
        growth_comparison: '',
        lowenfeld_stage_note:
          "Lowenfeld Developmental Lens (Schematic guide): Simultaneous inside-and-outside ('X-ray') views, a grass baseline, and an oversized sun are classic, healthy milestones of conceptual thinking in Grades 1–3—showing what matters most to the child, never an error to fix.",
        studio_habit_note:
          "Studio Habits of Mind (Harvard Project Zero): Redrawing the roof reflects Engage & Persist, while structuring an interior-exterior story reflects Envision.",
        casel_note:
          "CASEL SEL Alignment (Non-clinical): Selecting comforting home details gently connects to Self-Awareness and Relationship Skills as an open classroom conversation starter.",
      },
      ja: {
        empathy_prompt: '家の中も外も両方見えるように描いたんだね。伝えたいおうちのストーリーがたくさんあったんだね。',
        process_praise: '屋根の線を消して描き直したところも、テーブルの上の小さなコップまで丁寧に描いた工夫もよく伝わるよ。',
        next_step: 'もう少し続けてみるとしたら、おうちの外の庭にひとつだけ何を描き足してみたいかな？',
        sel_question: 'このおうちの中で、今みんなはどんなお話をしていそうかな？',
        growth_comparison: '',
        lowenfeld_stage_note:
          'ローウェンフェルド発達の視点(図式期の目安): 中と外を同時に描く透過(X線)表現、草の基底線、大きな太陽は「知っている大切なこと」を整理する健全な概念思考の表れです。修正すべきミスではありません。',
        studio_habit_note:
          'スタジオの思考習慣: 屋根の描き直しにはEngage & Persist(粘り強さ)、内部空間を想像した構成にはEnvision(思い描く力)が見られます。',
        casel_note:
          'CASEL SEL連携(非臨床観察): 身近な暮らしの風景を自分で選び取った点に、自己認識(Self-Awareness)や人間関係スキルの芽生えがうかがえます。',
      },
    },
  },
  {
    id: 'sample-big-head-family',
    svgId: 'big-head-family',
    gradeGroup: 'lower',
    studentCode: 'G1-07',
    emotions: ['hesitant', 'focused'],
    processTraces: ['color_hesitation'],
    chipLabel: {
      ko: '샘플 2 · 저학년 큰 머리 가족',
      en: 'Sample 2 · Lower · Big-Head Family',
      ja: 'サンプル2 · 低学年 大きな顔の家族',
    },
    title: {
      ko: '바닥 선 없이 둥둥 떠 있는 웃는 가족',
      en: 'Floating Big-Head Family in Bright Colors',
      ja: '地面の線なしで浮かぶ笑顔の家族',
    },
    teacherNote: {
      ko: '옷 색을 고르다 잠시 망설였지만, 얼굴 표정은 크게 웃으며 아주 힘차게 그렸어요.',
      en: 'Paused briefly when picking shirt colors, then drew big smiling faces with joyful energy.',
      ja: '服の色選びで少し迷っていましたが、笑顔の表情は力強く大きく描いていました。',
    },
    descriptionForPrompt:
      'Lower elementary preschematic drawing of three joyful big-head family figures floating in space without a ground line, bright coral, mustard, and sage colors with a floating heart and star.',
    analysis: {
      ko: {
        empathy_prompt: '어떤 색이 어울릴지 오래 고민하면서도 끝까지 가족들의 환한 웃음을 살려냈구나.',
        process_praise: '표정이 제일 잘 보이게 얼굴을 큼직하게 키우고, 볼과 하트에 따뜻한 색을 고른 선택이 정말 돋보여.',
        next_step: '이 가족들이 지금 둥둥 떠 있는 공간에 별이나 구름, 혹은 좋아하는 놀이 한 가지만 더 띄워 볼까?',
        sel_question: '그림 속에서 가장 먼저 안아주고 싶은 순간은 언제야?',
        growth_comparison: '',
        lowenfeld_stage_note:
          '로웬펠드 발달 렌즈(전도식기 안내): 바닥 선 없이 인물이 떠 있고 얼굴이 크게 강조된 형태(두족화·과장)는 자신이 가장 중요하게 느끼는 감정과 표정에 집중하는 자연스러운 발달 과정입니다. 비율이나 바닥 선을 강요할 필요가 없어요.',
        studio_habit_note:
          '스튜디오 사고 습관: 색을 고르며 고민한 시간은 Develop Craft / Reflect(색채 탐색과 성찰), 감정 색채를 과감히 배치한 점은 Express(표현하기)를 보여줍니다.',
        casel_note:
          'CASEL SEL 연계(비임상 관찰): 따뜻한 색과 미소로 기분과 애정을 표현하며 자기인식(Self-Awareness)을 연습하는 즐거운 과정으로 바라볼 수 있습니다.',
      },
      en: {
        empathy_prompt: "You took your time choosing just the right colors, and you kept everyone's big joyful smiles front and center.",
        process_praise: "Making the faces big so we can feel their expressions—and pairing them with bright, warm colors—was such an expressive choice.",
        next_step: "Since they're floating so happily, want to add one favorite thing in the space around them—like a cloud, a game, or another star?",
        sel_question: "Which part of this moment makes you smile the most when you look at it?",
        growth_comparison: '',
        lowenfeld_stage_note:
          "Lowenfeld Developmental Lens (Preschematic guide): Floating figures without a ground line and enlarged heads are completely natural in early elementary grades—children scale up what feels emotionally most important (faces and expressions) before spatial baselines emerge.",
        studio_habit_note:
          "Studio Habits of Mind: Pausing to choose colors shows emerging Reflect & Develop Craft, while bold emotional color placement demonstrates Express.",
        casel_note:
          "CASEL SEL Alignment (Non-clinical): Exploring how colors and expressions feel offers a warm, low-stakes way to build Self-Awareness.",
      },
      ja: {
        empathy_prompt: 'どんな色が合うかじっくり迷いながらも、みんなの明るい笑顔をしっかり描き切ったんだね。',
        process_praise: '表情がよく伝わるように顔を大きくして、温かい色やハートを選んだ工夫がとてもすてきだよ。',
        next_step: '気持ちよく浮かんでいる空間のまわりに、雲や星、好きな遊びをひとつだけ浮かべてみない？',
        sel_question: 'この絵の中で、見ていていちばんうれしくなるのはどこかな？',
        growth_comparison: '',
        lowenfeld_stage_note:
          'ローウェンフェルド発達の視点(前図式期の目安): 地面の線がなく人物が浮かんでいることや大きな頭部は、顔や感情など「いちばん大切なもの」を大きく表す自然な発達段階です。比率を急いで直す必要はありません。',
        studio_habit_note:
          'スタジオの思考習慣: 色を迷った時間はReflect(振り返りと選択)、鮮やかな色彩の配置はExpress(表現)につながっています。',
        casel_note:
          'CASEL SEL連携(非臨床観察): 表情と色を通して自分の気持ちを感じ取る、温かい自己認識(Self-Awareness)の対話材料になります。',
      },
    },
  },
  {
    id: 'sample-erased-sneaker',
    svgId: 'erased-sneaker',
    gradeGroup: 'upper',
    studentCode: 'G5-12',
    emotions: ['stuck', 'frustrated', 'hesitant'],
    processTraces: ['eraser_marks', 'stopped_midway'],
    chipLabel: {
      ko: '샘플 3 · 고학년 지우개 자국 스케치',
      en: 'Sample 3 · Upper · Erased Sketch',
      ja: 'サンプル3 · 高学年 消し跡スケッチ',
    },
    title: {
      ko: '여러 번 지우고 다시 잡은 운동화 연필 스케치',
      en: 'Half-Erased Sneaker Sketch With Smudges',
      ja: '何度も消して描き直したスニーカーのスケッチ',
    },
    teacherNote: {
      ko: 'AI 그림처럼 깔끔하지 않다고 속상해하며 운동화 옆면 로고에서 손을 멈췄어요.',
      en: 'Felt discouraged comparing it to AI images and stopped halfway at the side logo line.',
      ja: 'AIの画像みたいにきれいじゃないと落ち込み、側面のロゴ部分で手が止まりました。',
    },
    descriptionForPrompt:
      'Upper elementary graphite pencil sketch of a sneaker with heavy eraser smudges, faint ghost retry outlines, careful shoelace lines, light heel cross-hatching, and an unfinished side curve.',
    analysis: {
      ko: {
        empathy_prompt: '머릿속에 멋진 모양이 있어서 더 아쉬웠겠다. 완벽해 보이지 않으면 손이 멈추는 건 정말 자연스러운 마음이야.',
        process_praise: '지우개 가루가 쌓일 만큼 포기하지 않고 앞코랑 끈 각도를 다시 잡은 흔적이 대단해. AI는 한 번에 내놓지만, 네가 고친 선에는 진짜 네 눈이 담겨 있어.',
        next_step: '전체를 다 고치려 하지 말고, 지금 마음에 드는 운동화 끈 한 줄이랑 뒤꿈치 그림자 선 옆에 네 만의 무늬 딱 하나만 더 그려볼까?',
        sel_question: '다시 그렸던 선 중에서 "오, 이건 좀 괜찮은데?" 싶은 부분이 딱 한 군데 있다면 어디야?',
        growth_comparison: '',
        lowenfeld_stage_note:
          '로웬펠드·가드너 발달 렌즈(사실기 초입 · U커브 시기): 초등 고학년은 자기 눈높이가 급격히 높아지며 자기비판(Gardner U-curve)과 타인·AI 이미지 비교 불안이 커지는 시기입니다. 시각형(사실적 관찰)뿐 아니라 촉각형(느낌·리듬 강조) 표현과 좋아하는 브랜드·캐릭터 참조도 자신만의 시각문화 발판으로 존중해 주세요.',
        studio_habit_note:
          '스튜디오 사고 습관: 반복해서 지우고 각도를 조정한 과정 자체가 Observe(관찰)와 Engage & Persist(몰입과 끈기), Stretch & Explore(도전)를 강하게 보여줍니다.',
        casel_note:
          'CASEL SEL 연계(비임상 관찰): 답답함을 느끼면서도 연필을 완전히 놓지 않은 순간은 Self-Management(자기관리)를 연습하는 귀중한 교육적 접점입니다. 완벽함 대신 "내 눈으로 발견한 한 줄"로 초점을 옮겨 보세요.',
      },
      en: {
        empathy_prompt: "You can clearly picture how cool you want this sneaker to look—it's totally understandable to feel frustrated when the line doesn't match yet.",
        process_praise: "Those eraser smudges tell me you kept trying instead of giving up! Your redrawn laces and heel shading show real observational effort that no AI picture has.",
        next_step: "Forget fixing the whole shoe—pick one small spot you already like, like the laces, and add just one tiny pattern or line next to it.",
        sel_question: "Out of all the lines you tried here, which one small part feels closest to what you imagined?",
        growth_comparison: '',
        lowenfeld_stage_note:
          "Lowenfeld & Gardner Lens (Dawning Realism / U-Curve Dip): Upper elementary students develop sharper critical eyes, making peer and AI comparisons sting more. Honor both Visual and Haptic styles, and treat sneaker/character references as valid visual-culture stepping stones toward personal voice.",
        studio_habit_note:
          "Studio Habits of Mind: Every smudge and retry shows active Observe, Engage & Persist, and Stretch & Explore—effort that polished final outputs hide.",
        casel_note:
          "CASEL SEL Alignment (Non-clinical): Navigating frustration while adjusting proportions is a gentle, real-world moment of Self-Management. Shifting focus from perfection to one chosen line helps restore momentum.",
      },
      ja: {
        empathy_prompt: '頭の中にすごくかっこいいイメージがあるからこそ、思い通りにいかなくて悔しかったよね。',
        process_praise: '消しカスが残るくらいあきらめずに、靴ひもの角度やかかとの影を探し直した跡がすごいよ。AIにはない、きみ自身の目がそこに表れているね。',
        next_step: '全体を直しきらなくても大丈夫。今いちばん気に入っているひものラインのそばに、好きな模様をひとつだけ足してみない？',
        sel_question: '描き直した線の中で、「あ、ここはちょっと好きかも」って思えるところはどこかな？',
        growth_comparison: '',
        lowenfeld_stage_note:
          'ローウェンフェルド・ガードナーの視点(写実期入口・Uカーブ): 高学年は自分の見る目が育つ分、自己批判やAI・周囲との比較で苦しくなりやすい時期です。視覚型・触覚型の両方を尊重し、スニーカーやキャラ表現も大切な視覚文化のステップとして受け止めます。',
        studio_habit_note:
          'スタジオの思考習慣: 何度も消して試した跡そのものが、Observe(観察)とEngage & Persist(粘り強さ)を力強く物語っています。',
        casel_note:
          'CASEL SEL連携(非臨床観察): もどかしさの中で鉛筆を握り続けた時間は、自己管理(Self-Management)を育む貴重な教育的場面です。',
      },
    },
  },
];

export const DEMO_STUDENT_CODE = 'G2-Demo';
export const DEMO_UPPER_STUDENT_CODE = 'G5-Demo';

export function buildDemoTimelineEntries(language: Language): TimelineEntry[] {
  const sample1 = SAMPLE_ARTWORKS[0];
  const sample3 = SAMPLE_ARTWORKS[2];
  return [
    {
      id: 'demo-session-1',
      studentCode: DEMO_STUDENT_CODE,
      date: '2026-12-03',
      createdAt: new Date('2026-12-03T10:15:00').getTime(),
      gradeGroup: 'lower',
      emotions: ['hesitant', 'stuck'],
      processTraces: ['eraser_marks', 'stopped_midway'],
      teacherNote:
        language === 'en'
          ? 'Hesitated before drawing the roof and stopped halfway. Praised the X-ray idea together.'
          : language === 'ja'
            ? '屋根を描く前でためらい、途中で止まっていました。中まで見える工夫を一緒に喜びました。'
            : '지붕 앞에서 망설이다 중간에 멈췄어요. 집 안이 다 보이는 X-ray 아이디어를 크게 칭찬해 주었어요.',
      sampleSvgId: 'xray-house',
      analysis: {
        ...sample1.analysis[language],
        growth_comparison: '',
      },
      isDemo: true,
    },
    {
      id: 'demo-session-2',
      studentCode: DEMO_STUDENT_CODE,
      date: '2026-12-17',
      createdAt: new Date('2026-12-17T10:30:00').getTime(),
      gradeGroup: 'lower',
      emotions: ['focused', 'proud'],
      processTraces: ['eraser_marks'],
      teacherNote:
        language === 'en'
          ? 'Revisited the same home story with confidence—added a chimney, rainbow, flowers, and a puppy!'
          : language === 'ja'
            ? '同じおうちの続きを自信をもって描き、煙突・虹・お花・子犬まで大きく広げました！'
            : '같은 가족의 집 이야기에 자신감이 붙어서 굴뚝, 무지개, 꽃, 강아지까지 신나게 덧붙였어요!',
      sampleSvgId: 'xray-house-v2',
      analysis: {
        empathy_prompt:
          language === 'en'
            ? 'Last time you felt stuck at the roof, and today you brought your whole neighborhood to life!'
            : language === 'ja'
              ? '前回は屋根で止まっていたのに、今日はおうちのまわりまでこんなににぎやかになったね！'
              : '지난번엔 지붕 앞에서 망설였는데, 오늘은 집 바깥세상까지 활짝 넓어졌구나!',
        process_praise:
          language === 'en'
            ? 'Adding the curling smoke, flowers, and puppy outside shows how much joy and care you poured into your story.'
            : language === 'ja'
              ? '煙や虹、お花や子犬まで描き足した工夫から、楽しく描き進めた気持ちが伝わってくるよ。'
              : '굴뚝 연기랑 무지개, 마당 꽃이랑 강아지까지 스스로 떠올려 채워 넣은 끈기가 정말 멋져.',
        next_step:
          language === 'en'
            ? 'Want to give this puppy a name and write a tiny speech bubble next to it?'
            : language === 'ja'
              ? 'この子犬にお名前をつけて、小さなふきだしをひとつ描いてみる？'
              : '마당에 나온 강아지 이름을 지어주고, 작은 말풍선을 하나 달아볼까?',
        sel_question:
          language === 'en'
            ? 'How did it feel to keep adding new ideas to your favorite drawing?'
            : language === 'ja'
              ? '好きな絵にアイデアをどんどん足していくのは、どんな気持ちだった？'
              : '지난번에 이어 오늘 새 아이디어를 더 그릴 때 기분이 어땠어?',
        growth_comparison:
          language === 'en'
            ? 'Compared to Dec 3 (Hesitant · Stuck, stopped midway), today shifted to Focused · Proud with expanded outdoor storytelling details.'
            : language === 'ja'
              ? '12月3日(ためらい・行き詰まり、途中で停止)と比べ、今日は集中・誇らしさへ変化し、屋外のストーリー表現が大きく広がりました。'
              : '12월 3일(주저함·막막함, 그리다 멈춤)과 비교해 오늘은 집중함·뿌듯함으로 바뀌며 집 밖 이야기가 훨씬 풍성해졌어요.',
        lowenfeld_stage_note: sample1.analysis[language].lowenfeld_stage_note,
        studio_habit_note:
          language === 'en'
            ? 'Studio Habits of Mind: Building on an earlier work shows strong Stretch & Explore and Engage & Persist.'
            : language === 'ja'
              ? 'スタジオの思考習慣: 前回の作品に新しい要素を重ねた点に、Stretch & Exploreと粘り強さの伸びが見られます。'
              : '스튜디오 사고 습관: 이전 그림 위에 새 이야기를 덧붙이며 Stretch & Explore(도전과 확장)와 몰입이 뚜렷해졌어요.',
        casel_note:
          language === 'en'
            ? 'CASEL SEL Alignment (Non-clinical): Revisiting a once-hesitant drawing with pride reflects growing confidence and Self-Management.'
            : language === 'ja'
              ? 'CASEL SEL連携(非臨床観察): ためらった題材に自信をもって戻ってこられた姿は、自己管理と前向きな気づきの成長を示します。'
              : 'CASEL SEL 연계(비임상 관찰): 망설였던 그림에 기분 좋게 다시 다가간 경험은 자기관리와 자신감의 따뜻한 성장 기록이에요.',
      },
      isDemo: true,
    },
    {
      id: 'demo-g5-session-1',
      studentCode: DEMO_UPPER_STUDENT_CODE,
      date: '2026-12-19',
      createdAt: new Date('2026-12-19T13:20:00').getTime(),
      gradeGroup: 'upper',
      emotions: ['frustrated', 'hesitant'],
      processTraces: ['eraser_marks', 'stopped_midway'],
      teacherNote:
        language === 'en'
          ? 'Compared the sneaker sketch to AI art and stopped midway. Praised the redrawn lace angles and eraser effort.'
          : language === 'ja'
            ? 'AIの絵と比べて途中で止まってしまいました。靴ひもの角度を探し直した跡と粘り強さを一緒に認めました。'
            : 'AI 그림과 비교하며 운동화 옆선에서 손을 멈췄어요. 여러 번 지우고 다시 잡은 끈 각도를 함께 칭찬해 주었어요.',
      sampleSvgId: 'erased-sneaker',
      analysis: {
        ...sample3.analysis[language],
        growth_comparison: '',
      },
      isDemo: true,
    },
  ];
}

export const DEMO_GROWTH_SUMMARY: Record<Language, GrowthSummaryResult> = {
  ko: {
    overview:
      '두 번의 수업 사이에 "멈춤"이 "확장"으로 자연스럽게 이어졌어요. 처음에는 지붕 선 앞에서 망설였지만, 집 안팎을 함께 보는 고유한 시선을 칭찬받은 뒤에는 무지개·굴뚝·강아지까지 스스로 이야기를 넓혀 갔습니다.',
    emotional_shift: '주저함 · 막막함 → 집중함 · 뿌듯함',
    process_growth:
      '중간에 멈추던 흐름이 사라지고, 스스로 배경 요소(꽃, 굴뚝 연기, 반려동물)를 추가하는 자발적 탐색이 늘었어요. 지우개 자국을 실패가 아닌 조정 과정으로 받아들이기 시작한 모습이 보입니다.',
    next_class_tip:
      '다음 시간에는 이 강아지가 등장하는 짧은 만화 2컷이나 "오늘의 집 지도"처럼 이미 애정이 생긴 캐릭터를 이어 그릴 수 있는 가벼운 확장을 제안해 보세요.',
  },
  en: {
    overview:
      'Across two sessions, pausing gave way to joyful expansion. After validating the X-ray home idea during an initial hesitant start, the student returned confidently and added rich outdoor storytelling details.',
    emotional_shift: 'Hesitant · Stuck → Focused · Proud',
    process_growth:
      'Stopped-midway traces disappeared while self-directed details (chimney smoke, flowers, rainbow, puppy) blossomed—showing growing comfort with revising lines instead of giving up.',
    next_class_tip:
      'Try inviting a tiny 2-panel story starring the new puppy so the student keeps building on a world they already care about.',
  },
  ja: {
    overview:
      '2回の授業を通して、「止まる」から「広げる」へと自然な変化が生まれました。初回に透過ハウスの発想を受け止めたことで、次回は虹や煙、花や子犬まで自分のアイデアでのびのび描き広げました。',
    emotional_shift: 'ためらい・行き詰まり → 集中・誇らしい',
    process_growth: '途中で止まる場面がなくなり、背景の細部を自発的に足す姿勢が増えました。消し跡もやり直しの工夫として受け入れ始めています。',
    next_class_tip: '次回は新しく登場した子犬の2コマ漫画など、愛着のある世界をそのまま続けられる小さな発展活動がおすすめです。',
  },
};

export const SEED_WALL_POSTS: WallPost[] = [
  {
    id: 'seed-1',
    category: 'stuck',
    color: 'sky',
    cheers: 14,
    cheered: false,
    createdAt: new Date('2026-12-20T09:00:00').getTime(),
    isSeed: true,
    author: '5학년 담임',
    tag: '#초5 #AI비교',
    content: '',
    localizedAuthor: {
      ko: '5학년 담임',
      en: 'Grade 5 Teacher',
      ja: '5年生担任',
    },
    localizedTag: {
      ko: '#초5 #AI비교',
      en: '#Grade5 #AIComparison',
      ja: '#5年 #AI比較',
    },
    localizedContent: {
      ko: '5학년 아이가 AI가 만든 일러스트랑 자기 연필 스케치를 비교하며 "그릴 필요가 없는 것 같아요"라며 종이를 덮었어요. 결과물 대신 고친 선 하나를 함께 찾아보는 대화를 꺼내니 다시 연필을 잡았습니다.',
      en: 'A 5th grader compared their pencil sketch to an AI image and closed the sketchbook saying "There is no point drawing." Shifting our talk from the final picture to one line they chose to retry got the pencil moving again.',
      ja: '5年生の子がAIのイラストと自分のスケッチを比べて「描く意味ないよ」と閉じました。完成度ではなく、何度も描き直した1本の線を一緒に見つけたら、また鉛筆を握ってくれました。',
    },
  },
  {
    id: 'seed-2',
    category: 'prompts',
    color: 'mustard',
    cheers: 21,
    cheered: false,
    createdAt: new Date('2026-12-21T14:20:00').getTime(),
    isSeed: true,
    author: '미술 비전공 교사',
    tag: '#지우개칭찬',
    content: '',
    localizedAuthor: {
      ko: '미술 비전공 교사',
      en: 'Non-specialist Teacher',
      ja: '図工が苦手な先生',
    },
    localizedTag: {
      ko: '#지우개칭찬',
      en: '#EraserMarks',
      ja: '#消しゴム跡',
    },
    localizedContent: {
      ko: '"지우개 가루가 이만큼 나온 건, 네 눈이 그만큼 열심히 고민했다는 증거야!" 이 한 마디를 건넸더니 새 종이 달라고 떼쓰던 친구가 슬쩍 웃으며 다시 그리기 시작했어요.',
      en: '"All these eraser crumbs prove your eyes were working really hard!" One sentence like that turned a student asking for a fresh sheet into a quiet smile and a fresh try.',
      ja: '「こんなに消しカスが出たのは、目がすごくがんばって考えた証拠だよ！」と伝えたら、新しい紙を欲しがっていた子がふっと笑って続きを描き始めました。',
    },
  },
  {
    id: 'seed-3',
    category: 'ideas',
    color: 'sage',
    cheers: 11,
    cheered: false,
    createdAt: new Date('2026-12-22T11:40:00').getTime(),
    isSeed: true,
    author: '2학년 교실',
    tag: '#X선집 #저학년',
    content: '',
    localizedAuthor: {
      ko: '2학년 교실',
      en: 'Grade 2 Classroom',
      ja: '2年生の教室',
    },
    localizedTag: {
      ko: '#X선집 #저학년',
      en: '#XrayHouse #Lower',
      ja: '#X線ハウス #低学年',
    },
    localizedContent: {
      ko: '예전엔 집 안이랑 밖을 같이 그린 걸 보고 "벽이 왜 투명해?" 하고 물어볼 뻔했어요. 이제는 "이 집 안에서 누가 뭐 하고 있어?"라고 먼저 물어보니까 아이들의 이야기가 5분 넘게 쏟아집니다.',
      en: 'I used to almost correct 2nd graders for drawing inside and outside a house at once. Now I ask "What is everyone doing inside?" first—and their stories pour out for five minutes straight.',
      ja: '以前は家の中と外を同時に描いた絵を見て「壁が透けてるよ」と言いそうになっていました。今は「中で誰が何をしてるの？」と先に聞くようにしたら、お話が止まりません。',
    },
  },
  {
    id: 'seed-4',
    category: 'prompts',
    color: 'terracotta',
    cheers: 18,
    cheered: false,
    createdAt: new Date('2026-12-24T16:10:00').getTime(),
    isSeed: true,
    author: '도쿄 교사 동료',
    tag: '#JPN26 #연결',
    content: '',
    localizedAuthor: {
      ko: '일본 동료 교사',
      en: 'Peer Teacher in Japan',
      ja: '日本の先生仲間',
    },
    localizedTag: {
      ko: '#JPN26 #연결',
      en: '#JPN26 #Connection',
      ja: '#JPN26 #つながり',
    },
    localizedContent: {
      ko: '#JPN26 교사 모임에서 나눈 문장이에요. "어디까지 그릴지 정하지 말고, 오늘 제일 마음에 드는 선 하나만 같이 골라볼까?" 고학년 색칠 망설임에 정말 잘 통했어요.',
      en: 'Shared at a #JPN26 teacher meetup: "Don\'t decide the whole picture yet—let\'s just pick one line you like today." It worked wonders for upper-grade color hesitation.',
      ja: '#JPN26 の先生の集まりで教わったひとこと。「全部決めなくていいよ、今日いちばん好きな線を1本だけ一緒に選ぼうか？」高学年の色選びの迷いにすごく効きました。',
    },
  },
  {
    id: 'seed-5',
    category: 'ideas',
    color: 'cream',
    cheers: 9,
    cheered: false,
    createdAt: new Date('2026-12-26T08:50:00').getTime(),
    isSeed: true,
    author: '3학년 담임',
    tag: '#색고르기 #워밍업',
    content: '',
    localizedAuthor: {
      ko: '3학년 담임',
      en: 'Grade 3 Teacher',
      ja: '3年生担任',
    },
    localizedTag: {
      ko: '#색고르기 #워밍업',
      en: '#ColorWarmup',
      ja: '#色えらび #導入',
    },
    localizedContent: {
      ko: '수업 시작 2분만 "실수 선 테스트 종이"를 줘서 마음껏 틀린 선을 그어 보게 해요. 본 스케치북에 들어갈 때 훨씬 가볍게 시작하더라구요.',
      en: 'Giving kids a tiny "messy line test scrap" for the first 2 minutes lets them make joyful mistakes first—so starting on the real sketchbook feels way lighter.',
      ja: '授業の最初の2分だけ「ためし線メモ紙」を渡して、思いきり失敗線を引いてもらいます。本番の画用紙に向かう心がずっと軽くなります。',
    },
  },
];
