// All page content lives here, so editing copy never means touching layout code.

// Playful accent palette (defined as --c-<name> in global.css).
export type Accent = 'coral' | 'blue' | 'green' | 'yellow' | 'teal' | 'grey' | 'purple';

// Hero: "Hey, I'm Nacho (Ignacio) and I …". The first one shows on load; clicks pick another at random.
export const HERO_PHRASES = [
	'do data',
	'build data architectures on AWS with Terraform',
	'help find metrics business can act on',
	'like finding the incentives that make business processes better',
	'enjoy the challenge of turning business knowledge into easy to read documentation',
	'design DBT data quality checks so consumers can trust the data',
	'play guitar and sing',
	'am a scuba diver',
	'build data stacks from scratch',
	'build business models with future change in mind',
	'am always playing with AI to stay at the forefront',
	'bring fun and positive energy to the teams I join',
	'love building little side projects',
];




// ---------- Experience (the filing cabinet) ----------
export type Experience = {
	id: string;
	company: string;
	role: string;
	place: string;
	dates: string;
	startDate: string; // ISO, used by the machine-readable CV
	endDate?: string; // omit = current role
	accent: Accent;
	summary?: string; // optional intro line, only where the CV has one
	highlights: string[];
	stack: string[];
};

export const EXPERIENCE: Experience[] = [
	{
		id: 'natwest',
		company: 'NatWest',
		role: 'Senior Data Engineer Contractor',
		place: 'London, UK',
		dates: 'Oct 2025 – Present',
		startDate: '2025-10',
		accent: 'coral',
		highlights: [
			"Delivered data products to NatWest's enterprise data marketplace, enabling self-service access across the bank while ensuring compliance with internal data governance standards. Prioritised requirements based on business impact",
			'Matured the data architecture and strengthened data quality practices, including championing more efficient tooling like DBT to align with industry best practices using Airflow, Snowflake, AWS, and Terraform in a regulated banking environment',
			'Investigated and documented legacy data processes and undocumented business assumptions, creating a clearer knowledge base for governance and onboarding',
			'Drove adoption of AI-assisted development across the team, coaching colleagues on effective use while applying it strategically to accelerate delivery and free up time for architecture and legacy process discovery',
		],
		stack: ['dbt', 'Snowflake', 'Airflow', 'AWS', 'Terraform'],
	},
	{
		id: 'hippo',
		company: 'Hippo',
		role: 'Senior Data Engineer Consultant',
		place: 'Glasgow, UK',
		dates: 'Feb 2024 – Sep 2025',
		startDate: '2024-02',
		endDate: '2025-09',
		accent: 'blue',
		summary:
			'~500 DBT data models, +1M members, 300k daily queries. That’s the scale of a client’s event-driven architecture I helped design, improve and maintain using Snowflake, AWS, Terraform, DBT, Airflow and dltHub (dlt)',
		highlights: [
			'Designed and built a scalable and secure data exchange hub enabling ingestion and export of data across 40+ partner companies to create a unified, enriched customer view',
			'Analytically driven: focus on understanding business use cases before building data pipelines',
			'Reduced SQL query runtimes from hours to minutes by optimizing ETL pipelines. Proactively mentored teams on best practices and monitored technical debt',
			'Prioritized data quality by implementing DBT tests, MonteCarlo monitoring and clear documentation.',
			'Applied Kimball’s dimensional modeling to clearly define business entities and processes',
		],
		stack: ['dbt', 'Snowflake', 'Airflow', 'dlt', 'AWS', 'Terraform', 'Monte Carlo'],
	},
	{
		id: 'phlo-data',
		company: 'Phlo',
		role: 'Data Engineer and Data Scientist',
		place: 'Glasgow, UK',
		dates: 'June 2021 – Feb 2024',
		startDate: '2021-06',
		endDate: '2024-02',
		accent: 'green',
		summary:
			'Sole data person at the startup. Built the Data Architecture of the company from scratch using Modern Data Stack tools (GCP BigQuery, DBT, Airflow, Docker and Airbyte).',
		highlights: [
			'Ensured data quality: Drawing from my Software Engineering background, I created unit and integration testing with Great Expectations, documentation, and flexible but rigurous governance rules',
			'Continuously monitored and optimised ELT SQL queries for cost reduction by using partitions, clusters, CTEs and incremental appending. Worked on system’s observability, scalability and reliability',
			'Marketing Optimization: Collaborated closely with the Marketing team to identify customer segments and design effective acquisition campaigns, reducing cost of acquisition by a 60%',
			'Pharmacy Efficiency: Enabled the Pharmacy team to anticipate medication demand accurately, using machine learning algorithms (time series), minimizing stock shortages by 10%. Additionally, identified workflow bottlenecks by creating intuitive dashboards (Metabase) for performance monitoring',
			'Product Enhancement: Introduced A/B testing methodologies, hypothesis testing and KPI monitoring for the Product team, decreasing drop-off rates within the registration funnel by a 20%. Helped identify the most impactful product improvements needed using data to support decisions',
			'Financial Streamlining: Automated reporting processes using Python for the Finance team, resulting in significant time savings on a monthly basis. Helped identify areas of negative profitability',
			'Customer Service Optimization: Collaborated with the Customer Service team to implement customer prioritization strategies leveraging LTV & RFM metrics, enhancing service efficiency and customer satisfaction. Implemented churn prediction models to proactively contact valuable customers. Actionable analysis lead to a reduction of churn from 10% to an industry-leading 4%',
		],
		stack: ['BigQuery', 'dbt', 'Airflow', 'Airbyte', 'Docker', 'Python', 'Metabase', 'Great Expectations'],
	},
	{
		id: 'phlo-dev',
		company: 'Phlo',
		role: 'Full-stack developer',
		place: 'Glasgow, UK',
		dates: 'July 2020 – June 2021',
		startDate: '2020-07',
		endDate: '2021-06',
		accent: 'teal',
		highlights: [
			'Worked closely with product owners and designers to deliver products using Agile methodology. Trained new joiners. Learned industry-standard testing and software development practices (unit testing, Jest, React, CSS) that I apply in Data Engineering and Data Science',
		],
		stack: ['React', 'Jest', 'CSS'],
	},
	{
		id: 'scottishpower',
		company: 'ScottishPower',
		role: 'Front-End developer',
		place: 'Glasgow, UK',
		dates: 'Jan 2019 – July 2020',
		startDate: '2019-01',
		endDate: '2020-07',
		accent: 'purple',
		highlights: ['Developed React software products. Conducted task automation workshops using Python'],
		stack: ['React', 'Python'],
	},
];

export const EDUCATION = [
	{
		institution: 'University of Glasgow',
		studyType: 'MSc',
		area: 'Data Science',
		place: 'Glasgow, UK',
		dates: '2017 – 2018',
		startDate: '2017-09',
		endDate: '2018-06',
		note: 'Awarded The Data Lab Scholarship. Team project: Bitcoin price prediction with time series.',
	},
	{
		institution: 'ICAI (Universidad Pontificia Comillas)',
		studyType: 'BEng',
		area: 'Electromechanical Engineering',
		place: 'Madrid, Spain',
		dates: '2012 – 2017',
		startDate: '2012-09',
		endDate: '2017-06',
		note: 'Strong grounding in algebra, calculus and statistics.',
	},
];

export const SKILLS = [
	{ name: 'Data engineering', keywords: ['dbt', 'Snowflake', 'BigQuery', 'Airflow', 'dlt', 'Airbyte', 'Terraform', 'AWS', 'GCP', 'Docker'] },
	{ name: 'Analytics & data science', keywords: ['SQL', 'Python', 'Kimball modelling', 'A/B testing', 'Time series', 'Churn modelling', 'Metabase'] },
	{ name: 'Data quality', keywords: ['dbt tests', 'Great Expectations', 'Monte Carlo', 'Documentation'] },
	{ name: 'Software', keywords: ['TypeScript', 'React', 'Jest', 'AI-assisted development'] },
];

// ---------- Projects ----------
export type Status = 'Live' | 'Building' | 'Idea' | 'Private' | 'Inactive';
export type ProjectArt = 'tube' | 'river' | 'tracker' | 'enricher' | 'genre' | 'geo' | 'newsletter' | 'songbinator' | 'gta' | 'roast';

export const PROJECTS: {
	title: string;
	status: Status;
	blurb: string;
	url?: string;
	/** Optional screenshot in /public, e.g. '/projects/tube.png'. Falls back to the drawn illustration. */
	image?: string;
	art: ProjectArt;
	accent: Accent;
	tags: string[];
}[] = [
	{
		title: 'Roast your Spotify Wrapped',
		status: 'Live',
		blurb: 'Upload a screenshot of your Spotify Wrapped card and an AI roasts your music taste. It was fun testing different models to find the one that is best at "roasting". ',
		url: 'https://spotify-roast.nachois.me/',
		art: 'roast',
		accent: 'purple',
		tags: ['music', 'humour'],
	},
	{
		title: 'The GTA VI Effect',
		status: 'Live',
		blurb: 'Does the GTA VI launch change the world? A live tracker that checks my predictions about the "GTA flu" against real data: GitHub pull requests, Twitch and YouTube attention, Steam players and Take-Two\u2019s share price, all compared with normal pre-launch days.',
		url: 'https://nachois.me/gta6-effect/',
		art: 'gta',
		accent: 'yellow',
		tags: ['data viz', 'live data', 'gaming'],
	},
	{
		title: 'London Tube Explained',
		status: 'Live',
		blurb: 'An interactive map of the Underground that tells you where all 270 station names come from, and flies a little train between them along the fastest route. I got this idea from a viral trend where people made fun of Tube station names.',
		url: 'https://london-tube-explained.nachois.me/',
		art: 'tube',
		accent: 'coral',
		tags: ['data viz', 'maps', 'history'],
	},
	{
		title: 'Wikipedia River',
		status: 'Building',
		blurb: 'Wikipedia articles float down a river and you fish them out. Infinite scrolling makes me anxious, so here is something relaxing for once.',
		art: 'river',
		accent: 'teal',
		tags: ['creative', 'wikipedia'],
	},
	{
		title: 'London Activities Tracker',
		status: 'Private',
		blurb: 'My own tool for keeping track of fun things to do in London.',
		art: 'tracker',
		accent: 'green',
		tags: ['personal tool'],
	},
	// {
	// 	title: 'LinkedIn Company Enricher',
	// 	status: 'Live',
	// 	blurb: 'Takes a list of companies and enriches it with public LinkedIn data.',
	// 	art: 'enricher',
	// 	accent: 'blue',
	// 	tags: ['python', 'scraping'],
	// },
	// {
	// 	title: 'Song Genre Prediction',
	// 	status: 'Live',
	// 	blurb: 'A machine learning model that guesses a song’s genre from its audio features.',
	// 	art: 'genre',
	// 	accent: 'purple',
	// 	tags: ['ML', 'music'],
	// },
	// {
	// 	title: 'Tweet Geolocation Spain',
	// 	status: 'Live',
	// 	blurb: 'Predicts where in Spain a tweet was written, just from its text.',
	// 	art: 'geo',
	// 	accent: 'yellow',
	// 	tags: ['NLP', 'ML'],
	// },
	// {
	// 	title: 'Wikipedia Newsletter',
	// 	status: 'Live',
	// 	blurb: 'A newsletter of interesting Wikipedia articles, delivered automatically.',
	// 	art: 'newsletter',
	// 	accent: 'grey',
	// 	tags: ['automation', 'wikipedia'],
	// },
	{
		title: 'Songbinator',
		status: 'Inactive',
		blurb: 'Give it a few songs and it builds one playlist that mixes in similar artists for each of them. Made for road trips where everyone wants their own music on, so there is no fights.',
		art: 'songbinator',
		accent: 'coral',
		tags: ['music', 'creative'],
	},
];

// ---------- Values / ways of working ----------
export const VALUES = [
	// incentives. Like business
	{ title: 'Problem before pipeline', text: 'I start with the people, not the tables. What decision are they trying to make, and what is slowing them down?' },
	{ title: 'Own it end to end', text: 'Find the problem, talk to stakeholders, design the solution, build it, then watch how it actually gets used.' },
	{ title: 'Write it down', text: 'I write the docs nobody else wants to. In a world of AI agents, clear context is a superpower.' },
	{ title: 'Small team, fast loops', text: 'A whiteboard, a few curious people, light process. Sketch it, ship it, learn, repeat.' },
	{ title: 'Embrace the chaos', text: 'Modelling data reduces entropy. Making decisions with it often means exploring the mess first.' },
	{ title: 'Make it fun', text: 'Brainstorms, bad puns and good energy. I like teams where people enjoy showing up.' },
];

// ---------- How I work: the stack of notes you read, scrunch up and bin ----------
// kind 'mine' = my own words; 'enjoy' = something I enjoy doing; 'quote' = something I read elsewhere and keep coming back to.
// Add `source` to a quote to credit it on the paper.
export type Note = { kind: 'mine' | 'enjoy' | 'quote'; text: string; source?: string };

export const NOTES: Note[] = [
	{
		kind: 'mine',
		text: 'Before picking which problem to solve first, I always ask which one will have the biggest impact. Big fan of the 80/20 rule.',
	},
	{
		kind: 'mine',
		text: 'In the AI era, documentation matters more than ever. I enjoy the challenge of writing for the audience in front of me.',
	},
	{
		kind: 'mine',
		text: 'In remote teams overcommunication is key',
	},
	{ kind: 'enjoy', text: 'Brainstorming a messy problem with a small team.' },
	{ kind: 'enjoy', text: 'Turning vague questions into the right metrics.' },
	{ kind: 'enjoy', text: 'Helping non-technical people do their jobs better.' },
	{ kind: 'enjoy', text: 'Finding fun, visual ways to explore information.' },
	{ kind: 'enjoy', text: 'Building small tools with AI to fix my own problems.' },
	{ kind: 'enjoy', text: 'UX and design, not just the data underneath.' },
	{ kind: 'quote', text: 'The goal is always to build a robust pipeline… from “exciting” to “boring”.' },
	{
		kind: 'quote',
		text: 'Most of the work we do in data is in an effort to reduce entropy — we model data to remove inaccuracies, we turn commonly asked questions into self-serve reports, and we funnel ad-hoc questions into a formalized request process. This kind of attitude is in our nature as data practitioners and largely serves us well. But in the case of driving decisions with data, we need to challenge our instincts and embrace the chaos.',
	},
	{ kind: 'quote', text: 'Success is helping on making decisions fast, not delivering data.' },
	{
		kind: 'quote',
		text: 'Our job is not to convince others of the value of research – it’s to create value through uncovering information that can change minds.',
	},
	{
		kind: 'quote',
		text: 'The data engineer becomes almost like the keeper of good data habits. For instance, if an analytics engineer reprocesses the warehouse at every run with dbt, they can develop bad habits. The data engineer is the gatekeeper, responsible for educating data teams on best practices, most notably around efficiency (handling incremental loads), data modeling, and coding standards, and relying on data observability and DataOps to ensure that everyone is treating data with the same diligence.',
	},
	{
		kind: 'quote',
		text: 'One thing that worked really well was the ability to create alignment with stakeholders early in the process by writing up clear requirements documents. Scope creep for data tool development is so common, especially when the tool is expected to magically answer any question they might have of the data. Establishing early on what exactly we were going to build and what set of questions that particular data model would answer saved us some frustrating conversations down the line.',
	},
];
