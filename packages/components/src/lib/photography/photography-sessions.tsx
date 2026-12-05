import type { ReactNode } from 'react';
import type { ImageAsset } from '@stormycms/core';
import { Photo } from './media-primitives';
import { safeMediaUrl } from './safe-media-url';
import { safeHref } from '../safe-href';

export type PhotographySessionGridProps = { heading?: string; children?: ReactNode };
export function PhotographySessionGrid({ heading = '', children }: PhotographySessionGridProps) {
	return (
		<section className="wrap collection-section">
			<div className="section-label">
				<span>{heading}</span>
			</div>
			<div className="photography-grid">{children}</div>
		</section>
	);
}

export type PhotographySessionCardProps = {
	title?: string;
	description?: string;
	image?: ImageAsset;
	href?: string;
	label?: string;
};
export function PhotographySessionCard({
	title = '',
	description = '',
	image = { src: '', alt: '' },
	href = '',
	label = '',
}: PhotographySessionCardProps) {
	const src = safeMediaUrl(image.src);
	return (
		<a className="portfolio-card" data-photography-card href={safeHref(href)}>
			<div className="card-image">{src !== '' ? <Photo photo={{ src, alt: image.alt ?? '' }} /> : null}</div>
			<h3>{title}</h3>
			<p>{description}</p>
			<span className="text-link">{label}</span>
		</a>
	);
}
