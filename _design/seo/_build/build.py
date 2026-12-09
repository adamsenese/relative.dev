import json, re, collections
import core, d1, d2, d3, d4, d5
PAGES = core.PAGES

IND = { # slug: (label, org noun, reader, compliance H2, hub pk, hub size)
 'accounting':('accounting firms','firm','partners and firm administrators','Client financial data: what goes into Claude and what stays put','AI for accounting firms','all'),
 'law-firms':('law firms','firm','attorneys and firm administrators','Confidentiality, privilege and your bar\'s AI guidance','AI for law firms','all'),
 'property-management':('property management companies','company','property managers and owners of management companies','Tenant data, fair housing wording and owner approvals','AI for property management','all'),
 'home-services':('home service and trades businesses','business','owners and office managers','Customer details, pricing rules and who approves what','AI for home service businesses','smb'),
 'veterinary-clinics':('veterinary clinics','clinic','practice managers and veterinarians','Client and patient records: what stays in your practice software','AI for veterinary clinics','smb'),
 'dental-practices':('dental practices','practice','dentists and office managers','Patient information: what stays in your practice system','AI for dental practices','all'),
 'medical-practices':('medical practices','practice','practice managers and physicians','Patient information: what stays out, and what your compliance adviser decides','AI for medical practices','all'),
 'healthcare-administration':('healthcare organisations','organisation','administrative and operations leaders','Protected health information stays out: scoping non-clinical work','generative AI for health systems','large'),
 'insurance-agencies':('insurance agencies','agency','agency principals and service managers','Client data, errors and omissions exposure and carrier rules','AI for independent insurance agencies','all'),
 'real-estate':('real estate teams and brokerages','brokerage','agents, team leads and brokers','Fair housing, brokerage rules and client data','AI for real estate brokerages','all'),
 'financial-advisors':('financial advisory firms','firm','advisors, operations leads and compliance officers','Compliance review, recordkeeping and client data','AI for wealth management firms','all'),
 'nonprofits':('nonprofits','organisation','executive directors and development leads','Donor data, funder rules and board comfort','AI for nonprofits','all'),
 'higher-education':('colleges and universities','institution','administrators and unit heads','Student records, data classification and procurement','Claude for higher education','large'),
 'local-government':('local government','agency','clerks, department heads and managers','Public records, transparency and procurement rules','generative AI for local government agencies','large'),
 'ecommerce':('ecommerce brands','brand','founders, ecommerce managers and operations leads','Customer data, store access and who can change what','ecommerce agency for Shopify brands','all'),
 'manufacturing':('manufacturers','company','operations, customer service and plant leaders','Customer drawings, controlled documents and the system of record','AI for manufacturing companies','all'),
 'logistics':('logistics companies','company','operations leaders at brokers, carriers and 3PLs','Customer rates, carrier data and the system of record','AI for logistics companies','all'),
 'professional-services':('professional services firms','firm','partners and operations leads','Client confidentiality and engagement terms','AI for professional services firms','mid'),
 'marketing-agencies':('marketing agencies','agency','agency founders and account leads','Client confidentiality and brand approvals','AI for marketing agencies','all'),
 'architecture-engineering':('architecture and engineering firms','firm','principals, project managers and marketing coordinators','Project confidentiality and professional sign-off','AI for architecture and engineering firms','all'),
}
FN = { # slug: (label, pk, size)
 'operations':('operations','Claude for operations teams','mid'),
 'finance':('finance','Claude for finance teams','mid'),
 'hr':('HR','Claude for HR and people teams','all'),
 'sales':('sales','Claude for sales and proposal teams','all'),
 'customer-support':('customer support','Claude for customer support teams','all'),
 'legal-ops':('legal operations','Claude for legal operations','all'),
 'it-knowledge':('IT and knowledge management','Claude for IT and knowledge management teams','large'),
}
GROUP = {}
for k in ['accounting','law-firms','property-management','home-services','veterinary-clinics']: GROUP[k]=2
for k in ['dental-practices','medical-practices','healthcare-administration','insurance-agencies','real-estate','financial-advisors','nonprofits','higher-education','local-government']: GROUP[k]=3
for k in ['ecommerce','manufacturing','logistics','professional-services','marketing-agencies','architecture-engineering']: GROUP[k]=5

SIZE_WORD = {'smb':'small business','mid':'mid-sized team','large':'large organisation','all':'team'}
CTA_H2 = {'free_plan':'Start with a free Time-Back Plan','team_rollout':'Get a free Time-Back Plan, or book a call about a team rollout',
          'pilot':'Talk to us about a pilot team','project_quote':'Tell us about the project and get a scoped quote'}
PROOF = {
 'smb':'Lead with speed and fixed prices: a free plan in 2 business days, Foundations at $9,000 in 6 weeks, Full Studio at $12,000 in 10 weeks. The brands row is supporting proof only.',
 'mid':'Balance both: published packages as the starting point for one team, a call for a multi-team rollout, and the brands row (caption only, nothing more specific) as reassurance that the work scales.',
 'large':'Lead with enterprise-brand experience (the brands row and its caption, nothing more specific) and a scoped engagement that starts with a pilot team. No price on the page.',
 'all':'Offer both doors: fixed prices and speed for small teams, a scoped pilot and enterprise-brand experience for large ones. Let the "is this a fit" section route the reader.',
}

def section(slug):
    return slug.strip('/').split('/')[0]

def price_h2(p):
    if p['cta']=='project_quote': return 'How a project is scoped and quoted (there is no package price)'
    if p['size']=='large': return 'How a scoped engagement is priced, and why it starts with a pilot'
    if p['size']=='mid': return 'What it costs: packages for one team, a scoped quote for several'
    return 'What it costs: Foundations $9,000, Full Studio $12,000'

def outline(p):
    if p['outline']: return p['outline']
    t, ex, sec = p['t'], p['ex'], section(p['slug'])
    fit = 'Is this a fit? Small business, mid-sized team, large organisation'
    faq = 'FAQ: questions %s ask' % p['reader']
    cta = CTA_H2[p['cta']]
    if p['cta']=='project_quote':
        return ['Do you need %s at all? An honest test' % t, 'What we build, and what we leave out of a first version',
                'Worked example: %s' % ex, 'How the project runs: discovery, design, build, launch',
                'Who you work with: two senior people, and brands they have worked with', 'What we need from you',
                price_h2(p), fit, faq, cta]
    if sec=='solutions' and p['intent']=='transactional':
        return ['What %s does, and what it does not' % t, 'The busywork this takes off your team', 'The workflows we set up first',
                'Worked example: %s' % ex, 'How the engagement runs, week by week',
                'Guardrails: a person reviews before anything goes out', price_h2(p), fit, faq, cta]
    if sec=='solutions':
        return ['What %s looks like in most teams today' % t, 'How the workflow runs with Claude', 'Before and after: one week of %s' % t,
                'Worked example: %s' % ex, 'What Claude drafts and what your people decide',
                'Setting it up: what you need, steps and timeline', price_h2(p), fit, faq, cta]
    if sec=='industries':
        lab, org, reader, comp = IND[p['industry']][:4]
        return ['Where the hours go: %s in %s' % (t, lab), 'The workflows to hand to Claude', 'Before and after: the same week, two ways',
                'Worked example: %s' % ex, 'What stays with your people', comp,
                'Implementation: from audit to a working week', price_h2(p) + '; is this a fit for your %s?' % org, faq, cta]
    if sec=='teams':
        return ['Where %s teams lose hours to %s' % (p['function'], t), 'The workflows to hand to Claude', 'Before and after: the same week, two ways',
                'Worked example: %s' % ex, 'Controls and systems: who approves, what is logged, which tools it sits beside',
                'Implementation: first team, first month', price_h2(p), 'Is this a fit? By team and organisation size', faq, cta]
    raise SystemExit('no outline '+p['slug'])

DROPPED = {'teams/operations/operations-reporting/':'teams/operations/shared-inbox-triage/',
 'teams/finance/fpa-reporting-commentary/':'teams/finance/accounts-payable/',
 'teams/marketing/content-ops/':'marketing-agencies/client-reporting/',
 'guides/ai-pilot-success-metrics/':'guides/enterprise-ai-rollout-checklist/',
 'guides/build-vs-buy-ai-automation/':'guides/enterprise-ai-rollout-checklist/',
 'guides/claude-data-privacy-for-business/':'guides/claude-team-vs-enterprise/',
 'guides/what-to-automate-first/':'solutions/ai-workflow-audit/'}
slugs = [p['slug'] for p in PAGES]
assert len(set(slugs))==len(slugs)
def resolve(h, me):
    h = DROPPED.get(h, h)
    if '/' not in h.strip('/'):  # bare segment: prefer same section as the page
        c = [s for s in slugs if s.endswith('/'+h) and section(s)==section(me)] or [s for s in slugs if s.endswith('/'+h)]
    else:
        c = [s for s in slugs if s.endswith('/'+h)]
    assert len(c)==1, (me, h, c)
    return c[0]

out = []
for p in PAGES:
    if p['slug'] in ('/teams/finance/accounts-payable/','/teams/sales/proposals-and-rfps/'): p['size']='large'
    sec = section(p['slug']); parts = p['slug'].strip('/').split('/')
    p['industry'] = parts[1] if sec=='industries' else None
    if sec=='teams': p['hub'] = '/teams/%s/' % parts[1]
    elif sec=='industries': p['hub'] = '/industries/%s/' % parts[1]
    else: p['hub'] = '/%s/' % sec
    p['function'] = p['fn']
    if not p['cta']: p['cta'] = {'smb':'free_plan','all':'free_plan','mid':'team_rollout','large':'pilot'}[p['size']]
    if not p['reader']:
        p['reader'] = IND[p['industry']][2] if p['industry'] else {'smb':'owners','mid':'team leads','large':'programme leads','all':'buyers'}[p['size']]
    if sec=='solutions': g = 5 if p['slug']=='/solutions/ai-automation-agency/' else 1
    elif sec=='development': g = 5
    elif sec in ('teams','guides'): g = 4
    else: g = GROUP[p['industry']]
    p['writer_group'] = g
for p in PAGES:
    rel = []
    for h in p['rel']:
        s = resolve(h, p['slug'])
        if s!=p['slug'] and s not in rel: rel.append(s)
    for s in slugs:  # top up with siblings
        if len(rel)>=4: break
        q = next(x for x in PAGES if x['slug']==s)
        if q['hub']==p['hub'] and s!=p['slug'] and s not in rel: rel.append(s)
    rel = rel[:5]
    assert 3<=len(rel)<=5, p['slug']
    scoped = p['cta']=='project_quote' or p['size']=='large'
    out.append(collections.OrderedDict(
        slug=p['slug'], type='page', size=p['size'], industry=p['industry'], function=p['function'],
        primary_keyword=p['pk'], secondary_keywords=p['sk'], search_intent=p['intent'],
        title=p['title'], meta_description=p['meta'], h1=p['h1'], angle=p['angle'],
        outline=outline(p), worked_example=p['ex'], faq_questions=p['faq'], workflows=p['wf'],
        cta=p['cta'], cta_href='/hire/?ref=seo%s#start' % p['slug'].rstrip('/').replace('/','-'),
        pricing='scoped' if scoped else 'packages', proof_angle=PROOF[p['size']],
        schema_type='Article' if p['intent']=='informational' else 'Service',
        related=rel, hub=p['hub'], writer_group=p['writer_group'],
        wave={1:1,2:2,5:2,3:3,4:3}[p['writer_group']]))

# ---------- hubs ----------
def kids(h): return [o for o in out if o['hub']==h]
def hub(slug, size, pk, sk, title, meta, h1, angle, parent, industry=None, function=None, faq=None, cta=None, rel=None, wf=None, outline_=None):
    ch = kids(slug)
    cta = cta or {'smb':'free_plan','all':'free_plan','mid':'team_rollout','large':'pilot'}[size]
    out.append(collections.OrderedDict(
        slug=slug, type='hub', size=size, industry=industry, function=function, primary_keyword=pk, secondary_keywords=sk,
        search_intent='commercial', title=title, meta_description=meta, h1=h1, angle=angle,
        outline=outline_, worked_example=None, faq_questions=faq, workflows=wf or [c['h1'] for c in ch][:5],
        cta=cta, cta_href='/hire/?ref=seo%s#start' % slug.rstrip('/').replace('/','-'),
        pricing='scoped' if size=='large' else 'packages', proof_angle=PROOF[size], schema_type='CollectionPage',
        related=rel or [c['slug'] for c in ch][:5], hub=parent, writer_group=None, wave=1))

for k,(lab,org,reader,comp,pk,size) in IND.items():
    s = '/industries/%s/' % k
    Lab = lab[0].upper()+lab[1:]
    title = {'home-services':'AI for Home Service Businesses | Relative','healthcare-administration':'Generative AI for Health Systems: Start Non-Clinical',
             'higher-education':'Claude for Higher Education Staff | Relative','local-government':'Generative AI for Local Government Agencies',
             'ecommerce':'Ecommerce Agency for Shopify Brands | Relative','real-estate':'AI for Real Estate Brokerages and Teams | Relative',
             'financial-advisors':'AI for Wealth Management Firms | Relative','insurance-agencies':'AI for Independent Insurance Agencies | Relative',
             'architecture-engineering':'AI for Architecture and Engineering Firms'}.get(k, '%s%s | Relative' % (pk[0].upper()+pk[1:], '' ))
    nkids = len(kids(s))
    meta = ('%s: where the hours go, which workflows to hand to Claude first, what stays with your people, and how to start.' % (pk[0].upper()+pk[1:]))
    if k=='ecommerce':
        meta = 'An ecommerce agency for Shopify brands: store design and development, plus AI workflows for support and operations. Small studio, senior people.'
    extra = [c['slug'] for c in kids(s)]
    sibs = {2:['accounting','law-firms','property-management','home-services','veterinary-clinics'],
            3:['dental-practices','medical-practices','healthcare-administration','insurance-agencies','real-estate','financial-advisors','nonprofits','higher-education','local-government'],
            5:['ecommerce','manufacturing','logistics','professional-services','marketing-agencies','architecture-engineering']}[GROUP[k]]
    i = sibs.index(k)
    rel = extra + ['/industries/%s/' % sibs[(i+1)%len(sibs)]]
    if len(rel)<3: rel.append('/industries/%s/' % sibs[(i+2)%len(sibs)])
    hub(s, size, pk, ['Claude for %s' % lab, 'AI automation for %s' % lab, 'AI consultant for %s' % lab, 'AI tools for %s' % lab],
        title, meta, '%s: where the hours come back' % (pk[0].upper()+pk[1:]) if k!='ecommerce' else 'Design, development and AI operations for ecommerce brands',
        'The head-term page for %s: an hour-by-hour picture of where a typical week goes, the workflows worth starting with, the industry-specific limits, and a short summary of each child page with a reason to click through. Must stand alone as an answer, not a link list.' % lab,
        '/industries/', industry=k,
        faq=['How are %s using Claude day to day?' % lab, 'What should a %s never hand to AI?' % org, 'What does it cost for a small %s, and how are larger ones priced?' % org,
             'How long before we see hours back?', 'Does it work with the software we already use?'],
        rel=rel[:5],
        outline_=['Where the week goes in %s' % lab, 'The workflows worth starting with', comp, 'Guides for %s (one paragraph per child page)' % lab,
                  'What working with a two-person studio looks like', 'Is this a fit? Small, mid-sized and large %ss' % org, 'FAQ: questions %s ask' % reader, CTA_H2[{'smb':'free_plan','all':'free_plan','mid':'team_rollout','large':'pilot'}[size]]])
for k,(lab,pk,size) in FN.items():
    s = '/teams/%s/' % k
    ks = list(FN); i = ks.index(k)
    hub(s, size, pk, ['AI for %s teams' % lab, '%s automation with AI' % lab, 'Claude use cases for %s' % lab, 'AI workflows for %s' % lab],
        '%s | Relative' % pk if len(pk)+11<=60 else pk,
        '%s: the recurring work worth handing over, the controls to keep, and how a first team gets started in a month.' % pk,
        '%s: the recurring work worth handing over' % pk,
        'The head-term page for %s leaders in mid-sized and large organisations: a map of the function\'s recurring work sorted by how safely it can be drafted by Claude, with controls and a first-month plan.' % lab,
        '/teams/', function=lab,
        faq=['Which %s tasks suit Claude, and which do not?' % lab, 'What controls should stay in place?', 'Does it work beside the systems we already run?',
             'How does one team start, and how is a larger rollout scoped?'],
        rel=[c['slug'] for c in kids(s)] + ['/teams/%s/' % ks[(i+1)%len(ks)]],
        outline_=['The recurring work in %s, sorted by risk' % lab, 'Workflows worth starting with', 'Controls: who approves, what is logged',
                  'Guides for %s teams (one paragraph per child page)' % lab, 'A first-month plan for one team', 'Is this a fit? By organisation size',
                  'FAQ: questions %s leaders ask' % lab, CTA_H2['team_rollout' if size!='large' else 'pilot']])
hub('/solutions/small-business/','smb','AI for small business',['Claude for small business','AI automation for small business','small business AI setup','AI tools for small business owners'],
    'AI for Small Business: Fixed Price, Six Weeks | Relative',
    'AI for small business, set up for you: audit, Claude, three workflows and training in six weeks for $9,000. Start with a free Time-Back Plan in 2 days.',
    'AI for small business: your week back, at a fixed price',
    'The size hub for 1 to 49 people. Leads with speed and fixed prices, lists the workflows and industries most relevant to owner-led businesses, and routes to the free Time-Back Plan.',
    '/solutions/', cta='free_plan',
    faq=['What can a small business hand to Claude first?','What does it cost and how long does it take?','How much of the owner\'s time does it need?','What is in the free Time-Back Plan?','What if we only want the website?'],
    wf=['Inbox and inquiry triage','Proposals, quotes and letters','Scheduling and follow-ups','A searchable team playbook','A website wired into intake'],
    rel=['/solutions/ai-automation-agency-small-business/','/solutions/email-inbox-triage/','/solutions/website-redesign-with-ai-workflows/','/guides/ai-consultant-cost/','/solutions/claude-care-plan/'],
    outline_=['What a small business gets back','The first workflows, and what each returns','Packages and prices, in full','Six weeks, week by week','By industry: where owners like you start','Websites, Shopify stores and apps, if you need them','FAQ: questions owners ask',CTA_H2['free_plan']])
hub('/solutions/mid-sized-companies/','mid','AI for mid-sized companies',['Claude for mid-sized business','AI rollout for mid-market companies','Claude for teams of 50 to 500','AI consultant for mid-sized companies'],
    'AI for Mid-Sized Companies: Team by Team | Relative',
    'AI for mid-sized companies: start with one team on a fixed package, then roll out department by department with training, guardrails and weekly reviews.',
    'AI for mid-sized companies: start with one team, then roll out',
    'The size hub for 50 to 499 people. Explains the two doors (a package for one team, a scoped rollout for several), who needs to be in the room, and routes to function and industry pages.',
    '/solutions/', cta='team_rollout',
    faq=['Should we start with one team or everyone?','Who should own the rollout?','How is a multi-team rollout priced?','What do IT and compliance need from us?','How do we keep usage up after launch?'],
    wf=['One-team start on a published package','Department-by-department rollout','Guardrails and an AI policy','Role-based training','Weekly review sessions'],
    rel=['/solutions/claude-for-teams-rollout/','/solutions/claude-implementation-partner/','/guides/roll-out-claude-200-person-team/','/guides/ai-policy-template/','/solutions/claude-training-for-teams/'],
    outline_=['What changes between 10 people and 200','Two ways to start: one team, or a planned rollout','The buying committee, and what each person needs','Workflows by function','Guardrails and policy','Custom web apps and internal tools, when a workflow is not enough','FAQ: questions operations and IT leads ask',CTA_H2['team_rollout']])
hub('/solutions/enterprise/','large','Claude for enterprise teams',['enterprise AI consulting','Claude Enterprise consultant','AI pilot for large organisations','enterprise AI adoption partner'],
    'Claude for Enterprise Teams: Start With a Pilot',
    'Claude for enterprise teams: a scoped engagement that starts with one pilot team, real work and clear proof before you expand. No published price.',
    'Claude for enterprise teams: one pilot team, real work, clear proof',
    'The size hub for 500+ people. Leads with a scoped pilot and enterprise-brand experience (brands row and caption only), states plainly that there is no published price, and routes to pilot, governance and function pages.',
    '/solutions/', cta='pilot',
    faq=['Why would a large organisation work with a two-person studio?','How is an engagement scoped and priced?','What does a pilot need from security, legal and IT?','How long is a pilot?','What happens after the pilot?'],
    wf=['Pilot scoping with a named sponsor','Security and legal review pack','Workflow build with the pilot team','Training and champions','Evidence pack and expansion memo'],
    rel=['/solutions/claude-enterprise-rollout/','/solutions/ai-pilot-program/','/solutions/ai-governance-guardrails/','/solutions/ai-change-management/','/guides/enterprise-ai-rollout-checklist/'],
    outline_=['Why start with one team','What a pilot includes','Who you work with, and the brands they have worked with','Security, legal and procurement: what we provide','How a scoped engagement is priced','Internal tools and custom apps for one department','FAQ: questions sponsors and IT leads ask',CTA_H2['pilot']])
hub('/solutions/','all','Claude consulting services',['AI automation services','Claude setup services','AI workflow services for business','Claude for business'],
    'Claude Consulting Services and AI Workflows | Relative',
    'Claude consulting services from a two-person studio: audits, setup, custom workflows, training and website redesigns. Browse by service, workflow or size.',
    'What we do: hand your busywork to Claude, and stay until it sticks',
    'The index of services and workflow pages, organised as three questions (what do you need done, how big are you, what industry are you in) with a two-line summary per page.',
    '/', faq=['What does Relative Industries do?','What does it cost?','Do you work with large organisations?','What is the free Time-Back Plan?'],
    wf=['Workflow audits','Claude setup for teams','Custom workflows','Team training and weekly reviews','Website redesigns wired into workflows'],
    rel=['/solutions/small-business/','/solutions/mid-sized-companies/','/solutions/enterprise/','/development/','/industries/'],
    outline_=['Services','Workflows we set up most often','By company size','Packages and prices','Design and development work','Brands Adam and Dom have worked with','FAQ',CTA_H2['free_plan']])
hub('/development/','all','web and app development studio',['Shopify, web app and mobile app development','small development studio','design-led development agency','custom software for small and mid-sized business'],
    'Web, Shopify and App Development Studio | Relative',
    'A small development studio for Shopify stores, custom web apps and mobile apps. Two senior people, design-led, every project scoped and quoted.',
    'Shopify stores, web apps and mobile apps, built by two senior people',
    'The index of build services. Explains how a two-person studio scopes and quotes (no package price), which kind of build suits which problem, and links each service with a two-line summary.',
    '/', cta='project_quote',
    faq=['How are development projects priced?','What size of project do you take on?','Do you design as well as build?','Do you support what you build?','Can a build be combined with Claude workflows?'],
    rel=['/development/shopify-development/','/development/custom-web-app-development/','/development/mobile-app-development/','/development/internal-tools/','/industries/ecommerce/'],
    outline_=['What we build','Which build fits which problem','How a project is scoped and quoted','Who you work with, and the brands they have worked with','Builds wired into Claude workflows','Is this a fit? By size','FAQ',CTA_H2['project_quote']])
hub('/industries/','all','AI automation by industry',['Claude by industry','AI for professional firms','AI for service businesses','industry AI use cases'],
    'AI Automation by Industry: 20 Sectors | Relative',
    'AI automation by industry: how accounting, legal, property, trades, clinics and 15 more sectors hand busywork to Claude, with the limits for each.',
    'AI automation by industry: find your kind of week',
    'The industry index, grouped into client-service firms, local businesses and clinics, regulated and public-sector organisations, and product and operations companies, with one sentence per industry on where the hours go.',
    '/', faq=['Which industries do you work with most?','What if my industry is not listed?','How do you handle regulated industries?','Do you hold industry certifications?'],
    wf=['Client-service firms','Local businesses and clinics','Regulated and public-sector organisations','Product and operations companies'],
    rel=['/industries/accounting/','/industries/law-firms/','/industries/property-management/','/industries/home-services/','/industries/dental-practices/'],
    outline_=['Client-service firms','Local businesses and clinics','Regulated and public-sector organisations','Product and operations companies','If your industry is not here','FAQ',CTA_H2['free_plan']])
hub('/teams/','mid','Claude for business teams by function',['AI by department','Claude use cases by team','AI for back office teams','department AI workflows'],
    'Claude for Business Teams, by Function | Relative',
    'Claude for business teams by function: operations, finance, HR, sales, support, legal operations and IT. The work to hand over and the controls to keep.',
    'Claude for business teams: pick your function',
    'The function index for department leads in mid-sized and large organisations: one paragraph per function on the recurring work and the control that matters most there.',
    '/', cta='team_rollout', faq=['Which function should start first?','Can one department start without a company-wide decision?','How do you work with IT?','How is a multi-team rollout priced?'],
    wf=['Operations','Finance','HR','Sales','Customer support'],
    rel=['/teams/operations/','/teams/finance/','/teams/hr/','/teams/sales/','/teams/customer-support/'],
    outline_=['Operations','Finance','HR and people','Sales and proposals','Customer support','Legal operations','IT and knowledge management','Which team should go first?','FAQ',CTA_H2['team_rollout']])
hub('/guides/','all','Claude rollout guides',['AI rollout guides','Claude for business guides','AI policy resources','Claude plan comparison'],
    'Claude Rollout Guides for Business | Relative',
    'Claude rollout guides for business: plans compared, policy templates, rollout checklists and honest pricing, written by a studio that sets Claude up.',
    'Guides to rolling out Claude at work',
    'The guides index, ordered by the buyer\'s journey (choose, budget, govern, roll out) with a one-line summary and reading time per guide.',
    '/', faq=['Where should I start?','Are these guides kept current?','Can I use the templates as they are?','Do you help implement what the guides describe?'],
    wf=['Choosing a tool and plan','Budgeting','Policy and guardrails','Rolling out'],
    rel=[c['slug'] for c in out if c['hub']=='/guides/'][:5],
    outline_=['Choose: tools and plans','Budget: what it costs','Govern: policy and guardrails','Roll out: plans and checklists','FAQ',CTA_H2['free_plan']])

META = {'/solutions/claude-implementation-partner/': 'A Claude implementation partner for 50 to 500 person teams: audit, setup, workflows by department, training and weekly reviews.', '/solutions/website-redesign-with-ai-workflows/': 'A small business website redesign that feeds your intake: forms that sort inquiries, drafted replies, follow-ups. Full Studio, $12,000, 10 weeks.', '/industries/law-firms/claude-projects-vs-custom-gpts/': 'Claude Projects vs custom GPTs for law firms: how each handles firm documents, sharing, long files and confidentiality, and how to choose.', '/industries/property-management/owner-reports/': 'Property management owner reports drafted from your exports: income, expenses, vacancies and maintenance in plain language, reviewed by a manager.', '/industries/property-management/resident-communications/': 'Tenant communication automation: notices, renewal offers, policy answers and delinquency letters drafted from your lease terms, then reviewed.', '/industries/medical-practices/front-office-admin/': 'AI for medical office administration: staff policies, patient-facing templates, vendor email and schedules, with records kept where they live.', '/industries/medical-practices/prior-authorization-letters/': 'Prior authorization letter drafting with Claude: structured templates, payer criteria checklists and appeal drafts, within your compliance rules.', '/industries/healthcare-administration/non-clinical-pilot/': 'AI for healthcare administration, started safely: a pilot in one non-clinical team such as HR or supply chain, with compliance involved.', '/industries/insurance-agencies/renewals-and-remarketing/': 'Insurance agency renewal automation: renewal summaries, comparison notes and client emails drafted from your documents for a licensed agent to review.', '/industries/insurance-agencies/certificates-and-service-requests/': 'Certificate of insurance request automation: requests read, details extracted, missing information chased, replies drafted for your team to issue.', '/industries/real-estate/brokerage-transaction-coordination/': 'Transaction coordinator AI support: contract-to-close timelines, deadline reminders and party updates drafted from the contract for coordinators.', '/industries/local-government/public-inquiries-and-records-requests/': 'AI for public records requests and resident inquiries: requests logged and acknowledged, replies drafted from published information for staff.', '/development/mobile-app-development/': 'A mobile app development agency of two senior people: design, build and launch for customer or staff apps. Scoped and quoted from a first version.', '/industries/ecommerce/customer-support-and-operations/': 'AI for ecommerce customer service: order, return and product questions drafted from your policies and order data for your team to send.', '/industries/manufacturing/back-office/': 'AI for the manufacturing back office: RFQ emails summarised, quote letters and order acknowledgments drafted, supplier follow-ups chased.', '/industries/manufacturing/custom-web-app-development/': 'Custom web apps for manufacturing operations: one well-designed tool for one process the ERP does not cover, scoped as a pilot at one plant.'}
for o in out:
    if o['slug'] in META: o['meta_description']=META[o['slug']]
# pk tweak to avoid cannibalising the local-government hub
for o in out:
    if o['slug']=='/industries/local-government/staff-reports-and-agendas/': o['primary_keyword']='AI for city council staff reports'; o['secondary_keywords'][0]='AI for local government'

def tc(t):
    return ' '.join(w if (w.lower() in ('for','and','of','by','with','to') or w[:1].isupper() or w=='|') else w[:1].upper()+w[1:] for w in t.split(' '))
for o in out:
    if o['type']=='hub': o['title']=tc(o['title'])
json.dump(out, open('../pages.json','w'), indent=1, ensure_ascii=False)
print(len(out))
