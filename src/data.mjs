// All words on the site live here. Never write the hidden method in this file:
// the repo is public, so a step marked hide:1 says only THAT something is covered, not what it is.
export const me = {
  name: 'Chinmay Pethe',
  linkedin: 'https://www.linkedin.com/in/chinmay-p-bb1021116',
  email: '',   // empty = not shown
  url: 'https://chinmaypethe2710.github.io',
};

// who: person | ai | code
// Only work built on my own computer is a project (and gets a tape). Jobs live in `jobs`.
// aka = the plain name, shown under the title on the project's own page.
export const tapes = [
  { id: 'ads', room: 'Sheets of finished ads keep floating up out of the printer.', colour: '#ead08a', title: 'One line in, ads out', aka: 'Ad creative generator', kind: 'Creative automation', year: '2026',
    line: 'Type one sentence, get a set of property ads with the facts and legal details already in place.',
    why: 'Making property ads by hand means repeating the same work: find the facts, write the copy, lay it out, resize it, add the registration number. One slip in a price or a legal line and the ad can\'t run.',
    steps: [
      ['person', 'Someone asks', 'One plain sentence: make ads for this project. No brief or form.'],
      ['ai', 'It does the homework', 'AI reads the project page and builds a fact sheet: price, sizes, dates, landmarks, registration details. If two sources disagree, that fact stays out.'],
      ['ai', 'It picks angles and argues with itself', 'Each ad gets a different reason to call. A second AI pass checks every claim against the fact sheet.', 1],
      ['code', 'Code builds the artwork', 'A program sets the text, price, logo and registration block separately for each ad size. AI never draws the words, so it can\'t garble a price.'],
      ['person', 'A person says yes', 'Everything is saved as a version. Nothing is called final until someone approves it.'],
    ],
    mine: ['Designed and built the system with Claude Code and Python', 'Built the MahaRERA registration details into the layouts', 'Wrote the operating guide and handed it over to colleagues'],
    result: 'A first set of ads is ready within minutes of the request, and colleagues can run it without me.',
    tools: ['Claude Code', 'Python', 'HTML layouts', 'Google Flow'],
    under: 'How angles are chosen, how copy is judged, and the layout rules.',
    // pictures: docs/assets/ads/<name>.webp (full) and <name>-s.webp (small)
    gallery: {
      // name, description, shape (width/height), then where it hangs on the wall in % (left, top, width)
      wall: [
        ['trilogy-story', 'Godrej Trilogy ad, story size: 82 floors above Worli', 9 / 16, 7, 9, 22.5],
        ['raaya-sea', 'Runwal Raaya ad: Your office is five minutes away. So is the sea.', 1, 33.5, 5.5, 30],
        ['ascend-arena', 'Godrej Ascend ad: On your rooftop, sports arena', 1, 67.5, 10.5, 25.5],
        ['trilogy-square', 'Godrej Trilogy ad, square size: 82 floors above Worli', 1, 11.5, 69, 18],
        ['trilogy-portrait', 'Godrej Trilogy ad, portrait size: 82 floors above Worli', 4 / 5, 33.5, 50, 24.5],
        ['vaikunth-sunset', 'Piramal Vaikunth ad: A sunset to yourself, every evening', 1, 62, 50, 31]],
      note: 'Made for Houzeo India in December 2026. Prices and availability in these samples are from that time and aren\'t current offers.' } },

  { id: 'schools', room: 'A schoolhouse is growing in a flowerpot.', colour: '#b4d3d1', title: 'Houzeo Schools', kind: 'Product', year: '2025 to now',
    line: 'Clear school information for US homebuyers, from raw public data to live pages in five states.',
    why: 'People choose a home partly for its schools, but the facts are spread across government files that were never meant for parents to read.',
    steps: [
      ['code', 'Gather public records', 'Federal and state education data comes in, each source in its own shape.'],
      ['person', 'Decide what belongs', 'Set what a parent should see, what needs a source, and what stays out. Student race, income and disability data are kept out of the ratings.'],
      ['code', 'Join it into one school', 'Several records become one trusted profile.', 1],
      ['person', 'Design the page', 'Requirements, user stories and page flow, worked through with design, frontend, backend and SEO.'],
      ['person', 'Test, launch, repeat', 'QA checks the pages, then the next state begins. Florida grew from 517 pages to more than 6,200.'],
    ],
    mine: ['Lead the program as product owner', 'Set the roadmap, requirements and acceptance criteria', 'Work across backend, frontend, API, design, SEO and QA through launch'],
    result: 'School pages are live in Florida, California, Texas, New York and Illinois, with more than 6,200 in Florida.',
    tools: ['Product requirements', 'Python', 'Claude Design', 'Public education data'],
    under: 'How records are matched and which source wins when they disagree.' },

  { id: 'score', room: 'Ten steps climb to nowhere.', colour: '#e5a08c', title: 'The 1 to 10 score', aka: 'School rating system', kind: 'Data product', year: '2026',
    line: 'A school rating built from state and federal results, with a public explanation of how it works.',
    why: 'Every state tests differently, so raw results can\'t sit side by side. Parents need one number, and they deserve to know where it came from.',
    steps: [
      ['code', 'Collect official results', 'State and federal files only.'],
      ['code', 'Line them up', 'Match schools, subjects and years. If a year is incomplete, it isn\'t mixed in with another.'],
      ['code', 'Turn results into a score', 'The recipe runs the same way every time.', 1],
      ['code', 'Rate and rank', 'Each school with enough data gets a score from 1 to 10. The scores also power the ranked "best schools" lists.'],
      ['person', 'Explain it in public', 'The ratings methodology is public, written with Legal input, so anyone can read what counts and what doesn\'t.'],
    ],
    mine: ['Built the index, the Houzeo Test Score Index', 'Built the Python pipelines that rate schools in multiple states', 'Wrote the public methodology'],
    result: 'The score powers ranked lists and list pages, released in phases, and the methodology is public.',
    tools: ['Python', 'Claude Code', 'State and federal data'],
    under: 'The weights, the cut-offs and the formula.' },

  { id: 'places', room: 'A map pin the size of a person has gone through the desk.', colour: '#e6c3cf', title: 'Location verification', kind: 'Data quality', year: '2026',
    line: 'Checks school addresses and map pins, and asks a person only when the evidence is unclear.',
    why: 'Official lists contain old addresses, wrong cities and pins in the wrong place. Checking each one by hand would take far too long.',
    steps: [
      ['code', 'Open the official record', 'Name, address, city and map position, treated as a claim to test.'],
      ['code', 'Look for a second opinion', 'Code compares the record with other independent sources.'],
      ['code', 'Decide what counts as proof', 'Most schools are settled here, with no AI at all.', 1],
      ['ai', 'AI reads the odd ones', 'Only unclear cases go to AI. It has to point to the evidence behind its answer.'],
      ['person', 'A person gets the rest', 'If it still isn\'t certain, it is marked for review. The system never guesses.'],
    ],
    mine: ['Designed the checks and wrote the rulebook', 'Built the automation, then handed it to a teammate to run', 'Made the calls on edge cases'],
    result: 'Code and AI together removed most of the manual review.',
    tools: ['Python', 'Claude Code', 'Public records'],
    under: 'What counts as proof, and when a case goes to AI.' },

  { id: 'stories', room: 'A book is open, and a door stands on its pages.', colour: '#ead08a', title: 'Description generator', kind: 'AI writing', year: '2026',
    line: 'Writes school profiles from sourced facts, and stays quiet when there isn\'t enough to say.',
    why: 'AI writes smooth paragraphs about schools it knows nothing about. For a parent, a made-up detail is worse than a blank space.',
    steps: [
      ['ai', 'Research the school', 'AI looks for facts, and each one must come with its source.'],
      ['code', 'Throw out the weak ones', 'No source, no entry. Facts that fail the check never reach the writer.'],
      ['ai', 'Write from the list', 'The writer sees only approved facts.', 1],
      ['code', 'Try to break it', 'Checks look for invented details, copied wording and Fair Housing risk.'],
      ['person', 'Publish or stay silent', 'Too few facts means no description. That counts as a correct answer.'],
    ],
    mine: ['Built the research, writing and checking pipeline', 'Set the rules for sources, tone and legal risk', 'Handed the runs to a teammate'],
    result: 'Used for Miami school profiles, with a source behind the facts and a record of every decision.',
    tools: ['Large language models', 'Python', 'Prompt engineering'],
    under: 'The prompts, the scoring and the order of the checks.' },

  { id: 'news', room: 'The moon has come inside to use the desk.', colour: '#b4d3d1', title: 'The night news desk', aka: 'Housing news agents', kind: 'AI agents', year: '2026',
    line: 'Two agents that read housing news and leave story ideas ready for the morning.',
    why: 'Reporters quote the first solid number they find. A story that breaks overnight can be old by the time a team spots it, finds data and writes.',
    steps: [
      ['code', 'Listen for news', 'The first agent, Radar, reads US housing headlines every few hours, all night.'],
      ['ai', 'Choose what matters', 'Repeats are grouped into one topic, then scored.', 1],
      ['code', 'Do the maths', 'The second agent works out relevant figures with code. AI isn\'t allowed to produce a number.'],
      ['ai', 'Draft the angles', 'AI turns those figures into headlines, key points and caveats. A checker flags any number it can\'t trace.'],
      ['person', 'People take over', 'The ideas land in a shared sheet. The agents never publish, post or email.'],
    ],
    mine: ['Built both agents and the live run dashboard', 'Set the split between code, AI and people', 'Wrote the plain-English explainer for the team'],
    result: 'Housing headlines become story ideas in a shared sheet, for a person to check and use.',
    tools: ['Claude Code', 'Python', 'Google Sheets'],
    under: 'How topics are scored and which data questions get asked.' },

  { id: 'watchdog', room: 'A dog with a television for a head is watching you.', colour: '#e5a08c', title: 'The watchdog', aka: 'Website health monitor', kind: 'Monitoring', year: '2026',
    line: 'One dashboard that checks school pages, blogs, backlinks, redirects and sitemaps for trouble.',
    why: 'On a large site something is always quietly broken: a missing section, a dead link, a page search engines can\'t see. Nobody notices until it costs something.',
    steps: [
      ['person', 'Hand it a list', 'Paste the pages to check, or let it run on a schedule.'],
      ['code', 'It visits every page', 'Politely: it follows each site\'s access rules and stops when told no.'],
      ['code', 'It compares and tests', 'What the page shows is checked against what it should show.', 1],
      ['code', 'It sorts the trouble', 'Each issue gets a severity, a location and a suggested fix.'],
      ['person', 'The right person gets their part', 'A report can be cut down to one person\'s issues and sent as a single file.'],
    ],
    mine: ['Built the checkers and the dashboard', 'Brought separate tools into one place', 'Made reports that developers and analysts can act on'],
    result: 'Several separate checks now share one screen and one report format.',
    tools: ['Python', 'GitHub Actions', 'Claude Code'],
    under: 'The full list of checks and their limits.' },

  { id: 'reels', room: 'The film has escaped and is circling the computer.', colour: '#e6c3cf', title: 'The reel room', aka: 'AI video production', kind: 'AI video', year: '2026',
    line: 'AI-assisted property ads and founder reels, from storyboard to final cut.',
    why: 'Short videos take long hours. Most of that goes on trims, graphics and fixes, and AI footage brings its own glitches.',
    steps: [
      ['person', 'Start with a storyboard', 'The idea and the shots are agreed before anything is rendered.'],
      ['ai', 'Make the stills', 'Key frames come first. They\'re quick to change and cheap to reject.'],
      ['ai', 'Add motion', 'Approved stills become short clips, without buildings that change shape.', 1],
      ['code', 'Assemble the cut', 'Programs place the graphics, legal line, music and recorded voice.'],
      ['person', 'Check every cut', 'Each edit point is inspected before review. A fix may change only the part it was meant to fix.'],
    ],
    mine: ['Set up the production workflow', 'Directed storyboards, motion graphics and quality checks', 'Turned review feedback into a reusable rulebook'],
    result: 'A repeatable way to make property ads and founder-led reels.',
    tools: ['Google Flow', 'Claude Code', 'After Effects', 'Python'],
    under: 'The motion method and the style rulebook.' },

];

// Jobs: newest first. No tape, no demo: just the work. Keep the tone plain: no "I", team first.
export const jobs = [
  { id: 'houzeo', when: '2025 to now', dates: 'March 2025 to now', mark: 'H', org: 'Houzeo', role: 'Product Experience Manager',
    short: 'Product owner for Houzeo Schools, and AI automation for teams across the company, working directly with the founder and CEO.',
    parts: [
      ['Houzeo Schools', ['A school information product for US homebuyers, made together with backend, frontend, API, design, SEO and QA teams. The role covers its roadmap and requirements through launch.', 'School pages are now live in Florida, California, Texas, New York and Illinois. Florida grew from 517 pages to more than 6,200.', 'The work includes a 1 to 10 school rating and its public methodology, written with Legal input.', 'Outreach to Miami schools for photos and missing details, with written consent, was shared with a colleague in operations. It led to a call handbook for the team.']],
      ['AI across the company', ['Helped the design team move from Figma to Claude Design, with a shared workflow and training.', 'Support colleagues with prompts and workflow automation.', 'Connected Claude to Google Sheets, Drive, Docs, Chrome and Figma, so work lands in the tools teams already use.']],
      ['Property pages', ['Worked with QA on the Contact Agent and Schedule a Showing flows, for new, returning and logged-in users.', 'Prepared product requirements, user stories and acceptance criteria for schools on search and property pages.']]],
    built: ['schools', 'score', 'places', 'stories', 'ads', 'news', 'watchdog', 'reels'] },
  { id: 'houzeo-youtube', when: '2024 to 2026', dates: 'December 2024 to April 2026', mark: 'H', org: 'Houzeo, YouTube', role: 'Team Lead and Content Editor',
    short: 'Led a 15-member team making real estate videos. Together, the team grew the channel from 4K to 12K subscribers in four months.',
    parts: [
      ['The team', ['Scriptwriters, designers and video editors, 15 people in all. The role included hiring, onboarding and day-to-day guidance.', 'Together, the team went from one video a month to one a week.']],
      ['The films', ['Directed "432 Park Avenue" (more than 492K views), "270 Park" (165K) and "Leaning Millennium Tower" (more than 100K), made with the team.', 'Hands-on work included more than 15 scripts and more than 30 video edits.', 'Newsletters for US real estate agents were also part of the role.']],
      ['The tools', ['ChatGPT, ElevenLabs and RunwayML became part of research and production.']]] },
  { id: 'charlesworth', when: '2023 to 2024', dates: 'May 2023 to December 2024', mark: 'C', org: 'Charlesworth Group', role: 'Senior Quality Control Editor',
    short: 'Copyediting and quality control for academic publishers.',
    parts: [['The work', ['Managed copyediting and quality checks for Academy of Management and American Public Health Association publications.', 'Set up ChatGPT for reference formatting and built PerfectIt style sheets.', 'Helped train in-house and freelance editors.']]] },
  { id: 'enago', when: '2022 to 2024', dates: 'August 2022 to December 2024', mark: 'E', org: 'Crimson Interactive (Enago and Ulatus)', role: 'Associate Academic Editor',
    short: 'Editing research papers for authors writing in their second language.',
    parts: [['The work', ['Edited research manuscripts to APA, AMA and Chicago style.', 'The usual pace was about 9,000 words a day.']]] },
  { id: 'pethes-pizza', when: '2020 to 2023', dates: 'March 2020 to March 2023', mark: 'P', org: 'Pethe\'s Pizza', role: 'Founder and Operator',
    short: 'A small cloud kitchen, run with a staff of five.',
    parts: [['The work', ['The kitchen opened in March 2020 and ran for three years.', 'Day-to-day work covered the menu, buying, marketing and looking after a staff of five.']]] },
  { id: 'ajanta', when: '2018 to 2020', dates: 'January 2018 to January 2020', mark: 'A', org: 'Ajanta Pharma', role: 'Junior Research Associate',
    short: 'Testing clinical samples, and checking that the test methods were reliable.',
    parts: [['The work', ['Analysed clinical samples on LC-MS/MS and HPLC, two ways of measuring what is in a sample.', 'Developed and validated test methods.', 'Followed Good Laboratory Practice guidelines.']]] },
  { id: 'symbiosis', when: '2015 to 2017', dates: '2015 to 2017', mark: 'S', org: 'Symbiosis International', role: 'Master\'s in Biotechnology',
    short: 'Postgraduate study at Symbiosis International Deemed University.',
    parts: [['Degree', ['Master\'s in Biotechnology, 2015 to 2017.']]] },
  { id: 'bandodkar', when: '2011 to 2015', dates: '2011 to 2015', mark: 'B', org: 'B. N. Bandodkar College of Science', role: 'Bachelor\'s in Biotechnology',
    short: 'Undergraduate study in Thane.',
    parts: [['Degree', ['Bachelor\'s in Biotechnology, 2011 to 2015.']]] },
];
