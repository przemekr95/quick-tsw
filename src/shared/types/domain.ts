export type SectionId = 'mezczyzni';

export type SectionPath = `/${SectionId}`;

export type SponsorTier = 1 | 2 | 3;

export interface Sponsor {
  name: string;
  tier: SponsorTier;
  logoSrc?: string;
  websiteUrl?: string;
}

export interface Club {
  name: string;
  history: string;
  board: string[];
  sponsors: Sponsor[];
}

export type PatronTier = 1 | 2 | 3;

export interface Patron {
  name: string;
  tier: PatronTier;
  message?: string;
}

export type PlayerPosition = 'Rozgrywający' | 'Atakujący' | 'Przyjmujący' | 'Środkowy' | 'Libero';

export interface Player {
  id?: string;
  firstName: string;
  lastName: string;
  number: number;
  position: PlayerPosition;
  photoSrc: string;
  hoverPhotoSrc?: string;
  description?: string | null;
  profileUrl?: string;
}

export type StaffRole = 'Trener' | 'Statystyk';

export interface StaffMember {
  role: StaffRole;
  firstName: string;
  lastName: string;
  photoSrc: string;
  hoverPhotoSrc?: string;
}

export type CoordinatorRole = 'Koordynator sekcji' | 'Zastępca koordynatora';

export interface SectionCoordinator {
  role: CoordinatorRole;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  photoSrc: string;
  profileUrl?: string;
}

export interface TrainingSession {
  day: string;
  time: string;
}

export interface TrainingGroup {
  name: string;
  venue: string;
  address: string;
  mapUrl: string;
  sessions: TrainingSession[];
}

export interface ContactInfo {
  address: string;
  email: string;
  mapUrl: string;
  nip: string;
  krs: string;
  bankAccountNumber: string;
  bankAccountHolder: string;
  coordinators: SectionCoordinator[];
  trainingGroups: TrainingGroup[];
}

export interface HeroSlide {
  id: string;
  imageSrc: string;
  imageAlt: string;
  title: string;
  text: string;
  ctaLabel: string;
  ctaHref: string;
}

export interface ClubMatchCountdownItem {
  value: string;
  label: string;
}

export type MatchFormResult = 'W' | 'P' | '-';

export type MatchLocation = 'home' | 'away';

export interface SetScore {
  scored: number;
  conceded: number;
}

export interface MatchResult {
  sets: SetScore[];
}

export interface UpcomingMatch {
  id?: string;
  round?: number;
  opponent: string;
  competition: string;
  location: MatchLocation;
  matchDate: string;
  kickoffTime: string | null;
  venue?: string;
  result?: MatchResult;
}

export interface PlayedMatch extends UpcomingMatch {
  result: MatchResult;
}

export interface StandingsRow {
  position: number;
  team: string;
  played: number;
  points: number;
  setsWon: number;
  setsLost: number;
  smallPointsWon: number;
  smallPointsLost: number;
  isOwnTeam?: boolean;
  /** Ostatnie mecze od najstarszego, wpisywane ręcznie w panelu admina. */
  form?: MatchFormResult[];
}

export interface ClubLandingContent {
  heroHeading: string;
  heroSlides: HeroSlide[];
  recruitmentPaths: string[];
  matchForm: MatchFormResult[];
}

export type PartnershipTierKey = 'primary' | 'secondary' | 'tertiary';

export interface PartnershipTier {
  key: PartnershipTierKey;
  name: string;
  description: string;
  perks: string[];
}

export interface PartnershipContent {
  leadText: string;
  benefits: string[];
  tiers: PartnershipTier[];
  waysLeadText: string;
  ways: string[];
}
