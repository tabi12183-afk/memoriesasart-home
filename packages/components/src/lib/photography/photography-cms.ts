import { withCMS, type CMSExportsMap } from '@stormycms/react/cms';
import { PhotographyLayout, PhotographyMain } from './photography-layout';
import { PhotographyHeader, PhotographyFooter } from './photography-navigation';
import {
	PhotographyImage,
	PhotographyHero,
	PhotographyIntro,
	PhotographyCopy,
	PhotographyTestimonial,
	PhotographyCTA,
} from './photography-sections';
import { PhotographySessionGrid, PhotographySessionCard } from './photography-sessions';
import { PhotographyGallery, PhotographyPhotograph } from './photography-gallery';

const input = (prop: string, label: string, defaultValue = label) => ({
	prop,
	label,
	field: 'input' as const,
	defaultValue,
});
const textarea = (prop: string, label: string) => ({ prop, label, field: 'textarea' as const, defaultValue: '' });
const image = (prop: string, label: string) => ({
	prop,
	label,
	field: 'image' as const,
	defaultValue: { src: '', alt: '' },
});
const links = (prop: string, label: string) => ({ prop, label, field: 'keyValueList' as const, defaultValue: '' });

export const photographySections = [
	'PhotographyImage',
	'PhotographyHero',
	'PhotographyIntro',
	'PhotographyCopy',
	'PhotographySessionGrid',
	'PhotographyGallery',
	'PhotographyTestimonial',
	'PhotographyCTA',
];

export const photographyCMS = {
	PhotographyImage: withCMS(
		{
			export: 'PhotographyImage',
			label: 'Story photograph',
			fields: [image('image', 'Photograph'), input('caption', 'Caption', '')],
			noChildren: true,
		},
		PhotographyImage,
	),
	PhotographyLayout: Object.assign(
		withCMS(
			{
				export: 'PhotographyLayout',
				label: 'Photography site layout',
				fields: [],
				validChildren: ['PhotographyHeader', 'PhotographyMain', 'PhotographyFooter'],
			},
			PhotographyLayout,
		),
		{ layoutOnly: true, unique: true },
	),
	PhotographyMain: Object.assign(
		withCMS(
			{
				export: 'PhotographyMain',
				label: 'Page content outlet',
				fields: [],
				validParents: ['PhotographyLayout'],
				validChildren: ['Outlet', ...photographySections],
			},
			PhotographyMain,
		),
		{ layoutOnly: true, unique: true },
	),
	PhotographyHeader: Object.assign(
		withCMS(
			{
				export: 'PhotographyHeader',
				label: 'Studio header',
				fields: [
					input('brandName', 'Studio name'),
					image('logo', 'Studio logo'),
					links('studioLinks', 'Studio navigation'),
					links('clientLinks', 'Client navigation'),
				],
				validParents: ['PhotographyLayout'],
				noChildren: true,
			},
			PhotographyHeader,
		),
		{ layoutOnly: true, unique: true },
	),
	PhotographyFooter: Object.assign(
		withCMS(
			{
				export: 'PhotographyFooter',
				label: 'Studio footer',
				fields: [
					input('brandName', 'Studio name'),
					input('tagline', 'Tagline'),
					input('serviceArea', 'Service area'),
					input('copyright', 'Copyright'),
					links('links', 'Studio links'),
					links('socialLinks', 'Social profiles'),
				],
				validParents: ['PhotographyLayout'],
				noChildren: true,
			},
			PhotographyFooter,
		),
		{ layoutOnly: true, unique: true },
	),
	PhotographyHero: withCMS(
		{
			export: 'PhotographyHero',
			label: 'Featured photograph',
			fields: [
				input('heading', 'Headline'),
				input('eyebrow', 'Introduction label'),
				input('location', 'Location'),
				image('image', 'Featured photograph'),
				input('video', 'Photography film URL', ''),
				links('photographs', 'Additional slide captions and image URLs'),
			],
			noChildren: true,
		},
		PhotographyHero,
	),
	PhotographyIntro: withCMS(
		{
			export: 'PhotographyIntro',
			label: 'Page introduction',
			fields: [
				input('heading', 'Headline'),
				input('eyebrow', 'Introduction label'),
				textarea('introduction', 'Introduction'),
			],
			noChildren: true,
		},
		PhotographyIntro,
	),
	PhotographyCopy: withCMS(
		{
			export: 'PhotographyCopy',
			label: 'Story section',
			fields: [
				input('heading', 'Section heading'),
				{ prop: 'content', label: 'Copy', field: 'markdown' as 'textarea', defaultValue: '' },
			],
			noChildren: true,
		},
		PhotographyCopy,
	),
	PhotographySessionGrid: withCMS(
		{
			export: 'PhotographySessionGrid',
			label: 'Session collection',
			fields: [input('heading', 'Collection heading')],
			validChildren: ['PhotographySessionCard'],
		},
		PhotographySessionGrid,
	),
	PhotographySessionCard: withCMS(
		{
			export: 'PhotographySessionCard',
			label: 'Session card',
			fields: [
				input('title', 'Session name'),
				textarea('description', 'Session description'),
				image('image', 'Session photograph'),
				input('href', 'Session page URL', '/inquire/'),
				input('label', 'Link label'),
			],
			validParents: ['PhotographySessionGrid'],
			noChildren: true,
		},
		PhotographySessionCard,
	),
	PhotographyGallery: withCMS(
		{
			export: 'PhotographyGallery',
			label: 'Photo gallery',
			fields: [input('heading', 'Gallery heading')],
			validChildren: ['PhotographyPhotograph'],
		},
		PhotographyGallery,
	),
	PhotographyPhotograph: withCMS(
		{
			export: 'PhotographyPhotograph',
			label: 'Gallery photograph',
			fields: [image('image', 'Photograph'), input('caption', 'Caption')],
			validParents: ['PhotographyGallery'],
			noChildren: true,
		},
		PhotographyPhotograph,
	),
	PhotographyTestimonial: withCMS(
		{
			export: 'PhotographyTestimonial',
			label: 'Client testimonial',
			fields: [
				input('heading', 'Section heading'),
				textarea('quote', 'Client quote'),
				input('author', 'Client name'),
				input('session', 'Session type'),
			],
			noChildren: true,
		},
		PhotographyTestimonial,
	),
	PhotographyCTA: withCMS(
		{
			export: 'PhotographyCTA',
			label: 'Session invitation',
			fields: [
				input('heading', 'Invitation'),
				input('label', 'Link label'),
				input('href', 'Destination URL', '/inquire/'),
			],
			noChildren: true,
		},
		PhotographyCTA,
	),
} satisfies CMSExportsMap;
