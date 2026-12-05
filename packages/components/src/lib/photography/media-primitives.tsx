'use client';
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type KeyboardEvent } from 'react';
import ReactMarkdown from 'react-markdown';
import { safeMediaUrl } from './safe-media-url';

type PhotographyPhoto = { src: string; alt: string };
const motionQuery = '(prefers-reduced-motion: reduce)';
export function Photo({ photo, eager = false }: { photo: PhotographyPhoto; eager?: boolean }) {
	return (
		<img
			src={photo.src}
			alt={photo.alt}
			loading={eager ? 'eager' : 'lazy'}
			fetchPriority={eager ? 'high' : undefined}
			decoding="async"
		/>
	);
}

export function subscribeMotion(onChange: () => void) {
	const preference = window.matchMedia(motionQuery);
	preference.addEventListener('change', onChange);
	return () => preference.removeEventListener('change', onChange);
}

export function motionSnapshot() {
	return window.matchMedia(motionQuery).matches;
}

export function serverMotionSnapshot() {
	return true;
}

export function Hero({
	photos,
	home,
	heading,
	eyebrow,
	location,
	video,
}: {
	photos: PhotographyPhoto[];
	home: boolean;
	heading: string;
	eyebrow: string;
	location: string;
	video: string;
}) {
	const [index, setIndex] = useState(0);
	const [paused, setPaused] = useState(false);
	const reduced = useSyncExternalStore(subscribeMotion, motionSnapshot, serverMotionSnapshot);
	const move = (step: number) => setIndex((current) => (current + step + photos.length) % photos.length);
	useEffect(() => {
		if (paused || reduced || photos.length < 2 || video !== '') return;
		const timer = window.setInterval(() => setIndex((current) => (current + 1) % photos.length), 6000);
		return () => window.clearInterval(timer);
	}, [paused, reduced, photos.length, video]);
	return (
		<section
			className={`hero-media ${home ? 'home-media' : 'portfolio-media'}`}
			aria-label={home ? 'Selected photography by Memories as Art' : 'Portfolio slideshow'}
		>
			<div className="hero-frames">
				{photos.map((photo, i) => (
					<figure
						key={photo.src}
						className={`hero-slide${i === index ? ' is-active' : ''}`}
						aria-hidden={i !== index}
						style={{ '--slide-image': `url("${photo.src}")` } as CSSProperties}
					>
						<Photo photo={photo} eager={i === 0} />
					</figure>
				))}
			</div>
			{video !== '' ? (
				<video
					className="hero-video"
					src={video}
					poster={photos[0]!.src}
					muted
					playsInline
					loop
					controls
					autoPlay={!reduced}
					preload="none"
					aria-label="Photography film"
					style={{ opacity: 1 }}
				/>
			) : null}
			{home ? (
				<div className="hero-caption">
					<p>{eyebrow}</p>
					<h1>
						<Markdown inline>{heading}</Markdown>
					</h1>
					<span>{location}</span>
				</div>
			) : null}
			<div className="media-controls">
				<button onClick={() => move(-1)} aria-label="Previous slide">
					←
				</button>
				<span className="media-count">
					{String(index + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}
				</span>
				<button onClick={() => move(1)} aria-label="Next slide">
					→
				</button>
				<button onClick={() => setPaused(!paused)} aria-label={paused ? 'Play slideshow' : 'Pause slideshow'}>
					<span aria-hidden="true">{paused ? '▶' : 'Ⅱ'}</span>
				</button>
			</div>
		</section>
	);
}

export function Viewer({
	photos,
	index,
	onClose,
	onMove,
}: {
	photos: PhotographyPhoto[];
	index: number;
	onClose: () => void;
	onMove: (index: number) => void;
}) {
	const dialog = useRef<HTMLDialogElement>(null);
	useEffect(() => {
		const element = dialog.current!;
		element.showModal();
		return () => element.close();
	}, []);
	const move = (step: number) => onMove((index + step + photos.length) % photos.length);
	const keyboard = (event: KeyboardEvent) => {
		if (event.key === 'Escape') onClose();
		if (event.key === 'ArrowLeft') move(-1);
		if (event.key === 'ArrowRight') move(1);
	};
	return (
		<dialog
			ref={dialog}
			className="lightbox"
			aria-label="Photograph viewer"
			onKeyDown={keyboard}
			onCancel={(event) => {
				event.preventDefault();
				onClose();
			}}
		>
			<button autoFocus className="lightbox-close" aria-label="Close photograph" onClick={onClose}>
				×
			</button>
			<img src={photos[index]!.src} alt={photos[index]!.alt} />
			<div className="lightbox-bar">
				<button onClick={() => move(-1)} aria-label="Previous photograph">
					←
				</button>
				<p className="lightbox-caption" aria-live="polite">
					{photos[index]!.alt}
				</p>
				<button onClick={() => move(1)} aria-label="Next photograph">
					→
				</button>
			</div>
		</dialog>
	);
}

export function InlineParagraph({ children }: { children?: React.ReactNode }) {
	return <>{children}</>;
}

export function Markdown({ children, inline = false }: { children: string; inline?: boolean }) {
	return (
		<ReactMarkdown components={inline ? { p: InlineParagraph } : undefined} urlTransform={safeMediaUrl}>
			{children}
		</ReactMarkdown>
	);
}
