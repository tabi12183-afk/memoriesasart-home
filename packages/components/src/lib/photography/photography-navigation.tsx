'use client';
import { useId, useState } from 'react';
import type { ImageAsset } from '@stormycms/core';
import { safeHref } from '../safe-href';
import { safeMediaUrl } from './safe-media-url';

export type PhotographyHeaderProps = {
	brandName?: string;
	logo?: ImageAsset;
	studioLinks?: Record<string, string>;
	clientLinks?: Record<string, string>;
};

export function PhotographyHeader({
	brandName = 'Memories as Art',
	logo = { src: '' },
	studioLinks = {},
	clientLinks = {},
}: PhotographyHeaderProps) {
	const [open, setOpen] = useState(false);
	const menuId = useId();
	const src = safeMediaUrl(logo.src);
	return (
		<>
			<a className="skip-link" href="#main">
				Skip to content
			</a>
			<header className="site-header">
				<nav className="header-links" aria-label="Studio">
					{Object.entries(studioLinks).map(([label, href]) => (
						<a key={label} href={safeHref(href)}>
							{label}
						</a>
					))}
				</nav>
				<a className="brand" href="/" aria-label={`${brandName} home`}>
					<span className="brand-window">
						{src !== '' ? <img src={src} width={1254} height={1254} alt={brandName} /> : brandName}
					</span>
				</a>
				<nav className="header-links right" aria-label="Get in touch">
					{Object.entries(clientLinks).map(([label, href]) => (
						<a key={label} href={safeHref(href)}>
							{label}
						</a>
					))}
				</nav>
				<button
					className="menu-toggle"
					aria-label="Menu"
					aria-expanded={open}
					aria-controls={menuId}
					onClick={() => setOpen(!open)}
				>
					Menu <span aria-hidden="true">☰</span>
				</button>
			</header>
			<nav id={menuId} className="site-menu" aria-label="Main menu" hidden={!open}>
				{Object.entries({ ...studioLinks, ...clientLinks }).map(([label, href]) => (
					<a key={label} href={safeHref(href)} onClick={() => setOpen(false)}>
						{label}
					</a>
				))}
			</nav>
		</>
	);
}

export type PhotographyFooterProps = {
	brandName?: string;
	tagline?: string;
	serviceArea?: string;
	copyright?: string;
	links?: Record<string, string>;
	socialLinks?: Record<string, string>;
};

export function PhotographyFooter({
	brandName = 'Memories as Art',
	tagline = '',
	serviceArea = '',
	copyright = '',
	links = {},
	socialLinks = {},
}: PhotographyFooterProps) {
	return (
		<footer className="site-footer">
			<div className="footer-main">
				<a className="footer-name" href="/">
					{brandName}
				</a>
				<p>
					{tagline}
					<br />
					{serviceArea}
				</p>
				<nav aria-label="Studio links">
					{Object.entries(links).map(([label, href]) => (
						<a key={label} href={safeHref(href)}>
							{label}
						</a>
					))}
				</nav>
			</div>
			<div className="footer-bottom">
				<small>{copyright}</small>
				<nav aria-label="Social media">
					{Object.entries(socialLinks).map(([label, href]) => (
						<a key={label} href={safeHref(href)}>
							{label}
						</a>
					))}
				</nav>
			</div>
		</footer>
	);
}
