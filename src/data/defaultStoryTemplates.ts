import type { ProductStoryData, ProductStoryShot } from '../types/story';

const shot = (file: string, alt: string, note: string): ProductStoryShot => ({
  src: `/media/products/${file}.webp`,
  alt,
  note,
});

const sample = (file: string, alt: string, note: string): ProductStoryShot => ({
  ...shot(`sample-${file}`, alt, note),
  sample: true,
});

const film = (file: string, alt: string, note: string): ProductStoryShot => ({
  ...shot(file, alt, note),
  film: true,
});

export const DASHBOARD_STEPS = [
  { title: 'We connect your data', text: 'You tell us where your figures are kept today. We link those systems and files to Power BI.' },
  { title: 'We agree what to show', text: 'Together we choose the figures that matter and how each one should be worked out.' },
  { title: 'We build and check it', text: 'We design the screens in your style and compare the figures with your own records.' },
  { title: 'Your team starts using it', text: 'We show your team how to read and filter the dashboard, and stay available for changes.' },
];

export const APPLICATION_STEPS = [
  { title: 'Connect', text: 'Link your existing systems, databases, or files.' },
  { title: 'Configure', text: 'Choose the rules, roles, and outputs that fit your team.' },
  { title: 'Automate', text: 'Let the application handle the repetitive daily work.' },
  { title: 'Review', text: 'Check clear results and share them across your company.' },
];

export const LEGACY_EMBED_URLS: Record<string, string> = {
  'ai-reporting-platform': 'https://reportservices.vtabsquare.com/?workspace=1&report=8682b28d-7505-4fcf-a377-3df8664f6369&embed=1',
  'ai-migration-factory-databricks-control-plane': 'https://databricks-migration-factory-9ym2.onrender.com/?embed=true',
  'buildsmart-estimator': 'https://build-smart-application.onrender.com/demo',
  'qa-ai-autonomous-testing-platform': 'https://qa-testing-application-new-1.onrender.com/',
  'vtab-office-suite-365-unified-enterprise-workspace-sso-hub': 'https://vtab360.vtabsquare.com/demo?theme=dark',
  'vtab-meetscribe-ai': 'https://ai-meetscribewebsite-frontend.onrender.com/',
};

export const LEGACY_VIDEO_URLS: Record<string, string> = {
  'ai-reporting-platform': '/media/Reporting Tool AV.mp4',
  'all-phase-dashboard': '/media/videos/powerbi/all-phase-dashboard-web.mp4',
};

export const PREFILLED_PRODUCT_STORIES: Record<string, ProductStoryData> = {
  'ai-l1-support-agent': {
    headline: 'An IT helpdesk assistant that answers your staff day and night.',
    about: [
      'L1 Automation Agent is a virtual member of your IT support team. Staff describe their problem in normal words, and it fixes the common ones itself, such as forgotten passwords, VPN trouble and access to shared folders.',
      'Most IT requests are small and repeat every day, yet people still wait in a queue for them. The assistant clears the simple requests straight away, so your IT team has time for the difficult ones.',
    ],
    madeFor: ['IT support teams', 'Companies with many staff', 'Offices that work in shifts'],
    heroShot: sample('helpdesk-chat', 'A staff member asks the IT assistant to reset a password and it is done in the chat', 'Asking for help in a chat'),
    features: [
      { title: 'Fixes common problems in the chat', text: 'It can reset passwords, unlock accounts, give approved access and guide people through VPN problems one step at a time.', shot: sample('helpdesk-requests', 'List of IT requests showing which were solved by the assistant', 'Solved and passed-on requests') },
      { title: 'Works with the tools you have', text: 'Staff can ask through Slack, Microsoft Teams, email or the web. Requests and answers are recorded in Jira or ServiceNow.', shot: film('helpdesk-connections', 'The assistant connected to everyday work tools', 'From our product film') },
      { title: 'Knows when to call a person', text: 'Anything risky or unusual goes to your IT team with a summary of what was tried, so nobody has to explain the problem twice.', shot: film('helpdesk-waiting', 'An employee waiting for IT support', 'The long wait this removes') },
      { title: 'Follows your own guides', text: "Answers come from your company's IT instructions, not from guesswork." },
      { title: 'Asks for approval first', text: 'You decide which actions need a manager to say yes.' },
      { title: 'Keeps a full record', text: 'Every request, answer and action is saved, so you can check it later.' },
    ],
    daily: [
      { who: 'An employee', text: 'Forgets a password before the first meeting of the day, asks in Teams and gets back to work without opening a ticket.' },
      { who: 'An IT support person', text: 'Starts the morning with the few requests that need real attention, each with a clear summary.' },
      { who: 'An IT manager', text: 'Sees what people ask about most and fixes the cause, instead of the same problem again and again.' },
    ],
    savings: [
      { title: 'Less waiting', text: 'Staff are not stuck without access while a simple request sits in a queue.' },
      { title: 'Fewer repeat tasks', text: 'Your IT team spends its paid hours on work that needs skill.' },
      { title: 'Help outside office hours', text: 'Night and weekend requests get an answer without extra shifts.' },
    ],
    steps: [
      { title: 'Ask', text: 'An employee describes the problem in their own words.' },
      { title: 'Understand', text: 'The assistant checks who is asking and finds the right instruction.' },
      { title: 'Fix', text: 'It solves the problem, or asks for approval first if your rules say so.' },
      { title: 'Record', text: 'The request is closed with notes, or passed to your team.' },
    ],
    worksWith: ['Microsoft Teams', 'Slack', 'Jira', 'ServiceNow', 'Microsoft 365', 'Email'],
    demoVideoUrl: 'https://pxkwgedplrygvqxbckxf.supabase.co/storage/v1/object/public/videos/L1%20Automation%20Demo%20Video.mp4',
  },

  'ai-marketing-agent-': {
    headline: 'A full marketing team in one application.',
    about: [
      'AI Marketing Agent plans, writes, designs and publishes your marketing. You write a short brief, and ten AI helpers share the work: one researches, one writes, one makes the pictures, one checks the facts, and so on.',
      'Small teams often jump between separate tools for writing, design and posting, and customer messages get missed. Here the whole campaign, and the replies to it, are in one place.',
    ],
    madeFor: ['Small marketing teams', 'Business owners', 'Marketing agencies'],
    heroShot: shot('marketing-home', 'Home screen of the marketing workspace with several finished campaigns', 'The campaign workspace'),
    features: [
      { title: 'Ten helpers, one campaign', text: 'You can watch the helpers work together in a shared conversation, answer their questions and change direction at any time.', shot: shot('marketing-team', 'The helpers discussing a campaign, with the finished post shown beside it', 'The team at work on a campaign') },
      { title: 'Reply to customers from one screen', text: 'Comments and messages from your channels arrive together. A reply is already drafted for each one, and you approve, edit or reject it.', shot: shot('marketing-replies', 'Customer comments from several channels with suggested replies', 'Suggested replies waiting for approval') },
      { title: 'Starts from a short brief', text: 'Say what you are promoting, who it is for and what you want to achieve. The plan, words and pictures follow from that.', shot: { src: '/media/ai-marketing-poster.png', alt: 'A poster designed by the marketing agent', note: 'A poster made by the application' } },
      { title: 'Checks facts before posting', text: 'One helper compares prices and claims with the information you gave.' },
      { title: 'Publishes for you', text: 'Posts go to Facebook, Instagram and WhatsApp without copying and pasting.' },
      { title: 'Learns what works', text: 'Results are reviewed after each campaign and used to improve the next one.' },
    ],
    daily: [
      { who: 'A business owner', text: 'Types a few lines about a new offer in the morning and reviews ready-made posts the same day.' },
      { who: 'A marketing executive', text: 'Approves replies to customers from one screen instead of opening every app.' },
      { who: 'A sales person', text: 'Hears about interested customers while they are still interested.' },
    ],
    savings: [
      { title: 'Fewer separate tools', text: 'Writing, design, posting and replies no longer need their own subscriptions.' },
      { title: 'Less outside work', text: 'Everyday posts can be made in-house instead of being sent to an agency.' },
      { title: 'Fewer lost customers', text: 'Messages are not left unanswered for hours.' },
    ],
    steps: [
      { title: 'Brief', text: 'Describe the campaign in a short form.' },
      { title: 'Create', text: 'The helpers research, write and design it.' },
      { title: 'Approve', text: 'You check the result and ask for changes.' },
      { title: 'Publish and reply', text: 'Posts go live and customer messages come back to one screen.' },
    ],
    worksWith: ['Facebook', 'Instagram', 'WhatsApp'],
  },

  'ai-recruitment-agent': {
    headline: 'From first application to signed offer, in one place.',
    about: [
      'VTAB Recruitment Agent helps your HR team hire. It collects applications, reads every resume, suggests who to meet, books the interviews, runs them online and prepares the offer letter.',
      'Hiring takes long because people spend days sorting resumes and sending emails back and forth. The application does that routine part, and your team makes the decisions.',
    ],
    madeFor: ['HR teams', 'Recruitment agencies', 'Companies hiring for many roles'],
    heroShot: { src: 'https://tszaospgtkugqzoqqdes.supabase.co/storage/v1/object/public/product-media/images/1797415540000-VTAB_AI_Recruitment_Agent_Banner.png', alt: 'VTAB Recruitment Agent shown on a laptop with each hiring stage', note: 'The hiring stages at a glance' },
    features: [
      { title: 'Reads and compares every resume', text: 'Each candidate is scored against the needs of the job, with their strengths and gaps written out. You approve the shortlist with one click.', shot: sample('recruit-shortlist', 'Shortlist of candidates with a match score and suggestion for each', 'A shortlist ready for approval') },
      { title: 'Books interviews by itself', text: "Candidates choose from free times, invitations go to everyone's calendar and reminders are sent. Two people can never get the same slot.", shot: sample('recruit-interviews', 'Weekly calendar with booked interview times', 'A week of interviews') },
      { title: 'Holds the interview online', text: 'Video calls, a timer, question sets for each role and a coding test are built in.' },
      { title: 'Fair and clear results', text: 'Scores are explained, and borderline candidates go to a person for review.' },
      { title: 'Prepares the paperwork', text: 'Offer letters and policy documents are filled in for each person and can be accepted online.' },
      { title: 'Keeps candidates informed', text: 'Emails go out at each stage, so nobody is left wondering.' },
    ],
    daily: [
      { who: 'A recruiter', text: 'Opens a ranked shortlist in the morning instead of a folder of unread resumes.' },
      { who: 'A hiring manager', text: "Joins interviews from a calendar link, with the candidate's summary already there." },
      { who: 'A candidate', text: 'Picks a suitable time and hears back quickly, which leaves a good impression of your company.' },
    ],
    savings: [
      { title: 'Less sorting', text: 'Hours of reading resumes and arranging times are taken off your HR team.' },
      { title: 'Shorter empty positions', text: 'The sooner a role is filled, the less work piles up on others.' },
      { title: 'Fewer wrong hires', text: 'Everyone is measured against the same list of needs.' },
    ],
    steps: [
      { title: 'Apply', text: 'Resumes arrive by email or through your job page.' },
      { title: 'Shortlist', text: 'The application scores them and you approve.' },
      { title: 'Interview', text: 'Times are booked and the interview is held online.' },
      { title: 'Offer', text: 'The offer letter is prepared, sent and accepted.' },
    ],
    worksWith: ['Gmail', 'Google Calendar', 'PDF and Word resumes', 'Online video calls'],
    showVideo: false,
  },

  'ai-migration-factory-databricks-control-plane': {
    headline: 'Move your company data to the cloud, one clear step at a time.',
    about: [
      'This application moves data from Microsoft SQL Server, an older type of company database, to Databricks, a modern cloud platform made for large amounts of data. It finds your tables, plans the move, writes the needed code and checks the result.',
      'Doing this by hand takes specialists a long time, and small mistakes are hard to spot. The application guides the team through fixed stages, so nothing is skipped and every step can be reviewed.',
    ],
    madeFor: ['IT and data teams', 'Companies outgrowing their database', 'Businesses moving to the cloud'],
    heroShot: { src: '/media/ai-migration-factory-showcase.png', alt: 'Data moving from SQL Server to Databricks', note: 'From SQL Server to Databricks' },
    features: [
      { title: 'One plan for the whole move', text: 'Projects, progress, reviews and problems are on a single screen. Each stage opens only when the one before it is complete.', shot: shot('databricks-home', 'Overview screen with the stages of the migration', 'The migration overview') },
      { title: 'Sorts your data for you', text: 'Tables are placed in three groups: raw copies, cleaned data, and data ready for reports. This keeps the new system tidy from the first day.', shot: shot('databricks-layers', 'Screen that sorts tables into bronze, silver and gold groups', 'Raw, cleaned and report-ready data') },
      { title: 'Connects to your databases', text: 'Add each database once. The application reads its tables and how they are linked to each other.', shot: shot('databricks-sources', 'Screen for adding the databases to move', 'Adding your databases') },
      { title: 'Writes the code from plain requests', text: 'Describe what a table should look like and the first version is prepared for your team to review.' },
      { title: 'Tests before going live', text: 'Changes pass through test areas before they reach the system people use.' },
      { title: 'Shows who approved what', text: 'Reviews and changes are recorded for later checks.' },
    ],
    daily: [
      { who: 'A project manager', text: 'Answers "how far are we?" by opening one screen.' },
      { who: 'A data engineer', text: 'Reviews prepared code instead of writing the same kind of script for every table.' },
      { who: 'A department head', text: 'Keeps working with the old system until the new one has been checked.' },
    ],
    savings: [
      { title: 'Less manual coding', text: 'Repeated conversion work is done by the application.' },
      { title: 'Fewer costly mistakes', text: 'Data is compared before and after the move.' },
      { title: 'An end to old servers', text: 'After the move you can stop paying for equipment you no longer need.' },
    ],
    steps: [
      { title: 'Connect', text: 'Link your current database and the new platform.' },
      { title: 'Plan', text: 'See every table and how it will be organised.' },
      { title: 'Move', text: 'Create, review and run the transfer.' },
      { title: 'Check and go live', text: 'Compare the results, approve and switch over.' },
    ],
    worksWith: ['Microsoft SQL Server', 'PostgreSQL', 'MySQL', 'Oracle', 'Databricks'],
    demoVideoUrl: 'https://pxkwgedplrygvqxbckxf.supabase.co/storage/v1/object/public/videos/SQL%20Server%20To%20Databricks.mp4',
  },

  'qlik-to-powerbi-migration': {
    headline: 'Bring your QlikView reports to Power BI without starting again.',
    about: [
      'This application turns reports made in QlikView into Microsoft Power BI reports. It reads your QlikView files, works out how every figure is calculated and creates the matching parts in Power BI.',
      'Companies often pay for QlikView long after they want to leave it, because rebuilding years of reports by hand is slow and risky. This gives you most of the work done, with a clear list of what still needs a person.',
    ],
    madeFor: ['Companies using QlikView', 'Reporting teams', 'IT managers reducing licence costs'],
    heroShot: shot('qlik-analysis', 'Analysis of a QlikView file showing its sheets, charts and formulas', 'A QlikView report, fully analysed'),
    features: [
      { title: 'Understands your old reports', text: 'Upload your QlikView files and see every sheet, chart, formula and data source counted and listed.', shot: shot('qlik-files', 'Upload screen showing how many files were read', 'Files read and ready') },
      { title: 'Converts the calculations', text: 'QlikView formulas are rewritten in the form Power BI uses. Each one is marked as ready, or as needing a review.', shot: film('qlik-film', 'Reports passing from one system to another', 'From our product film') },
      { title: 'Rebuilds the links between tables', text: 'Customers, orders and products stay connected the way your reports expect.' },
      { title: 'Nothing hidden', text: 'Anything that cannot be converted safely is listed openly.' },
      { title: 'Checks the result', text: 'Figures are compared before the new reports are handed over.' },
      { title: 'Ready to open in Power BI', text: 'You receive a package your team can open, adjust and publish.' },
    ],
    daily: [
      { who: 'A manager', text: 'Opens a familiar report in Power BI, next to the other Microsoft tools used every day.' },
      { who: 'A report builder', text: 'Spends time improving reports instead of copying old formulas.' },
      { who: 'An IT manager', text: 'Looks after one reporting system instead of two.' },
    ],
    savings: [
      { title: 'One licence, not two', text: 'You can stop paying for QlikView once the move is complete.' },
      { title: 'Less rebuilding', text: 'Work that was done once does not have to be done again by hand.' },
      { title: 'No long pause', text: 'Teams keep using their old reports until the new ones are approved.' },
    ],
    steps: [
      { title: 'Upload', text: 'Add your QlikView files. Passwords are removed first.' },
      { title: 'Analyse', text: 'See what each report contains.' },
      { title: 'Convert', text: 'Formulas, data and layouts are rebuilt.' },
      { title: 'Check and export', text: 'Review the result and open it in Power BI.' },
    ],
    worksWith: ['QlikView', 'QlikView scripts', 'Microsoft Power BI', 'Excel and CSV files'],
    demoVideoUrl: 'https://pxkwgedplrygvqxbckxf.supabase.co/storage/v1/object/public/videos/qlik-to-powerbi-demo.mp4',
  },

  'tableau2pbi-enterprise-bi-migration-workbench': {
    headline: 'Switch from Tableau to Power BI with your reports intact.',
    about: [
      'This application helps you move reports from Tableau to Microsoft Power BI. Upload your Tableau files and it lists what is inside, finds where the data comes from and prepares the Power BI version.',
      'Changing reporting tools usually means rebuilding every report one by one. Here the routine part is prepared for you, and the parts that need human judgement are clearly marked.',
    ],
    madeFor: ['Companies using Tableau', 'Reporting teams', 'IT managers reducing licence costs'],
    heroShot: shot('tableau-home', 'Start screen of the Tableau to Power BI workbench', 'The migration workbench'),
    features: [
      { title: 'Looks inside your files', text: 'It recognises what you uploaded, tells you how well it can be converted and recommends the best route.', shot: shot('tableau-check', 'Results of checking an uploaded Tableau package', 'The check after uploading') },
      { title: 'Finds the original data', text: 'Old Tableau files often hold only a copy of the data. The application traces it back to the real source, so the new report stays up to date.' },
      { title: 'Converts formulas', text: 'Calculations are rewritten for Power BI and listed for review.' },
      { title: 'Suggests matching charts', text: 'For each Tableau chart you see the Power BI chart that suits it best.' },
      { title: 'Keeps tables connected', text: 'The links between your data tables are read and rebuilt.' },
      { title: 'Honest about limits', text: 'Complex calculations, security rules and exact layouts are marked for a person to confirm.' },
    ],
    daily: [
      { who: 'A report builder', text: 'Starts from a prepared report instead of an empty page.' },
      { who: 'A manager', text: 'Finds the same figures in the new tool and can trust them.' },
      { who: 'An IT manager', text: 'Knows before the project begins which reports are easy and which need more time.' },
    ],
    savings: [
      { title: 'Lower licence costs', text: 'You can end Tableau once your reports have moved.' },
      { title: 'A realistic plan', text: 'You see the effort before you commit to it.' },
      { title: 'Less repeated work', text: 'Old reports are reused, not thrown away.' },
    ],
    steps: [
      { title: 'Discover', text: 'Upload your files and see what is in them.' },
      { title: 'Prepare', text: 'Match the data and the links between tables.' },
      { title: 'Convert', text: 'Create the Power BI formulas and charts.' },
      { title: 'Deliver', text: 'Check the figures and export the new report.' },
    ],
    worksWith: ['Tableau', 'Tableau Prep', 'Microsoft Power BI', 'Excel and CSV files'],
    demoVideoUrl: 'https://pxkwgedplrygvqxbckxf.supabase.co/storage/v1/object/public/videos/tableau-to-powerbi-demo.mp4',
  },

  'postgresql-to-sqlserver-migration': {
    headline: 'Change your database and keep every record.',
    about: [
      'This tool moves your business data from PostgreSQL to Microsoft SQL Server. Both are databases, the places where your software keeps customers, orders and payments. They work differently, so the data and its rules have to be translated.',
      'Companies often put off this move because they fear losing data or stopping work. The tool moves the data while you keep working, then compares both sides to show that everything arrived.',
    ],
    madeFor: ['IT teams', 'Companies standardising on Microsoft', 'Software owners'],
    heroShot: sample('db-compare', 'Table by table comparison of the old and new databases', 'Comparing old and new'),
    features: [
      { title: 'Compares every table', text: 'Row counts and contents are checked on both sides. Differences are listed, so you know exactly what to look at.', shot: shot('postgres-checks', 'List of checks completed during the move', 'From our product film') },
      { title: 'Moves data while you work', text: 'New changes are copied across as they happen, which keeps the final switch short.', shot: shot('postgres-progress', 'Progress of the transfer', 'From our product film') },
      { title: 'Translates the built-in rules', text: 'Databases hold small programs that run in the background. These are rewritten for SQL Server.', shot: shot('postgres-servers', 'IT team working in a server room', 'The manual work this replaces') },
      { title: 'Handles large databases', text: 'Several tables are moved at the same time.' },
      { title: 'Keeps the old system safe', text: 'Your current database stays in place until you approve the new one.' },
      { title: 'Clear report at the end', text: 'You receive a record of what was moved and checked.' },
    ],
    daily: [
      { who: 'A finance user', text: 'Continues to enter payments while the move runs in the background.' },
      { who: 'An IT administrator', text: 'Looks after one type of database, with one set of skills and backups.' },
      { who: 'A business owner', text: 'Gets proof that no customer or order went missing.' },
    ],
    savings: [
      { title: 'Less time offline', text: 'Short downtime means less lost work.' },
      { title: 'Less manual rewriting', text: 'Specialists review the translation instead of writing it all.' },
      { title: 'Simpler upkeep', text: 'Fewer different systems to support and pay for.' },
    ],
    steps: [
      { title: 'Read', text: 'The tool studies your current database.' },
      { title: 'Translate', text: 'Tables and rules are prepared for SQL Server.' },
      { title: 'Copy', text: 'Data is moved and kept up to date.' },
      { title: 'Compare and switch', text: 'Both sides are checked, then you change over.' },
    ],
    worksWith: ['PostgreSQL', 'Microsoft SQL Server'],
    demoVideoUrl: 'https://pxkwgedplrygvqxbckxf.supabase.co/storage/v1/object/public/videos/postgres-to-sqlserver-demo.mp4',
  },

  'ai-reporting-platform': {
    headline: 'Your business figures, in reports everyone can read.',
    about: [
      'VTAB Reporting Platform is where your company creates, shares and looks after its reports. Connect your data, drag charts onto a page and publish it. Colleagues open the report in their web browser.',
      'In many companies each department keeps its own spreadsheet, and meetings begin with a discussion about whose number is right. With one shared platform, everybody looks at the same figures.',
    ],
    madeFor: ['Managers and directors', 'Finance and sales teams', 'Reporting teams'],
    heroShot: shot('reporting-map', 'A report with charts, a map and a table in VTAB Reporting Studio', 'A published report'),
    features: [
      { title: 'Build a report by dragging', text: 'Choose a chart, place it on the page and pick the figures. Maps, tables and key numbers are added the same way.', shot: shot('reporting-build', 'Placing charts on a new report', 'Creating a new report') },
      { title: 'Ask questions in normal words', text: 'Type a question such as "sales by region last month" and the platform prepares the answer as a chart.', shot: shot('reporting-dashboard', 'A dashboard with many kinds of charts', 'Many chart types on one page') },
      { title: 'Decide who sees what', text: 'Give each person or team access to their own reports, and see how the platform is being used.', shot: shot('reporting-admin', 'Administration screen with users and access', 'Managing people and access') },
      { title: 'Always up to date', text: 'Reports refresh on a schedule, so nobody has to prepare them each week.' },
      { title: 'Warns you early', text: 'Unusual changes in your figures are pointed out.' },
      { title: 'Explains the trend', text: 'A short written summary tells you what changed, next to the chart.' },
    ],
    daily: [
      { who: 'A director', text: 'Opens one link before a meeting and sees how the company is doing.' },
      { who: 'A sales manager', text: 'Checks which region needs help without asking anyone for a file.' },
      { who: 'An office assistant', text: 'No longer spends Monday morning joining spreadsheets together.' },
    ],
    savings: [
      { title: 'Less report preparation', text: 'A report is built once and then updates itself.' },
      { title: 'Faster decisions', text: 'Problems are seen while there is still time to act.' },
      { title: 'Fewer errors', text: 'Figures are not copied by hand from file to file.' },
    ],
    steps: [
      { title: 'Connect', text: 'Link your databases and files.' },
      { title: 'Create', text: 'Build the report, or ask for it in words.' },
      { title: 'Publish', text: 'Share it with the right people.' },
      { title: 'Use', text: 'Open it in a browser, always with the latest figures.' },
    ],
    worksWith: ['PostgreSQL', 'Microsoft Azure', 'Power BI', 'Web browsers'],
    demoVideoUrl: 'https://pxkwgedplrygvqxbckxf.supabase.co/storage/v1/object/public/videos/Reporting%20tool.mp4',
  },

  'smart-invoice-management-system': {
    headline: 'Professional invoices without the paperwork.',
    about: [
      'Invoice Flow is a simple billing application. Choose a customer, add what you sold, and it works out the tax and total, then creates a neat PDF invoice with your company details.',
      'Invoices made in spreadsheets take time, and one wrong total can delay a payment. Here the customer details and calculations are filled in for you, and every invoice is stored where you can find it.',
    ],
    madeFor: ['Small businesses', 'Accounts teams', 'Service providers'],
    heroShot: shot('invoice-ready', 'A finished invoice shown in Invoice Flow', 'A finished invoice'),
    features: [
      { title: 'Choose a saved customer', text: 'Names, addresses and tax details are kept in one list and filled in automatically.', shot: shot('invoice-client', 'Choosing a saved customer for a new invoice', 'Picking a customer') },
      { title: 'Download as PDF', text: 'Get a clean, branded document that is ready to email or print.', shot: shot('invoice-pdf', 'An invoice being saved as a PDF file', 'Saving as a PDF') },
      { title: 'Tax and totals done for you', text: 'GST, subtotals and the final amount are calculated as you type.', shot: film('invoice-problem', 'Two people working late over spreadsheets and papers', 'The manual work this replaces') },
      { title: 'More than one company', text: 'Manage invoices for several businesses or branches in one place.' },
      { title: 'Everything stored', text: 'Old invoices can be found and opened again at any time.' },
      { title: 'Your signature and stamp', text: 'Add them to the invoice without printing and scanning.' },
    ],
    daily: [
      { who: 'A shop or service owner', text: 'Sends the invoice on the day the job is finished, not at the end of the month.' },
      { who: 'An accountant', text: 'Finds any past invoice without searching through folders.' },
      { who: 'A customer', text: 'Receives a clear invoice with nothing to question.' },
    ],
    savings: [
      { title: 'Less typing', text: 'Details are entered once and used again.' },
      { title: 'Fewer mistakes', text: 'Correct totals mean fewer disputes and corrections.' },
      { title: 'Quicker payment', text: 'The sooner an invoice goes out, the sooner you can be paid.' },
    ],
    steps: [
      { title: 'Select', text: 'Choose your company and the customer.' },
      { title: 'Add', text: 'Enter the items or services sold.' },
      { title: 'Check', text: 'Tax and totals appear by themselves.' },
      { title: 'Send', text: 'Save the PDF and share it.' },
    ],
    worksWith: ['PDF', 'Google Sheets', 'Email'],
    showSlides: false,
  },

  'vtab-office-suite-365-unified-enterprise-workspace-sso-hub': {
    headline: 'Sign in once and open every office tool.',
    about: [
      "VTAB Office Suite 365 is a single home page for your company's software. Staff sign in once and open HR, payroll, appraisals, meetings and other tools from the same screen.",
      'When every tool has its own address and password, people forget them, share them and lose time. A single sign-in is easier for staff and simpler for the company to control.',
    ],
    madeFor: ['Growing companies', 'HR and admin teams', 'IT administrators'],
    heroShot: shot('office-dark', 'Home screen of VTAB Office Suite 365 with all applications', 'The home screen'),
    features: [
      { title: 'All your tools on one page', text: 'Recent tools are at the top, and the rest are grouped by purpose with a short description. A search box finds anything quickly.', shot: shot('office-light', 'The same home screen in light colours', 'Light and dark colours') },
      { title: 'HR, payroll and appraisals together', text: 'Employee details are entered once and used across the suite.' },
      { title: 'Meetings included', text: 'Plan and join meetings from the same place.' },
      { title: 'Right tools for each person', text: 'People see only what their role needs.' },
      { title: 'Simple to add or remove staff', text: 'One change gives a new person access, or removes it when someone leaves.' },
      { title: 'Grows with you', text: 'New applications can be added to the same page later.' },
    ],
    daily: [
      { who: 'An employee', text: 'Signs in each morning and reaches every tool with one click.' },
      { who: 'An HR officer', text: 'Moves from attendance to payroll without typing the same details again.' },
      { who: 'An administrator', text: 'Sets up a new joiner in one place on the first day.' },
    ],
    savings: [
      { title: 'Less lost time', text: 'No searching for links and no repeated sign-ins.' },
      { title: 'Fewer password requests', text: 'One password to remember means fewer to reset.' },
      { title: 'Lower risk', text: 'When someone leaves, their access to everything ends together.' },
    ],
    steps: [
      { title: 'Set up', text: 'We add your company, teams and tools.' },
      { title: 'Invite', text: 'Staff receive one account each.' },
      { title: 'Sign in', text: 'They see their own tools on the home page.' },
      { title: 'Manage', text: 'You change access whenever needed.' },
    ],
    worksWith: ['HR', 'Payroll', 'Appraisals', 'Meetings', 'VTAB applications'],
  },

  'buildsmart-estimator': {
    headline: 'Know what a building will cost before you start.',
    about: [
      'BuildSmart Estimator works out the cost of a construction project. Enter the size, floors, rooms and quality you want, and it lists the materials needed and prepares a price estimate for the customer.',
      'Estimates made by hand can take days, and a small miscalculation can turn a good job into a loss. BuildSmart uses the same method every time, with the rates for your area.',
    ],
    madeFor: ['Builders and contractors', 'Civil engineers', 'Architects'],
    heroShot: shot('build-home', 'BuildSmart home screen with the new estimate button', 'The BuildSmart home screen'),
    features: [
      { title: 'A simple form in six steps', text: 'Choose a package, enter the building details, pick materials, add rooms and extras, then preview. No engineering software is needed.', shot: shot('build-package', 'Choosing a construction package in a new estimate', 'Choosing a package') },
      { title: 'A full list of materials', text: 'See how much cement, steel, sand, brick and stone the project needs, with the cost of each.', shot: sample('estimate', 'Estimate with a list of materials, costs and payment stages', 'Materials, cost and payment stages') },
      { title: 'Four quality levels', text: 'Compare Base, Standard, Premium and Luxury for the same building.' },
      { title: 'Rates for your district', text: 'Prices are based on the location of the site.' },
      { title: 'Payment stages', text: 'The total is divided into stages, such as foundation, walls and roof.' },
      { title: 'A quotation to hand over', text: 'Create a tidy PDF with your company name for the customer.' },
    ],
    daily: [
      { who: 'A contractor', text: 'Gives a customer a price while they are still in the office.' },
      { who: 'A site engineer', text: 'Orders the right amount of material from a clear list.' },
      { who: 'A home owner', text: 'Understands what they are paying for, and when.' },
    ],
    savings: [
      { title: 'Less wasted material', text: 'Better quantities mean fewer leftovers and emergency orders.' },
      { title: 'Protected profit', text: 'Costs are less likely to be forgotten in the quotation.' },
      { title: 'More quotations', text: 'Less time on each one lets you answer more customers.' },
    ],
    steps: [
      { title: 'Describe', text: 'Enter the location, size and number of floors.' },
      { title: 'Choose', text: 'Pick a package, materials and extras.' },
      { title: 'Review', text: 'Check the quantities and the price.' },
      { title: 'Share', text: 'Send the quotation to your customer.' },
    ],
    worksWith: ['Google Sheets', 'PDF', 'Email'],
    demoVideoUrl: 'https://pxkwgedplrygvqxbckxf.supabase.co/storage/v1/object/public/videos/Buildsmart%20Demo%20Video.mp4',
  },

  'faceauth': {
    headline: 'Mark attendance with a glance.',
    about: [
      'FaceAuth lets staff mark their attendance by looking at a camera. It recognises the person, records the time and place, and needs no card, password or fingerprint.',
      'Cards get lost, queues form at the machine, and one person can sign in for another. FaceAuth removes all three problems and works on an ordinary computer or phone camera.',
    ],
    madeFor: ['Offices and factories', 'Companies with remote staff', 'HR and payroll teams'],
    heroShot: film('face-scan', 'An employee recognised by FaceAuth while entering an office', 'From our product film'),
    features: [
      { title: 'Recognises the real person', text: 'It checks for a live face, so a photo held up to the camera does not work.', shot: { film: true, src: '/media/faceauth-biometric-hero.jpg', alt: 'Illustration of a face being checked', note: 'How a face is checked' } },
      { title: 'Shows attendance as it happens', text: 'See who has arrived, who is late and who is in a meeting, all on one screen.', shot: sample('attendance', 'Attendance list showing arrival times, locations and status', 'Attendance today') },
      { title: 'Confirms the place', text: "Staff at home or at a client's office can sign in too, and the location is recorded with the time.", shot: film('face-arrive', 'An employee walking into an office', 'From our product film') },
      { title: 'Tracks meetings and breaks', text: 'Client visits and breaks are marked with a tap, so nobody fills in a paper sheet.' },
      { title: 'Protects privacy', text: 'Faces are stored as coded numbers, not as photographs.' },
      { title: 'Warns about problems', text: 'Supervisors get an email when something looks wrong.' },
    ],
    daily: [
      { who: 'An employee', text: 'Looks at the camera on the way in and starts work. No queue and no card to forget.' },
      { who: 'A supervisor', text: 'Knows by 9:15 who is in and can plan the day.' },
      { who: 'A payroll officer', text: 'Uses ready attendance records at the end of the month.' },
    ],
    savings: [
      { title: 'Correct hours', text: 'You pay for time that was really worked.' },
      { title: 'No cards or machines', text: 'Normal cameras are enough, with nothing to print or replace.' },
      { title: 'Less checking', text: 'Payroll does not have to correct attendance sheets.' },
    ],
    steps: [
      { title: 'Register', text: 'Each person adds their face once.' },
      { title: 'Look', text: 'They look at the camera when they arrive or leave.' },
      { title: 'Confirm', text: 'FaceAuth checks the person, time and place.' },
      { title: 'Report', text: 'The record appears in the attendance list.' },
    ],
    worksWith: ['Web browsers', 'Laptop and phone cameras', 'Microsoft Dataverse'],
  },

  'gbti-smart-home-builder': {
    headline: 'Plan, price and follow a home from the first drawing.',
    about: [
      'GBTI Smart Home Builder helps builders manage a house project from plan to handover. It reads the building plan, estimates the cost, tracks the work on site and gives the customer their own view.',
      'Building a home involves many people, and information is often spread over drawings, calls and messages. The application keeps the plan, the costs and the progress together.',
    ],
    madeFor: ['House builders', 'Property developers', 'Home owners'],
    heroShot: { src: '/media/homescape360-hero.jpg', alt: 'Three-dimensional view of a house plan', note: 'A home seen in 3D before it is built' },
    features: [
      { title: 'Follow every stage', text: 'See what is finished, what is next and whether the project is on time and within budget.', shot: sample('home-progress', 'Progress of each building stage', 'Progress of a home') },
      { title: 'Reads the building plan', text: 'Rooms and sizes are taken from the drawing, so you do not have to measure and type them.' },
      { title: 'Estimates the cost', text: 'Material and supplier prices are brought together in one estimate.' },
      { title: 'See the home early', text: 'Customers can look around a 3D version before work begins.' },
      { title: 'A view for the customer', text: 'Customers check progress themselves, whenever they like.' },
      { title: 'Progress from site photos', text: 'Pictures from the site help confirm which stage has been reached.' },
    ],
    daily: [
      { who: 'A builder', text: 'Checks several sites from one screen before visiting any of them.' },
      { who: 'A home owner', text: "Sees this week's progress without having to call." },
      { who: 'A purchase manager', text: 'Orders materials in time for the next stage.' },
    ],
    savings: [
      { title: 'Fewer changes later', text: 'Customers see the design before walls go up.' },
      { title: 'Fewer delays', text: 'Late stages are noticed early.' },
      { title: 'Less time on updates', text: 'Customers find answers themselves.' },
    ],
    steps: [
      { title: 'Plan', text: 'Upload the drawing of the home.' },
      { title: 'Price', text: 'Review the estimate and choose materials.' },
      { title: 'Build', text: 'Record progress as each stage is finished.' },
      { title: 'Hand over', text: 'The customer has followed the project throughout.' },
    ],
    worksWith: ['Building plans', 'Site photos', 'Web browsers'],
  },

  'packaging-optimization-platform': {
    headline: 'The right box for every order.',
    about: [
      'This application works out the best box size for an order and the best way to load boxes into a truck or container.',
      'Boxes that are too big waste cardboard and filling, and you pay to transport empty space. The application compares the options in advance, so your team can simply follow the plan.',
    ],
    madeFor: ['Warehouses', 'Online sellers', 'Manufacturers and exporters'],
    heroShot: sample('packing', 'Comparison of box sizes for one order', 'Choosing the best box'),
    features: [
      { title: 'Plans how to load the truck', text: 'Boxes are arranged to use the space well and in the order they will be unloaded.', shot: sample('loading', 'Loading plan for a truck with three stops', 'A loading plan with three stops') },
      { title: 'Suggests the best box', text: 'It compares your box sizes for each order and shows how much space is used.' },
      { title: 'Protects the goods', text: 'The amount of filling needed is calculated as well.' },
      { title: 'Shows the waste you avoid', text: 'See how much material each choice uses.' },
      { title: 'Connects to your warehouse', text: 'Suggestions can appear in the system your packers already use.' },
      { title: 'Helps you choose box sizes', text: 'Find out which sizes are worth keeping in stock.' },
    ],
    daily: [
      { who: 'A packer', text: 'Sees which box to take and what goes in first.' },
      { who: 'A warehouse manager', text: 'Loads trucks fully without trying several arrangements.' },
      { who: 'A customer', text: 'Receives the goods undamaged, in a box of sensible size.' },
    ],
    savings: [
      { title: 'Less material', text: 'Smaller boxes need less cardboard and filling.' },
      { title: 'Lower transport cost', text: 'More orders fit in the same truck.' },
      { title: 'Less damage', text: 'Well-packed goods are returned less often.' },
    ],
    steps: [
      { title: 'Add the items', text: 'Sizes and weights come from your order.' },
      { title: 'Compare', text: 'The application tries your box sizes.' },
      { title: 'Pack', text: 'Your team follows the suggested order.' },
      { title: 'Load', text: 'Boxes are placed using the loading plan.' },
    ],
    worksWith: ['Warehouse systems', 'ERP systems'],
  },

  'qa-ai-autonomous-testing-platform': {
    headline: 'Tell it what to check. It tests your software for you.',
    about: [
      'QA-AI checks that your website or Windows software works as it should. You describe the test in everyday words, or record your screen, and it carries out the steps like a person would.',
      'Testing by hand before every release is slow, so it often gets cut short and customers find the faults. QA-AI repeats the same checks as often as you like.',
    ],
    madeFor: ['Software companies', 'Testing teams', 'Businesses with their own website or app'],
    heroShot: sample('test-run', 'A test written in plain words with the result of each step', 'A test written in plain words'),
    features: [
      { title: 'Clear results', text: 'Every step is marked as passed or failed, with pictures of the screen and the likely reason for the fault.', shot: sample('test-report', 'Report listing passed and failed tests', 'The report before a release') },
      { title: 'No programming needed', text: 'Write the test as you would explain it to a colleague.' },
      { title: 'Learns from a recording', text: 'Record yourself doing the task once and it becomes a test.' },
      { title: 'Web and Windows together', text: 'One test can move from a website to a desktop application and back.' },
      { title: 'Tests face sign-in too', text: 'Screens that use a camera can be checked without a person in front of it.' },
      { title: 'Finds the cause', text: 'It shows whether the fault is on the screen or in the system behind it.' },
    ],
    daily: [
      { who: 'A tester', text: 'Starts the full set of checks in the evening and reads the results in the morning.' },
      { who: 'A developer', text: 'Gets the exact step and picture of a fault, not just "it does not work".' },
      { who: 'A product owner', text: 'Decides on a release with a clear report in hand.' },
    ],
    savings: [
      { title: 'Less repeated testing', text: 'People do not have to click through the same screens each time.' },
      { title: 'Faults found early', text: 'Problems cost less to fix before customers see them.' },
      { title: 'Faster releases', text: 'Testing is no longer the step everybody waits for.' },
    ],
    steps: [
      { title: 'Describe', text: 'Write or record what should be checked.' },
      { title: 'Review', text: 'See the steps it has understood.' },
      { title: 'Run', text: 'It carries out the test on your software.' },
      { title: 'Read', text: 'Open the report and fix what failed.' },
    ],
    worksWith: ['Websites', 'Windows software', 'Excel test lists'],
    demoVideoUrl: 'https://pxkwgedplrygvqxbckxf.supabase.co/storage/v1/object/public/videos/qa-testing-demo.mp4',
  },

  'all-phase-dashboard': {
    headline: 'Your whole factory on one screen.',
    about: [
      'The All Phase Dashboard follows your products from buying the material to the final quality check. Every stage has its own page, and they all use the same data.',
      'When purchasing, production and quality each keep separate records, it is hard to see where a problem started. This dashboard lets you trace it from a finished product back to the supplier.',
    ],
    madeFor: ['Factory managers', 'Purchasing teams', 'Quality teams'],
    heroShot: shot('phase-process', 'Dashboard page for items rejected during production', 'Rejections during production'),
    features: [
      { title: 'Compare suppliers and prices', text: 'See what each supplier charges over time and whether the price stays steady.', shot: shot('phase-suppliers', 'Table of supplier prices', 'Supplier price history') },
      { title: 'See what is rejected, and why', text: 'Accepted, rejected and repaired quantities are shown for each item and period.', shot: shot('phase-items', 'Rejected and repaired items by period', 'Rejected and repaired items') },
      { title: 'Follow it to the final check', text: 'The last page shows which parts failed most often before delivery.', shot: shot('phase-final', 'Final rejection details by part', 'Final check results') },
      { title: 'Click to see the detail', text: 'Go from a total to the single item behind it.' },
      { title: 'Filter by item or part', text: 'Look at only the products you are responsible for.' },
      { title: 'One version of the figures', text: 'Every department works from the same numbers.' },
    ],
    daily: [
      { who: 'A factory manager', text: 'Starts the day by checking which stage needs attention.' },
      { who: 'A purchase officer', text: 'Goes into a supplier meeting with the real rejection and price history.' },
      { who: 'A quality engineer', text: 'Finds the part that fails most and works on that first.' },
    ],
    savings: [
      { title: 'Less scrap and repair', text: 'Repeating faults are spotted and stopped.' },
      { title: 'Better buying', text: 'Price and quality are considered together.' },
      { title: 'No manual reports', text: 'Teams do not have to collect figures from each department.' },
    ],
    steps: DASHBOARD_STEPS,
    worksWith: ['Power BI', 'SQL Server', 'ERP systems', 'Excel'],
  },

  'application-analysis-report': {
    headline: 'See how your app or online service is growing.',
    about: [
      'The Application Analysis Report shows how many customers you have, which plans they choose, how much they pay and how active they are over time.',
      'These facts are usually kept in separate systems, so it is hard to tell whether growth is real. The report brings them together on one page.',
    ],
    madeFor: ['App and software companies', 'Subscription businesses', 'Product managers'],
    heroShot: shot('application-overview', 'Overview page with customers, income and subscriptions', 'The overview page'),
    features: [
      { title: 'Customers over time', text: 'Follow active customers by month and year, and notice a fall before it becomes serious.', shot: shot('application-trend', 'Active customers shown as a line over the years', 'Active customers by year') },
      { title: 'Income at a glance', text: 'See the total income and how it changes with your customer numbers.' },
      { title: 'Compare your plans', text: 'Find out which subscription plans people really choose.' },
      { title: 'Filter by month or plan', text: 'Look at one period, plan or group of customers.' },
      { title: 'Renewals', text: 'See who stays and who leaves.' },
    ],
    daily: [
      { who: 'A product manager', text: "Checks whether last month's change brought more active customers." },
      { who: 'A founder', text: "Answers an investor's question with a current figure." },
      { who: 'A customer care lead', text: 'Contacts customers who are becoming less active.' },
    ],
    savings: [
      { title: 'Keep more customers', text: 'Keeping a customer usually costs less than finding a new one.' },
      { title: 'Better pricing', text: 'Plans nobody chooses are easy to see.' },
      { title: 'Less manual counting', text: 'The report updates by itself.' },
    ],
    steps: DASHBOARD_STEPS,
    worksWith: ['Power BI', 'SQL Server', 'Excel'],
  },

  'e-grow-analysis-dashboard': {
    headline: 'Find out what sells online, and why.',
    about: [
      'The E-Grow dashboard is for companies that sell through online shops. It shows what customers search for, where your products appear in the results, and how you compare with other brands.',
      'Sales figures alone do not tell you why a product sells. Seeing them beside search positions and advertising shows what to improve.',
    ],
    madeFor: ['Online sellers', 'Brand managers', 'E-commerce teams'],
    heroShot: shot('egrow-search', 'Page showing winning searches and product rankings', 'Searches and product rankings'),
    features: [
      { title: 'Free or paid visibility', text: 'See how often you appear because customers find you naturally, and how often because you paid for an advert.', shot: shot('egrow-share', 'Natural and paid share by category, shop and brand', 'Natural and paid share') },
      { title: 'Winning searches', text: 'Find the words that lead to the most sales.' },
      { title: 'Product positions', text: 'Follow how your products move up or down in the results.' },
      { title: 'Compare with other brands', text: 'See your share in each category and shop.' },
      { title: 'More than one country', text: 'Switch between the countries you sell in.' },
    ],
    daily: [
      { who: 'A brand manager', text: 'Sees that a product has dropped in the results and acts the same day.' },
      { who: 'An advertising planner', text: 'Moves money away from words that already bring free visits.' },
      { who: 'A category manager', text: 'Chooses which products to promote next.' },
    ],
    savings: [
      { title: 'Smarter advertising', text: 'Spend only where it makes a difference.' },
      { title: 'Better stock choices', text: 'Order more of what customers are looking for.' },
      { title: 'One report', text: 'No more joining sales and search files by hand.' },
    ],
    steps: DASHBOARD_STEPS,
    worksWith: ['Power BI', 'SQL Server', 'Online shop data'],
  },

  'energy-consumption-dashboard': {
    headline: 'See where your energy goes, building by building.',
    about: [
      'This dashboard shows how much electricity, gas and solar energy each of your buildings uses. You can compare buildings, see them on a map and follow changes month by month.',
      'Energy bills arrive as one large number, long after the energy was used. The dashboard shows which building or department is behind it, so you know where to act.',
    ],
    madeFor: ['Facility managers', 'Companies with several buildings', 'Sustainability teams'],
    heroShot: sample('energy-overview', 'Electricity, gas and solar energy by month', 'A year of energy use'),
    features: [
      { title: 'Compare buildings', text: 'The highest users are at the top, and unusual changes are easy to notice.', shot: sample('energy-buildings', 'Energy used by each building with a warning where it is unusually high', 'Which buildings need attention') },
      { title: 'Three energy types', text: 'Electricity, natural gas and solar are shown together or separately.' },
      { title: 'Map view', text: 'See all your locations and their use on a map.' },
      { title: 'By department', text: 'Find out which teams or areas use the most.' },
      { title: 'Follow your solar energy', text: 'See how much of your need you cover yourself.' },
    ],
    daily: [
      { who: 'A facility manager', text: 'Notices that one building uses too much at night and checks the cooling.' },
      { who: 'A finance officer', text: "Understands why this month's bill is higher." },
      { who: 'A sustainability lead', text: 'Reports progress with real figures.' },
    ],
    savings: [
      { title: 'Lower bills', text: 'You can only cut waste once you can see it.' },
      { title: 'Money spent in the right place', text: 'Repair or replace equipment where it matters most.' },
      { title: 'Less paperwork', text: 'Meter readings do not have to be joined by hand.' },
    ],
    steps: DASHBOARD_STEPS,
    worksWith: ['Power BI', 'SQL Server', 'Meter readings', 'Maps'],
  },

  'final-quality-inspection-dashboard': {
    headline: 'Catch faults before your customer does.',
    about: [
      'This dashboard shows the results of the last check before products leave the factory: how many passed, how many need repair and how many were rejected.',
      'Check results often stay on paper or in separate files, so the same fault can continue for weeks. Here the pattern is visible while there is still time to correct it.',
    ],
    madeFor: ['Quality teams', 'Production managers', 'Factory owners'],
    heroShot: sample('final-overview', 'Passed, repaired and rejected products this month', 'Results of the final check'),
    features: [
      { title: 'Rejections in detail', text: 'See which part failed, how often and in which period.', shot: shot('phase-final', 'Final rejection details by part', 'Final rejection page') },
      { title: 'Passed, repaired, rejected', text: 'The three results are always in view, as numbers and percentages.' },
      { title: 'Compare production lines', text: 'Find out whether a fault comes from one line or all of them.' },
      { title: 'Follow the trend', text: 'Check whether a correction really helped.' },
      { title: 'Repair work', text: 'See how much time goes into fixing finished products.' },
    ],
    daily: [
      { who: 'A quality inspector', text: 'Knows which fault to look for most carefully today.' },
      { who: 'A line supervisor', text: "Sees yesterday's results for their own line." },
      { who: 'A factory owner', text: 'Gets an honest view of quality without asking for a report.' },
    ],
    savings: [
      { title: 'Fewer returns', text: 'Faulty products stay inside the factory.' },
      { title: 'Less repair work', text: 'Fix the cause, not each product.' },
      { title: 'A stronger name', text: 'Customers stay when quality is steady.' },
    ],
    steps: DASHBOARD_STEPS,
    worksWith: ['Power BI', 'SQL Server', 'ERP systems', 'Excel'],
    showVideo: false,
  },

  'food-inspection-dashboard': {
    headline: 'Food safety results you can act on.',
    about: [
      'The Food Inspection Dashboard brings together inspection visits, laboratory tests and product types. It shows what was checked, what passed and what needs attention.',
      'Inspection reports and laboratory results are often stored in different places, which delays a decision when speed matters. With both on one screen, risky products stand out.',
    ],
    madeFor: ['Food safety authorities', 'Food producers', 'Quality and laboratory teams'],
    heroShot: shot('food-summary', 'Summary page of food inspections by product, result and country', 'The summary page'),
    features: [
      { title: 'Results by type', text: 'See how many inspections ended in each result, by product, project and city.', shot: shot('food-classes', 'Inspection results by product and city', 'Inspection results by type') },
      { title: 'Inspections by area of work', text: 'Compare how many inspections were made in each area, and how the total changed from one year to the next.', shot: shot('food-products', 'Number of inspections by area of work and by year', 'Inspections by area and year') },
      { title: 'Laboratory results included', text: 'Test results are shown next to the inspection they belong to.' },
      { title: 'From total to detail', text: 'Open the list of inspections behind any figure.' },
      { title: 'Compare years', text: 'Check whether results are improving.' },
    ],
    daily: [
      { who: 'An inspector', text: 'Plans the next visits around the products with the most problems.' },
      { who: 'A laboratory manager', text: 'Sees which tests are failing more often.' },
      { who: 'A director', text: 'Has the facts ready when a question comes from the public or the press.' },
    ],
    savings: [
      { title: 'Visits that matter', text: 'Inspectors spend their time where the risk is highest.' },
      { title: 'Faster action', text: 'Less time passes between a bad result and a decision.' },
      { title: 'Easier reporting', text: 'Regular reports no longer have to be put together by hand.' },
    ],
    steps: DASHBOARD_STEPS,
    worksWith: ['Power BI', 'SQL Server', 'Laboratory records'],
  },

  'google-analytics-dashboard': {
    headline: 'Understand your website visitors in minutes.',
    about: [
      'This dashboard takes the information collected by Google Analytics and shows it in a simple way: how many people visit, when they come, how they found you and which pages they read.',
      'Google Analytics holds a lot of detail across many menus, and most people only need a few answers. This dashboard puts those answers on a handful of clear pages.',
    ],
    madeFor: ['Marketing teams', 'Online shops', 'Website owners'],
    heroShot: shot('analytics-summary', 'Summary page with visitors, busiest times and countries', 'The summary page'),
    features: [
      { title: 'Where visitors come from', text: 'Compare visits from search, social media, adverts and other websites.', shot: shot('analytics-traffic', 'Visits over time and by source', 'Visits over time and by source') },
      { title: 'Which pages work', text: 'See which pages people open, how long they stay and where they leave.', shot: shot('analytics-pages', 'Visits and time spent on each page', 'Results for each page') },
      { title: 'Busiest days and hours', text: 'Know when your visitors are online.' },
      { title: 'New or returning', text: 'See whether people come back.' },
      { title: 'Who they are', text: 'Look at countries and visitor groups.' },
    ],
    daily: [
      { who: 'A marketing manager', text: 'Sees on Monday which campaign brought visitors last week.' },
      { who: 'A content writer', text: 'Improves the page where most people leave.' },
      { who: 'A shop owner', text: 'Sends offers at the hour when customers are online.' },
    ],
    savings: [
      { title: 'Better use of advertising', text: 'Stop paying for channels that bring few visitors.' },
      { title: 'More from the visitors you have', text: 'Small page improvements can bring more enquiries.' },
      { title: 'No monthly report to build', text: 'The figures refresh on their own.' },
    ],
    steps: DASHBOARD_STEPS,
    worksWith: ['Google Analytics', 'Power BI'],
  },

  'hr-analytics-dashboard': {
    headline: 'Know your workforce at a glance.',
    about: [
      "The HR Analytics Dashboard gives your HR team one view of the company's people: how many work in each department, how often they are absent, what salaries cost and how hiring is going.",
      'HR facts are usually kept in several files, so simple questions take days to answer. Here the answers are ready, and early signs of a problem are easier to see.',
    ],
    madeFor: ['HR managers', 'Company directors', 'Department heads'],
    heroShot: shot('hr-summary', 'Summary page with staff numbers, salaries and departments', 'The summary page'),
    features: [
      { title: 'Attendance and absence', text: 'See absence by department, position and month, and notice where it is rising.', shot: shot('hr-attendance', 'Attendance and absence page', 'Attendance and absence') },
      { title: 'Salary costs', text: 'Understand how pay is divided between positions and how it changes over the years.' },
      { title: 'Hiring and leaving', text: 'Compare new joiners and leavers, and see where your best hires come from.' },
      { title: 'Early warning', text: 'Find teams where low attendance or engagement may lead to people leaving.' },
      { title: 'A fair workplace', text: 'Follow the balance of men and women across departments.' },
    ],
    daily: [
      { who: 'An HR manager', text: "Answers the director's question during the meeting, not two days later." },
      { who: 'A department head', text: 'Sees rising absence and speaks with the team in good time.' },
      { who: 'A director', text: "Plans next year's hiring from real figures." },
    ],
    savings: [
      { title: 'Keep good people', text: 'Replacing someone costs far more than noticing a problem early.' },
      { title: 'Less time on reports', text: 'HR staff do not have to prepare the same tables each month.' },
      { title: 'Clear salary planning', text: 'Budgets are based on what is really paid.' },
    ],
    steps: DASHBOARD_STEPS,
    worksWith: ['Power BI', 'Excel', 'HR systems', 'Microsoft OneDrive'],
  },

  'hva-score-analysis-dashboard': {
    headline: 'Find the customer actions that matter most.',
    about: [
      'HVA means "high-value action": something a visitor does on your website or app that shows real interest, such as asking for support or starting a download. This dashboard gives each action a score and follows it over time.',
      'Counting visits does not tell you who is interested. Scoring the important actions shows which pages and features truly help your business.',
    ],
    madeFor: ['Digital marketing teams', 'Product managers', 'Website owners'],
    heroShot: shot('hva-scores', 'Scores of customer actions by page and month', 'The score page'),
    features: [
      { title: 'A guide to every action', text: 'Each action is explained on its own page, so everyone understands the score in the same way.', shot: shot('hva-words', 'List explaining what each action means', 'What each action means') },
      { title: 'Best and weakest actions', text: 'The top five and bottom five are always visible.' },
      { title: 'Scores by page', text: 'See which pages lead people to act.' },
      { title: 'Month by month', text: 'Check whether a change to your website raised the score.' },
      { title: 'Choose your dates', text: 'Look at any page and any period.' },
    ],
    daily: [
      { who: 'A marketing manager', text: 'Sees which page brings interested visitors and sends more people there.' },
      { who: 'A product manager', text: 'Decides which feature to improve next.' },
      { who: 'A web designer', text: 'Finds out whether the new button works better than the old one.' },
    ],
    savings: [
      { title: 'Effort where it counts', text: 'Improve the pages that make a difference.' },
      { title: 'Less guessing', text: 'Discussions start from a shared score.' },
      { title: 'Better campaigns', text: 'Pay for interested visitors, not just for clicks.' },
    ],
    steps: DASHBOARD_STEPS,
    worksWith: ['Power BI', 'SQL Server', 'Website activity data'],
  },
};

export function createDefaultStoryTemplate(
  title: string,
  category: string,
  options?: {
    shortDescription?: string;
    fullDescription?: string;
    imageUrl?: string;
    keyFeatures?: string[];
    techStack?: string[];
  }
): ProductStoryData {
  const isDash =
    (category || '').toLowerCase().includes('bi dashboard') ||
    (category || '').toLowerCase().includes('analytic');
  const cleanTitle = title || (isDash ? 'New BI Dashboard' : 'New Application');
  const lead =
    options?.shortDescription?.trim() ||
    `${cleanTitle} streamlines everyday business workflows with clear insights and automation.`;
  const second =
    options?.fullDescription && options.fullDescription !== options.shortDescription
      ? options.fullDescription.trim()
      : '';

  const features = (options?.keyFeatures && options.keyFeatures.length > 0
    ? options.keyFeatures
    : [
        'Clear overview on one screen',
        'Faster daily execution',
        'Works with your existing data',
        'Audit-ready records and exports',
      ]
  ).map((featTitle) => ({
    title: featTitle,
    text: '',
  }));

  return {
    headline: lead,
    about: second ? [lead, second] : [lead],
    madeFor: isDash
      ? ['Managers and directors', 'Operations teams', 'Analysts']
      : ['Operations teams', 'Managers', 'Business owners'],
    heroShot: {
      src: options?.imageUrl || '',
      alt: `${cleanTitle} preview`,
      note: isDash ? 'Overview page' : 'Main screen',
      sample: false,
      film: false,
    },
    features,
    steps: isDash ? [...DASHBOARD_STEPS] : [...APPLICATION_STEPS],
    worksWith:
      options?.techStack && options.techStack.length > 0
        ? [...options.techStack]
        : isDash
        ? ['Power BI', 'SQL Server', 'Excel']
        : ['Web browsers', 'REST API', 'Cloud Database'],
    daily: [
      { who: 'A team member', text: `Opens ${cleanTitle} to complete daily tasks without manual spreadsheets.` },
      { who: 'A manager', text: 'Reviews live progress and spots issues early.' },
    ],
    savings: [
      { title: 'Less manual work', text: 'Repetitive tasks run automatically in the background.' },
      { title: 'Fewer errors', text: 'Everyone works from the same up-to-date information.' },
      { title: 'Faster decisions', text: 'Clear summaries highlight what needs attention right away.' },
    ],
    demoVideoUrl: '',
    showVideo: true,
    showSlides: true,
  };
}
