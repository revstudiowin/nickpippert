export const BOOKING_URL =
  'https://link.nickpippert.com/widget/booking/SLDW3HvXTEsgKvlBJlBh'

export const COACHING_PAGE_URL = 'https://nickpippert.com/private-1-on-1-coaching'

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Approach', href: '#approach' },
  { label: 'Podcast', href: '#podcast' },
  { label: 'Testimonials', href: '#testimonials' },
] as const

export const LIFESTYLE_STORIES = [
  {
    id: 'mountain',
    num: '01',
    title: 'Tackling the Next Mountain',
    caption: 'Trail-ready knees, ankles, and endurance for steep ascents and long descents.',
    image: '/images/lifestyle-mountain.jpg',
    alt: 'Hiker ascending a sunlit mountain ridge with trekking poles',
  },
  {
    id: 'marathon',
    num: '02',
    title: 'Completing a Marathon',
    caption: 'Building resilient joints and tissue capacity so miles feel strong from start to finish.',
    image: '/images/lifestyle-marathon.jpg',
    alt: 'Runner striding down an open road at sunrise',
  },
  {
    id: 'travel',
    num: '03',
    title: 'Traveling Abroad',
    caption: 'Saying yes to cobblestone streets, long flights, and full days on your feet without hesitation.',
    image: '/images/lifestyle-travel.jpg',
    alt: 'Traveler with daypack walking along a sunlit coastal cobblestone walkway',
  },
  {
    id: 'family',
    num: '04',
    title: 'Playing With Grandchildren',
    caption: 'Getting down on the floor—and back up—with confidence, ease, and zero second-guessing.',
    image: '/images/lifestyle-family.jpg',
    alt: 'Grandfather smiling outdoors with his two grandchildren',
  },
] as const

export const APPROACH_PILLARS = [
  {
    num: '01',
    title: 'Physical Therapy',
    subtitle: 'Movement & Recovery',
    description:
      'A thoughtful approach to movement, recovery, and rebuilding confidence—identifying what holds you back so you can move past pain and setbacks.',
    image: '/images/hero-movement.jpg',
    alt: 'Focused lateral movement training in morning sunlight',
  },
  {
    num: '02',
    title: 'Strength Training',
    subtitle: 'Resilience & Capacity',
    description:
      'Building strength and resilience through purposeful training, bridging the gap between clinical rehab exercises and the demands of real life.',
    image: '/images/approach-strength.jpg',
    alt: 'Outdoor kettlebell strength training against natural rock formations',
  },
  {
    num: '03',
    title: 'Lifestyle Coaching',
    subtitle: 'The Bigger Picture',
    description:
      'Supporting the bigger picture so that progress connects with everyday life, personal goals, and the experiences you want to say yes to.',
    image: '/images/lifestyle-travel.jpg',
    alt: 'Active lifestyle and travel without physical hesitation',
  },
] as const

export const PODCAST_DATA = {
  eyebrow: 'PODCAST APPEARANCE',
  headline: "LET'S TALK ABOUT THE BIGGER PICTURE.",
  description:
    'Conversations around physical rehabilitation, mindset, training, sickness, and the things that shape how we move through life.',
  guestLine: 'Conversation with Ben Wendel',
  youtubeId: 'fNSVrEZCK1E',
  embedUrl:
    'https://www.youtube.com/embed/fNSVrEZCK1E?rel=0&showinfo=0&si=q36sHQUJPQo6Me6F&autoplay=1',
  watchUrl: 'https://www.youtube.com/watch?v=fNSVrEZCK1E',
  thumbnail: '/images/podcast-thumb.jpg',
  topics: [
    'Pain and Physical Rehab',
    'Mindset',
    'Training',
    'Sickness & Recovery',
  ],
} as const

export interface Testimonial {
  id: string
  name: string
  context: string
  highlight: string
  quote: string
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'marji',
    name: 'Marji',
    context: 'Torn Meniscus Recovery',
    highlight: 'Pain-free and doing almost 100% of activities without a knee brace.',
    quote:
      'Before I started PT with Nick, I had pain, discomfort, and a “shifting” sensation in my left knee from a torn meniscus. It primarily only felt stable when I wore my knee brace. When I met with Nick, we talked about the importance of getting to a point of not being dependent upon the brace by gradually building the strength of my knee through exercises at the therapy facility, as well as doing them daily at home. He took the time and made the effort to thoughtfully and carefully plan those exercises and movements. By following those, I am now pain-free and have no discomfort! I can do almost 100% of activities without the brace! I highly recommend working with Nick to achieve your goals.',
  },
  {
    id: 'kai',
    name: 'Kai',
    context: 'Sprained Knee Recovery',
    highlight: 'Back to running, hiking, and yoga in 4 weeks—feeling stronger than before.',
    quote:
      'Nick pushes you at the right level and makes sure the healing process is fun. He helped me recover from a sprained knee and in just 4 weeks I’m already back running, hiking and yoga. I feel even stronger than I was before!',
  },
  {
    id: 'jay',
    name: 'Jay',
    context: 'Arm & Strength Recovery',
    highlight: 'Back to lifting to muscle exhaustion, leading hunts, and hiking 14ers in Colorado.',
    quote:
      "I don't know how I would have gotten this far this fast without your help. Working with you was frickin amazing. I just want to sincerely thank you for everything you've done for me to learn, recoup, and recover. Thank you so much for being an excellent professional. Two weeks ago I attempted a workout and my left arm failed due to pain and weakness. Today I was able to lift to muscle exhaustion. Now I'm back to leading hunts with my family, working on my land, and hiking 14ers in Colorado. Thank you so much",
  },
]

export const SOCIAL_LINKS = [
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/dr.nickpippert/',
  },
  {
    name: 'YouTube',
    href: 'https://www.youtube.com/channel/UC9-70YAnvfXZGyQOQtHA8Ew',
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/dr-nick-pippert-pt-dpt-comt-a35b2279/',
  },
  {
    name: 'TikTok',
    href: 'https://www.tiktok.com/@dr.nickpippert',
  },
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/profile.php?id=61559805736745&sk=about',
  },
] as const
