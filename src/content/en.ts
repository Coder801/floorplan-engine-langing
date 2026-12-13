import type { Content } from "./types";

export const en: Content = {
  meta: {
    title: "Drawings, estimate and scope of work from a design project",
    description:
      "Upload an interior design project and get the floor plan, electrical, plumbing, wall elevations and an estimate of materials and labour. The project is analysed by software built by design engineers. It's free at launch.",
  },
  nav: {
    deliverables: "What you get",
    audiences: "Who it's for",
    faq: "FAQ",
    signIn: "Sign in",
    close: "Close",
    language: "Language",
    sections: "Page sections",
  },
  theme: { system: "Theme: system", light: "Theme: light", dark: "Theme: dark" },
  hero: {
    eyebrow: "Technical documentation for renovation",
    title: "Drawings and an estimate from your design project",
    lead: "Software built by engineers reads your project, so your crew gets a plan they can work from.",
    primary: "Upload a project",
    secondary: "How it works",
    facts: ["Free at launch", "Analysis takes up to 1 working day"],
    scroll: "Scroll down",
  },
  story: {
    label: "A project's way: from the design project to the estimate",
    file: "design-project.pdf",
    chapters: [
      {
        label: "Input",
        title: "We start with your design project",
        text: "A PDF, a scan or photo of a drawing, even a room photo with dimensions will do.",
      },
      {
        label: "Reading",
        title: "We read the project and check it",
        text: "AI finds the walls, openings and sockets, and the engine checks that the dimensions add up.",
      },
      {
        label: "Questions",
        title: "What the project leaves out, we ask about",
        text: "We don't make up dimensions. All you do is answer the questions.",
      },
      {
        label: "Model",
        title: "The whole flat in one model",
        text: "See where the wiring goes before the plaster is on.",
      },
      {
        label: "Drawings",
        title: "Drawings are built from the same model",
        text: "Change a dimension and every sheet updates.",
      },
      {
        label: "Estimate",
        title: "The estimate is counted from the drawing",
        text: "Materials and labour are split by stage. Prices come from your crew's rates.",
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
    note: "An example: the quantities are taken from the drawing.",
  },
  deliverables: {
    eyebrow: "The document set",
    title: "What you get from one project",
    lead: "Every sheet is built from one model, so the dimensions on them agree.",
    items: [
      { icon: "plan", title: "Floor plan", text: "Walls, openings, dimensions and areas." },
      { icon: "socket", title: "Electrical", text: "Points with heights, circuits and the panel." },
      { icon: "bulb", title: "Lighting plan", text: "Which switch turns on what." },
      { icon: "route", title: "Wiring routes", text: "Several wiring options to choose from." },
      { icon: "drop", title: "Plumbing", text: "Water and drain points with a separate estimate." },
      { icon: "wall", title: "Wall and ceiling elevations", text: "Every wall with offsets, heights and chases." },
      { icon: "sheet", title: "Estimate and scope of work", text: "Split by stage. Excel export comes with the paid version." },
      { icon: "file", title: "PDF and DXF", text: "PDF for print. DXF comes with the paid version." },
    ],
  },
  audiences: {
    eyebrow: "Two modes",
    title: "Homeowners first, studios next",
    lead: "Both modes work from the same project model.",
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
  faq: {
    eyebrow: "Before you upload",
    title: "Frequently asked questions",
    items: [
      {
        q: "Is it really free?",
        a: "Yes, while we launch. Sheets carry a “free version” mark. A paid version with DXF and an Excel estimate comes later; we'll announce its price separately. There's no payment on the site yet.",
      },
      {
        q: "Does a neural network draw the drawings?",
        a: "No. AI only reads the project; a calculation engine builds the drawings and the estimate.",
      },
      {
        q: "Where do the dimensions come from?",
        a: "Only from the project. If one is missing, we ask you; if the walls don't close, we show you where. Anything not taken from the project is marked on the sheet.",
      },
      {
        q: "Why not analyse the project in an AI chat?",
        a: "A chat won't close the walls or count metres of cable. Our analysis has been worked out on dozens of real projects.",
      },
      {
        q: "What files work?",
        a: "A PDF, scan or photo of a drawing, a room photo with dimensions or a text description, up to 100 MB. DWG and DXF input is still in development. We can't read hand sketches.",
      },
      {
        q: "How long does it take?",
        a: "Up to one working day. We'll email you when the set is ready.",
      },
      {
        q: "Do I need a password?",
        a: "No. You sign in with a one-time code from an email, or through Telegram. We don't ask for your name or address, only an email or your Telegram phone number, so you can sign in and get emails about your project.",
      },
      {
        q: "What about personal data?",
        a: "Better remove names, phone numbers and the address from the file before uploading. We don't carry them into the drawings or the estimate.",
      },
    ],
  },
  cta: {
    title: "Upload your design project and get a work plan for your crew",
    text: "All you need is an email or Telegram.",
    button: "Upload a project",
  },
  footer: {
    tagline: "We know what's in the wall.",
    rights: "All rights reserved.",
  },
};
