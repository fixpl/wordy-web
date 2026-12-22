import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const frontDir = path.resolve(__dirname, '..');
const androidDir = path.resolve(frontDir, '..', '..', 'android-app');
const androidReleaseDir = path.join(androidDir, 'release');
const androidLatestJsonPath = path.join(androidReleaseDir, 'latest.json');
const gradlePath = path.join(androidDir, 'app', 'build.gradle.kts');
const releaseNotesPath = path.join(androidDir, 'release-notes.txt');
const builtReleaseApkPath = path.join(
	androidDir,
	'app',
	'build',
	'outputs',
	'apk',
	'release',
	'app-release.apk'
);

const srcLatestPath = path.join(frontDir, 'src', 'lib', 'content', 'latest.json');
const staticLatestPath = path.join(frontDir, 'static', 'latest.json');

function readJsonSafe(filePath) {
	if (!fs.existsSync(filePath)) return null;
	try {
		return JSON.parse(fs.readFileSync(filePath, 'utf8'));
	} catch {
		return null;
	}
}

function readGradleFallback() {
	if (!fs.existsSync(gradlePath)) return {};
	const text = fs.readFileSync(gradlePath, 'utf8');
	const versionName = text.match(/versionName\s*=\s*"([^"]+)"/)?.[1];
	const versionCodeRaw = text.match(/versionCode\s*=\s*(\d+)/)?.[1];
	const minSdkRaw = text.match(/minSdk\s*=\s*(\d+)/)?.[1];
	return {
		versionName,
		versionCode: versionCodeRaw ? Number(versionCodeRaw) : undefined,
		minSdk: minSdkRaw ? Number(minSdkRaw) : 26
	};
}

function readNotesFallback() {
	if (!fs.existsSync(releaseNotesPath)) return [];
	return fs
		.readFileSync(releaseNotesPath, 'utf8')
		.split(/\r?\n/)
		.map((line) => line.trim())
		.filter(Boolean);
}

const existing = readJsonSafe(staticLatestPath) ?? readJsonSafe(srcLatestPath) ?? {};
const androidReleaseMeta = readJsonSafe(androidLatestJsonPath);
const gradle = readGradleFallback();

let nextLatest;
let sourceLabel;

if (androidReleaseMeta) {
	// android-app/release.sh가 만든 정식 서명 배포 메타(latest.json)를 그대로 우선 사용
	nextLatest = {
		...androidReleaseMeta,
		minSdk: gradle.minSdk ?? existing.minSdk ?? 26,
		...(existing.downloadUrl ? { downloadUrl: existing.downloadUrl } : {})
	};
	sourceLabel = 'android-app/release/latest.json';
} else {
	// release.sh 실행 전(wordy.siteUrl 확정 전)에는 build.gradle.kts + release-notes.txt 기준으로 생성
	const versionName = gradle.versionName ?? existing.versionName ?? '0.9.1';
	const versionCode = gradle.versionCode ?? existing.versionCode ?? 1;
	const notes = readNotesFallback();
	const apkStat = fs.existsSync(builtReleaseApkPath) ? fs.statSync(builtReleaseApkPath) : null;

	nextLatest = {
		versionCode,
		versionName,
		releasedAt: existing.releasedAt ?? new Date().toISOString().slice(0, 10),
		notes: notes.length > 0 ? notes : (existing.notes ?? []),
		file: `Wordy-${versionName}.apk`,
		sizeBytes: apkStat?.size ?? existing.sizeBytes ?? 0,
		minSdk: gradle.minSdk ?? existing.minSdk ?? 26,
		...(existing.downloadUrl ? { downloadUrl: existing.downloadUrl } : {})
	};
	sourceLabel = 'android-app/app/build.gradle.kts + release-notes.txt';
}

fs.mkdirSync(path.dirname(srcLatestPath), { recursive: true });
fs.mkdirSync(path.dirname(staticLatestPath), { recursive: true });
const serialized = `${JSON.stringify(nextLatest, null, 2)}\n`;
fs.writeFileSync(srcLatestPath, serialized, 'utf8');
fs.writeFileSync(staticLatestPath, serialized, 'utf8');

const sizeMb = nextLatest.sizeBytes ? `${Math.round(nextLatest.sizeBytes / (1024 * 1024))}MB` : '미측정';
console.log(
	`Synced latest.json from ${sourceLabel}: v${nextLatest.versionName} (code ${nextLatest.versionCode}, ${nextLatest.file}, 약 ${sizeMb})`
);
