import type { ImageAsset } from '@stormycms/core';
import { Hero, Markdown, Photo } from './media-primitives';
import { safeMediaUrl } from './safe-media-url';
import { safeHref } from '../safe-href';

export type PhotographyHeroProps = {
	heading?: string;
	eyebrow?: string;
	location?: string;
	image?: ImageAsset;
	video?: string;
	photographs?: Record<string, string>;
};
export function PhotographyHero({
	heading = '',
	eyebrow = '',
	location = '',
	image = { src: '', alt: '' },
	video = '',
	photographs = {},
}: PhotographyHeroProps) {
	const src = safeMediaUrl(image.src);
	const photos = [
		...(src !== '' ? [{ src, alt: image.alt ?? '' }] : []),
		...Object.entries(photographs)
			.map(([alt, url]) => ({ src: safeMediaUrl(url), alt }))
			.filter((photo) => photo.src !== ''),
	];
	return photos.length > 0 ? (
		<Hero
			photos={photos}
			home={heading !== ''}
			heading={heading}
			eyebrow={eyebrow}
			location={location}
			video={safeMediaUrl(video)}
		/>
	) : (
		<PhotographyIntro heading={heading} eyebrow={eyebrow} introduction={location} />
	);
}

export type PhotographyImageProps = { image?: ImageAsset; caption?: string };
export function PhotographyImage({ image = { src: '', alt: '' }, caption = '' }: PhotographyImageProps) {
	const src = safeMediaUrl(image.src);
	return (
		<figure className="photography-copy wrap">
			{src !== '' ? <Photo photo={{ src, alt: image.alt ?? '' }} /> : null}
			<figcaption>{caption}</figcaption>
		</figure>
	);
}

export type PhotographyIntroProps = { heading?: string; eyebrow?: string; introduction?: string };
export function PhotographyIntro({ heading = '', eyebrow = '', introduction = '' }: PhotographyIntroProps) {
	return (
		<header className="page-intro">
			<p className="eyebrow">{eyebrow}</p>
			<h1>
				<Markdown inline>{heading}</Markdown>
			</h1>
			<p>{introduction}</p>
		</header>
	);
}

export type PhotographyCopyProps = { heading?: string; content?: string };
export function PhotographyCopy({ heading = '', content = '' }: PhotographyCopyProps) {
	return (
		<section className="photography-copy wrap">
			{heading !== '' ? <h2>{heading}</h2> : null}
			<Markdown>{content}</Markdown>
		</section>
	);
}

export type PhotographyTestimonialProps = { heading?: string; quote?: string; author?: string; session?: string };
export function PhotographyTestimonial({
	heading = '',
	quote = '',
	author = '',
	session = '',
}: PhotographyTestimonialProps) {
	return (
		<section className="photography-copy wrap">
			{heading !== '' ? <h2>{heading}</h2> : null}
			<blockquote className="photography-testimonial">
				<p>{quote}</p>
				<footer>
					<strong>{author}</strong>
					<p>{session}</p>
				</footer>
			</blockquote>
		</section>
	);
}

export type PhotographyCTAProps = { heading?: string; label?: string; href?: string };
export function PhotographyCTA({ heading = '', label = '', href = '' }: PhotographyCTAProps) {
	return (
		<section className="contact-strip">
			{heading !== '' ? <h2>{heading}</h2> : null}
			<a className="text-link" href={safeHref(href)}>
				{label}
			</a>
		</section>
	);
}
