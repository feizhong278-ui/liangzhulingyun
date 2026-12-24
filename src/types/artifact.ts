export type ArtifactSlug = 'yucong' | 'taogui' | 'qibei' | 'caihu' | 'taoding';

export type ContentStatus = 'complete' | 'pending';

export interface Highlight {
  value: string;
  unit?: string;
  label: string;
}

export interface DetailImage {
  src: string;
  title: string;
  caption: string;
  alt: string;
}

export interface ArchiveSection {
  id: string;
  number: string;
  kicker: string;
  title: string;
  subtitle?: string;
  paragraphs: string[];
  processes?: string[];
  quote?: string;
  details?: DetailImage[];
  diagram?: 'square-circle';
  diagramCaption?: string;
}

export interface IpVideo {
  src: string;
  poster: string;
  subtitles?: string;
  aspectRatio?: string;
  duration?: number;
  captionNote?: string;
}

export interface DigitalIp {
  name: string;
  englishName?: string;
  gender?: string;
  role: string;
  status: 'ready' | 'pending';
  portrait?: string;
  quote?: string;
  intro?: string;
  video?: IpVideo;
  transcript?: string;
  transcriptNote?: string;
  pendingNote?: string;
}

export interface ArtifactVisual {
  src: string;
  alt: string;
  kind: 'photograph' | 'illustration';
  status: 'provided' | 'placeholder';
  note?: string;
  details?: DetailImage[];
  pattern: string;
  accent: string;
  accentName: string;
}

export interface BasicInfoField {
  label: string;
  value: string;
}

export interface ArtifactSource {
  label: string;
  note: string;
}

export interface Artifact {
  slug: ArtifactSlug;
  order: number;
  seriesLabel: string;
  archiveCode: string;
  name: string;
  officialName?: string;
  englishName: string;
  tagline: string;
  summary: string;
  contentStatus: ContentStatus;
  contentNotice?: string;
  heroLine?: string;
  visual: ArtifactVisual;
  ip: DigitalIp;
  overview?: string[];
  overviewQuote?: string;
  highlights?: Highlight[];
  basicInfo?: BasicInfoField[];
  basicInfoNote?: string;
  sections?: ArchiveSection[];
  sources?: ArtifactSource[];
  cardAccent?: string;
}

export interface HomeCopy {
  cycleNote: string;
}
