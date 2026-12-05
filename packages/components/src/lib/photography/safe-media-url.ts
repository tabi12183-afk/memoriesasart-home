export function safeMediaUrl(value?: string) {
	const url = value?.trim() ?? '';
	if (/^\/(?!\/)/.test(url) && !url.includes('\\')) return url;
	try {
		const parsed = new URL(url);
		return parsed.protocol === 'https:' ? parsed.href : '';
	} catch {
		return '';
	}
}
