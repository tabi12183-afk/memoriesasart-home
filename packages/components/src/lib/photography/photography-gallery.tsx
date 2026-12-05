'use client';
import { useState, type ReactNode } from 'react';
import type { ImageAsset } from '@stormycms/core';
import { Photo, Viewer } from './media-primitives';
import { safeMediaUrl } from './safe-media-url';

export type PhotographyGalleryProps = { heading?: string; children?: ReactNode };
export function PhotographyGallery({ heading = '', children }: PhotographyGalleryProps) {
	return (
		<section className="gallery-section wrap" data-photography-gallery>
			<h2>{heading}</h2>
			<div className="photography-grid">{children}</div>
		</section>
	);
}

export type PhotographyPhotographProps = { image?: ImageAsset; caption?: string };
export function PhotographyPhotograph({ image = { src: '', alt: '' }, caption = '' }: PhotographyPhotographProps) {
	const [open, setOpen] = useState(false);
	const [index, setIndex] = useState(0);
	const [photos, setPhotos] = useState<Array<{ src: string; alt: string }>>([]);
	const src = safeMediaUrl(image.src);
	const photo = { src, alt: image.alt ?? '' };
	return (
		<figure data-photography-photo>
			{src !== '' ? (
				<button
					className="photo"
					aria-label={`View photograph: ${photo.alt}`}
					onClick={(event) => {
						// Read rendered order so editor wrappers and drag reordering are respected.
						const root =
							event.currentTarget.closest('[data-photography-gallery]') ?? event.currentTarget.parentElement!;
						const buttons = Array.from(root.querySelectorAll<HTMLButtonElement>('button.photo'));
						setPhotos(
							buttons.map((button) => {
								const img = button.querySelector('img')!;
								return { src: img.getAttribute('src')!, alt: img.alt };
							}),
						);
						setIndex(buttons.indexOf(event.currentTarget));
						setOpen(true);
					}}
				>
					<Photo photo={photo} />
					<span className="view-photo" aria-hidden="true">
						View photograph ↗
					</span>
				</button>
			) : null}
			<figcaption>{caption}</figcaption>
			{open ? <Viewer photos={photos} index={index} onMove={setIndex} onClose={() => setOpen(false)} /> : null}
		</figure>
	);
}
