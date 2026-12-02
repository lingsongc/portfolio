// Stores verified project copy and editable case-study fields, with unknown facts left empty.
export type ProjectCaseStudy = {
    overview: string;
    problem: string;
    role: string;
    approach: string[];
    implementation: string[];
    results: string[];
    technologies: string[];
    screenshots: { src: string; alt: string; caption: string }[];
    links: { label: string; href: string }[];
};

export type Project = {
    id: string;
    name: string;
    summary: string;
    href: string;
    caseStudy: ProjectCaseStudy;
};

export const projects: Project[] = [
    {
        id: "moddue",
        name: "Moddue",
        summary: "A local-first academic app for students in Singapore, built from one codebase for web and Android with offline storage and an accessible design system.",
        href: "/projects/moddue/",
        caseStudy: {
            overview: "Moddue is a local-first academic app for students in Singapore, starting with NUS. It is in progress: the shared components, app shell, and local storage layer are built, while timetable parsing, Google Drive sync, and notes are planned.",
            problem: "Students juggle tasks, timetables, notes, and reminders across separate apps, and things slip through the gaps. Every switch between tools adds friction, and a missed deadline or lecture is easy to cause.",
            role: "Sole designer and developer, covering product design, architecture, and implementation.",
            approach: [
                "One React codebase for the browser and Android",
                "Saves go to local storage first, so editing never waits for the network",
                "Accessible components with visible keyboard focus, 48px touch targets, and reduced-motion support",
                "Colour and type tokens shared across light and dark themes",
            ],
            implementation: [
                "Android app packaged with Capacitor from the same Vite build",
                "Shared SQLite layer, using WebAssembly and OPFS on web and a native plugin on Android",
                "Versioned migrations, transactions with lock retry, and refresh across browser tabs",
                "Component library built on React Aria",
                "Google Drive sign-in and file transfer prototyped on web and Android",
            ],
            results: [],
            technologies: ["React", "TypeScript", "Vite", "React Aria", "SQLite", "Capacitor"],
            screenshots: [],
            links: [],
        },
    },
    {
        id: "pneurelief",
        name: "PneuRelief",
        summary: "A smart under-cast sock and alternating bubble patch that detect and prevent pressure ulcers before they become dangerous, while providing control via an app",
        href: "/projects/pneurelief/",
        caseStudy: {
            overview: "PneuRelief combines a smart under-cast sock with an alternating bubble patch to detect and prevent pressure ulcers. An app provides control of the system.",
            problem: "Patients in casts, especially elderly patients, are at risk of developing pressure sores. Pressure can build up under a cast with no visible sign, and damage to the skin can start before anyone notices. Elderly patients may have reduced sensation or struggle to report discomfort, and caretakers have no way to check what's happening under the cast.",
            role: "UI/UX designer and frontend developer for the companion app.",
            approach: [
                "Pressure sensors inside the cast detect when pressure gets too high",
                "Pneumatic balloons relieve the pressure automatically",
                "A companion app lets patients and caretakers control the balloons, get notifications, and download pressure data",
                "Interface designed to be easy to use for elderly patients and caretakers",
            ],
            implementation: [
                "Designed the companion app's UI/UX around the needs of elderly patients and their caretakers",
                "App built with React Native and Expo, backed by Supabase and FastAPI",
                "A desktop gateway links FastAPI to the electrical team's hardware over Bluetooth, with a Bluetooth simulator used for data during development",
                "Doctor-facing patient directory and weekly reports with PDF export, developed against sample data",
            ],
            results: [],
            technologies: ["React Native", "Expo", "Supabase", "FastAPI", "Bluetooth"],
            screenshots: [],
            links: [],
        },
    }
];

// Returns the project with the requested ID or reports missing content.
export function projectById(id: string) {
    const project = projects.find((candidate) => candidate.id === id);
    if (!project) throw new Error(`Project data was not found for ${id}.`);
    return project;
}
