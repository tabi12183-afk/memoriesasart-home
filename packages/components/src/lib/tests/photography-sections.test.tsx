import { fireEvent, render, screen, within } from '@testing-library/react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import cmsExports from '../../index';
import { PhotographyLayout, PhotographyMain } from '../photography/photography-layout';
import { PhotographyHeader, PhotographyFooter } from '../photography/photography-navigation';
import {
	PhotographyImage,
	PhotographyHero,
	PhotographyIntro,
	PhotographyCopy,
	PhotographyTestimonial,
	PhotographyCTA,
} from '../photography/photography-sections';
import { PhotographySessionGrid, PhotographySessionCard } from '../photography/photography-sessions';
import { PhotographyGallery, PhotographyPhotograph } from '../photography/photography-gallery';

afterEach(() => vi.unstubAllGlobals());
beforeEach(() => {
	vi.stubGlobal(
		'matchMedia',
		vi.fn().mockReturnValue({ matches: false, addEventListener: vi.fn(), removeEventListener: vi.fn() }),
	);
	HTMLDialogElement.prototype.showModal = function () {
		this.setAttribute('open', '');
	};
	HTMLDialogElement.prototype.close = function () {
		this.removeAttribute('open');
	};
});

describe('independently authored photography sections', () => {
	it('renders layout children without a second header, footer, or page body', () => {
		const { container } = render(
			<PhotographyLayout>
				<PhotographyHeader />
				<PhotographyMain>
					<PhotographyIntro heading="Family stories" />
				</PhotographyMain>
				<PhotographyFooter />
			</PhotographyLayout>,
		);
		expect(container.querySelectorAll('main')).toHaveLength(1);
		expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Family stories');
		expect(container.querySelector('.maa-site')).toContainElement(screen.getByRole('main'));
	});
	it('keeps copy, testimonials, and actions separately editable and rejects unsafe destinations', () => {
		render(
			<>
				<PhotographyCopy heading="My approach" content="Relaxed **family sessions**." />
				<PhotographyTestimonial heading="Kind words" quote="Beautiful photographs." author="Jaclyn" session="Family" />
				<PhotographyCTA heading="Make a memory" label="Book now" href="javascript:alert(1)" />
			</>,
		);
		expect(screen.getByRole('heading', { name: 'My approach' })).toBeInTheDocument();
		expect(screen.getByText('family sessions')).toBeInTheDocument();
		expect(screen.getByText('Beautiful photographs.')).toBeInTheDocument();
		expect(screen.getByText('Jaclyn')).toBeInTheDocument();
		expect(screen.getByRole('link', { name: 'Book now' })).toHaveAttribute('href', '#');
	});
	it('allows each session card and photograph to be added and edited as a child', () => {
		render(
			<>
				<PhotographySessionGrid heading="Sessions">
					<PhotographySessionCard
						title="Newborn"
						description="Tiny details"
						image={{ src: '/baby.webp', alt: 'Sleeping baby' }}
						href="/newborn/"
						label="Explore"
					/>
				</PhotographySessionGrid>
				<PhotographyGallery heading="Portfolio">
					<PhotographyPhotograph image={{ src: '/family.webp', alt: 'Family together' }} caption="Our family" />
					<PhotographyPhotograph image={{ src: '/siblings.webp', alt: 'Siblings' }} />
				</PhotographyGallery>
			</>,
		);
		expect(screen.getByRole('link', { name: /Newborn/ })).toHaveAttribute('href', '/newborn/');
		fireEvent.click(screen.getByRole('button', { name: 'View photograph: Family together' }));
		expect(within(screen.getByRole('dialog')).getByRole('img')).toHaveAttribute('src', '/family.webp');
		fireEvent.click(screen.getByRole('button', { name: 'Next photograph' }));
		expect(within(screen.getByRole('dialog')).getByRole('img')).toHaveAttribute('src', '/siblings.webp');
		fireEvent.click(screen.getByRole('button', { name: 'Previous photograph' }));
		fireEvent.click(screen.getByRole('button', { name: 'Close photograph' }));
		expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
		const openViewer = () => fireEvent.click(screen.getByRole('button', { name: 'View photograph: Family together' }));
		openViewer();
		const viewer = screen.getByRole('dialog');
		fireEvent.keyDown(viewer, { key: 'ArrowLeft' });
		expect(within(viewer).getByRole('img')).toHaveAttribute('src', '/siblings.webp');
		fireEvent.keyDown(viewer, { key: 'ArrowRight' });
		expect(within(viewer).getByRole('img')).toHaveAttribute('src', '/family.webp');
		fireEvent.keyDown(viewer, { key: 'Escape' });
		expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
		openViewer();
		fireEvent(screen.getByRole('dialog'), new Event('cancel', { cancelable: true }));
		expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
		const { unmount } = render(<PhotographyPhotograph image={{ src: '/single.webp', alt: 'Single portrait' }} />);
		fireEvent.click(screen.getByRole('button', { name: 'View photograph: Single portrait' }));
		expect(within(screen.getByRole('dialog')).getByRole('img')).toHaveAttribute('src', '/single.webp');
		unmount();
	});
	it('supports a mobile menu and editable navigation links', () => {
		render(<PhotographyHeader studioLinks={{ Portfolio: '/portfolio/' }} clientLinks={{ Book: '/inquire/' }} />);
		fireEvent.click(screen.getByRole('button', { name: 'Menu' }));
		expect(screen.getByRole('navigation', { name: 'Main menu' })).toBeVisible();
		fireEvent.click(within(screen.getByRole('navigation', { name: 'Main menu' })).getByRole('link', { name: 'Book' }));
		expect(screen.getByRole('button', { name: 'Menu' })).toHaveAttribute('aria-expanded', 'false');
	});
	it('preserves slideshow media and editable branding without looking up a page collection', () => {
		const { container } = render(
			<>
				<PhotographyHeader
					brandName="My studio"
					logo={{ src: '/logo.png' }}
					studioLinks={{ About: '/about/' }}
					clientLinks={{ Book: '/inquire/' }}
				/>
				<PhotographyFooter
					brandName="My studio"
					tagline="Photographs with feeling"
					serviceArea="Greensburg"
					copyright="© 2026"
					links={{ Sessions: '/services/' }}
					socialLinks={{ Instagram: 'https://instagram.com/example' }}
				/>
				<PhotographyHero
					heading="Our story"
					image={{ src: '/cover.webp' }}
					photographs={{ Second: '/second.webp', Invalid: 'javascript:bad' }}
					video="https://example.com/film.mp4"
				/>
				<PhotographyImage image={{ src: '/artist.webp' }} caption="Meet the artist" />
				<PhotographySessionCard image={{ src: '/session.webp' }} />
				<PhotographyPhotograph image={{ src: '/portfolio.webp' }} />
			</>,
		);
		expect(container.querySelectorAll('.hero-slide')).toHaveLength(2);
		expect(container.querySelector('video')).toHaveAttribute('src', 'https://example.com/film.mp4');
		expect(screen.getByRole('link', { name: 'Instagram' })).toHaveAttribute('href', 'https://instagram.com/example');
		expect(screen.getByText('Meet the artist')).toBeInTheDocument();
	});
	it('renders safe defaults for every section and media with supplied or missing assets', () => {
		for (const Component of [
			PhotographyLayout,
			PhotographyMain,
			PhotographyHeader,
			PhotographyFooter,
			PhotographyImage,
			PhotographyHero,
			PhotographyIntro,
			PhotographyCopy,
			PhotographyTestimonial,
			PhotographyCTA,
			PhotographySessionGrid,
			PhotographySessionCard,
			PhotographyGallery,
			PhotographyPhotograph,
		]) {
			expect(renderToStaticMarkup(<Component />)).not.toContain('undefined');
		}
		const html = renderToStaticMarkup(
			<PhotographyHero
				image={{ src: '/cover.webp', alt: 'Cover' }}
				heading="A little *wonder*"
				eyebrow="Portraits"
				location="Greensburg"
			/>,
		);
		expect(html).toContain('Cover');
		expect(html).toContain('<em>wonder</em>');
		expect(
			renderToStaticMarkup(<PhotographyIntro heading="Hello" eyebrow="About" introduction="Our story" />),
		).toContain('Our story');
		expect(renderToStaticMarkup(<PhotographyImage image={{ src: '/portrait.webp', alt: 'Portrait' }} />)).toContain(
			'Portrait',
		);
		expect(renderToStaticMarkup(<PhotographyHero image={{ src: '/landscape.webp' }} />)).toContain(
			'Portfolio slideshow',
		);
	});
	it('registers semantic fields and both sides of each placement contract', () => {
		expect(cmsExports.PhotographyLayout.validChildren).toEqual([
			'PhotographyHeader',
			'PhotographyMain',
			'PhotographyFooter',
		]);
		expect(cmsExports.PhotographyMain.validChildren).toContain('Outlet');
		expect(cmsExports.PhotographySessionCard.validParents).toEqual(['PhotographySessionGrid']);
		expect(cmsExports.PhotographySessionGrid.validChildren).toEqual(['PhotographySessionCard']);
		expect(cmsExports.PhotographyPhotograph.validParents).toEqual(['PhotographyGallery']);
		expect(cmsExports.PhotographyGallery.validChildren).toEqual(['PhotographyPhotograph']);
		expect(cmsExports.PhotographyHeader.layoutOnly).toBe(true);
	});
});
