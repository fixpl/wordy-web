import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	preprocess: vitePreprocess(),
	kit: {
		adapter: adapter({
			pages: 'build',
			assets: 'build',
			precompress: false,
			strict: true
		}),
		prerender: {
			handleHttpError: ({ path, message }) => {
				// APK는 용량 제한(100MB+) 때문에 GitHub Releases/외부 스토리지에서 제공하므로
				// 로컬 /downloads/*.apk 미존재를 정적 빌드 오류로 막지 않습니다.
				if (path.startsWith('/downloads/')) return;
				throw new Error(message);
			}
		}
	}
};

export default config;
