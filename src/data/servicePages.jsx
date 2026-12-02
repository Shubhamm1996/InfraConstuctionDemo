import { Building2, DraftingCompass, HardHat, Sofa } from 'lucide-react';

export const servicePages = {
  construction: {
    title: 'Construction', icon: Building2, eyebrow: 'BUILT WITH CARE', accent: 'Built to last.',
    heading: <>Spaces that work.<br/><em>Structures that endure.</em></>,
    intro: 'Residential and commercial construction, guided by careful planning, clear coordination and attention to the details that matter.',
    image: 'photo-1600607687920-4e2a09cf159d', alt: 'Contemporary home with a landscaped approach',
    offerings: ['Residential construction', 'Commercial construction', 'Renovation and turnkey work', 'Construction coordination'],
    steps: [['01', 'Understand the brief', 'We discuss your site, needs, scope and priorities.'], ['02', 'Plan the work', 'We align the design intent, materials and execution approach.'], ['03', 'Build with care', 'Work is coordinated around the agreed scope and project needs.']],
    note: 'Project scope, schedule and deliverables are confirmed for each individual brief.'
  },
  infrastructure: {
    title: 'Infrastructure', icon: HardHat, eyebrow: 'FOUNDATIONS FOR EVERYDAY LIFE', accent: 'Made for what comes next.',
    heading: <>Infrastructure with<br/><em>purpose and precision.</em></>,
    intro: 'Civil works and infrastructure support for public and private sector projects, with a practical focus on planning, coordination and delivery.',
    image: 'photo-1486406146926-c627a92ad1ab', alt: 'Modern commercial building exterior',
    offerings: ['Civil works', 'Site development', 'Commercial and institutional works', 'Project coordination'],
    steps: [['01', 'Review the site', 'Understand the project requirements, site conditions and scope.'], ['02', 'Coordinate the plan', 'Bring the work sequence, technical needs and stakeholders together.'], ['03', 'Deliver the works', 'Coordinate execution with attention to quality and site requirements.']],
    note: 'Capabilities and project fit are reviewed against the requirements of each tender or brief.'
  },
  planning: {
    title: 'Planning & Design', icon: DraftingCompass, eyebrow: 'THOUGHTFUL FROM THE START', accent: 'A clearer way to build.',
    heading: <>Good projects begin<br/><em>with good planning.</em></>,
    intro: 'Thoughtful layouts and design coordination help turn an early idea into a clearer, more buildable direction.',
    image: 'photo-1600607687939-ce8a6c25118c', alt: 'Contemporary home with carefully planned spaces',
    offerings: ['Space planning', 'Concept layouts', 'Design coordination', 'Material and finish guidance'],
    steps: [['01', 'Share your ideas', 'Talk through how the space should feel and function.'], ['02', 'Explore options', 'Review layouts, design priorities and practical considerations.'], ['03', 'Prepare for execution', 'Coordinate the selected direction with the next project stage.']],
    note: 'Design scope and documentation are tailored to the project and agreed before work begins.'
  },
  interiors: {
    title: 'Interior Works', icon: Sofa, eyebrow: 'FINISHED WITH FEELING', accent: 'Every detail has a place.',
    heading: <>Interiors that feel<br/><em>like they belong.</em></>,
    intro: 'Interior works that bring materials, finishes and practical details together to make a space feel considered and complete.',
    image: 'photo-1600210492486-724fe5c67fb0', alt: 'Warm contemporary living room interior',
    offerings: ['Residential interiors', 'Commercial interiors', 'Material and finish selection', 'Interior execution and renovation'],
    steps: [['01', 'Define the space', 'Share the way you use the space and what you want to improve.'], ['02', 'Choose a direction', 'Discuss finishes, materials, layout and the overall feel.'], ['03', 'Bring it together', 'Coordinate the interior work through to the agreed finish.']],
    note: 'Materials, specifications and execution scope are selected to suit each project.'
  }
};
