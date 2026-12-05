import { fireEvent, render, screen, act } from '@testing-library/react';
import { beforeEach, afterEach, describe, expect, it, vi } from 'vitest';
import { safeMediaUrl } from '../photography/safe-media-url';
import { PhotographyHero } from '../photography/photography-sections';

const slides = {
	image: { src: '/cover.webp' },
	photographs: Object.fromEntries(['one', 'two', 'three', 'four', 'five'].map((name) => [name, '/' + name + '.webp'])),
};
beforeEach(() => {
	vi.stubGlobal(
		'matchMedia',
		vi.fn().mockReturnValue({ matches: false, addEventListener: vi.fn(), removeEventListener: vi.fn() }),
	);
});
afterEach(() => {
	vi.useRealTimers();
	vi.unstubAllGlobals();
});

describe('photography media safety', () => {
	it('accepts local or HTTPS media and rejects executable, network-relative, malformed, or escaped paths', () => {
		for (const url of ['/photo.webp', 'https://example.com/photo.webp']) expect(safeMediaUrl(url)).toBe(url);
		for (const url of [
			undefined,
			'',
			' javascript:alert(1)',
			'//example.com/a',
			'/\\evil',
			'http://example.com/a',
			'invalid',
		])
			expect(safeMediaUrl(url)).toBe('');
	});
});

describe('Photography slideshow', () => {
	it('advances automatically, pauses, wraps in both directions and resumes', () => {
		vi.useFakeTimers();
		render(<PhotographyHero {...slides} />);
		const count = () => screen.getByText(/\d{2} \/ 06/);
		expect(count()).toHaveTextContent('01 / 06');
		act(() => vi.advanceTimersByTime(6000));
		expect(count()).toHaveTextContent('02 / 06');
		fireEvent.click(screen.getByRole('button', { name: 'Pause slideshow' }));
		act(() => vi.advanceTimersByTime(12000));
		expect(count()).toHaveTextContent('02 / 06');
		fireEvent.click(screen.getByRole('button', { name: 'Previous slide' }));
		expect(count()).toHaveTextContent('01 / 06');
		fireEvent.click(screen.getByRole('button', { name: 'Previous slide' }));
		expect(count()).toHaveTextContent('06 / 06');
		fireEvent.click(screen.getByRole('button', { name: 'Next slide' }));
		expect(count()).toHaveTextContent('01 / 06');
		fireEvent.click(screen.getByRole('button', { name: 'Play slideshow' }));
		act(() => vi.advanceTimersByTime(6000));
		expect(count()).toHaveTextContent('02 / 06');
	});
	it('honors reduced motion and supports an explicitly supplied video', () => {
		vi.useFakeTimers();
		vi.stubGlobal(
			'matchMedia',
			vi.fn().mockReturnValue({ matches: true, addEventListener: vi.fn(), removeEventListener: vi.fn() }),
		);
		const { rerender, container } = render(<PhotographyHero {...slides} video="https://example.com/reel.mp4" />);
		expect(container.querySelector('video')).toHaveAttribute('src', 'https://example.com/reel.mp4');
		expect(container.querySelector('video')).not.toHaveAttribute('autoplay');
		act(() => vi.advanceTimersByTime(12000));
		expect(screen.getByText('01 / 06')).toBeInTheDocument();
		rerender(<PhotographyHero image={{ src: '/new.webp', alt: 'New cover' }} heading="My story" />);
		expect(screen.getByAltText('New cover')).toBeInTheDocument();
		expect(container.querySelector('video')).not.toBeInTheDocument();
		expect(screen.getByText('01 / 01')).toBeInTheDocument();
	});
});
