import type { Content } from "./types";

export const en: Content = {
  meta: {
    title: "Drawings, estimate and scope of work from a design project",
    description:
      "Upload an interior design project and get the floor plan, electrical, plumbing, wall elevations and an estimate of materials and labour. Free at launch: the project is analysed by software built by design engineers.",
  },
  nav: {
    deliverables: "What you get",
    audiences: "Who it's for",
    pricing: "Pricing",
    faq: "FAQ",
    signIn: "Sign in",
    close: "Close",
    language: "Language",
    sections: "Page sections",
  },
  theme: { system: "Theme: system", light: "Theme: light", dark: "Theme: dark" },
  hero: {
    eyebrow: "Technical documentation for renovation",
    title: "From a design project to drawings and an estimate",
    lead: "Software built by engineers reads your project — the crew gets a ready plan.",
    primary: "Upload a project",
    secondary: "How it works",
    facts: ["Free at launch", "Analysis within 1 working day"],
    scroll: "Scroll down",
  },
  story: {
    label: "A project's way: from the design project to the estimate",
    file: "design-project.pdf",
    chapters: [
      {
        label: "Input",
        title: "One entry point — your design project",
        text: "A PDF, a scan or photo of a drawing, or a room photo with dimensions to start from.",
      },
      {
        label: "Reading",
        title: "AI reads, the engine checks",
        text: "AI finds the walls, openings and sockets. The engine checks that it all adds up.",
      },
      {
        label: "Questions",
        title: "What the project leaves out, we ask",
        text: "We ask instead of guessing. You just answer.",
      },
      {
        label: "Model",
        title: "One model of the whole flat",
        text: "See where the wiring goes before the plaster is on.",
      },
      {
        label: "Drawings",
        title: "Drawings from the same model",
        text: "Change a dimension and every sheet updates.",
      },
      {
        label: "Estimate",
        title: "The estimate is counted from the drawing",
        text: "Materials and labour by stage, priced at your crew's rates.",
      },
    ],
    sheet: {
      caption: "A sample design project sheet: furniture layout and finishes",
    },
    reading: { wall: "Wall · 4 500", window: "Window · 2 100", socket: "Socket", checked: "Matched to the source" },
    questions: [
      { q: "Ceiling height?", a: "2.70 m" },
      { q: "Where does the panel go?", a: "In the hall, by the door" },
      { q: "Bathroom door?", a: "Hinged, 70 cm" },
    ],
  },
  figure: {
    caption: "An electrical plan built from a design project",
    kitchen: "Kitchen",
    living: "Living room",
    bath: "Bath",
    hall: "Hall",
    panel: "Panel",
    livingArea: "24.3 m²",
    kitchenArea: "11.7 m²",
  },
  model: {
    caption: "A volume model of the same flat",
    cables: {
      light: { title: "Living room lighting", cable: "VVGng-LS 3×1.5 mm²", route: "ceiling run · 3.0 m" },
      socket: { title: "Living room sockets", cable: "VVGng-LS 3×2.5 mm²", route: "ceiling run · 7.8 m" },
    },
  },
  estimate: {
    caption: "Work and material quantities from the drawing",
    columns: { item: "Item", unit: "Unit", qty: "Qty" },
    sheets: [
      {
        title: "Rough-in works",
        rows: [
          { item: "Wall chasing", unit: "m", qty: "42" },
          { item: "Back box installation", unit: "pcs", qty: "11" },
          { item: "Cable run 3×2.5 mm²", unit: "m", qty: "64" },
          { item: "Cable run 3×1.5 mm²", unit: "m", qty: "38" },
          { item: "Panel mounting", unit: "pcs", qty: "1" },
        ],
      },
      {
        title: "Finishing works",
        rows: [
          { item: "Socket outlet fitting", unit: "pcs", qty: "8" },
          { item: "Light switch fitting", unit: "pcs", qty: "3" },
          { item: "Light fitting installation", unit: "pcs", qty: "4" },
          { item: "Panel assembly", unit: "pcs", qty: "1" },
        ],
      },
      {
        title: "Materials",
        rows: [
          { item: "Cable VVGng-LS 3×2.5 mm²", unit: "m", qty: "64" },
          { item: "Cable VVGng-LS 3×1.5 mm²", unit: "m", qty: "38" },
          { item: "Back box", unit: "pcs", qty: "11" },
          { item: "Socket outlet", unit: "pcs", qty: "8" },
          { item: "Light switch", unit: "pcs", qty: "3" },
          { item: "Distribution board", unit: "pcs", qty: "1" },
        ],
      },
    ],
    note: "An example. Quantities come from the drawing, prices from your crew's rates.",
  },
  deliverables: {
    eyebrow: "What you get",
    title: "A complete set from one project",
    lead: "Every sheet comes from one model, so nothing disagrees.",
    items: [
      { icon: "plan", title: "Floor plan", text: "Walls, openings, dimensions and areas." },
      { icon: "socket", title: "Electrical", text: "Points with heights, circuits and the panel." },
      { icon: "bulb", title: "Lighting plan", text: "Which switch turns on what." },
      { icon: "route", title: "Wiring routes", text: "Wiring options — you pick one." },
      { icon: "drop", title: "Plumbing", text: "Water and drain points with their own estimate." },
      { icon: "wall", title: "Wall and ceiling elevations", text: "Every wall: offsets, heights, chases." },
      { icon: "sheet", title: "Estimate and scope of work", text: "By stage. Excel in the paid version." },
      { icon: "file", title: "PDF and DXF", text: "PDF for print. DXF in the paid version." },
    ],
  },
  audiences: {
    eyebrow: "Who it's for",
    title: "Two modes, one project model",
    lead: "We start with homeowners. Studios come next.",
    items: [
      {
        kind: "home",
        tag: "My renovation",
        title: "Your own flat or house",
        text: "A simple mode without engineering detail.",
        points: [
          "See the wiring before the plaster",
          "Quantities to compare crews",
          "Pick the wiring yourself",
        ],
        cta: "Start your renovation",
      },
      {
        kind: "studio",
        tag: "For studios · soon",
        title: "Design or renovation studio",
        text: "Every project and client in one workspace.",
        points: [
          "Engineering mode: circuits, cables, panel",
          "Clients join by invitation",
          "Your own price list and details",
        ],
        cta: null,
      },
    ],
  },
  pricing: {
    eyebrow: "Project analysis",
    title: "Free at launch",
    lead: "A paid version comes later.",
    plans: [
      {
        tag: "Now",
        name: "Free version",
        price: "Free",
        text: "The set appears in your workspace.",
        points: [
          "Sheets in the browser and PDF, marked “free version”",
          "What the project leaves out, we ask in your workspace",
        ],
        timing: "Within 1 working day",
        cta: "Upload a project",
      },
      {
        tag: "Soon",
        name: "Paid version",
        price: "Price to be announced",
        text: "For editable files and for studios.",
        points: [
          "DXF and an Excel estimate",
          "Sheets without the “free version” mark",
        ],
        timing: null,
        cta: null,
      },
    ],
    footnote: "No payment yet.",
  },
  principles: {
    eyebrow: "Principles",
    title: "How we check the drawings",
    items: [
      { title: "Dimensions only from the source", text: "No dimension — we ask." },
      { title: "We don't fudge numbers", text: "Doesn't add up — we show it and ask." },
      { title: "Assumptions are visible", text: "Anything not from the project is marked." },
      { title: "One model, every sheet", text: "A calculation engine draws, not a neural network." },
    ],
  },
  faq: {
    eyebrow: "FAQ",
    title: "Frequently asked questions",
    items: [
      {
        q: "Is it really free?",
        a: "Yes, at launch. Sheets are marked “free version”. DXF and Excel come with the paid version later.",
      },
      {
        q: "Does a neural network draw the drawings?",
        a: "No. AI only reads the project. A calculation engine builds the drawings and estimate.",
      },
      {
        q: "Why not analyse the project in an AI chat?",
        a: "A chat doesn't close walls or measure cable. Our analysis is worked out on dozens of real projects.",
      },
      {
        q: "What files work?",
        a: "A PDF, scan or photo of a drawing, a room photo with dimensions or a text description, up to 100 MB. DWG and DXF input is in development. Hand sketches can't be read.",
      },
      {
        q: "How long does it take?",
        a: "Up to one working day. We'll email you.",
      },
      {
        q: "Do I need a password?",
        a: "No. You sign in with a one-time code sent to your email, or through Telegram. We don't ask for your name or address: only an email or the phone from Telegram, for signing in and project emails.",
      },
      {
        q: "What about personal data?",
        a: "Better remove names, phones and the address before uploading. We don't carry them into the drawings or estimate.",
      },
    ],
  },
  cta: {
    title: "Send a design project, get a work plan",
    text: "Free, within 1 working day.",
    button: "Upload a project",
  },
  footer: {
    tagline: "We know what's in the wall.",
    rights: "All rights reserved.",
  },
};
