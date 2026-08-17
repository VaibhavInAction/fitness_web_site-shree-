// Every word, price and phone number on the site lives here.
// Anything marked TODO must be replaced before launch.

export const site = {
  name: "Physique Lab",
  trainer: "Shrivatsa Ayachit",
  phone: "9405661741",
  phoneIntl: "919405661741", // used for wa.me links
  email: "TODO@physiquelab.in", // TODO
  city: "TODO_CITY", // TODO — appears in SEO titles, footer and schema
  address: "Gym address — to be added", // TODO
  mapsUrl: "https://maps.google.com", // TODO — Google Business Profile link
  instagram: "https://instagram.com/TODO", // TODO
  url: "https://physiquelab.in",
  tagline: "More than muscle.",
  intro:
    "Assessment-led personal training. Every program starts with measurement, not guesswork — so you know exactly what is changing and why.",
};

export const whatsappLink = (text = "Hi Shrivatsa, I'd like to book a free assessment.") =>
  `https://wa.me/${site.phoneIntl}?text=${encodeURIComponent(text)}`;

export const services = [
  {
    slug: "personal-training",
    title: "Personal Training",
    summary: "One-on-one coaching built around your body, your schedule and your starting point.",
    who: "Anyone who wants a program written for them instead of copied off the internet.",
    gets: [
      "Full movement and posture assessment",
      "Program written for your goal and equipment",
      "Every session coached in person, form corrected live",
      "Progress reviewed and the plan adjusted monthly",
    ],
  },
  {
    slug: "strength-conditioning",
    title: "Strength & Conditioning",
    summary: "Get stronger, move faster, last longer — structured across training blocks.",
    who: "Athletes and anyone who wants performance, not just appearance.",
    gets: [
      "Strength testing to set honest starting loads",
      "Periodised blocks instead of random workouts",
      "Conditioning matched to your sport or work demands",
      "Load tracked session by session",
    ],
  },
  {
    slug: "fat-loss",
    title: "Fat Loss & Body Transformation",
    summary: "Lose fat, keep muscle, and learn how to hold the result once you get there.",
    who: "People who have lost weight before and put it back on.",
    gets: [
      "Body composition and measurements at the start",
      "Training built to protect muscle while you lose fat",
      "Practical nutrition guidance, no crash diets",
      "Monthly reassessment with photos and numbers",
    ],
  },
  {
    slug: "rehabilitation",
    title: "Rehabilitation",
    summary: "Return to training after injury, at a pace your body will actually accept.",
    who: "Anyone cleared by a doctor or physiotherapist who needs a bridge back to full training.",
    gets: [
      "Screening of the affected area and everything around it",
      "Graded loading — start light, progress on evidence",
      "Coordination with your physiotherapist where needed",
      "Return-to-training checkpoints, not guesswork",
    ],
    note: "Not a substitute for medical treatment. Consult your physician before starting.",
  },
  {
    slug: "mobility",
    title: "Mobility & Functional Training",
    summary: "Move properly. Stiff hips and locked shoulders limit everything you do above them.",
    who: "Desk workers, older trainees, and lifters stalled by restricted positions.",
    gets: [
      "Joint-by-joint range assessment",
      "Daily mobility work that takes ten minutes",
      "Strength through the new range so it holds",
      "Retested so you can see the change",
    ],
  },
  {
    slug: "lifestyle-coaching",
    title: "Lifestyle & Wellbeing Coaching",
    summary: "The training is one hour. This is about the other twenty-three.",
    who: "People whose sleep, stress and eating undo their training.",
    gets: [
      "Habit audit — sleep, steps, food, stress",
      "One change at a time, tracked weekly",
      "Guidance over WhatsApp between sessions",
      "Built around your actual routine",
    ],
  },
];

export const philosophy = [
  {
    title: "Measure first",
    body: "Every client starts with an assessment — movement, strength, measurements, history. No program is written before that.",
  },
  {
    title: "Train the person",
    body: "Two people with the same goal rarely need the same plan. Injuries, schedule and experience change everything.",
  },
  {
    title: "Prove it worked",
    body: "Reassessment every month. If the numbers are not moving, the program changes — not your motivation.",
  },
];

// TODO — replace with real client results. Written consent required for every photo.
export const results = [
  { name: "Client name", detail: "Result and duration — to be added." },
  { name: "Client name", detail: "Result and duration — to be added." },
  { name: "Client name", detail: "Result and duration — to be added." },
];

// TODO — replace with real testimonials. Written consent required.
export const testimonials = [
  { name: "Client name", text: "Client testimonial — to be added." },
  { name: "Client name", text: "Client testimonial — to be added." },
];

// TODO — fill in real prices.
export const packages = [
  {
    name: "Starter",
    price: "₹___",
    per: "per month",
    sessions: "12 sessions",
    features: ["Free assessment", "Custom program"],
    excluded: ["Nutrition guidance", "WhatsApp support", "Monthly reassessment"],
    featured: false,
  },
  {
    name: "Transformation",
    price: "₹___",
    per: "per month",
    sessions: "20 sessions",
    features: [
      "Free assessment",
      "Custom program",
      "Nutrition guidance",
      "WhatsApp support",
      "Monthly reassessment",
    ],
    excluded: [],
    featured: true,
  },
  {
    name: "Elite",
    price: "₹___",
    per: "per month",
    sessions: "Unlimited sessions",
    features: [
      "Free assessment",
      "Custom program",
      "Nutrition guidance",
      "24/7 WhatsApp support",
      "Monthly reassessment",
    ],
    excluded: [],
    featured: false,
  },
];

// TODO — replace with Shrivatsa's real certifications.
export const certifications = [
  { name: "Certification name", body: "Issuing body", year: "Year" },
  { name: "Certification name", body: "Issuing body", year: "Year" },
];

// TODO — 150 words, first person, why he started.
export const bio = [
  "Shrivatsa's story goes here, in his own words — why he started coaching, what he believes about training, and the kind of people he works best with.",
  "Second paragraph: experience, the clients he has worked with, and what a first session actually looks like.",
];

export const goals = [
  "Fat loss",
  "Build muscle",
  "Strength & performance",
  "Injury rehabilitation",
  "Mobility & posture",
  "General fitness",
];

export const times = ["Early morning", "Morning", "Afternoon", "Evening", "Night"];
