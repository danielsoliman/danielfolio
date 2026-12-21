type Month = "01" | "02" | "03" | "04" | "05" | "06" | "07" | "08" | "09" | "10" | "11" | "12";
export type YearMonth = `${number}-${Month}`;

type Link = { label: string; href: string };

type Job = {
	company: string;
	title: string;
	start: YearMonth;
	end: YearMonth | "present";
	description: string;
};

type Product = {
	name: string;
	href: string;
	summary: string;
	tags: readonly string[];
	links: readonly Link[];
};

type PastProject = {
	name: string;
	href?: string;
	summary: string;
	outcome?: string;
};

export const profile = {
	name: "Daniel Soliman",
	headline: {
		role: "Construction Planner and",
		link: {
			label: "Front-End Engineer",
			href: "https://www.indeed.com/career-advice/finding-a-job/front-end-engineer",
		},
		pitch: "I'm obsessed with helping construction projects finish early and under budget. I've got the track record to prove it.",
	},
	location: "Miami, FL",
	avatar: "/images/daniels.jpg",
	cv: "/cv_daniel_soliman.pdf",
	about: [
		"I've been planning construction for over 20 years. I was the scheduler on the Marlins Ballpark and Brickell City Centre, and on condos, hospitals and airports across Miami. A good schedule is one the field trusts: clear priorities, and logic that holds up when the job changes.",
		"Today I'm a senior scheduler at Robins & Morton, an ENR 100 healthcare contractor. On nights and weekends I build the tools below.",
	],
	social: {
		linkedin: { label: "LinkedIn", href: "https://www.linkedin.com/in/dfahmi/" },
		github: { label: "GitHub", href: "https://github.com/danielsoliman" },
	},
	building: [
		{
			name: "DelayBrief",
			href: "https://delaybrief.com",
			summary:
				"Turns Primavera P6 updates and update-meeting transcripts into draft schedule reports: float trends, critical-path changes, a delay register and the narrative.",
			tags: ["P6", "Delay analysis", "Narratives"],
			links: [{ label: "Website", href: "https://delaybrief.com" }],
		},
		{
			name: "Loft",
			href: "https://loft.build",
			summary:
				"An open, human-readable building model format. Write walls, slabs and doors as text and get 3D models and 2D drawings back.",
			tags: ["BIM", "Open format", "TypeScript"],
			links: [{ label: "Playground", href: "https://loft.build" }],
		},
		{
			name: "OpenCPM",
			href: "https://opencpm.dev",
			summary:
				"An open-source CPM engine. Write activities, logic and calendars as text; it calculates early and late dates, float and the critical path to match P6 to the minute, and reads and writes P6 XML.",
			tags: ["CPM", "P6 XML", "Open source"],
			links: [
				{ label: "Docs", href: "https://opencpm.dev" },
				{ label: "Source", href: "https://github.com/danielsoliman/opencpm" },
			],
		},
	],
	earlier: [
		{
			name: "Planflow",
			href: "https://planflow.io",
			summary: "Construction operations platform that put the schedule in the field's hands.",
			outcome: "Closed 2026",
		},
		{
			name: "TimeTable Visio",
			href: "https://help.timetable.app/",
			summary: "Visio plug-in that draws time-scaled logic diagrams from P6 XML.",
		},
		{
			name: "TimeTable FigJam",
			href: "https://robinsmorton.gitbook.io/timetable-figjam",
			summary: "The same time-scaled logic diagrams, in FigJam.",
		},
		{
			name: "CtrlWiz",
			summary: "Fly through Navisworks and Revit with an Xbox controller.",
		},
		{
			name: "PlusDelta",
			href: "https://www.plusdelta.app",
			summary: "Free retrospective tool for AEC teams.",
		},
		{
			name: "SlatPlanner",
			href: "https://flypaper.com/slatplanner/",
			summary: "Hands-on Last Planner board.",
			outcome: "Acquired",
		},
	],
	work: [
		{
			company: "Robins & Morton",
			title: "Senior Scheduler",
			start: "2017-03",
			end: "present",
			description:
				"Scheduling lead on healthcare projects, including the 2017 Digital Construction Awards Project of the Year for 4D. Moved most of the company from ad-hoc schedules to one Primavera database, train superintendents in CPM, and run Primavera Cloud. Co-founded Buildfore, the company's product subsidiary.",
		},
		{
			company: "CafeBIM",
			title: "Principal Consultant",
			start: "2009-04",
			end: "2017-04",
			description:
				"Scheduling and BIM consulting on 100+ projects from $1M to $1.1B, for clients including Suffolk, Skanska, Bouygues, Moriarty and Tesla. Led BIM training for Stantec, Whiting-Turner and Bouygues.",
		},
		{
			company: "Baker Concrete",
			title: "Director of BIM & Scheduling",
			start: "2012-02",
			end: "2015-02",
			description:
				"Started the BIM department and set scheduling standards. Moved the company to Revit, Primavera and Synchro, and raised formwork productivity 15%. Projects included Porsche Design Tower, Miami World Center, 1000 Museum and All Aboard Florida.",
		},
		{
			company: "Hunt Construction Group",
			title: "Project Scheduler & BIM Coordinator",
			start: "2009-10",
			end: "2011-07",
			description:
				"Revit models, clash detection and 4D schedules for the Marlins Ballpark, Barclays Center and other stadiums.",
		},
		{
			company: "Turner Construction",
			title: "BIM Manager, Assistant Superintendent, Estimator",
			start: "2007-02",
			end: "2009-02",
			description:
				"First BIM coordinator at Turner in Florida. Built an estimating department on the Miami Intermodal Center.",
		},
		{
			company: "US Army",
			title: "Infantryman, E-6 Staff Sergeant",
			start: "2000-12",
			end: "2006-12",
			description: "Six years of service, finishing as a staff sergeant.",
		},
	],
	education: {
		school: "University of Connecticut",
		degree: "B.S. Civil Engineering",
		year: 2006,
	},
	skills: [
		"Primavera P6",
		"Primavera Cloud",
		"CPM",
		"Synchro 4D",
		"Revit",
		"Navisworks",
		"Power BI",
		"TypeScript",
	],
} as const satisfies {
	work: readonly Job[];
	building: readonly Product[];
	earlier: readonly PastProject[];
	[key: string]: unknown;
};
