import type { AppReleaseConfig } from '$lib/config';

/**
 * 워디(Wordy) 소개 페이지 콘텐츠 관리 파일
 * 문구, FAQ, 상점 예시, 체험 단어를 한곳에서 편하게 수정할 수 있습니다.
 * 버전·용량·업데이트 소식은 `latest.json` (`pnpm run sync:release`)에서 자동으로 불러옵니다.
 */

export type DemoTabId = 'petroom' | 'dictionary' | 'adventure';

export interface DemoChapter {
	id: DemoTabId;
	label: string;
	icon: string;
	summary: string;
	videoSrc: string;
	posterSrc: string;
}

export const SITE_META = {
	title: '워디 Wordy | 단어를 먹고 자라는 영어 사전 친구',
	description:
		'초등·중등 오프라인 영한·한영 사전과 3D 펫 육성이 하나로. 광고와 회원가입 없이 안드로이드에서 무료로 다운로드 받아 바로 시작해요.'
};

export const HERO_COPY = {
	headline: '영어 사전이 놀이가 되는 시간',
	subtitle: '초등·중등 영한사전을 찾고 퀴즈를 풀면 나만의 3D 친구가 쑥쑥 자라요.',
	primaryCta: '다운로드 받기',
	guideCta: '설치 방법 보기'
};

export const DEMO_CHAPTERS: DemoChapter[] = [
	{
		id: 'petroom',
		label: '펫 방',
		icon: '/images/ui/house.webp',
		summary: '모루를 쓰다듬으면 영어와 한국어로 말을 걸어와요. 밥을 주고 방을 꾸미며 금방 친해지죠.',
		videoSrc: '/media/demo-petroom.mp4',
		posterSrc: '/media/poster-petroom.jpg'
	},
	{
		id: 'dictionary',
		label: '사전',
		icon: '/images/ui/book.webp',
		summary: '영어, 한글, 초성(ㅅㄱ)으로 바로 찾고 미국·영국·또박 발음과 예문까지 한 번에 들어요.',
		videoSrc: '/media/demo-dictionary.mp4',
		posterSrc: '/media/poster-dictionary.jpg'
	},
	{
		id: 'adventure',
		label: '모험',
		icon: '/images/ui/sword.webp',
		summary: '초1부터 고등까지 교육부 권장 어휘로 퀴즈를 풀고 7개 월드의 귀여운 친구들을 만나 보세요.',
		videoSrc: '/media/demo-adventure.mp4',
		posterSrc: '/media/poster-adventure.jpg'
	}
];

export interface BuddyGreeting {
	en: string;
	ko: string;
}

export const MORU_GREETINGS: BuddyGreeting[] = [
	{ en: 'Hi! Ready to learn?', ko: '안녕! 같이 영단어 찾을까?' },
	{ en: 'You are doing great!', ko: '오늘 정말 잘하고 있어!' },
	{ en: "Let's go on an adventure!", ko: '퀴즈 모험 길도 같이 가 볼까?' }
];

export const POYO_GREETINGS: BuddyGreeting[] = [
	{ en: 'Look at my new sprout!', ko: '단어를 풀면 새싹이 쑥 자라!' },
	{ en: 'Listen carefully!', ko: '또박 발음으로 천천히 들어 봐!' },
	{ en: 'Good job today!', ko: '오늘도 한 판 멋지게 해냈어!' }
];

export const DICTIONARY_COPY = {
	heading: '매일 펼쳐 보고 싶은 초등·중등 영어 사전이에요',
	intro:
		'모르는 영단어를 검색하면 0.05초 만에 뜻과 원어민 발음이 열려요. 아이들이 헷갈리기 쉬운 표현이나 모양이 바뀌는 규칙까지 초등·중등 눈높이에 맞춰 보기 쉽게 정리해 두었거든요.',
	highlights: [
		{
			title: '영한 15,000단어 · 한영 10,520단어',
			body: '영어 철자든 한글 뜻이든 초성(ㅅㄱ)이든 생각나는 대로 치면 바로 나와요.'
		},
		{
			title: '미국 · 영국 · 또박 발음 21,000클립 내장',
			body: '데이터 연결이 꺼져 있어도 단어와 예문을 또렷하게 들을 수 있죠.'
		},
		{
			title: '자동 복습 단어장과 사전만 보기 모드',
			body: '자주 찾은 단어와 틀린 단어가 알아서 모이고, 공부에 집중할 땐 사전만 보기 모드로 바로 바꿀 수도 있거든요.'
		}
	]
};

export interface SampleDictionaryEntry {
	id: string;
	queryLabel: string;
	word: string;
	phonetic: string;
	level: string;
	pos: string;
	meanings: string[];
	pattern: string;
	exampleEn: string;
	exampleKo: string;
	studyTip: string;
}

export const SAMPLE_DICTIONARY_ENTRIES: SampleDictionaryEntry[] = [
	{
		id: 'apple',
		queryLabel: 'apple',
		word: 'apple',
		phonetic: '/ˈæpəl/',
		level: '초등 1·2학년',
		pos: '명사',
		meanings: ['사과'],
		pattern: 'eat an apple',
		exampleEn: 'I eat an apple every morning.',
		exampleKo: '나는 매일 아침 사과 한 개를 먹습니다.',
		studyTip: '여러 개일 때는 뒤에 s를 붙여 apples라고 써요.'
	},
	{
		id: 'great',
		queryLabel: 'great',
		word: 'great',
		phonetic: '/ˈɡreɪt/',
		level: '초등 3·4학년',
		pos: '형용사',
		meanings: ['아주 좋은, 멋진', '거대한, 위대한'],
		pattern: 'be great · a great + 명사',
		exampleEn: 'That is a great idea!',
		exampleKo: '그것은 아주 좋은 생각입니다!',
		studyTip: 'good보다 기분이나 완성도가 훨씬 좋을 때 자연스럽게 써요.'
	},
	{
		id: 'brave',
		queryLabel: 'brave',
		word: 'brave',
		phonetic: '/breɪv/',
		level: '초등 5·6학년',
		pos: '형용사',
		meanings: ['용감한, 씩씩한'],
		pattern: 'be brave enough to',
		exampleEn: 'She is brave in the dark.',
		exampleKo: '그녀는 어두운 곳에서도 용감합니다.',
		studyTip: '반대말은 afraid(무서워하는), shy(수줍은)와 함께 익혀 두세요.'
	},
	{
		id: 'smile',
		queryLabel: 'ㅅㅁ (미소)',
		word: 'smile',
		phonetic: '/smaɪl/',
		level: '초등 3·4학년',
		pos: '동사 · 명사',
		meanings: ['미소 짓다', '환한 미소'],
		pattern: 'smile at + 사람',
		exampleEn: 'Moru gives me a big smile.',
		exampleKo: '모루가 나에게 환한 미소를 지어 주어요.',
		studyTip: '소리 내어 크게 웃는 laugh와 달리 조용히 웃을 때 smile을 써요.'
	}
];

export interface CompanionStage {
	stage: number;
	title: string;
	image: string;
	note: string;
}

export interface CompanionProfile {
	id: 'moru' | 'poyo';
	name: string;
	species: string;
	intro: string;
	stages: CompanionStage[];
}

export const PET_SECTION_COPY = {
	heading: '밥 주고 방 꾸미며 단어를 풀수록 자라는 3D 친구예요',
	intro:
		'하루에 10문제 한 판만 풀어도 친구 밥값 코인은 넉넉하게 모여요. 하지만 친구가 다음 단계로 커지는 경험치는 오직 영어 문제를 맞혀야만 올라가요. 아이가 게임에 빠지지 않고 스스로 단어를 찾아 풀게 만드는 워디만의 약속이죠.'
};

export const COMPANIONS: CompanionProfile[] = [
	{
		id: 'moru',
		name: '모루',
		species: '구름수달',
		intro: '폭신한 구름 귀를 쫑긋 세우고 아이의 영어 도전을 응원해 주는 수달 친구예요.',
		stages: [
			{
				stage: 1,
				title: '아기 모루',
				image: '/images/companions/moru_s1.webp',
				note: '신비한 알에서 막 태어난 첫 만남'
			},
			{
				stage: 2,
				title: '구름 모루',
				image: '/images/companions/moru_s2.webp',
				note: '꾸준히 단어를 풀어 별 장식이 생겼어요'
			},
			{
				stage: 3,
				title: '하늘 모루',
				image: '/images/companions/moru_s3.webp',
				note: '구름 망토를 두른 든든한 영어 단짝'
			}
		]
	},
	{
		id: 'poyo',
		name: '포요',
		species: '새싹요정',
		intro: '단어를 익힐 때마다 머리 위 새싹이 자라 꽃을 피우는 다정한 숲속 친구고요.',
		stages: [
			{
				stage: 1,
				title: '새싹 포요',
				image: '/images/companions/poyo_s1.webp',
				note: '작은 잎사귀가 돋아난 호기심 가득한 시기'
			},
			{
				stage: 2,
				title: '잎새 포요',
				image: '/images/companions/poyo_s2.webp',
				note: '초록 망토와 첫 꽃송이가 피어났어요'
			},
			{
				stage: 3,
				title: '꽃숲 포요',
				image: '/images/companions/poyo_s3.webp',
				note: '복숭아빛 꽃봉오리가 활짝 피는 최종 성장'
			}
		]
	}
];

export type ShopCategory = 'food' | 'room';

export interface ShopHighlightItem {
	id: string;
	category: ShopCategory;
	name: string;
	detail: string;
	image: string;
}

export const SHOP_COPY = {
	title: '퀴즈로 모은 코인으로 꾸미는 모아모아 상점',
	intro:
		'퀴즈로 모은 코인으로 꿀 팬케이크나 별 쿠키 같은 간식을 사 주고 구름 파스텔 침대와 별빛 라벤더 러그로 나만의 3D 공부방을 꾸밀 수 있어요.'
};

export const SHOP_HIGHLIGHTS: ShopHighlightItem[] = [
	{
		id: 'food_honey_pancake',
		category: 'food',
		name: '꿀 팬케이크',
		detail: '버터와 달콤한 꿀이 흐르는 인기 간식',
		image: '/images/shop/food_honey_pancake.webp'
	},
	{
		id: 'food_star_cookie',
		category: 'food',
		name: '별 쿠키',
		detail: '바삭하게 구운 별 모양 한입 쿠키',
		image: '/images/shop/food_star_cookie.webp'
	},
	{
		id: 'food_strawberry_cake',
		category: 'food',
		name: '딸기 케이크',
		detail: '특별한 날 선물해 주는 생크림 케이크',
		image: '/images/shop/food_strawberry_cake.webp'
	},
	{
		id: 'toy_abc_blocks',
		category: 'food',
		name: 'ABC 나무 블록',
		detail: '함께 놀아 주며 친밀도를 쌓는 장난감',
		image: '/images/shop/toy_abc_blocks.webp'
	},
	{
		id: 'bed_cloud_pastel',
		category: 'room',
		name: '구름 파스텔 침대',
		detail: '폭신한 구름 헤드보드가 달린 3D 침대',
		image: '/images/shop/bed_cloud_pastel.webp'
	},
	{
		id: 'rug_moru_star',
		category: 'room',
		name: '별빛 라벤더 러그',
		detail: '노란 별 무늬가 수놓인 라벤더 러그',
		image: '/images/shop/rug_moru_star.webp'
	},
	{
		id: 'lamp_honey_mushroom',
		category: 'room',
		name: '꿀버섯 스탠드',
		detail: '공부방을 따뜻하게 비추는 버섯 조명',
		image: '/images/shop/lamp_honey_mushroom.webp'
	},
	{
		id: 'desk_aqua_study',
		category: 'room',
		name: '아쿠아 공부 책상',
		detail: '단어장을 펼치기 좋은 산뜻한 3D 책상',
		image: '/images/shop/desk_aqua_study.webp'
	}
];

export const ADVENTURE_COPY = {
	heading: '아이 학년에 딱 맞춘 7개 월드 모험과 공부 기록이에요',
	intro:
		'교육부 권장 어휘를 학년별로 나누어 아이 수준에 맞는 단어만 출제해요. 기억이 흐려질 때쯤 다시 꺼내 주는 과학적 복습 주기(FSRS-6) 덕분에 외운 단어가 오래 남거든요.',
	modesNote:
		'햇살 초원 마을부터 별밤 언덕까지 7개 월드를 따라가는 스테이지 모험 말고도 마라톤, 약점 특훈, 골라 풀기, 매일 새 보물을 여는 오늘의 퀘스트 3가지가 기다리고 있어요.',
	statsHeading: '오늘 몇 단어를 익혔는지 부모님도 한눈에 봐요',
	statsIntro:
		'공부 통계 화면에서는 오늘 몇 단어와 몇 분을 공부했는지, 월요일부터 일요일까지 공부 발자국과 자꾸 헷갈리는 약점 단어 TOP 3를 부모님도 한눈에 확인해 보세요.'
};

export interface StudyLevelItem {
	label: string;
	desc: string;
}

export const STUDY_LEVELS: StudyLevelItem[] = [
	{ label: '초등 1·2학년', desc: 'cat, apple처럼 눈에 보이는 기초 생활 단어' },
	{ label: '초등 3·4학년', desc: '학교와 집에서 매일 만나는 교과 핵심 단어' },
	{ label: '초등 5·6학년', desc: '생각과 느낌을 표현하는 초등 필수 어휘' },
	{ label: '중학생', desc: '교육부 중·고 공통 어휘 약 1,160단어' },
	{ label: '고등학생 · 일반', desc: '교육부 고등 및 교과서 밖 빈도 상위 어휘' }
];

export interface ParentPromise {
	title: string;
	body: string;
}

export const PARENTS_COPY = {
	heading: '엄마 아빠가 안심하고 건네는 이유가 있어요',
	intro: '아이 손에 스마트폰을 쥐여 줄 때 가장 걱정되는 광고, 결제, 인터넷 노출을 처음부터 모두 뺐어요.'
};

export const PARENT_PROMISES: ParentPromise[] = [
	{
		title: '비행기 모드에서도 열리는 100% 오프라인 사전',
		body: '영한 15,000단어, 한영 10,520단어, 원어민급 음성 21,000클립이 앱 안에 들어 있어 차 안이나 여행지에서도 인터넷 걱정 없이 바로 찾아 들려줄 수 있거든요.'
	},
	{
		title: '문제를 풀어야만 친구가 자라는 학습 약속',
		body: '밥 주기와 놀아주기로 친구와 친해지고, 성장 경험치는 영어 문제를 맞혔을 때만 올라가요. 게임에 빠지지 않고 스스로 단어를 익히게 되죠.'
	},
	{
		title: '광고, 인앱 결제, 회원가입이 전혀 없어요',
		body: '아이가 실수로 광고를 누르거나 유료 결제를 할 일이 없죠. 계정을 만들지 않아도 설치하자마자 바로 시작할 수 있어요.'
	},
	{
		title: '학습 기록은 내 기기 안에만 안전하게 보관',
		body: '검색한 단어, 단어장, 퀴즈 성적, 펫 방 기록은 외부 서버로 보내지 않고 내 기기 안에만 안전하게 보관돼요. 욕설이나 성인 관련 단어는 퀴즈 문제에서 자동으로 걸러내니 초등학생도 안심하고 쓸 수 있어요.'
	}
];

export interface InstallStep {
	step: number;
	title: string;
	detail: string;
}

export const INSTALL_COPY = {
	heading: '플레이스토어 없이 1분 만에 설치할 수 있어요',
	intro:
		'아직 구글 플레이스토어 등록 전이라 이 페이지에서 APK 파일을 직접 내려받아 설치해요. 처음 한 번만 설치 권한을 허용해 주면 다음부터는 일반 앱처럼 바로 열리거든요.'
};

export function getInstallSteps(release: AppReleaseConfig): InstallStep[] {
	return [
		{
			step: 1,
			title: '안드로이드 APK 파일 내려받기',
			detail: `이 페이지의 다운로드 버튼을 누르면 워디 설치 파일(${release.apkFileName})이 휴대전화에 저장돼요.`
		},
		{
			step: 2,
			title: '내려받은 파일 눌러서 열기',
			detail:
				'화면 상단 알림창의 "다운로드 완료"를 누르거나 휴대전화의 [내 파일 > 다운로드] 폴더에서 파일을 골라 주세요.'
		},
		{
			step: 3,
			title: '출처를 알 수 없는 앱 설치 허용',
			detail:
				'아직 플레이스토어에 등록 전이라 한 번만 권한 확인 창이 떠요. [설정 > 이 출처 허용] 스위치를 켠 뒤 뒤로 돌아오면 끝이에요.'
		},
		{
			step: 4,
			title: '설치 완료 후 첫 알 깨우기',
			detail:
				'[설치]를 누르고 몇 초만 기다리면 완료돼요. 워디를 열어 아이 이름을 적고 신비한 알에서 첫 친구를 만나 보세요.'
		}
	];
}

export interface FaqItem {
	q: string;
	a: string;
}

export function getFaqItems(release: AppReleaseConfig): FaqItem[] {
	const sizeSummary = release.apkSizeLabel.replace(/\s*\([^)]*\)/, '');
	return [
		{
			q: '설치할 때 "유해한 파일일 수 있음"이나 출처 경고가 떠요. 안전한가요?',
			a: '안드로이드는 플레이스토어가 아닌 웹사이트에서 APK를 받을 때 모든 앱에 기본으로 출처 확인이나 유해 파일 경고를 띄워요. 워디는 광고 모듈이나 개인정보 수집 코드가 없는 순수 오프라인 학습 앱이니 안심하고 무시하고 다운로드 또는 출처 허용을 눌러 주세요.'
		},
		{
			q: `설치 파일 용량이 ${sizeSummary}인 이유가 무엇인가요?`,
			a: '사전 DB와 오디오 팩을 앱 안에 모두 담았기 때문이에요. 인터넷 없이도 0.05초 만에 사전을 찾고 21,000개의 원어민급 발음·예문 음성과 3D 펫 방을 바로 열 수 있거든요. 설치하고 나면 모바일 데이터는 전혀 쓰지 않아요.'
		},
		{
			q: '나중에 새 버전 APK로 업데이트하면 아이의 공부 기록과 펫이 사라지나요?',
			a: '나중에 새 버전 APK가 나와도 기존 워디 앱을 지우지 않고 그대로 덮어 설치하면 단어장, 퀴즈 기록, 코인, 가구, 자란 친구가 모두 그대로 남아 있어요.'
		},
		{
			q: '아이폰(iOS)이나 아이패드에서도 사용할 수 있나요?',
			a: `현재는 ${release.minAndroid} 스마트폰과 태블릿용 APK를 먼저 배포하고 있어요. 플레이스토어 정식 출시와 아이폰(iOS) 소식은 이 페이지에서 가장 먼저 알려 드릴게요.`
		}
	];
}

export const CLOSING_COPY = {
	heading: '오늘 아이와 함께 첫 알을 깨워 보세요',
	body: '회원가입이나 결제 없이 안드로이드 휴대전화에 설치하고 바로 첫 영어 단어를 찾아볼 수 있어요.'
};

export const DATA_NOTICE_COPY = {
	title: '데이터 및 저작권 안내',
	intro:
		'워디에 들어 있는 영한·한영 사전 설명과 예문, 학습 팁, 오프라인 음성은 외부 사전 원문을 베끼지 않고 픽플(fixpl)이 워디를 위해 직접 검수하고 만든 자체 데이터예요.',
	sections: [
		{
			heading: '직접 만든 데이터 범위',
			items: [
				'영한 15,000단어와 한영 10,520단어의 뜻풀이, 예문, 문형, 숙어, 공부 팁은 픽플(fixpl)이 자체 제작했어요.',
				'오프라인 단어·예문 음성 21,000클립은 Kokoro-82M(Apache 2.0)으로 워디에 맞게 직접 생성하고 다듬었어요.',
				'캐릭터(모루·포요), 일러스트, 3D 방 소품, 앱 화면 디자인의 권리도 픽플(fixpl)에 있어요.'
			]
		},
		{
			heading: '참조한 공개 자료',
			items: [
				'교육부 2022 개정 영어과 교육과정 기본 어휘 3,000단어 목록을 학습 범위 기준으로 참고했어요. (초등 1·2 / 3·4 / 5·6학년 구분은 워디 자체 분류예요.)',
				'단어 목록이나 오픈소스 음성 엔진 자체는 원 출처의 기준을 따르며, 워디가 새로 만든 설명·예문·편집본과 구분해 관리해요.'
			]
		},
		{
			heading: '이용 제한 및 출처 표기',
			items: [
				'워디의 사전 데이터, 예문, 음성 파일, 캐릭터 이미지를 무단으로 복제하거나 재배포·재판매·상업적으로 이용하는 것은 금지해요.',
				'비상업적 교육·연구·소개 목적으로 일부 내용을 인용할 때는 꼭 출처(픽플 · 워디 Wordy, https://wordy.fixpl.net)를 밝혀 주세요.'
			]
		}
	]
};
