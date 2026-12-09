# Appends the Platforms section (1 hub + 12 pages, writer_group 6) to pages.json. Idempotent. Does not touch build.py output.
import json, collections
PATH='/home/user/relative.dev/_design/seo/pages.json'
d=json.load(open(PATH))
d=[x for x in d if not x['slug'].startswith('/platforms/')]
for x in d: x['related']=[r for r in x['related'] if not r.startswith('/platforms/')]
PROOF={s:next(x['proof_angle'] for x in d if x['size']==s and x['type']=='page') for s in ['smb','mid','large','all']}
CTA_H2={'free_plan':'Start with a free Time-Back Plan','team_rollout':'Get a free Time-Back Plan, or book a call about a team rollout','pilot':'Talk to us about a pilot team'}
new=[]
def P(seg,size,pk,sk,intent,title,meta,h1,angle,ex,outline,faq,wf,rel,cta=None,pricing='scoped',typ='page'):
    slug='/platforms/'+(seg+'/' if seg else '')
    cta=cta or {'smb':'free_plan','mid':'team_rollout','large':'pilot','all':'team_rollout'}[size]
    new.append(collections.OrderedDict(slug=slug,type=typ,size=size,industry=None,function=None,primary_keyword=pk,secondary_keywords=sk,
        search_intent=intent,title=title,meta_description=meta,h1=h1,angle=angle,outline=outline+[CTA_H2[cta]],worked_example=ex,
        faq_questions=faq,workflows=wf,cta=cta,cta_href='/hire/?ref=seo%s#start'%slug.rstrip('/').replace('/','-'),pricing=pricing,
        proof_angle=PROOF[size],schema_type='CollectionPage' if typ=='hub' else ('Article' if intent=='informational' else 'Service'),
        related=rel,hub='/' if typ=='hub' else '/platforms/',writer_group=6,wave=4))
X='/platforms/'
P('claude-implementation','large','Claude implementation',
 ['Claude implementation for organisations','implement Claude Enterprise','Claude Code rollout for engineering teams','Claude API implementation','Anthropic Claude deployment'],
 'commercial','Claude Implementation: Team, Enterprise, Code and API',
 'Claude implementation for organisations: which of Claude Team, Claude Enterprise, Claude Code and the Claude API fits which group, and how to roll out.',
 'Claude implementation across an organisation: which Claude for which team',
 'Differs from the existing implementation page (a mid-sized, department-by-department service page) by mapping Anthropic\'s product surface to groups inside one organisation: office teams on Claude Team or Claude Enterprise, engineers on Claude Code, product teams on the Claude API. States our default plainly (this is the platform we know best and reach for first) and when we would add something else. Plan facts to be verified against Anthropic\'s current documentation.',
 'A 900-person organisation: operations on Claude Enterprise, a 30-person engineering group on Claude Code, one product team building on the Claude API',
 ['Why Claude is our default, and where it is not','The Claude product surface in plain terms: Team, Enterprise, Code, API','Which group gets which, and in what order','Worked example: three groups in one organisation','Shared guardrails across all of them','What to confirm with Anthropic before you buy','How a scoped engagement is priced, and why it starts with a pilot','Is this a fit? By organisation size','FAQ: questions sponsors and IT leads ask'],
 ['How is this different from a Claude Team rollout for one department?','Do engineers and office staff need different Claude products?','Who administers all of it?','When would you recommend something other than Claude?','Do you have a formal relationship with Anthropic?'],
 ['Mapping groups to Claude Team, Claude Enterprise, Claude Code or the Claude API','A pilot per group with its own success measure','One set of data rules and review points across all groups','Admin, ownership and offboarding handed to IT'],
 ['/solutions/claude-implementation-partner/','/solutions/claude-enterprise-rollout/','/teams/it-knowledge/claude-admin-setup/',X+'multi-model-ai-strategy/',X+'ai-agents-implementation/'])
P('chatgpt-enterprise-rollout','large','ChatGPT Enterprise rollout',
 ['ChatGPT Enterprise implementation','ChatGPT Enterprise deployment plan','ChatGPT Enterprise adoption','ChatGPT Enterprise consultant','roll out ChatGPT to employees'],
 'commercial','ChatGPT Enterprise Rollout: Pilot, Train, Measure',
 'A ChatGPT Enterprise rollout plan from an independent studio: pilot team, shared workspaces and custom GPTs, guardrails, training and usage reviews.',
 'A ChatGPT Enterprise rollout that gets past the first month',
 'For organisations that have already chosen ChatGPT Enterprise. We do not relitigate the choice: the rollout problems (seats unused, no shared setup, no review habit) are the same on any assistant, and the page shows the method applied to OpenAI\'s product. One honest paragraph on where we would still add Claude alongside. Product facts to be verified against OpenAI\'s current documentation; custom versions of ChatGPT are called GPTs, never used to mean models.',
 'A 600-seat licence with patchy usage: one pilot team, five shared GPTs built from its own documents, a review cadence',
 ['You have chosen ChatGPT Enterprise: what decides whether it sticks','Workspace setup: who owns what','Shared GPTs and projects built from a team\'s own documents','Worked example: restarting a stalled rollout with one pilot team','Guardrails and review points','Where we would add a second model, and why','How a scoped engagement is priced, and why it starts with a pilot','Is this a fit? By organisation size','FAQ: questions sponsors and IT leads ask'],
 ['We already bought ChatGPT Enterprise. Why is usage low?','You are a Claude-first studio. Why should you run this?','Should we build custom GPTs for each team?','What should we confirm with OpenAI directly?','Can ChatGPT Enterprise and Claude coexist?'],
 ['Usage review: who uses it, for what, and who has stopped','Shared GPTs per team with documents and instructions','Role-based training on real tasks','Weekly review sessions and an adoption report for the sponsor'],
 ['/solutions/ai-pilot-program/','/solutions/ai-change-management/','/guides/enterprise-ai-rollout-checklist/',X+'consolidating-ai-tools/',X+'microsoft-365-copilot-rollout/'])
P('openai-api-implementation','mid','OpenAI API implementation',
 ['build on the OpenAI API','OpenAI API integration services','OpenAI API developers for hire','add AI features to a web app','LLM API integration for business'],
 'commercial','OpenAI API Implementation for Web Apps and Tools',
 'OpenAI API implementation by an independent studio: AI features in your web app or internal tool, with evaluation, cost control and a person in the loop.',
 'Building on the OpenAI API, by people who also build on Anthropic\'s',
 'For product and operations teams whose stack or procurement already points at OpenAI. Covers what a careful integration needs regardless of provider (a test set, cost and latency budgets, fallbacks, review of outputs) and is opinionated about keeping the model swappable. No model names, prices or limits unless checked on the day of publishing.',
 'A support tool gains a draft-reply feature: 60 real tickets as a test set, a cost ceiling per reply, a switchable model layer',
 ['When building on an API beats buying an assistant','What we build: features inside your app or tool','Keeping the model swappable: why we insist on it','Worked example: a draft-reply feature with a test set and a cost ceiling','Evaluation, cost and latency budgets','Data handling: what to confirm in OpenAI\'s current terms','How a project is scoped and quoted','Is this a fit? By organisation size','FAQ: questions product and engineering leads ask'],
 ['Why would a Claude-first studio build on the OpenAI API?','Which model should we use?','How do we keep costs predictable?','How do we test that outputs are good enough?','Can we switch providers later?'],
 ['A test set from real examples before any build','A model layer that can be switched between providers','Cost, latency and failure handling','Human review where an output reaches a customer'],
 ['/development/custom-web-app-development/','/development/internal-tools/',X+'ai-agents-implementation/',X+'multi-model-ai-strategy/',X+'open-weight-model-deployment/'])
P('grok-implementation','mid','Grok implementation',
 ['Grok for business','implement Grok from xAI','Grok AI consultant','xAI Grok for teams','Grok API integration'],
 'commercial','Grok Implementation for Business Teams | Relative',
 'Grok implementation for business teams that want it: where Grok (from xAI) fits, where we would pair it with another model, and how a pilot runs.',
 'Implementing Grok for a business team, with a second opinion included',
 'For teams whose leadership has asked for Grok specifically. Deliberately conservative: describes the implementation method (use-case shortlist, pilot, guardrails, review) and how we decide what belongs on Grok versus our default, and makes no claims about tiers, features or terms; every product fact is something the reader is told to confirm with xAI. Writers must not add product detail that has not been verified.',
 'A communications team is asked to pilot Grok: three use cases tested side by side with the team\'s existing assistant for four weeks',
 ['If your organisation has asked for Grok','How we decide what belongs on which model','A four-week pilot: use cases, test tasks, review','Worked example: a side-by-side pilot in one team','Guardrails and data questions to put to xAI','What we do not claim to know','How a scoped engagement is priced','Is this a fit? By organisation size','FAQ: questions team leads ask'],
 ['Do you implement Grok, or only Claude?','What is Grok best used for in a business?','What should we ask xAI before a pilot?','Can Grok run alongside the assistant we already have?','How long does a pilot take?'],
 ['Shortlisting use cases and test tasks','A side-by-side pilot against the current assistant','Data rules and review points','A recommendation memo: adopt, pair or pass'],
 [X+'multi-model-ai-strategy/',X+'consolidating-ai-tools/','/solutions/ai-pilot-program/','/solutions/ai-governance-guardrails/'])
P('gemini-for-google-workspace-rollout','mid','Gemini for Google Workspace rollout',
 ['Gemini for Google Workspace implementation','roll out Gemini to employees','Google Workspace AI adoption','Gemini in Gmail and Docs training','Gemini for Workspace consultant'],
 'commercial','Gemini for Google Workspace Rollout for Teams',
 'A Gemini for Google Workspace rollout for teams that live in Gmail, Docs and Sheets: setup, guardrails, role-based training and weekly reviews.',
 'Rolling out Gemini for Google Workspace to a team that lives in Gmail and Docs',
 'Opinionated on existing stack: when a company runs on Google Workspace, the assistant inside the tools people already have open is often the right first step, and we say so. Shows where we would still add Claude (long documents, drafting from a curated playbook) and how the two sit together without confusing staff. Product facts to be confirmed against Google\'s current documentation.',
 'A 120-person company on Google Workspace: Gemini for in-document work, one Claude Project for the proposals team',
 ['If you run on Google Workspace, start here','What staff will use it for, by role','Setup, sharing settings and guardrails','Worked example: a 120-person rollout in three waves','Where we would add Claude alongside, and why','What to confirm with Google before you roll out','How a scoped engagement is priced','Is this a fit? By organisation size','FAQ: questions operations and IT leads ask'],
 ['Should a Google Workspace company use Gemini or Claude?','How do sharing permissions affect what the assistant can see?','What training do staff need?','Can we run two assistants without confusing people?','How do we measure whether it is used?'],
 ['A sharing and permissions check before launch','Role-based training inside Gmail, Docs and Sheets','A one-page guide: which assistant for which job','Weekly review sessions'],
 [X+'microsoft-365-copilot-rollout/',X+'multi-model-ai-strategy/','/solutions/claude-for-teams-rollout/','/guides/ai-policy-template/','/solutions/claude-training-for-teams/'])
P('microsoft-365-copilot-rollout','large','Microsoft 365 Copilot rollout',
 ['Microsoft 365 Copilot implementation','Copilot adoption plan','Copilot readiness and permissions','Microsoft 365 Copilot training for employees','Copilot rollout consultant'],
 'commercial','Microsoft 365 Copilot Rollout: Readiness to Adoption',
 'A Microsoft 365 Copilot rollout plan from an independent studio: permissions readiness, a pilot team, role-based training and honest adoption measures.',
 'A Microsoft 365 Copilot rollout that starts with what people can already see',
 'Leads with the issue every Microsoft 365 organisation meets first: an assistant that works across files surfaces whatever permissions already allow, so a file-sharing clean-up comes before licences. Then the same pilot method as our Claude work. Opinionated: for a Microsoft shop Copilot is usually the right base layer, and we say where we would add Claude for specific teams. We are not a Microsoft partner and say so; product facts to be confirmed with Microsoft.',
 'A 1,500-person organisation: a permissions review with IT, a 40-person pilot in finance operations, an adoption report at week eight',
 ['If you run on Microsoft 365, Copilot is probably your base layer','Before licences: what your permissions already expose','Choosing the pilot team and its use cases','Worked example: readiness, pilot, report','Training by role, inside the apps people use','Where we would add another model for specific teams','How a scoped engagement is priced, and why it starts with a pilot','Is this a fit? By organisation size','FAQ: questions IT and transformation leads ask'],
 ['Why would we use an independent studio for a Microsoft product?','What should be fixed before Copilot is switched on?','Which teams should pilot first?','How do we measure adoption honestly?','Can Copilot and Claude coexist?'],
 ['A permissions and oversharing review with IT','A pilot team with three to five use cases and baselines','Role-based training in Outlook, Word, Excel and Teams','An adoption and value report for the sponsor'],
 [X+'gemini-for-google-workspace-rollout/',X+'chatgpt-enterprise-rollout/','/solutions/ai-pilot-program/','/solutions/ai-change-management/','/teams/it-knowledge/internal-knowledge-search/'])
P('multi-model-ai-strategy','mid','multi-model AI strategy',
 ['which AI model for which task','Claude vs ChatGPT vs Gemini vs Copilot for business','AI model selection for companies','using multiple AI models at work','best AI model for each job'],
 'informational','Multi-Model AI Strategy: Which Model for Which Job',
 'A multi-model AI strategy from a Claude-first studio: what we use by default, when we choose differently, and the five questions that decide it.',
 'Which model for which job: a multi-model strategy with an opinion',
 'The point-of-view page for the section. States our default (Claude) and the specific conditions under which we choose otherwise: existing stack (Microsoft 365, Google Workspace), data policy, cost, latency, on-premise needs, and a stakeholder mandate. Reasoning in prose with a decision sequence, not a neutral feature table, and no benchmarks or version claims.',
 'One company, four jobs: client drafting, in-document help, a high-volume classification feature, and a workload that cannot leave the building',
 ['Our default, stated plainly','Five questions that decide the model','When the existing stack should win','When data policy or location should win','When cost and latency should win','Worked example: one company, four jobs, three models','How to keep a second model from becoming chaos','Is this a fit? By organisation size','FAQ: questions leaders ask'],
 ['Is it sensible to use more than one AI model?','Why is Claude your default?','When would you not use Claude?','How many tools is too many?','Who should decide which model a team uses?'],
 ['An inventory of jobs, data and existing tools','A default plus named exceptions, written down','A one-page "which tool for which job" guide for staff','A review date, because the answer changes'],
 [X+'consolidating-ai-tools/',X+'ai-model-selection-regulated-industries/','/guides/claude-vs-chatgpt-for-business/','/guides/claude-team-vs-enterprise/',X+'claude-implementation/'])
P('open-weight-model-deployment','large','open-weight model deployment',
 ['on-premise AI deployment','private LLM for business','self-hosted Llama deployment','Mistral model deployment for enterprise','run AI models in your own environment'],
 'commercial','Open-Weight Model Deployment for Private AI Needs',
 'Open-weight model deployment for workloads that must stay in your environment: when Llama or Mistral models are the right call, and what running one takes.',
 'Open-weight models for the workloads that cannot leave your environment',
 'Starts by trying to talk the reader out of it: most "we need it on-premise" requirements are met by a business plan\'s data terms, and running models yourself is real operational work. Then sets out the cases where open-weight models (Meta\'s Llama, Mistral AI\'s models) are right, and how a narrow first workload is scoped with the client\'s infrastructure team. No hardware, performance or licence claims; licence terms to be checked per model.',
 'A records team with documents that may not leave the network: one classification workload scoped with infrastructure and security',
 ['Do you need this? The test we apply first','When open-weight models are the right call','What running a model yourself involves','Worked example: one workload, scoped with infrastructure and security','Choosing a model: licence, size and the job','Where a hosted model still does the rest','How a scoped engagement is priced, and why it starts with a pilot','Is this a fit? By organisation size','FAQ: questions IT and security leads ask'],
 ['Do we really need an on-premise model?','Which open-weight model should we use?','Who runs and maintains it?','How does quality compare with hosted models for our task?','Can private and hosted models be used together?'],
 ['A requirement check: policy, contract or preference?','One narrow workload with a test set','Deployment with the client\'s infrastructure team','Monitoring, updates and an owner'],
 [X+'ai-model-selection-regulated-industries/',X+'openai-api-implementation/',X+'multi-model-ai-strategy/','/solutions/ai-governance-guardrails/','/development/internal-tools/'])
P('ai-agents-implementation','mid','AI agents implementation',
 ['AI agents for business','implement AI agents','AI agent development services','agentic workflows for operations','Claude agents for teams'],
 'commercial','AI Agents Implementation: Start With One Bounded Job',
 'AI agents implementation for operations teams: one bounded job, clear permissions, a person approving consequential steps, and a log of what it did.',
 'AI agents for business: start with one bounded job and a short leash',
 'Cuts through the term: distinguishes an assistant a person drives, a workflow with fixed steps, and an agent that chooses its own steps, and argues most teams need the second before the third. For the real agent cases, gives a permission ladder (read, draft, act with approval, act alone) and insists on logs. Claude is our default for agent work; the page says when we would use another model.',
 'An intake agent for a service team: reads requests, looks up the account, drafts the reply and the ticket, and waits for approval',
 ['Assistant, workflow or agent: which do you need?','Jobs that suit an agent, and jobs that do not','The permission ladder: read, draft, act with approval, act alone','Worked example: an intake agent on a short leash','Logs, review and what happens when it is wrong','Which model we build agents on, and when we choose differently','How a scoped engagement is priced','Is this a fit? By organisation size','FAQ: questions operations and IT leads ask'],
 ['What is the difference between an AI agent and an automation?','What should an agent never be allowed to do alone?','Which systems does it need access to?','How do we know what it did?','Is our team ready for agents, or should we start simpler?'],
 ['Choosing one bounded job with clear inputs and outputs','Permissions and approval points per step','A test set and a dry-run period','Logs, a weekly review and an owner'],
 ['/solutions/ai-workflow-audit/','/solutions/client-intake-automation/',X+'openai-api-implementation/',X+'claude-implementation/','/solutions/ai-governance-guardrails/'])
P('consolidating-ai-tools','mid','consolidating AI tools',
 ['consolidate AI tools across a company','too many AI subscriptions','switch from ChatGPT to Claude for teams','AI tool sprawl','standardise AI tools at work'],
 'commercial','Consolidating AI Tools Across a Company | Relative',
 'Consolidating AI tools across a company: inventory what people use, choose a default and named exceptions, migrate setups, and retire the rest.',
 'Consolidating AI tools: one default, a few named exceptions',
 'For the company that finds it is paying for four assistants and governing none. Gives the inventory method (who uses what, for what, with which data, paid by whom), a rule for choosing a default plus exceptions, and a migration checklist for prompts, shared setups and habits. Opinionated: one default and at most two exceptions for most companies; says what we usually recommend and why it depends on the existing stack.',
 'A 150-person company with four assistants on expense claims: an inventory, one default, one exception, a six-week migration',
 ['How companies end up with four AI tools','The inventory: who, what, which data, who pays','Choosing a default, and the exceptions worth keeping','Worked example: four tools to two in six weeks','Migrating shared setups, prompts and habits','Bringing personal accounts inside the policy','How a scoped engagement is priced','Is this a fit? By organisation size','FAQ: questions operations, IT and finance leads ask'],
 ['Should a company standardise on one AI assistant?','How do we find out what staff are already using?','What do we lose when we switch tools?','How do we move shared setups from one assistant to another?','What will you recommend as the default?'],
 ['An inventory by survey and expense review','A default and named exceptions, with reasons','Migration of shared setups and instructions','Retraining and a retirement date for old tools'],
 [X+'multi-model-ai-strategy/','/guides/ai-policy-template/','/solutions/claude-for-teams-rollout/','/guides/roll-out-claude-200-person-team/',X+'chatgpt-enterprise-rollout/'])
P('ai-model-selection-regulated-industries','large','AI model selection for regulated industries',
 ['choosing an AI vendor for regulated industries','AI vendor due diligence checklist','AI for regulated industries data requirements','LLM vendor assessment for compliance','AI procurement questions for healthcare and finance'],
 'informational','AI Model Selection for Regulated Industries',
 'AI model selection for regulated industries: the questions on data, retention, location and contracts to put to each vendor, and how to decide.',
 'Choosing an AI model in a regulated industry: the questions before the demo',
 'A due-diligence question list organised by who must be satisfied (privacy, security, legal, records, the regulator-facing function), with the instruction to get each answer from the vendor in writing rather than from a blog, including this one. States our view: the model is rarely the constraint, the deployment route and contract are. Makes no attestation claims for any vendor or for Relative, and directs regulatory calls to the client\'s own counsel.',
 'A compliance officer and an IT lead put the same 20 questions to three vendors and compare written answers',
 ['Our view: the contract and deployment route matter more than the model','Questions for privacy and security','Questions for legal and records','Hosted, cloud-provider or self-hosted: three routes compared in principle','Worked example: 20 questions, three vendors, written answers','What no vendor answer can settle: your own obligations','Starting with a workload that carries no regulated data','Is this a fit? By organisation size','FAQ: questions compliance and IT leads ask'],
 ['Which AI model is safest for a regulated organisation?','What should we get in writing from a vendor?','Does Relative hold compliance certifications?','Do we need a self-hosted model?','Where can a regulated organisation start safely?'],
 ['A question list by stakeholder','Written vendor answers compared side by side','A first workload with no regulated data','A decision memo for the risk owner'],
 [X+'open-weight-model-deployment/','/solutions/ai-governance-guardrails/','/industries/financial-advisors/compliance-friendly-rollout/','/industries/healthcare-administration/non-clinical-pilot/',X+'multi-model-ai-strategy/'])
P('ai-assistant-setup-small-business','smb','AI assistant setup for small business',
 ['which AI assistant should my business use','set up AI for a small office','Claude or Copilot or Gemini for small business','AI setup for Microsoft 365 small business','AI setup for Google Workspace small business'],
 'commercial','AI Assistant Setup for Small Business: Pick and Go',
 'AI assistant setup for small business: pick one assistant based on the tools you already pay for, set it up properly, and stop comparing.',
 'Pick one AI assistant for your small business, and set it up properly',
 'Differs from the Claude vs ChatGPT guide (a test to run) by giving a decision in three questions based on what the office already runs on, then moving straight to setup. Opinionated: we set small teams up on Claude through the fixed-price packages; if the business is committed to the assistant inside Microsoft 365 or Google Workspace we say when that is fine, and ask them to mention it in the free plan form. Published package prices apply to the Claude and website offer only.',
 'A nine-person office on Microsoft 365 decides in one meeting, and has three workflows running six weeks later',
 ['The short answer for a small office','Three questions that decide it','Why we set small teams up on Claude by default','When the assistant you already pay for is enough','Worked example: deciding in one meeting','Setup matters more than the choice','What it costs: Foundations $9,000, Full Studio $12,000','Is this a fit? Small business, mid-sized team, large organisation','FAQ: questions owners ask'],
 ['Which AI assistant is best for a small business?','We already pay for Microsoft 365 or Google Workspace. Is that enough?','Can we use more than one?','Do your packages work if we do not want Claude?','How fast can we be set up?'],
 ['A three-question decision','Accounts, shared setups and the business\'s own documents','Three first workflows','Training and review sessions'],
 ['/guides/claude-vs-chatgpt-for-business/','/solutions/ai-automation-agency-small-business/','/solutions/claude-projects-setup/','/guides/ai-consultant-cost/',X+'multi-model-ai-strategy/'],pricing='packages')
P('','all','AI platform implementation',
 ['AI implementation services by platform','Claude, ChatGPT, Copilot and Gemini rollout','independent AI implementation studio','enterprise AI platform rollout','AI model consulting'],
 'commercial','AI Platform Implementation: Claude-First, Not Only',
 'AI platform implementation from an independent, Claude-first studio: Claude, ChatGPT Enterprise, Microsoft 365 Copilot, Gemini, Grok, open-weight models.',
 'We implement the AI platform you have chosen, and tell you what we would choose',
 'The section index and point-of-view statement: Claude-first, flexible, independent of every vendor (no partner or certified status with any of them). One paragraph per platform on when we would reach for it, each linking to its page, plus the cross-platform pages. Plain text names only, no logos; Relative\'s own name stays the most prominent.',
 None,
 ['Our position: Claude-first, flexible, independent','By platform: one paragraph each','Across platforms: strategy, agents, consolidation, regulated industries','How we choose a model for a job','How engagements are scoped and priced','Brands Adam and Dom have worked with','FAQ'],
 ['Do you only work with Claude?','Are you a partner or reseller of any AI company?','Can you help if we have already bought a different platform?','How do you decide which model to recommend?','How is this work priced?'],
 ['Claude','ChatGPT Enterprise and the OpenAI API','Microsoft 365 Copilot and Gemini for Google Workspace','Grok (from xAI) and open-weight models','Strategy, agents and consolidation'],
 [X+'multi-model-ai-strategy/',X+'claude-implementation/',X+'chatgpt-enterprise-rollout/',X+'microsoft-365-copilot-rollout/',X+'ai-agents-implementation/'],typ='hub')
# hub first, then pages
new=[new[-1]]+new[:-1]
d+=new
# append new slugs to existing related lists only where there is room (<5)
APP={'/industries/financial-advisors/compliance-friendly-rollout/':X+'ai-model-selection-regulated-industries/',
     '/teams/it-knowledge/internal-knowledge-search/':X+'open-weight-model-deployment/',
     '/development/internal-tools/':X+'ai-agents-implementation/'}
for x in d:
    if x['slug'] in APP and len(x['related'])<5: x['related'].append(APP[x['slug']]); print('appended to',x['slug'])
json.dump(d,open(PATH,'w'),indent=1,ensure_ascii=False)
# validate
slugs={x['slug'] for x in d}; err=[]
for k in ['slug','title','meta_description','h1','primary_keyword']:
    c=collections.Counter(x[k].lower() for x in d); err+=['dup %s %s'%(k,v) for v,n in c.items() if n>1]
import re
for x in d:
    err+=['rel %s->%s'%(x['slug'],r) for r in x['related'] if r not in slugs or r==x['slug']]
    if x['hub']!='/' and x['hub'] not in slugs: err.append('hub '+x['slug'])
    if len(x['title'])>60 or len(x['meta_description'])>155: err.append('len %s %d %d'%(x['slug'],len(x['title']),len(x['meta_description'])))
    if not 3<=len(x['related'])<=5: err.append('relcount '+x['slug'])
for x in new:
    if x['writer_group']!=6: err.append('wg')
    if x['type']=='page' and not (6<=len(x['outline'])<=10 and 4<=len(x['faq_questions'])<=6 and 3<=len(x['workflows'])<=5 and 3<=len(x['secondary_keywords'])<=6): err.append('shape '+x['slug'])
    t=' '.join([x['title'],x['h1'],x['meta_description']]).lower()
    for bad in ['partner','certified','official','authorized','gpt audit','—']:
        if bad in t: err.append('naming %s %s'%(bad,x['slug']))
    if set(x.keys())!=set(d[0].keys()): err.append('fields '+x['slug'])
print('total',len(d),'pages',sum(x['type']=='page' for x in d),'new pages',sum(x['type']=='page' for x in new),'wg1-5',sorted(collections.Counter(x['writer_group'] for x in d if x['type']=='page').items()))
print('\n'.join(err) or 'OK')
for x in new: print(x['slug'],'|',x['title'],'|',x['size'],x['cta'],x['pricing'])
