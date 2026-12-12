import type { Content } from "./types";

export const en: Content = {
  meta: {
    title: "Drawings, estimate and scope of work from a design project",
    description:
      "Upload an interior design project and get the floor plan, electrical, plumbing, wall elevations and an estimate of materials and labour. Free at launch: the project is analysed by software built by design engineers.",
  },
  nav: {
    how: "How it works",
    deliverables: "What you get",
    audiences: "Who it's for",
    pricing: "Analysis",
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
    lead: "Software built by design engineers reads your design project — the crew works from a ready plan.",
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
        text: [
          "Half of the decisions usually get lost between the designer and the crew: the electrician recounts the points, the estimator guesses.",
          "We take the design project as the single source of truth: a vector PDF, a scan or photo of a drawing, a photo of the room with dimensions, or a text description.",
        ],
      },
      {
        label: "Reading",
        title: "AI reads, the engine checks",
        text: "AI takes the walls, openings and electrical points from the project, and the calculation engine checks them: the walls close and the dimensions agree. The rules of the analysis were written by design engineers from real sites. Within one working day.",
      },
      {
        label: "Questions",
        title: "What the project leaves out, we ask",
        text: "Heights, doors, the panel: whatever the design project does not say, we ask about instead of making it up. Every assumption is marked. Your part is just the answers.",
      },
      {
        label: "Model",
        title: "One model of the whole flat",
        text: "The analysis and your answers build a volume model: walls, openings, points and cable routes. You see where the wiring goes before the plaster is on.",
      },
      {
        label: "Drawings",
        title: "Drawings from the same model",
        text: "The floor plan, electrical, lighting, routes and elevations are built by the calculation engine, without AI. Change a dimension and every sheet updates at once.",
      },
      {
        label: "Estimate",
        title: "The estimate is counted from the drawing",
        text: "Material and labour quantities by stage and the scope of work for the crew, in the browser and in PDF. Prices come from your crew's rates.",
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
    title: "A complete technical set from one design project",
    lead: "Every sheet is built from one model: answer a question or fix a dimension and everything updates at once, with no gaps between drawings and estimate.",
    items: [
      { icon: "plan", title: "Floor plan", text: "Walls, openings and doors with dimensions, a room schedule and areas." },
      { icon: "socket", title: "Electrical", text: "Sockets, switches and lights with heights, breaker circuits and the panel layout." },
      { icon: "bulb", title: "Lighting plan", text: "Which switch turns on what, two-way switches, LED strips and their power supplies." },
      { icon: "route", title: "Wiring routes", text: "Wiring options: conduit, junction boxes or daisy chain, across the ceiling or along the walls. Compare and choose." },
      { icon: "drop", title: "Plumbing", text: "Water supply and drain points with a separate plumbing estimate." },
      { icon: "wall", title: "Wall and ceiling elevations", text: "Every wall seen from inside the room: offsets from the corner, heights from the floor, wall chases." },
      { icon: "sheet", title: "Estimate and scope of work", text: "Materials and labour by stage, a work list for the crew. An Excel file with formulas comes with the paid version." },
      { icon: "file", title: "PDF and DXF", text: "A full-size PDF album of the sheets for printing. DXF for AutoCAD and BricsCAD comes with the paid version." },
    ],
  },
  audiences: {
    eyebrow: "Who it's for",
    title: "Two modes, one project model",
    lead: "A homeowner needs to see what goes where, without the noise, and that is where we start. A studio runs many sites and needs the engineering detail; studios come next.",
    items: [
      {
        kind: "home",
        tag: "My renovation",
        title: "Your own flat or house",
        text: "A simple mode: see where the cables run and the sockets go before the plaster is on.",
        points: [
          "One project: your own flat or house",
          "A simple mode without engineering detail",
          "See where the wiring runs before it is hidden",
          "Quantities of materials and labour to compare crew quotes",
          "Pick the wiring option yourself",
        ],
        cta: "Start your renovation",
      },
      {
        kind: "studio",
        tag: "For studios · soon",
        title: "Design or renovation studio",
        text: "A workspace for the designer and the site manager: every project, an engineering mode and work with the client.",
        points: [
          "Many projects in one workspace",
          "Engineering mode: layers, circuits, cables, panel",
          "Clients join by invitation or access code",
          "Questions to the client and answers in the project",
          "Tasks and work acceptance",
          "Your own price list and studio details",
        ],
        cta: null,
      },
    ],
  },
  pricing: {
    eyebrow: "Project analysis",
    title: "Free at launch",
    lead: "For now, the analysis is free. A paid version with editable files comes later.",
    plans: [
      {
        tag: "Now",
        name: "Free version",
        price: "Free",
        text: "Upload the design project: the software analyses it and puts the set into your workspace.",
        points: [
          "Analysis rules written by design engineers",
          "What the project leaves out, we ask in your workspace",
          "Sheets in the browser and in PDF, marked “free version”",
        ],
        timing: "Within 1 working day",
        cta: "Upload a project",
      },
      {
        tag: "Soon",
        name: "Paid version",
        price: "Price to be announced",
        text: "For those who need editable files, and for studios.",
        points: [
          "DXF for AutoCAD and an Excel estimate with formulas",
          "Sheets without the “free version” mark",
          "Studios: many projects, clients and the crew",
        ],
        timing: null,
        cta: null,
      },
    ],
    footnote: "There is no payment yet. When the paid version is ready, its price will be here.",
  },
  principles: {
    eyebrow: "Principles",
    title: "How we check the drawings",
    items: [
      { title: "Dimensions only from the source", text: "The software never guesses by eye or counts tiles. No dimension means a question." },
      { title: "We don't fudge numbers", text: "If the walls don't close, we show the gap and ask which dimension is wrong." },
      { title: "Assumptions are visible", text: "Anything not taken from the project is marked on the sheet and in the list of assumptions." },
      { title: "One model, every sheet", text: "Drawings and estimate are drawn by a calculation engine, not a neural network: one model, sheets that never disagree." },
    ],
  },
  faq: {
    eyebrow: "FAQ",
    title: "Frequently asked questions",
    items: [
      {
        q: "Is it really free?",
        a: "Yes. At launch there is only the free version: the full set in the browser and in PDF, with sheets marked “free version”. DXF and Excel come with the paid version later.",
      },
      {
        q: "Does a neural network draw the drawings?",
        a: "No. AI reads the design project and takes the dimensions, openings and points from it. The drawings, estimate and scope of work are built by a calculation engine that checks that the walls close and the dimensions agree. The rules of the analysis were written by design engineers to take the routine off their own hands: carrying dimensions over, closing walls, measuring cable.",
      },
      {
        q: "Why use you if I can analyse the project with AI myself?",
        a: "You can, and it will do for a rough idea. But our analysis has been worked out on dozens of real projects and tested with installers on site. It covers what a design project leaves out: breaker ratings by load and cable, RCDs per circuit, point heights from the floor, routes by the standards. A plain AI chat does not close the walls or measure cable along the routes; our software was built by engineers to do exactly that.",
      },
      {
        q: "What files can I upload?",
        a: "A vector PDF, a scan or photo of a drawing, a photo of the room with dimensions written on it, a text description. Up to 100 MB per file. DWG and DXF input is in development: for now, save the drawing as a PDF.",
      },
      {
        q: "What about a hand sketch?",
        a: "No. We don't take dimensions or points from a hand drawing; we'll ask for a PDF drawing or a measured plan.",
      },
      {
        q: "How long does the analysis take?",
        a: "Up to one working day. You get an email when the set is ready.",
      },
      {
        q: "What about personal data?",
        a: "Better remove names, phone numbers and the address from the files before uploading. Even if they are there, we don't carry them into the drawings, questions or estimate.",
      },
      {
        q: "Can I open the drawings in AutoCAD?",
        a: "With the paid version, yes: the set exports to DXF for AutoCAD and BricsCAD, with layers, blocks and area fields kept. The free version gives you the browser view and PDF.",
      },
      {
        q: "What if something is missing from the project?",
        a: "We ask questions right in the project. You answer in your workspace, the answer goes into the model, the engine checks it and the sheets are rebuilt.",
      },
      {
        q: "What if I'm a studio?",
        a: "The project model and drawings are the same, but a studio works in engineering mode with many projects, clients and a crew. At launch only My renovation is open; studios come next.",
      },
    ],
  },
  cta: {
    title: "Send a design project, get a work plan",
    text: "Free: the software analyses the project within a working day.",
    button: "Upload a project",
  },
  footer: {
    tagline: "We know what's in the wall.",
    rights: "All rights reserved.",
  },
};
