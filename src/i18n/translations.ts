import type { EmotionKey, GradeGroup, Language, ProcessTraceKey, WallCategory } from '../types';

export interface Translations {
  brand: {
    name: string;
    tagline: string;
    nonClinicalBadge: string;
    guideAria: string;
  };
  tabs: {
    analyze: string;
    timeline: string;
    wall: string;
  };
  emotions: Record<EmotionKey, string>;
  traces: Record<ProcessTraceKey, string>;
  grades: Record<GradeGroup, string>;
  gradeShort: Record<GradeGroup, string>;
  analyze: {
    sampleStripLabel: string;
    sampleLoadedToast: string;
    inputHeading: string;
    takePhoto: string;
    uploadImage: string;
    exifStripped: string;
    clearImage: string;
    imagePlaceholder: string;
    imagePlaceholderHint: string;
    processingImage: string;
    studentCodeLabel: string;
    studentCodePlaceholder: string;
    studentCodeHint: string;
    existingCodesLabel: string;
    gradeLabel: string;
    observationHeading: string;
    emotionsLabel: string;
    tracesLabel: string;
    teacherNoteLabel: string;
    teacherNotePlaceholder: string;
    analyzeButton: string;
    analyzingButton: string;
    copyPromptButton: string;
    promptCopiedToast: string;
    openGeminiLink: string;
    needImageError: string;
    emptyResultTitle: string;
    emptyResultBody: string;
    emptyResultHint: string;
    resultHeading: string;
    samplePreviewNote: string;
    liveResultNote: string;
    empathyTitle: string;
    praiseTitle: string;
    nextStepTitle: string;
    selQuestionTitle: string;
    growthComparisonTitle: string;
    copy: string;
    copied: string;
    theoryToggleClosed: string;
    theoryToggleOpen: string;
    lowenfeldLabel: string;
    studioHabitLabel: string;
    caselLabel: string;
    editNoteLabel: string;
    editNoteHint: string;
    saveToTimeline: string;
    savedToTimeline: string;
    errorNoKey: string;
    errorInvalidKey: string;
    errorRelayDisabled: string;
    errorInvalidInviteCode: string;
    errorQuota: string;
    errorServiceUnavailable: string;
    retryButton: string;
    errorGeneric: string;
  };
  timeline: {
    privacyBanner: string;
    heading: string;
    filterAll: string;
    sessionCount: (count: number) => string;
    generateSummary: string;
    generatingSummary: string;
    summaryTitle: string;
    summaryDemoBadge: string;
    summaryOverview: string;
    summaryEmotionShift: string;
    summaryProcessGrowth: string;
    summaryNextTip: string;
    needTwoEntries: string;
    emotionFlowLabel: string;
    tracesLabel: string;
    teacherNoteLabel: string;
    savedPromptsToggle: string;
    deleteEntry: string;
    deletedToast: string;
    emptyTitle: string;
    emptyBody: string;
    goToAnalyze: string;
    dataControlsTitle: string;
    exportJson: string;
    importJson: string;
    exportCsv: string;
    clearAll: string;
    clearConfirmTitle: string;
    clearConfirmYes: string;
    clearConfirmCancel: string;
    exportSuccess: string;
    importSuccess: (count: number) => string;
    importError: string;
    clearedToast: string;
    demoTag: string;
    searchPlaceholder: string;
    filterLower: string;
    filterUpper: string;
    folderCount: (count: number) => string;
    recordCount: (count: number) => string;
    lastUpdated: string;
    backToFolders: string;
    addArtworkForStudent: string;
    unlockHint: string;
    sortNewest: string;
    sortOldest: string;
    editNote: string;
    saveNote: string;
    cancelEdit: string;
    noteUpdatedToast: string;
    noMatchingFolders: string;
    emotionTrailLabel: string;
  };
  wall: {
    heading: string;
    subtitle: string;
    privacyBanner: string;
    categories: Record<WallCategory, string>;
    composerPlaceholder: string;
    authorPlaceholder: string;
    tagPlaceholder: string;
    colorLabel: string;
    postButton: string;
    postedToast: string;
    emptyContentError: string;
    emptyList: string;
    cheerLabel: string;
    syncNote: string;
    liveWallBadge: string;
    demoWallBadge: string;
    liveWallSyncNote: string;
    wallPostFailedToast: string;
    wallCheerFailedToast: string;
    loadingWall: string;
  };
  guide: {
    title: string;
    subtitle: string;
    close: string;
    section1Title: string;
    section1Body: string;
    section1Step1: string;
    section1Step2: string;
    section2Title: string;
    section2Body: string;
    serverKeyReady: string;
    serverKeyMissing: string;
    byokActive: string;
    byokInputLabel: string;
    byokInputPlaceholder: string;
    byokSave: string;
    byokClear: string;
    byokSavedToast: string;
    byokClearedToast: string;
    byokLinkLabel: string;
    section3Title: string;
    section3Point1: string;
    section3Point2: string;
    section3Point3: string;
    activeSourceLabel: string;
    activeSourceByok: string;
    activeSourceRelay: string;
    activeSourceServer: string;
    activeSourceNone: string;
    inviteTitle: string;
    inviteBody: string;
    inviteInputLabel: string;
    inviteInputPlaceholder: string;
    inviteVerifyButton: string;
    inviteVerifying: string;
    inviteClearButton: string;
    inviteClearedToast: string;
    inviteRelayUrlLabel: string;
    inviteRelayUrlPlaceholder: string;
    inviteRelayMissing: string;
    inviteStatusRemaining: (remaining: number) => string;
    inviteStatusActive: string;
    inviteStatusDisabled: string;
    inviteStatusInvalid: string;
    inviteStatusError: string;
  };
  home: {
    tabLabel: string;
    heroLine1: string;
    heroLine2: string;
    heroLine3: string;
    heroSubtitle: string;
    ctaStart: string;
    ctaSample: string;
    previewPraiseTitle: string;
    previewPraiseBullet1: string;
    previewPraiseBullet2: string;
    previewSelTitle: string;
    previewSelBullet1: string;
    previewSelBullet2: string;
    card1Desc: string;
    card2Desc: string;
    card3Desc: string;
    badgeByokConnected: string;
    badgeInviteConnected: string;
    badgeTrialAvailable: string;
    badgeTimelineCount: (students: number, records: number) => string;
    badgeWallLive: string;
    badgeWallDemo: string;
    step1Title: string;
    step1Desc: string;
    step2Title: string;
    step2Desc: string;
    step3Title: string;
    step3Desc: string;
    trustTheoryTitle: string;
    trustTheoryBody: string;
    trustTheoryLink: string;
    trustSafetyTitle: string;
    trustSafetyBody: string;
    trustSafetyBadge: string;
    footerAiSettings: string;
    footerSkipHome: string;
  };
  common: {
    close: string;
    copiedToast: string;
    storageFullToast: string;
  };
}

export const TRANSLATIONS: Record<Language, Translations> = {
  ko: {
    brand: {
      name: 'Doodle Doodling',
      tagline: '아이들의 연필이 멈추지 않도록.',
      nonClinicalBadge: '교육적 관찰 및 SEL 대화 보조 도구 · 임상 진단이 아닙니다',
      guideAria: 'API 및 개인정보 안내 열기',
    },
    tabs: {
      analyze: '작품 분석',
      timeline: '성장 기록',
      wall: '교사 담벼락',
    },
    emotions: {
      stuck: '막막함',
      overwhelmed: '복잡함',
      frustrated: '짜증남',
      hesitant: '주저함',
      focused: '집중함',
      proud: '뿌듯함',
    },
    traces: {
      eraser_marks: '여러 번 지운 자국',
      color_hesitation: '색 고르다 망설임',
      new_paper: '새 종이 요청',
      stopped_midway: '그리다 멈춤',
    },
    grades: {
      lower: '초등 저학년 (1–3학년)',
      upper: '초등 고학년 (4–6학년)',
    },
    gradeShort: {
      lower: '저학년',
      upper: '고학년',
    },
    analyze: {
      sampleStripLabel: '바로 체험하기',
      sampleLoadedToast: '샘플 작품과 3-렌즈 피드백을 불러왔어요.',
      inputHeading: '10초 수업 관찰',
      takePhoto: '사진 찍기',
      uploadImage: '이미지 업로드',
      exifStripped: 'EXIF 메타데이터 제거됨 · 브라우저 로컬 전용',
      clearImage: '사진 지우기',
      imagePlaceholder: '학생의 그림이나 스케치를 찍거나 올려주세요',
      imagePlaceholderHint: '얼굴과 실명이 보이지 않도록 작품 부분만 담아주세요.',
      processingImage: '사진을 안전하게 정리하는 중...',
      studentCodeLabel: '익명 학생 코드',
      studentCodePlaceholder: '예: G2-04',
      studentCodeHint: '실명 입력 금지',
      existingCodesLabel: '기존 코드',
      gradeLabel: '학년군',
      observationHeading: '10초 관찰 체크',
      emotionsLabel: '보이는 감정',
      tracesLabel: '과정 흔적',
      teacherNoteLabel: '교사 한 줄 메모 (선택)',
      teacherNotePlaceholder: '예: "난 못 그려요"라며 연필을 내려놓음',
      analyzeButton: '작품 분석하기',
      analyzingButton: '따뜻한 피드백을 만드는 중...',
      copyPromptButton: 'API 키가 없나요? Gemini Skill용 프롬프트 복사',
      promptCopiedToast: '프롬프트가 복사됐어요! Gemini에 붙여넣고 그림을 올려보세요.',
      openGeminiLink: 'Gemini 열기',
      needImageError: '먼저 작품 사진을 촬영하거나 업로드해 주세요.',
      emptyResultTitle: '학생 옆에 앉아 건넬 첫 마디를 준비해 드려요',
      emptyResultBody: '위쪽 샘플 3개 중 하나를 눌러 바로 체험하거나, 학생 그림 사진을 올려 1분 안에 과정 중심 피드백을 받아보세요.',
      emptyResultHint: '지우개 자국과 멈춘 선도 소중한 사고의 흔적이에요.',
      resultHeading: '교사 피드백 가이드',
      samplePreviewNote: '샘플 미리보기 · API 키 없이 체험 중',
      liveResultNote: 'Gemini 실시간 분석 결과',
      empathyTitle: '공감 멘트',
      praiseTitle: '과정 칭찬',
      nextStepTitle: '부담 없는 다음 단계',
      selQuestionTitle: '마음을 여는 열린 SEL 질문',
      growthComparisonTitle: '이전 기록과의 성장 비교',
      copy: '복사',
      copied: '복사됨',
      theoryToggleClosed: '이론 근거 보기 (로웬펠드 · 스튜디오 사고 습관 · CASEL)',
      theoryToggleOpen: '이론 근거 접기',
      lowenfeldLabel: '로웬펠드 발달 렌즈',
      studioHabitLabel: '스튜디오 사고 습관 (Harvard Project Zero)',
      caselLabel: 'CASEL SEL 연계 (비임상 관찰)',
      editNoteLabel: '교사 편집 및 메모',
      editNoteHint: '학생에게 맞게 표현을 다듬어 저장할 수 있어요.',
      saveToTimeline: '개인 성장 타임라인에 저장',
      savedToTimeline: '성장 기록에 저장됐어요.',
      errorNoKey: '연결된 API 키가 없어요. 개인 키를 입력하거나 프롬프트 복사 모드를 사용해 주세요.',
      errorInvalidKey: 'API 키가 올바르지 않거나 권한이 없어요. 안내 창에서 키를 다시 확인해 주세요.',
      errorRelayDisabled: "현재 관리자 체험 모드가 꺼져 있습니다. 개인 API 키를 입력하거나 '프롬프트 복사' 모드를 이용해 주세요.",
      errorInvalidInviteCode: '초대 코드가 일치하지 않습니다. 설정에서 다시 확인해 주세요.',
      errorQuota: '오늘의 무료 체험 한도가 모두 소진되었습니다. 개인 API 키 또는 프롬프트 복사 모드를 이용해 주세요.',
      errorServiceUnavailable: 'AI 서버 요청이 많아 일시적으로 지연되고 있어요. 잠시 후 다시 시도하거나, 아래 프롬프트 복사를 이용해 주세요.',
      retryButton: '다시 시도하기',
      errorGeneric: '분석 중 문제가 생겼어요. 다시 시도하거나 프롬프트 복사를 이용해 주세요.',
    },
    timeline: {
      privacyBanner: '이 기록은 브라우저 내부에만 저장됩니다. 중앙 서버로 전송되지 않아요.',
      heading: '개인 성장 타임라인',
      filterAll: '전체',
      sessionCount: (count) => `기록 ${count}건`,
      generateSummary: '누적 성장 요약 생성',
      generatingSummary: '성장 이야기를 정리하는 중...',
      summaryTitle: '누적 성장 요약',
      summaryDemoBadge: 'G2-Demo 체험 요약',
      summaryOverview: '전체 흐름',
      summaryEmotionShift: '감정 변화 관찰',
      summaryProcessGrowth: '과정·태도 성장',
      summaryNextTip: '다음 수업 팁',
      needTwoEntries: '같은 학생 코드의 기록이 2건 이상일 때 요약을 만들 수 있어요.',
      emotionFlowLabel: '감정 흐름',
      tracesLabel: '과정 흔적',
      teacherNoteLabel: '교사 메모',
      savedPromptsToggle: '저장된 피드백 멘트 보기',
      deleteEntry: '삭제',
      deletedToast: '기록을 삭제했어요.',
      emptyTitle: '아직 저장된 성장 기록이 없어요',
      emptyBody: '작품 분석 탭에서 피드백을 생성한 뒤 타임라인에 저장하면, 아이의 작은 변화를 한눈에 이어 볼 수 있어요.',
      goToAnalyze: '작품 분석으로 가기',
      dataControlsTitle: '데이터 주권 및 백업',
      exportJson: 'JSON 백업 내보내기',
      importJson: 'JSON 가져오기',
      exportCsv: '교사용 CSV 내보내기',
      clearAll: '로컬 데이터 초기화',
      clearConfirmTitle: '저장된 모든 기록과 담벼락 글을 초기화할까요? (데모 데이터는 유지됩니다)',
      clearConfirmYes: '초기화',
      clearConfirmCancel: '취소',
      exportSuccess: '파일로 안전하게 저장했어요.',
      importSuccess: (count) => `기록 ${count}건을 불러왔어요.`,
      importError: '올바른 Doodle Doodling JSON 백업 파일이 아니에요.',
      clearedToast: '개인 기록을 초기화하고 기본 데모 상태로 돌렸어요.',
      demoTag: '데모',
      searchPlaceholder: '학생 코드 검색 (예: G2-Demo)',
      filterLower: '저학년',
      filterUpper: '고학년',
      folderCount: (count) => `학생 폴더 ${count}개`,
      recordCount: (count) => `기록 ${count}건`,
      lastUpdated: '최근 기록',
      backToFolders: '전체 학생 폴더',
      addArtworkForStudent: '이 학생 작품 추가',
      unlockHint: '작품 기록을 1건 더 추가하면 누적 성장 비교와 요약이 열려요.',
      sortNewest: '최신순',
      sortOldest: '오래된순',
      editNote: '메모 수정',
      saveNote: '저장',
      cancelEdit: '취소',
      noteUpdatedToast: '교사 메모를 수정했어요.',
      noMatchingFolders: '조건에 맞는 학생 폴더가 없어요.',
      emotionTrailLabel: '감정 변화 흐름',
    },
    wall: {
      heading: '교사 담벼락',
      subtitle: '비전공 선생님들이 수업 속 막막한 순간과 통했던 한 마디를 나누는 공간이에요.',
      privacyBanner: '텍스트 전용 공간입니다. 학생 실명이나 식별 가능한 정보는 절대 적지 마세요.',
      categories: {
        all: '전체',
        stuck: '막막한 순간',
        prompts: '효과 있었던 멘트',
        ideas: '수업 아이디어',
      },
      composerPlaceholder: '오늘 미술 시간에 연필을 다시 움직이게 했던 한 마디나 고민을 짧게 나눠주세요...',
      authorPlaceholder: '별명 (선택)',
      tagPlaceholder: '태그 (예: #초5 #지우개)',
      colorLabel: '메모 색',
      postButton: '포스트잇 붙이기',
      postedToast: '담벼락에 따뜻한 메모를 붙였어요.',
      emptyContentError: '나누고 싶은 내용을 한 줄 이상 적어주세요.',
      emptyList: '이 카테고리에 아직 메모가 없어요. 첫 이야기를 남겨보세요.',
      cheerLabel: '응원',
      syncNote: '현재는 브라우저 로컬에 저장됩니다. 중계 서버(Google Sheets)가 연결되면 실시간 공유 담벼락으로 전환돼요.',
      liveWallBadge: '실시간 담벼락',
      demoWallBadge: '데모 미리보기',
      liveWallSyncNote: 'Google Sheets 실시간 담벼락과 동기화 중입니다. (텍스트 전용)',
      wallPostFailedToast: '담벼락 등록에 실패했어요. 잠시 후 다시 시도해 주세요.',
      wallCheerFailedToast: '응원 반영에 실패했어요. 잠시 후 다시 시도해 주세요.',
      loadingWall: '실시간 글을 불러오는 중...',
    },
    guide: {
      title: 'API 및 개인정보 안내',
      subtitle: '키 없이도, 본인 무료 키로도 안전하게 쓸 수 있어요.',
      close: '닫기',
      section1Title: '1. API 키 없이 바로 체험하기',
      section1Body: '별도 설정 없이도 앱 안의 모든 핵심 경험을 활용할 수 있어요.',
      section1Step1: '작품 분석 탭의 3가지 샘플 아동화를 눌러 3-렌즈 피드백을 바로 확인해 보세요.',
      section1Step2: '학교 Google Workspace 계정이 있다면 [Gemini Skill용 프롬프트 복사] 버튼을 눌러 gemini.google.com 내의 Skill에서 무료로 안전하게 분석할 수 있어요.',
      section2Title: '2. 개인 Gemini API 키(BYOK) 연결',
      section2Body: 'Google AI Studio에서 발급한 무료 API 키로도 하루 한 반 수업 분량(약 20~30장, Google 정책에 따라 변동)을 여유롭게 쓸 수 있어요. 입력한 키는 이 브라우저에만 저장됩니다.',
      serverKeyReady: '서버 기본 API 키가 준비되어 있어 키를 따로 넣지 않아도 바로 분석할 수 있어요.',
      serverKeyMissing: '현재 서버 기본 키가 비어 있어요. 개인 키를 입력하거나 프롬프트 복사 모드를 사용해 주세요.',
      byokActive: '현재 개인 API 키(BYOK)를 우선 사용하고 있어요.',
      byokInputLabel: '개인 Gemini API 키',
      byokInputPlaceholder: 'AIza... 로 시작하는 키 입력',
      byokSave: '키 저장',
      byokClear: '삭제',
      byokSavedToast: '개인 API 키를 브라우저에 저장했어요.',
      byokClearedToast: '개인 API 키를 삭제했어요.',
      byokLinkLabel: 'Google AI Studio에서 키 발급하기',
      section3Title: '3. 꼭 지켜주세요: 개인정보와 비임상 원칙',
      section3Point1: 'Google 무료 API 티어 입력 데이터는 모델 품질 개선에 활용될 수 있어요. 유료 API나 Google Workspace for Education은 데이터를 학습에 사용하지 않아요.',
      section3Point2: '업로드 사진에 학생 얼굴, 이름표, 교실 명찰 등 개인 식별 정보가 절대 포함되지 않도록 작품만 촬영해 주세요. (이 앱은 업로드 즉시 EXIF 메타데이터를 자동 제거해요.)',
      section3Point3: '모든 분석 결과는 교육적 관찰과 대화 보조를 위한 참고이며, 임상적·심리적 진단이 아닙니다.',
      activeSourceLabel: '현재 분석 경로',
      activeSourceByok: '개인 키(BYOK)',
      activeSourceRelay: '초대 코드 체험 모드',
      activeSourceServer: '서버 기본 키',
      activeSourceNone: '미설정 (샘플·프롬프트 복사 가능)',
      inviteTitle: '1. 초대 코드로 체험 (관리자 제공)',
      inviteBody: '관리자가 제공한 초대 코드가 있으면 별도 API 키 없이 바로 분석 기능을 체험할 수 있어요.',
      inviteInputLabel: '초대 코드',
      inviteInputPlaceholder: '관리자에게 받은 초대 코드 입력',
      inviteVerifyButton: '연결 확인',
      inviteVerifying: '확인 중...',
      inviteClearButton: '코드 지우기',
      inviteClearedToast: '초대 코드를 지웠어요.',
      inviteRelayUrlLabel: '중계 서버 URL (선택)',
      inviteRelayUrlPlaceholder: '기본값이 설정되어 있으면 비워두세요 (https://script.google.com/...)',
      inviteRelayMissing: '중계 서버 URL이 비어 있어요. 기본 샘플 체험, 개인 API 키, 프롬프트 복사는 바로 쓸 수 있어요.',
      inviteStatusRemaining: (remaining) => `연결됨 · 남은 체험 ${remaining}회`,
      inviteStatusActive: '연결됨 · 관리자 체험 모드 활성',
      inviteStatusDisabled: '꺼짐 · 현재 관리자 체험 모드가 꺼져 있습니다.',
      inviteStatusInvalid: '불일치 · 초대 코드를 다시 확인해 주세요.',
      inviteStatusError: '중계 서버에 연결하지 못했어요. URL과 네트워크를 확인해 주세요.',
    },
    home: {
      tabLabel: '홈',
      heroLine1: '그리다 멈춘',
      heroLine2: '아이의 연필이,',
      heroLine3: '다시 움직이도록.',
      heroSubtitle: '미술 비전공 초등 교사를 위한\n과정 중심 관찰 · 발문 보조 도구',
      ctaStart: '작품 분석 시작하기',
      ctaSample: '샘플로 체험하기',
      previewPraiseTitle: '과정 칭찬',
      previewPraiseBullet1: '지우고 다시 시도한 흔적 인정',
      previewPraiseBullet2: '형태보다 이야기 중심',
      previewSelTitle: 'SEL 질문',
      previewSelBullet1: '그릴 때 어떤 기분이었는지',
      previewSelBullet2: '다음엔 무엇을 더하고 싶니',
      card1Desc: '사진과 메모로 발문 4종 생성',
      card2Desc: '익명 폴더에 작품과 감정 누적',
      card3Desc: '교사와 현장 순간 나누기',
      badgeByokConnected: '개인 키 연결됨',
      badgeInviteConnected: '초대 코드 연결됨',
      badgeTrialAvailable: '체험 가능',
      badgeTimelineCount: (students, records) => `학생 ${students}명 · 기록 ${records}건`,
      badgeWallLive: '실시간 연동',
      badgeWallDemo: '데모 미리보기',
      step1Title: '찍고',
      step1Desc: '메타데이터 자동 제거',
      step2Title: '살피고',
      step2Desc: '감정·과정 흔적 체크',
      step3Title: '건네다',
      step3Desc: '공감 발문 복사·저장',
      trustTheoryTitle: '이론적 근거',
      trustTheoryBody: '로웬펠드 · 스튜디오 사고습관 · CASEL SEL',
      trustTheoryLink: '이론 아카이브 열람',
      trustSafetyTitle: '안심 설계 · 비진단 원칙',
      trustSafetyBody: '브라우저 로컬 저장 · EXIF 자동 제거',
      trustSafetyBadge: '교육적 관찰·대화 보조 도구입니다.',
      footerAiSettings: 'AI 연결 설정',
      footerSkipHome: '다음부터 바로 작품 분석 열기',
    },
    common: {
      close: '닫기',
      copiedToast: '클립보드에 복사했어요.',
      storageFullToast: '브라우저 저장 공간이 부족해요. 성장 기록 탭에서 JSON 백업 후 오래된 항목을 정리해 주세요.',
    },
  },
  en: {
    brand: {
      name: 'Doodle Doodling',
      tagline: "Let's keep their pencils moving.",
      nonClinicalBadge: 'Educational observation & SEL dialogue aid · Not a clinical diagnosis',
      guideAria: 'Open API and Privacy Guide',
    },
    tabs: {
      analyze: 'Analyze',
      timeline: 'Growth Timeline',
      wall: 'Teacher Wall',
    },
    emotions: {
      stuck: 'Stuck',
      overwhelmed: 'Overwhelmed',
      frustrated: 'Frustrated',
      hesitant: 'Hesitant',
      focused: 'Focused',
      proud: 'Proud',
    },
    traces: {
      eraser_marks: 'Multiple eraser marks',
      color_hesitation: 'Hesitated on colors',
      new_paper: 'Asked for new paper',
      stopped_midway: 'Stopped mid-drawing',
    },
    grades: {
      lower: 'Lower Elementary (Grades 1–3)',
      upper: 'Upper Elementary (Grades 4–6)',
    },
    gradeShort: {
      lower: 'Grades 1–3',
      upper: 'Grades 4–6',
    },
    analyze: {
      sampleStripLabel: 'Try a sample instantly',
      sampleLoadedToast: 'Loaded sample artwork and 3-lens feedback.',
      inputHeading: 'Quick Classroom Check',
      takePhoto: 'Take Photo',
      uploadImage: 'Upload Image',
      exifStripped: 'EXIF metadata stripped · Local browser only',
      clearImage: 'Remove photo',
      imagePlaceholder: 'Snap or upload a student drawing or sketch',
      imagePlaceholderHint: 'Frame only the artwork—no faces or real names.',
      processingImage: 'Cleaning metadata and resizing...',
      studentCodeLabel: 'Anonymous Student Code',
      studentCodePlaceholder: 'e.g., G2-04',
      studentCodeHint: 'No real names',
      existingCodesLabel: 'Recent',
      gradeLabel: 'Grade Group',
      observationHeading: '10-Second Observation Check',
      emotionsLabel: 'Observed Emotions',
      tracesLabel: 'Process Traces',
      teacherNoteLabel: '1-Line Teacher Note (Optional)',
      teacherNotePlaceholder: 'e.g., Said "I can\'t draw" and put pencil down',
      analyzeButton: 'Analyze Artwork',
      analyzingButton: 'Preparing warm feedback...',
      copyPromptButton: 'No API Key? Copy Prompt for Gemini Skill',
      promptCopiedToast: 'Prompt copied! Paste it into Gemini with the artwork.',
      openGeminiLink: 'Open Gemini',
      needImageError: 'Please take a photo or upload an artwork first.',
      emptyResultTitle: 'Ready for your next encouraging desk-side chat',
      emptyResultBody: 'Tap one of the 3 samples to try instantly, or upload a student sketch for grounded, process-oriented feedback in seconds.',
      emptyResultHint: 'Eraser marks and pauses are real signs of artistic thinking.',
      resultHeading: 'Teacher Feedback Guide',
      samplePreviewNote: 'Sample preview · No API key needed',
      liveResultNote: 'Live Gemini analysis',
      empathyTitle: 'Empathy Prompt',
      praiseTitle: 'Process Praise',
      nextStepTitle: 'Gentle Next Step',
      selQuestionTitle: 'Open SEL Question',
      growthComparisonTitle: 'Growth Since Earlier Sessions',
      copy: 'Copy',
      copied: 'Copied',
      theoryToggleClosed: 'View Theoretical Basis (Lowenfeld · Studio Habits · CASEL)',
      theoryToggleOpen: 'Hide Theoretical Basis',
      lowenfeldLabel: 'Lowenfeld Developmental Lens',
      studioHabitLabel: 'Studio Habits of Mind (Harvard Project Zero)',
      caselLabel: 'CASEL SEL Alignment (Non-Clinical)',
      editNoteLabel: 'Edit Feedback Note',
      editNoteHint: 'Personalize the wording before saving locally.',
      saveToTimeline: 'Save to Private Growth Timeline',
      savedToTimeline: 'Saved to your private Growth Timeline.',
      errorNoKey: 'No API key is configured. Add your personal key or copy the prompt for Gemini.',
      errorInvalidKey: 'The API key was rejected or lacks permission. Please check it in the Guide.',
      errorRelayDisabled: "Admin trial mode is currently turned off. Please enter your personal API key or use 'Copy Prompt' mode.",
      errorInvalidInviteCode: 'The invite code does not match. Please check it again in Settings.',
      errorQuota: "Today's free trial quota has been used up. Please use your personal API key or Copy Prompt mode.",
      errorServiceUnavailable: 'The AI server is temporarily busy due to high demand. Please try again in a moment, or use Copy Prompt below.',
      retryButton: 'Try Again',
      errorGeneric: 'Analysis hit a snag. Please retry or copy the prompt for Gemini.',
    },
    timeline: {
      privacyBanner: 'Stored strictly in your browser. Zero central server.',
      heading: 'Private Growth Timeline',
      filterAll: 'All',
      sessionCount: (count) => `${count} ${count === 1 ? 'entry' : 'entries'}`,
      generateSummary: 'Generate Cumulative Growth Summary',
      generatingSummary: 'Summarizing growth over time...',
      summaryTitle: 'Cumulative Growth Summary',
      summaryDemoBadge: 'G2-Demo Summary',
      summaryOverview: 'Overall Journey',
      summaryEmotionShift: 'Observed Emotional Shift',
      summaryProcessGrowth: 'Process & Persistence Growth',
      summaryNextTip: 'Next Class Idea',
      needTwoEntries: 'Select a student code with 2 or more entries to generate a summary.',
      emotionFlowLabel: 'Emotions',
      tracesLabel: 'Process Traces',
      teacherNoteLabel: 'Teacher Note',
      savedPromptsToggle: 'View saved teacher prompts',
      deleteEntry: 'Delete',
      deletedToast: 'Entry removed from local timeline.',
      emptyTitle: 'No saved entries yet',
      emptyBody: 'Save feedback from the Analyze tab to build a private, chronological growth story for each student code.',
      goToAnalyze: 'Go to Analyze',
      dataControlsTitle: 'Data Sovereignty & Backup',
      exportJson: 'Export JSON Backup',
      importJson: 'Import JSON',
      exportCsv: 'Export CSV for Records',
      clearAll: 'Clear Local Data',
      clearConfirmTitle: 'Clear all saved timeline entries and custom wall notes? (Demo entries will reset.)',
      clearConfirmYes: 'Clear Data',
      clearConfirmCancel: 'Cancel',
      exportSuccess: 'Backup file downloaded.',
      importSuccess: (count) => `Imported ${count} entries.`,
      importError: 'That file does not match the Doodle Doodling JSON format.',
      clearedToast: 'Local data cleared and demo restored.',
      demoTag: 'Demo',
      searchPlaceholder: 'Search student code (e.g., G2-Demo)',
      filterLower: 'Lower',
      filterUpper: 'Upper',
      folderCount: (count) => `${count} ${count === 1 ? 'folder' : 'folders'}`,
      recordCount: (count) => `${count} ${count === 1 ? 'record' : 'records'}`,
      lastUpdated: 'Last updated',
      backToFolders: 'All Students',
      addArtworkForStudent: 'Add Artwork for This Student',
      unlockHint: 'Add 1 more artwork to unlock cumulative growth comparison.',
      sortNewest: 'Newest',
      sortOldest: 'Oldest',
      editNote: 'Edit note',
      saveNote: 'Save',
      cancelEdit: 'Cancel',
      noteUpdatedToast: 'Teacher note updated.',
      noMatchingFolders: 'No student folders match your filter.',
      emotionTrailLabel: 'Emotion progression',
    },
    wall: {
      heading: 'Teacher Wall',
      subtitle: 'Save Human Connection — share stuck moments and prompts that got pencils moving again.',
      privacyBanner: 'Text-only space. Please never write student real names or identifiable info.',
      categories: {
        all: 'All',
        stuck: 'Stuck Moments',
        prompts: 'Prompts That Worked',
        ideas: 'Class Ideas',
      },
      composerPlaceholder: 'Share a short classroom art moment, question, or phrase that worked...',
      authorPlaceholder: 'Nickname (optional)',
      tagPlaceholder: 'Tag (e.g., #Grade5)',
      colorLabel: 'Note color',
      postButton: 'Post Sticky Note',
      postedToast: 'Sticky note pinned to the wall.',
      emptyContentError: 'Write at least one line before posting.',
      emptyList: 'No notes in this category yet. Pin the first one!',
      cheerLabel: 'Cheer',
      syncNote: 'Saved locally in your browser for now. Connect a Google Sheets relay URL to enable live sharing.',
      liveWallBadge: 'Live Wall',
      demoWallBadge: 'Demo Preview',
      liveWallSyncNote: 'Synced live with Google Sheets (text only).',
      wallPostFailedToast: 'Could not post right now. Please try again shortly.',
      wallCheerFailedToast: 'Could not update cheer right now. Please try again.',
      loadingWall: 'Loading live notes...',
    },
    guide: {
      title: 'API & Privacy Guide',
      subtitle: 'Works without a key, or connect your own free Gemini API key.',
      close: 'Close',
      section1Title: '1. Try Without a Key',
      section1Body: 'You can explore every classroom workflow with zero API setup.',
      section1Step1: 'Click any of the 3 instant samples on the Analyze tab to explore grounded 3-lens feedback.',
      section1Step2: 'Using a school Google Workspace account? Tap "Copy Prompt for Gemini Skill" and paste directly into a Skill in gemini.google.com under your school privacy terms.',
      section2Title: '2. Use Your Own Free Gemini API Key (BYOK)',
      section2Body: 'Google AI Studio offers a free tier that comfortably covers daily single-class use (~20–30 students/day depending on current Google limits). Your key is stored only in your browser.',
      serverKeyReady: 'A server API key is already available, so live analysis works right out of the box.',
      serverKeyMissing: 'No server key is active right now. Add your own key below or use Copy Prompt mode.',
      byokActive: 'Using your personal API key (BYOK) for live analysis.',
      byokInputLabel: 'Personal Gemini API Key',
      byokInputPlaceholder: 'Paste key starting with AIza...',
      byokSave: 'Save Key',
      byokClear: 'Clear',
      byokSavedToast: 'Personal API key saved in this browser.',
      byokClearedToast: 'Personal API key removed.',
      byokLinkLabel: 'Get a free key at Google AI Studio',
      section3Title: '3. Important Privacy Notice',
      section3Point1: "Google's Free API Tier may use inputs to improve models. Paid API tiers and Google Workspace for Education do not train on your data.",
      section3Point2: 'Never include student faces, name tags, or identifiable details in uploaded photos. This app automatically strips EXIF metadata inside your browser.',
      section3Point3: 'Feedback is strictly an educational observation and SEL conversation aid—never a clinical diagnosis.',
      activeSourceLabel: 'Active analysis source',
      activeSourceByok: 'Personal key (BYOK)',
      activeSourceRelay: 'Invite-code trial relay',
      activeSourceServer: 'Server default key',
      activeSourceNone: 'None (Samples & Prompt Copy ready)',
      inviteTitle: '1. Try with an Invite Code (Admin-Provided)',
      inviteBody: 'If you have an invite code from the administrator, you can run live analysis without your own API key.',
      inviteInputLabel: 'Invite Code',
      inviteInputPlaceholder: 'Enter admin invite code',
      inviteVerifyButton: 'Verify Connection',
      inviteVerifying: 'Checking...',
      inviteClearButton: 'Clear Code',
      inviteClearedToast: 'Invite code removed.',
      inviteRelayUrlLabel: 'Relay URL (Optional)',
      inviteRelayUrlPlaceholder: 'Leave blank to use default (https://script.google.com/...)',
      inviteRelayMissing: 'No relay URL is configured. Samples, BYOK personal keys, and Prompt Copy work out of the box.',
      inviteStatusRemaining: (remaining) => `Connected · ${remaining} trial(s) left`,
      inviteStatusActive: 'Connected · Trial mode active',
      inviteStatusDisabled: 'Off · Admin trial mode is currently disabled.',
      inviteStatusInvalid: 'Mismatch · Please check your invite code.',
      inviteStatusError: 'Could not reach relay server. Check URL and network.',
    },
    home: {
      tabLabel: 'Home',
      heroLine1: 'Let’s keep',
      heroLine2: 'their pencils',
      heroLine3: 'moving.',
      heroSubtitle: 'Process-centered observation & dialogue aid\nfor generalist elementary teachers',
      ctaStart: 'Start Analyzing',
      ctaSample: 'Try with Sample',
      previewPraiseTitle: 'Process Praise',
      previewPraiseBullet1: 'Recognizes erasing & retrying',
      previewPraiseBullet2: 'Story over perfection',
      previewSelTitle: 'SEL Question',
      previewSelBullet1: 'How did it feel to draw this?',
      previewSelBullet2: 'What would you add next?',
      card1Desc: 'Generate 4 prompts from photo & note',
      card2Desc: 'Track artworks & emotions anonymously',
      card3Desc: 'Share real classroom moments',
      badgeByokConnected: 'Personal key ready',
      badgeInviteConnected: 'Invite code ready',
      badgeTrialAvailable: 'Ready to try',
      badgeTimelineCount: (students, records) => `${students} students · ${records} records`,
      badgeWallLive: 'Live sync',
      badgeWallDemo: 'Demo preview',
      step1Title: 'Capture',
      step1Desc: 'Auto-strip EXIF metadata',
      step2Title: 'Observe',
      step2Desc: 'Check emotion & process traces',
      step3Title: 'Respond',
      step3Desc: 'Copy & save warm prompts',
      trustTheoryTitle: 'Pedagogical Grounding',
      trustTheoryBody: 'Lowenfeld · Studio Habits of Mind · CASEL SEL',
      trustTheoryLink: 'Open Theory Archive',
      trustSafetyTitle: 'Safe & Non-Clinical Design',
      trustSafetyBody: 'Browser-local storage · Auto EXIF removal',
      trustSafetyBadge: 'Educational observation & dialogue aid.',
      footerAiSettings: 'AI Connection Settings',
      footerSkipHome: 'Skip straight to Analyze next time',
    },
    common: {
      close: 'Close',
      copiedToast: 'Copied to clipboard.',
      storageFullToast: 'Browser storage is full. Export a JSON backup in Growth Timeline and remove older items.',
    },
  },
  ja: {
    brand: {
      name: 'Doodle Doodling',
      tagline: '子どもたちの鉛筆を止めないように。',
      nonClinicalBadge: '教育的観察とSEL対話の補助ツール · 臨床診断ではありません',
      guideAria: 'APIとプライバシー案内を開く',
    },
    tabs: {
      analyze: '作品分析',
      timeline: '成長記録',
      wall: '先生の壁',
    },
    emotions: {
      stuck: '行き詰まり',
      overwhelmed: '複雑',
      frustrated: 'もどかしい',
      hesitant: 'ためらい',
      focused: '集中',
      proud: '誇らしい',
    },
    traces: {
      eraser_marks: '何度も消した跡',
      color_hesitation: '色選びで迷った',
      new_paper: '新しい紙を求めた',
      stopped_midway: '途中で止まった',
    },
    grades: {
      lower: '小学校低学年 (1〜3年)',
      upper: '小学校高学年 (4〜6年)',
    },
    gradeShort: {
      lower: '低学年',
      upper: '高学年',
    },
    analyze: {
      sampleStripLabel: 'すぐ試す',
      sampleLoadedToast: 'サンプル作品と3つの視点フィードバックを表示しました。',
      inputHeading: '10秒 授業観察',
      takePhoto: '写真を撮る',
      uploadImage: '画像をアップロード',
      exifStripped: 'EXIF情報削除済み · ブラウザ内ローカル処理',
      clearImage: '写真を消す',
      imagePlaceholder: '子どもの絵やスケッチを撮影・選択してください',
      imagePlaceholderHint: '顔や名前が写らないよう作品だけを入れてください。',
      processingImage: '画像を安全に整理中...',
      studentCodeLabel: '匿名児童コード',
      studentCodePlaceholder: '例: G2-04',
      studentCodeHint: '実名禁止',
      existingCodesLabel: '過去のコード',
      gradeLabel: '学年グループ',
      observationHeading: '10秒 観察チェック',
      emotionsLabel: '見える感情',
      tracesLabel: 'プロセスの痕跡',
      teacherNoteLabel: '先生のひとことメモ (任意)',
      teacherNotePlaceholder: '例: 「描けない」と言って鉛筆を置いた',
      analyzeButton: '作品を分析する',
      analyzingButton: '温かい声かけを準備中...',
      copyPromptButton: 'APIキーがない場合は Gemini Skill 用プロンプトをコピー',
      promptCopiedToast: 'プロンプトをコピーしました！Geminiに貼り付けて絵を送ってください。',
      openGeminiLink: 'Geminiを開く',
      needImageError: '先に作品写真を撮影するかアップロードしてください。',
      emptyResultTitle: '机の隣でかける最初のひとことを準備します',
      emptyResultBody: '上の3つのサンプルを押してすぐ試すか、子どもの絵を上げてプロセス中心のフィードバックを受け取れます。',
      emptyResultHint: '消しゴムの跡や迷った線も、大切な思考の足あとです。',
      resultHeading: 'フィードバックガイド',
      samplePreviewNote: 'サンプル体験 · APIキー不要',
      liveResultNote: 'Gemini リアルタイム分析結果',
      empathyTitle: '共感の声かけ',
      praiseTitle: 'プロセスへの称賛',
      nextStepTitle: '負担の少ない次の一歩',
      selQuestionTitle: '心を開くSEL質問',
      growthComparisonTitle: '前回からの成長',
      copy: 'コピー',
      copied: 'コピー済',
      theoryToggleClosed: '理論的背景を見る (ローウェンフェルド · Studio Habits · CASEL)',
      theoryToggleOpen: '理論的背景を閉じる',
      lowenfeldLabel: 'ローウェンフェルド発達の視点',
      studioHabitLabel: 'スタジオの思考習慣 (Harvard Project Zero)',
      caselLabel: 'CASEL SEL連携 (非臨床観察)',
      editNoteLabel: 'メモの編集',
      editNoteHint: '目の前の子に合わせて言葉を調整して保存できます。',
      saveToTimeline: '成長記録に保存',
      savedToTimeline: '個人の成長記録に保存しました。',
      errorNoKey: 'APIキーが設定されていません。個人キーを入力するかプロンプトコピーをご利用ください。',
      errorInvalidKey: 'APIキーが無効または権限がありません。案内画面でご確認ください。',
      errorRelayDisabled: '現在、管理者体験モードはオフになっています。個人APIキーを入力するか「プロンプトコピー」をご利用ください。',
      errorInvalidInviteCode: '招待コードが一致しません。設定からもう一度ご確認ください。',
      errorQuota: '本日の無料体験枠を使い切りました。個人APIキーまたはプロンプトコピーをご利用ください。',
      errorServiceUnavailable: 'AIサーバーへのリクエストが集中し、一時的に遅延しています。しばらくして再試行するか、下のプロンプトコピーをご利用ください。',
      retryButton: 'もう一度試す',
      errorGeneric: '分析中にエラーが起きました。再試行するかプロンプトコピーをご利用ください。',
    },
    timeline: {
      privacyBanner: 'この記録はお使いのブラウザ内にのみ保存されます。中央サーバーには送信されません。',
      heading: '個人の成長記録',
      filterAll: 'すべて',
      sessionCount: (count) => `記録 ${count}件`,
      generateSummary: '累積成長まとめを生成',
      generatingSummary: '成長の歩みを整理中...',
      summaryTitle: '累積成長まとめ',
      summaryDemoBadge: 'G2-Demo 体験まとめ',
      summaryOverview: '全体の歩み',
      summaryEmotionShift: '感情の変化',
      summaryProcessGrowth: 'プロセスと粘り強さの成長',
      summaryNextTip: '次の授業アイデア',
      needTwoEntries: '同じ匿名コードの記録が2件以上あるとまとめを生成できます。',
      emotionFlowLabel: '感情の流れ',
      tracesLabel: '痕跡',
      teacherNoteLabel: '先生のメモ',
      savedPromptsToggle: '保存した声かけを見る',
      deleteEntry: '削除',
      deletedToast: '記録を削除しました。',
      emptyTitle: 'まだ保存された記録がありません',
      emptyBody: '作品分析タブでフィードバックを保存すると、小さな変化の軌跡を振り返ることができます。',
      goToAnalyze: '作品分析へ',
      dataControlsTitle: 'データ管理とバックアップ',
      exportJson: 'JSONバックアップ出力',
      importJson: 'JSON読み込み',
      exportCsv: '先生用CSV出力',
      clearAll: 'ローカルデータ初期化',
      clearConfirmTitle: '保存した記録と追加メモを初期化しますか？(デモ記録は戻ります)',
      clearConfirmYes: '初期化する',
      clearConfirmCancel: 'キャンセル',
      exportSuccess: 'バックアップファイルを保存しました。',
      importSuccess: (count) => `${count}件の記録を読み込みました。`,
      importError: 'Doodle DoodlingのJSON形式と一致しません。',
      clearedToast: 'データを初期化し、デモ状態に戻しました。',
      demoTag: 'デモ',
      searchPlaceholder: '児童コード検索 (例: G2-Demo)',
      filterLower: '低学年',
      filterUpper: '高学年',
      folderCount: (count) => `児童フォルダ ${count}件`,
      recordCount: (count) => `記録 ${count}件`,
      lastUpdated: '最終更新',
      backToFolders: '全児童フォルダ',
      addArtworkForStudent: 'この子の作品を追加',
      unlockHint: '作品をもう1件追加すると、累積成長の比較とまとめが使えるようになります。',
      sortNewest: '新しい順',
      sortOldest: '古い順',
      editNote: 'メモ編集',
      saveNote: '保存',
      cancelEdit: 'キャンセル',
      noteUpdatedToast: '先生のメモを更新しました。',
      noMatchingFolders: '条件に一致するフォルダがありません。',
      emotionTrailLabel: '感情の移り変わり',
    },
    wall: {
      heading: '先生の壁',
      subtitle: '授業で迷った瞬間や、子どもの鉛筆がまた動き出したひとことを分かち合う場所です。',
      privacyBanner: 'テキスト専用です。児童の実名や個人を特定できる情報は絶対に書かないでください。',
      categories: {
        all: 'すべて',
        stuck: '行き詰まった瞬間',
        prompts: '効いた声かけ',
        ideas: '授業アイデア',
      },
      composerPlaceholder: '図工の時間に心がほどけたひとことや悩みを短く書いてみてください...',
      authorPlaceholder: 'ニックネーム (任意)',
      tagPlaceholder: 'タグ (例: #5年 #消しゴム)',
      colorLabel: 'ふせんの色',
      postButton: 'ふせんを貼る',
      postedToast: '壁にメモを貼りました。',
      emptyContentError: 'ひとこと以上入力してください。',
      emptyList: 'このカテゴリにはまだメモがありません。最初のひとことをどうぞ。',
      cheerLabel: '応援',
      syncNote: '現在はブラウザ内に保存されます。中継URL(Google Sheets)が設定されるとリアルタイム共有に切り替わります。',
      liveWallBadge: 'リアルタイム壁',
      demoWallBadge: 'デモプレビュー',
      liveWallSyncNote: 'Google Sheetsのリアルタイム壁と同期中です。(テキスト専用)',
      wallPostFailedToast: '投稿に失敗しました。少し経ってからお試しください。',
      wallCheerFailedToast: '応援の反映に失敗しました。少し経ってからお試しください。',
      loadingWall: 'リアルタイム投稿を読み込み中...',
    },
    guide: {
      title: 'APIとプライバシー案内',
      subtitle: 'キーなしでも、ご自身の無料キーでも安心して使えます。',
      close: '閉じる',
      section1Title: '1. APIキーなしで試す',
      section1Body: '設定なしですぐにすべての授業フローを体験できます。',
      section1Step1: '作品分析タブの3つのサンプルを押すと、3つの視点からのフィードバックをすぐ確認できます。',
      section1Step2: '学校のGoogle Workspaceアカウントがあれば、「Gemini Skill用プロンプトをコピー」でgemini.google.com内のSkillへ安全に貼り付けて使えます。',
      section2Title: '2. 個人Gemini APIキー(BYOK)を使う',
      section2Body: 'Google AI Studioの無料枠でも1クラスの日常利用(1日20〜30名程度、Google上限により変動)をまかなえます。キーはこのブラウザにのみ保存されます。',
      serverKeyReady: 'サーバー標準APIキーが設定されているため、入力なしですぐ分析できます。',
      serverKeyMissing: 'サーバー標準キーが未設定です。個人キーを入力するかプロンプトコピーをご利用ください。',
      byokActive: '現在は個人APIキー(BYOK)を優先して使用中です。',
      byokInputLabel: '個人Gemini APIキー',
      byokInputPlaceholder: 'AIza... で始まるキーを入力',
      byokSave: '保存',
      byokClear: '削除',
      byokSavedToast: '個人APIキーをブラウザに保存しました。',
      byokClearedToast: '個人APIキーを削除しました。',
      byokLinkLabel: 'Google AI Studioで無料キーを取得',
      section3Title: '3. 大切なプライバシーのお願い',
      section3Point1: 'Googleの無料API枠はモデル改善に使われる場合があります。有料APIやGoogle Workspace for Educationは学習に使用しません。',
      section3Point2: '写真に子どもの顔や名札などの個人情報が写らないようにしてください。(アップロード時にEXIF情報は自動で削除されます。)',
      section3Point3: 'すべての結果は教育的観察・対話の補助であり、臨床的な診断ではありません。',
      activeSourceLabel: '現在の分析経路',
      activeSourceByok: '個人キー(BYOK)',
      activeSourceRelay: '招待コード体験モード',
      activeSourceServer: 'サーバー標準キー',
      activeSourceNone: '未設定 (サンプル・コピー可)',
      inviteTitle: '1. 招待コードで体験 (管理者提供)',
      inviteBody: '管理者から提供された招待コードがあれば、個人APIキーなしで分析を体験できます。',
      inviteInputLabel: '招待コード',
      inviteInputPlaceholder: '管理者からもらった招待コードを入力',
      inviteVerifyButton: '接続確認',
      inviteVerifying: '確認中...',
      inviteClearButton: 'コードを削除',
      inviteClearedToast: '招待コードを削除しました。',
      inviteRelayUrlLabel: '中継サーバーURL (任意)',
      inviteRelayUrlPlaceholder: '既定値を使う場合は空欄 (https://script.google.com/...)',
      inviteRelayMissing: '中継URLが未設定です。サンプル・個人キー・プロンプトコピーはそのまま使えます。',
      inviteStatusRemaining: (remaining) => `接続中 · 残り ${remaining}回`,
      inviteStatusActive: '接続中 · 体験モード有効',
      inviteStatusDisabled: 'オフ · 現在、管理者体験モードは停止中です。',
      inviteStatusInvalid: '不一致 · 招待コードをもう一度ご確認ください。',
      inviteStatusError: '中継サーバーに接続できませんでした。URLと通信をご確認ください。',
    },
    home: {
      tabLabel: 'ホーム',
      heroLine1: '描き止まった子の',
      heroLine2: '鉛筆が、また',
      heroLine3: '動き出すように。',
      heroSubtitle: '図工が専門でない小学校教員のための\n過程中心の観察・声かけ補助ツール',
      ctaStart: '作品分析を始める',
      ctaSample: 'サンプルで体験',
      previewPraiseTitle: '過程のほめ言葉',
      previewPraiseBullet1: '消して描き直した跡を認める',
      previewPraiseBullet2: '形の上手さより物語を中心に',
      previewSelTitle: 'SELの問いかけ',
      previewSelBullet1: '描いている時の気持ちを聞く',
      previewSelBullet2: '次は何を足してみたいかな',
      card1Desc: '写真とメモから声かけ4種を作成',
      card2Desc: '匿名フォルダで作品と感情を蓄積',
      card3Desc: '先生同士で授業の瞬間を共有',
      badgeByokConnected: '個人キー接続中',
      badgeInviteConnected: '招待コード接続中',
      badgeTrialAvailable: '体験可能',
      badgeTimelineCount: (students, records) => `児童 ${students}名 · 記録 ${records}件`,
      badgeWallLive: 'リアルタイム連携',
      badgeWallDemo: 'デモプレビュー',
      step1Title: '撮って',
      step1Desc: 'メタデータを自動削除',
      step2Title: '見つめて',
      step2Desc: '感情・過程の跡をチェック',
      step3Title: '届ける',
      step3Desc: '共感の声かけをコピー・保存',
      trustTheoryTitle: '理論的根拠',
      trustTheoryBody: 'ローウェンフェルド · スタジオの思考習慣 · CASEL SEL',
      trustTheoryLink: '理論アーカイブを開く',
      trustSafetyTitle: '安心設計 · 非診断の原則',
      trustSafetyBody: 'ブラウザ内保存 · EXIF自動削除',
      trustSafetyBadge: '教育的観察・対話の補助ツールです。',
      footerAiSettings: 'AI接続設定',
      footerSkipHome: '次回から直接「作品分析」を開く',
    },
    common: {
      close: '閉じる',
      copiedToast: 'クリップボードにコピーしました。',
      storageFullToast: 'ブラウザの保存容量がいっぱいです。成長記録タブでバックアップ後、古い項目を整理してください。',
    },
  },
};
