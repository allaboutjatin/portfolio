export type ProjectCategory = 
  | 'all'
  | '3d-modeling'
  | 'vfx-simulation'
  | 'lookdev-lighting'
  | 'animation-rigging'
  | 'environments';

export type RenderPassType = 'beauty' | 'wireframe' | 'clay' | 'normal' | 'depth' | 'ao';

export interface ProjectItem {
  id: string;
  title: string;
  category: '3d-modeling' | 'vfx-simulation' | 'lookdev-lighting' | 'animation-rigging' | 'environments';
  categoryLabel: string;
  year: string;
  duration?: string;
  featured: boolean;
  isComingSoon?: boolean;
  comingSoonLabel?: string;
  heroImage: string;
  videoPreviewUrl?: string;
  youtubeId?: string;
  youtubeUrl?: string;
  breakdownYoutubeId?: string;
  breakdownYoutubeUrl?: string;
  passes: {
    beauty: string;
    wireframe: string;
    clay: string;
    normal: string;
    depth?: string;
    ao?: string;
  };
  polycount?: string;
  renderEngine: string;
  softwareStack: string[];
}

export interface SoftwareSkill {
  name: string;
  category: '3D & DCC' | 'VFX & Dynamics' | 'Rendering & Realtime' | 'Texturing & Sculpting' | 'Compositing & Code';
  level: number; // 0 to 100
  experienceYears: string;
  primaryUses: string[];
  iconSlug?: string;
}

export interface RecruiterInquiry {
  name: string;
  company: string;
  email: string;
  roleType: string;
  projectTimeline: string;
  workArrangement: string; // Remote, On-site, Hybrid, Relocation Ready
  message: string;
}
