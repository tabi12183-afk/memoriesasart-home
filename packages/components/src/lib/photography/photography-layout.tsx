import type { ReactNode } from 'react';
import { children, marked } from '../flow';

export type PhotographyContainerProps = { children?: ReactNode };

const layoutStyles = `
.site-root__html .maa-site .photography-main { display: grid; gap: var(--flow-rhythm-separate); min-width: 0; }
${children('.site-root__html .maa-site .photography-main')} { min-width: 0; margin: 0; }
.site-root__html .maa-site .photography-grid { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: var(--flow-rhythm-distinct); }
${children('.site-root__html .maa-site .photography-grid')} { min-width: 0; }
${marked('.site-root__html .maa-site .photography-grid', 'data-photography-photo')} { margin: 0; }
.site-root__html .maa-site .photography-grid .photo { width: 100%; border: 0; padding: 0; background: transparent; }
.site-root__html .maa-site .photography-grid .photo img { width: 100%; height: auto; }
.site-root__html .maa-site .photography-copy { margin: 0 auto; }
.site-root__html .maa-site .photography-testimonial { margin: 0; }
@media(max-width: 700px) { .site-root__html .maa-site .photography-grid { grid-template-columns: minmax(0,1fr); } }
`;

/** Site boundary owns the baseline; it does not own any page's content. */
export function PhotographyLayout({ children }: PhotographyContainerProps) {
	return (
		<div className="maa-site" data-flow="bleed">
			<style>{layoutStyles}</style>
			{children}
		</div>
	);
}

/** The layout places its single CMS Outlet here. */
export function PhotographyMain({ children }: PhotographyContainerProps) {
	return (
		<main id="main" className="photography-main">
			{children}
		</main>
	);
}
