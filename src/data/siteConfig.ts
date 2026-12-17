import type { ProductPreviewMedia } from '../components/ProductPreview';
import { publicContact } from '../deployment/publicConfig';

export type ModuleStatus = 'Available on the App Store' | 'Field-tested prototype' | 'In development' | 'Planned' | 'Product preview';
export const brand = {
  name: 'PITAGRO',
  shortDescriptor: 'Practical Integrated Technology for Agriculture',
  platformName: 'PITAGRO products',
  logo: '/brand/pitagro-logo-header.png',
};
export const contactConfig = publicContact;
export const sampleRelease = {
  appStoreUrl: 'https://apps.apple.com/gb/app/pit-sample/id6815963001',
  status: 'Available on the App Store' as const,
  version: '1.0.3',
  storefronts: [
    { label: 'United Kingdom', code: 'gb' },
    { label: 'United States', code: 'us' },
    { label: 'Canada', code: 'ca' },
    { label: 'Mexico', code: 'mx' },
  ],
  subscriptionNote: 'A subscription is required to prepare new routes and start sampling. Plans and trial eligibility are shown in the App Store.',
};
export const scoutRelease = {
  appStoreUrl: 'https://apps.apple.com/app/id6819796122',
  status: 'Available on the App Store' as const,
  heading: 'PIT Scout is now on the App Store',
  blurb: 'Map your crop walk, pin photos and observations, record BBCH growth stages and share an A4 field visit report.',
};
export const scoutWorkflow = {
  heading: 'From crop walk to field report',
  steps: [
    {
      title: 'Walk & record',
      description: 'Pin photos and notes as you walk the field.',
      image: '/media/scout/walk-screen.jpg',
      alt: 'Field map with a crop walk and pinned observations.',
    },
    {
      title: 'Plan your route',
      description: 'Use Smart Track to plan a walk across contrasting NDVI zones where imagery is available.',
      image: '/media/scout/track-screen.jpg',
      alt: 'Smart Track route across areas of differing crop vigour.',
    },
    {
      title: 'Measure & count',
      description: 'Estimate leaf area from a photo or review a camera count.',
      image: '/media/scout/measure-screen.jpg',
      alt: 'Two leaves outlined in Scout with their estimated areas.',
    },
    {
      title: 'Share your report',
      description: 'Share or print an A4 report with photos, notes and a map.',
      image: '/media/scout/report-page.jpg',
      alt: 'Example A4 field visit report showing photographs and a route map.',
    },
  ],
};
// Only populate this with a real, owner-approved video.
export const mediaConfig = {
  sampleVideoUrl: '', // A brand film is not a PIT Sample application demonstration.
  brandFilmUrl: 'https://www.youtube.com/shorts/y0P5jZ_ilMw',
  youtubeUrl: 'https://www.youtube.com/@PITAgroUK',
  instagramUrl: 'https://www.instagram.com/pitagro.app/',
};

export type ProductModule = {
  id: string;
  name: string;
  status: ModuleStatus;
  icon?: string;
  summary: string;
  preview?: ProductPreviewMedia;
};

// Only use owner-approved product icons and media.
// Concept images must use kind: 'concept'; they are labelled as design previews.
export const productModules: ProductModule[] = [
  { id: 'sample', name: 'PIT Sample', status: sampleRelease.status, icon: '/brand/pit-sample-app-icon.jpg', summary: 'Guided sampling workflows with route planning, field guidance and records.' },
  { id: 'point', name: 'PIT Point', status: 'Field-tested prototype', icon: '/brand/pit-point-app-icon.jpg', summary: 'Precision navigation for reaching and revisiting important field locations.' },
  { id: 'lens', name: 'PITSense', status: 'In development', icon: '/brand/pit-sense-app-icon.jpg', summary: 'Crop and trial observation with PITCam. Soil-moisture and leaf-wetness monitoring are planned extensions.' },
  { id: 'sky', name: 'PIT Sky', status: 'Planned', icon: '/brand/pit-sky-app-icon.jpg', summary: 'Aerial crop observation and field mapping.' },
  { id: 'scout', name: 'PIT Scout', status: scoutRelease.status, icon: '/brand/pit-scout-app-icon.jpg', summary: 'Record field walks, photos and observations, then bring the visit together in a report.' },
  { id: 'yield', name: 'PIT Yield', status: 'In development', icon: '/brand/pit-yield-app-icon.jpg', summary: 'An early development direction focused on yield potential. Product details will follow.' },
  { id: 'support', name: 'PIT Support', status: 'In development', icon: '/brand/pit-support-icon.png', summary: 'Weather, agricultural information and market context to help plan fieldwork.' },
  { id: 'sport', name: 'PIT Sport', status: 'In development', icon: '/brand/pit-sport-icon.jpg', summary: 'Workout logging and FIELD FIT movement routines built around the agricultural working day.' },
  { id: 'strategy', name: 'PIT Strategy', status: 'In development', icon: '/brand/pit-strategy-icon.jpg', summary: 'An agricultural strategy game exploring crop rotation and field decisions through fictional farming scenarios.' },
];

export const hero = {
  eyebrow: 'Practical Integrated Technology for Agriculture',
  heading: 'Practical agricultural technology for real fieldwork.',
  blurb: 'Soil sampling, crop scouting and field intelligence \u2014 built around the way agricultural work actually happens.',
  primaryCtaLabel: 'Download PIT Sample', primaryCtaTarget: sampleRelease.appStoreUrl,
  supportingLine: 'Built in the UK. Designed for practical field use.',
  secondaryCtaLabel: 'Our products', secondaryCtaTarget: '#products',
};

export const sampleSection = {
  heading: 'Guided sampling. Clear records.',
  blurb: 'Plan a soil sampling route, follow it with GPS and keep a record of each visit. Version 1.0.3 adds sampling guidance for four US states and profiles for five Canadian provinces. In Mexico, you can configure soil fertility sampling and use the app in Mexican Spanish.',
  quickStart: [
    { title: 'Field', description: 'Select the field tool.' },
    { title: 'Boundary', description: 'Tap the centre of your field to generate its boundary automatically.' },
    { title: 'Route', description: 'Generate your sampling route automatically.' },
  ],
  methods: ['Whole Field (W-pattern)', 'Grid & Zone Sampling', 'PCN Sampling', 'Soil Mineral Nitrogen (SMN)', 'Plant Tissue Sampling'],
  steps: [
    { title: 'Plan', description: 'Prepare your sampling route before heading out.', image: '/media/workflow-plan.png', alt: 'Field map, notebook and laptop on a farm workbench.' },
    { title: 'Navigate', description: 'Follow the route through the field.', image: '/media/pitagro-hero-field.jpg', alt: 'A field operator using a phone among growing crops.' },
    { title: 'Sample', description: 'Collect soil samples along your route.', image: '/media/workflow-sample.png', alt: 'A soil core held in a metal sampling probe against a crop field.' },
    { title: 'Record', description: 'Keep a clear record of your sampling work.', image: '/media/pit-sample-screen.jpg', alt: 'Actual PIT Sample field and route screen.' },
  ],
};
// Temporary route view, explicitly NOT a saved Sampling Record.
export const recordPreview: ProductPreviewMedia = {
  src: '/media/pit-sample-screen.jpg', alt: 'Actual PIT Sample field and route screen, not a saved sampling record.',
  width: 588, height: 1280, kind: 'screenshot', caption: 'PIT Sample route view',
};
export const about = {
  heading: 'Built around the work.',
  paragraphs: [
    'PIT Agro develops practical agricultural technology around real field workflows. The project brings together field experience, agronomy and digital tools to make tasks such as soil sampling, crop scouting, monitoring and field data collection simpler, clearer and more consistent.',
    'Built in the UK, PIT Agro is being developed from practical field use rather than around technology for its own sake.',
  ],
};

