import type { ImageSourcePropType } from 'react-native'

export type Project = {
  title: string
  summary: string
  description: string
  skills: string
  href: string
  // width/height are the image file's pixel size; background shows behind it while it loads
  image?: { source: ImageSourcePropType; width: number; height: number; background?: string }
}

export const SITE = {
  email: 'changamy@stanford.edu',
  github: 'https://github.com/chang-amy',
  copyright: '© 2026 by Amy Chang',
}

export const PHOTO = require('../../assets/images/photo.jpg')

// shown on its own, above the rest of the work
export const HIGHLIGHTED: Project[] = [
  {
    title: 'Laboratory Love',
    summary: 'A structured storytelling engine for multi-agent worlds.',
    description:
      'This is a deterministic story engine that keeps AI characters on a good story arc. Left alone, chatting agents drift away from the plot, so the engine sets the beats, deadlines and endings while the characters improvise inside them, all through a group chat interface. Hollow Pines is an interactive mystery game built to showcase the engine\'s capabilities.',
    skills: 'Game Design, AI Agents, Systems Design, UI/UX Design, Firebase',
    href: '/laboratory-love-poster.pdf',
    image: { source: require('../../assets/images/laboratory-love.webp'), width: 1080, height: 1440, background: '#130A35' },
  },
  {
    title: 'Armadillo Rush',
    summary: 'A top-down infinite runner where you roll and smash across an endless desert road.',
    description:
      'I designed and built the game in the Godot Engine, from the bounce-and-burst gameplay to the collectible armadillo and truck skins. Coming soon to the App Store.',
    skills: 'Game Design, Godot Engine, Mobile Game Development',
    href: 'https://armadillorush.app/',
    image: { source: require('../../assets/images/armadillo-rush.webp'), width: 1080, height: 1242, background: '#F8C068' },
  },
]

export const PROJECTS: Project[] = [
  {
    title: 'Little Journeys',
    summary: 'A gamified productivity app for families.',
    description:
      'As technical founder, I ran user interviews and prototype rounds. Launched free with no ads, with 7.59k impressions and a 5.0★ rating on the App Store.',
    skills: 'Technical Founder, React Native, Firebase, User Research, Game Design',
    href: 'https://littlejourneys.app/',
    image: { source: require('../../assets/images/little-journeys.webp'), width: 397, height: 710, background: '#5CC8F5' },
  },
  {
    title: 'Sage',
    summary: 'A social app revolutionizing post-retirement living using community gardening.',
    description:
      'My role involved interfacing with the local community to gather user interviews, conduct usability testing, create user profiles, and analyze collected data. I also worked on the rapid prototyping process from low to high fidelity.',
    skills: 'User Research, User Profiles, Figma, UI/UX design, Product Design',
    href: 'https://web.stanford.edu/class/cs147/projects23/DesigningforActiveLifestyles/Sage/',
    image: { source: require('../../assets/images/sage.webp'), width: 700, height: 401 },
  },
  {
    title: 'Brainiac',
    summary: 'A tabletop trivia game for building social connections.',
    description:
      'I led my team in designing and developing this product. This experience showcases my skills in the design thinking process, being able to take and iterate on feedback extensively.',
    skills: 'Rapid Prototyping and Iteration, Game Design, Visual Design, Product Design, Copywriting',
    href: 'https://mechanicsofmagic.com/2024/04/26/p1-final-writeup-brainiac-team-20/',
    image: { source: require('../../assets/images/brainiac.jpg'), width: 700, height: 785 },
  },
  {
    title: 'EduSketch',
    summary: 'A tool that uses AI to create visual learning aids for children with learning disabilities.',
    description:
      'Through interviews with elementary and middle school children with Down Syndrome, my team and I identified a way to leverage AI to support students with learning disabilities, many of whom are visual learners.',
    skills: 'Accessible Design, User Interviews, ChatGPT API, Figma',
    href: 'https://drive.google.com/file/d/1HQpQl2YynnBPNfUheAazAS-jp5qFe1K5/view?usp=sharing',
    image: { source: require('../../assets/images/edusketch.jpg'), width: 700, height: 484 },
  },
  {
    title: 'Habitat Hegemony',
    summary: 'A complex systems tabletop strategy game.',
    description:
      'I was both the lead product and visual designer on this project, giving me experience managing projects from a wide range of perspectives.',
    skills: 'Product Design, Visual Design, Game Design, Rapid Prototyping and Iteration, Copywriting',
    href: 'https://mechanicsofmagic.com/2023/12/12/p4-habitat-hegemony/',
    image: { source: require('../../assets/images/habitat-hegemony.webp'), width: 700, height: 700 },
  },
  {
    title: "Slime Slashin'",
    summary: 'A fast paced hack-n-slash that satisfies our secret urges to chop up cute slimes built using the Godot Engine.',
    description:
      'This is an independent Senior Project completed under the guidance of Christina Wodkte. I owned the project from ideation through development.',
    skills: 'Video Game Development & Design, GDScript, Independent Work',
    href: 'https://www.amychang.info/_files/ugd/bf947e_04c4a25e80434a3f93427a32e774a75e.pdf',
    image: { source: require('../../assets/images/slime-slashin.webp'), width: 700, height: 523 },
  },
  {
    title: 'Ben.College',
    summary: 'A college consultant company.',
    description:
      "I was brought on not just to redesign the company's website, but also to create a cohesive brand image. This fully fleshed out project highlights my attention to detail and capability to take on independent project.",
    skills: 'UI/UX design, Branding, Visual Design, Copywriting, SEO, Wix',
    href: 'https://www.ben.college/',
    image: { source: require('../../assets/images/ben-college.webp'), width: 700, height: 394 },
  },
  {
    title: 'AI Agents Play DnD',
    summary: 'Experimental research using a Dungeons and Dragons framework as an environment for AI agents.',
    description:
      'In this project, I explored the possibility of using the flexible yet defined Dungeons and Dragons ruleset to solve some of the biggest problems in the field of AI agents research.',
    skills: 'ChatGPT API, AI Agents and Simulations, Python, GitHub',
    href: 'https://github.com/chang-amy/agents-play-dnd',
    image: { source: require('../../assets/images/dnd-agents.webp'), width: 700, height: 420 },
  },
]

export const RESEARCH: Project[] = [
  {
    title: 'The Death of Chevron',
    summary: 'A paper on the dangerous implications of overturning Chevron deference for AI regulation.',
    description:
      'I argue that Loper Bright Enterprises v. Raimondo, which ended Chevron deference, leaves AI regulation especially exposed because the laws that would govern it are vague or missing. The paper examines how entrenchment and regulatory gaps grow with AI\'s pace and complexity, and why Congress needs to act.',
    skills: 'Policy Research, AI Governance, Administrative Law',
    href: '/the-death-of-chevron.pdf',
    image: { source: require('../../assets/images/death-of-chevron.webp'), width: 1050, height: 630 },
  },
  {
    title: 'HireGuard',
    summary: 'A human-in-the-loop system that flags suspicious job applicant profiles for moderator review.',
    description:
      "For Stanford's CS 152 Trust and Safety course, my team and I built a pipeline that flags fake, stolen, or AI-generated applicant profiles and routes them to human moderators rather than rejecting anyone automatically.",
    skills: 'Trust and Safety, Policy Writing, Machine Learning, BERT, Model Evaluation',
    href: '/hireguard-poster.pdf',
    image: { source: require('../../assets/images/hireguard.webp'), width: 1050, height: 630 },
  },
  {
    title: 'AI Personas on Bluesky',
    summary: 'A study of how AI-generated adult personas on Bluesky behave and coordinate.',
    description:
      "For Stanford's CS 356, my team and I collected accounts posting adult-labeled media on Bluesky, flagged the ones that look AI-generated, and linked accounts by shared images, captions, links, timing and interactions. Graph clustering surfaced 986 coordinated clusters, 44% of them backed by two or more kinds of signal.",
    skills: 'Trust and Safety, Data Collection, Network Analysis, Research Writing',
    href: '/bluesky-ai-personas.pdf',
    image: { source: require('../../assets/images/bluesky-personas.webp'), width: 1050, height: 630 },
  },
]
