import { ProjectItem, SoftwareSkill } from '../types';
import f1SunsetThumbnail from '../assets/images/f1_car_sunset_1787301512500.jpg';

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'project-redline',
    title: 'PROJECT REDLINE',
    category: 'lookdev-lighting',
    categoryLabel: 'Automotive Cinematic & LookDev',
    year: '2025 - 2026',
    duration: '6 Weeks',
    featured: true,
    heroImage: 'https://img.youtube.com/vi/FTV57q6M0j4/maxresdefault.jpg',
    videoPreviewUrl: 'https://img.youtube.com/vi/FTV57q6M0j4/maxresdefault.jpg',
    youtubeId: 'FTV57q6M0j4',
    youtubeUrl: 'https://youtu.be/FTV57q6M0j4',
    breakdownYoutubeId: 'T4Y2TXVtlW4',
    breakdownYoutubeUrl: 'https://youtu.be/T4Y2TXVtlW4',
    passes: {
      beauty: 'https://img.youtube.com/vi/FTV57q6M0j4/maxresdefault.jpg',
      clay: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=1400&q=80',
      wireframe: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=1400&q=80',
      normal: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=1400&q=80',
      depth: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=1400&q=80',
      ao: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=1400&q=80'
    },
    renderEngine: 'Unreal Engine 5.6',
    softwareStack: [
      'Unreal Engine 5',
      'Autodesk Maya',
      'Adobe Photoshop',
      'Adobe Premiere Pro',
      'Sketchfab',
      'Ableton Live Suite 12',
      'Quixel Megascans'
    ]
  },
  {
    id: 'mexicana-desert-fuel',
    title: 'MEXICANA',
    category: 'environments',
    categoryLabel: 'Automotive & Environment Cinematic',
    year: '2025',
    duration: '4 Weeks',
    featured: true,
    heroImage: 'https://img.youtube.com/vi/c7j6qtnMbQU/maxresdefault.jpg',
    videoPreviewUrl: 'https://img.youtube.com/vi/c7j6qtnMbQU/maxresdefault.jpg',
    youtubeId: 'c7j6qtnMbQU',
    youtubeUrl: 'https://youtu.be/c7j6qtnMbQU',
    passes: {
      beauty: 'https://img.youtube.com/vi/c7j6qtnMbQU/maxresdefault.jpg',
      clay: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=1400&q=80',
      wireframe: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=1400&q=80',
      normal: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=1400&q=80',
      depth: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=1400&q=80'
    },
    renderEngine: 'Unreal Engine 5',
    softwareStack: [
      'Unreal Engine 5',
      'DaVinci Resolve Studio',
      'Adobe Premiere Pro',
      'Blender',
      'Sketchfab',
      'Autodesk Maya',
      'Adobe Photoshop'
    ]
  },
  {
    id: 'f1-unreal-cinematic',
    title: 'F1',
    category: 'lookdev-lighting',
    categoryLabel: 'Motorsport & Automotive Cinematic',
    year: '2026',
    duration: 'In Production',
    featured: true,
    isComingSoon: true,
    comingSoonLabel: 'COMING SOON',
    heroImage: f1SunsetThumbnail,
    passes: {
      beauty: f1SunsetThumbnail,
      clay: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=1400&q=80',
      wireframe: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=1400&q=80',
      normal: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=1400&q=80'
    },
    renderEngine: 'Unreal Engine 5.6',
    softwareStack: ['Unreal Engine 5.6', 'Autodesk Maya', 'Substance 3D Painter', 'SideFX Houdini', 'DaVinci Resolve']
  },
  {
    id: 'bharat-petroleum-bpcl',
    title: 'BHARAT PETROLEUM (BPCL)',
    category: 'vfx-simulation',
    categoryLabel: 'Commercial CGI & Brand Film',
    year: '2025',
    duration: '3 Weeks',
    featured: true,
    heroImage: 'https://img.youtube.com/vi/oQ7BbQ32yuE/maxresdefault.jpg',
    videoPreviewUrl: 'https://img.youtube.com/vi/oQ7BbQ32yuE/maxresdefault.jpg',
    youtubeId: 'oQ7BbQ32yuE',
    youtubeUrl: 'https://youtu.be/oQ7BbQ32yuE',
    passes: {
      beauty: 'https://img.youtube.com/vi/oQ7BbQ32yuE/maxresdefault.jpg',
      clay: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=1400&q=80',
      wireframe: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=1400&q=80',
      normal: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=1400&q=80'
    },
    renderEngine: 'Unreal Engine 5',
    softwareStack: [
      'Unreal Engine 5',
      'Adobe Premiere Pro',
      'Autodesk 3ds Max',
      'Autodesk Maya',
      'Autodesk AutoCAD',
      'Adobe Photoshop',
      'Quixel Megascans'
    ]
  },
  {
    id: 'the-lost-castle',
    title: 'THE LOST CASTLE',
    category: 'environments',
    categoryLabel: 'Environment Art & Cinematic Level Design',
    year: '2025',
    duration: '5 Weeks',
    featured: true,
    heroImage: 'https://img.youtube.com/vi/3OX753L0sIg/maxresdefault.jpg',
    videoPreviewUrl: 'https://img.youtube.com/vi/3OX753L0sIg/maxresdefault.jpg',
    youtubeId: '3OX753L0sIg',
    youtubeUrl: 'https://youtu.be/3OX753L0sIg',
    passes: {
      beauty: 'https://img.youtube.com/vi/3OX753L0sIg/maxresdefault.jpg',
      clay: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=1400&q=80',
      wireframe: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=1400&q=80',
      normal: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=1400&q=80',
      depth: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=1400&q=80'
    },
    renderEngine: 'Unreal Engine 5',
    softwareStack: [
      'Unreal Engine 5',
      'Adobe Photoshop',
      'Adobe Premiere Pro',
      'Quixel Megascans'
    ]
  },
  {
    id: 'the-beach',
    title: 'THE BEACH',
    category: 'environments',
    categoryLabel: 'Ocean Dynamics & Photoreal Environment',
    year: '2025',
    duration: '3 Weeks',
    featured: true,
    heroImage: 'https://img.youtube.com/vi/mwZ8coCUlPI/maxresdefault.jpg',
    videoPreviewUrl: 'https://img.youtube.com/vi/mwZ8coCUlPI/maxresdefault.jpg',
    youtubeId: 'mwZ8coCUlPI',
    youtubeUrl: 'https://youtu.be/mwZ8coCUlPI',
    passes: {
      beauty: 'https://img.youtube.com/vi/mwZ8coCUlPI/maxresdefault.jpg',
      clay: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=1400&q=80',
      wireframe: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=1400&q=80',
      normal: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=1400&q=80'
    },
    renderEngine: 'Unreal Engine 5',
    softwareStack: [
      'Unreal Engine 5',
      'Adobe Photoshop',
      'Adobe Premiere Pro',
      'Quixel Megascans'
    ]
  }
];

export const SOFTWARE_SKILLS: SoftwareSkill[] = [
  {
    name: 'Unreal Engine 5.5 / 5.6',
    category: 'Rendering & Realtime',
    level: 96,
    experienceYears: '3+ Years',
    primaryUses: ['Lumen & Nanite architectures', 'Sequencer cinematics & camera rigs', 'Movie Render Queue (MRQ)', 'Single Layer Water & RVT']
  },
  {
    name: 'Autodesk Maya',
    category: '3D & DCC',
    level: 95,
    experienceYears: '4 Years',
    primaryUses: ['Hard-surface Sub-D modeling', 'UV mapping / UDIM layout', 'Clean topology optimization', 'Scene layout & CAD conversion']
  },
  {
    name: 'SideFX Houdini 20',
    category: 'VFX & Dynamics',
    level: 92,
    experienceYears: '3 Years',
    primaryUses: ['FLIP fluid simulation', 'Sparse Pyro combustion', 'RBD Bullet destruction', 'VEX scripting & Solaris USD']
  },
  {
    name: 'Substance 3D Painter & Designer',
    category: 'Texturing & Sculpting',
    level: 94,
    experienceYears: '4 Years',
    primaryUses: ['Multi-UDIM automotive clearcoat shaders', 'Procedural grunge & weathering', 'Custom smart materials', 'Normal & curvature baking']
  },
  {
    name: 'Foundry Nuke / NukeX',
    category: 'Compositing & Code',
    level: 89,
    experienceYears: '3 Years',
    primaryUses: ['Multi-channel EXR comp', 'Cryptomatte relighting', 'Deep compositing', 'Camera projection & lens distortion']
  },
  {
    name: 'DaVinci Resolve Studio',
    category: 'Compositing & Code',
    level: 92,
    experienceYears: '3 Years',
    primaryUses: ['ACEScg color grading', 'Film stock emulation (Halation & Grain)', 'Audio sound design master', 'Commercial delivery exports']
  },
  {
    name: 'ZBrush',
    category: 'Texturing & Sculpting',
    level: 88,
    experienceYears: '3 Years',
    primaryUses: ['High-poly hard-surface booleans', 'Architectural stone detailing', 'Micro-pore alpha texturing']
  },
  {
    name: 'SpeedTree & Quixel Megascans',
    category: 'Rendering & Realtime',
    level: 90,
    experienceYears: '3 Years',
    primaryUses: ['Cinematic wind physics', 'Dynamic foliage generation', 'High-res photogrammetry asset integration']
  }
];

export const ARTIST_BIO = {
  name: 'Jatin Kumar',
  title: '3D Artist • Creative Technologist • Real-Time Technical Director',
  tagline: 'Unreal Engine 5, Houdini & Real-Time Cinematic Workflows',
  status: 'Open to full-time & freelance opportunities',
  email: 'k.jatinofficial@gmail.com',
  location: 'Noida, India',
  artstation: 'https://www.artstation.com/allaboutjatin',
  degree: '3D Animation, VFX and CGI',
  gradYear: 'Production Ready',
  awards: [
    'Over 4+ Years High-Profile Broadcast & Digital Media Production Experience',
    'Production Lead for Studios with 1.5M+ Digital Audience & Subscribers',
    'Coverage of National-Level Events & Renowned Public Figures'
  ],
  bioText: `Hi, I’m Jatin 👋

a 3D Artist, creative technologist, and that multitalented guy in your organisation who somehow ends up knowing a little bit of everything.

My main focus is Unreal Engine 5, Houdini, and real-time cinematic workflows 🎬✨. I enjoy building environments, creating cinematic experiences, developing procedural assets, and exploring VFX and technical workflows for interactive and cinematic projects.

Before moving into 3D, I spent 4+ years in media production, working across live events, photography, videography, editing, podcast production, and live streaming. I’ve had the opportunity to work with teams from News Nation, Zee News, Doordarshan, and other media organisations, while also working alongside news anchors and production professionals.

I’ve contributed to the production and coverage of national-level events attended by distinguished guests, including the former President of India, State Governors, Chief Ministers, Deputy Chief Ministers, Bollywood personalities, and other public figures.

I’m also part of a production studio with a combined audience of 1.5M+ followers and subscribers across multiple digital platforms. Working in that environment taught me how to handle tight deadlines, adapt quickly, collaborate across creative and technical teams, and ----- most importantly ----- figure things out when there isn’t a manual.

Outside of 3D, I’m comfortable with video production & post-production, PC hardware and software troubleshooting, and basic web development. They may not all be my primary specialisations, but having a broad technical and creative skill set has definitely made me a more versatile problem-solver.

For anything else feel free to drop me a DM or get in touch with me directly at k.jatinofficial@gmail.com 💌

🎯 Currently looking for:
Opportunities in Real-Time 3D, Unreal Engine, VFX, and cinematic production where I can contribute creatively, solve technical problems, learn from experienced artists, and hopefully become the multitalented guy you’re glad you hired. 🚀

📍 Noida, India
💼 Open to full-time & freelance opportunities
🎨 ArtStation: https://www.artstation.com/allaboutjatin

If you’re working in Unreal Engine, Houdini, VFX, real-time graphics, or cinematic production, let’s connect! 🤝`
};
