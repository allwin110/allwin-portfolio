'use client';

import type { CSSProperties, ReactNode } from 'react';
import { useClock } from './clock';

/*
 * Recreated product moments. The shipped products are under NDA, so each scene
 * rebuilds one moment of the work in code: the structure is the work, the names
 * and numbers are illustrative. Every scene runs on a small loop while it is on
 * screen, and holds on its most telling frame under reduced motion.
 */

const vars = (values: Record<string, string | number>) => values as CSSProperties;

function Bar({ crumbs, children }: { crumbs: string[]; children?: ReactNode }) {
  return (
    <div className="sc-bar">
      <span className="sc-crumbs">{crumbs.map((crumb) => <span key={crumb}>{crumb}</span>)}</span>
      {children}
    </div>
  );
}

type State = 'run' | 'done' | 'wait' | 'open';

function Pill({ state, children }: { state: State; children: ReactNode }) {
  return <span className="sc-pill" data-state={state}>{children}</span>;
}

function Tag({ children }: { children: ReactNode }) {
  return <span className="sc-tag">{children}</span>;
}

function Track({ value }: { value: number }) {
  return <span className="sc-track"><span className="sc-fill" style={vars({ '--p': value })} /></span>;
}

/* ---------- Cloud Orchestration ---------- */

const environments = [
  { name: 'Production', detail: 'us-east · 24 nodes' },
  { name: 'Staging', detail: 'us-east · 8 nodes' },
  { name: 'Sandbox', detail: 'eu-west · 4 nodes' },
];
const deployments = [
  { name: 'checkout-api', detail: 'v2.14.0 · 2 min ago' },
  { name: 'billing-worker', detail: 'v1.9.3 · 18 min ago' },
  { name: 'search-index', detail: 'v3.2.1 · 1 h ago' },
];

/** The calm control room: every environment and its state on one screen. */
export function CoWorkspace() {
  const step = useClock(7, 1300, 6);
  const progress = Math.min(step, 5) / 5;
  const ready = step >= 5;
  return (
    <div className="sc sc-app">
      <nav className="sc-side" aria-hidden="true">
        {['Overview', 'Templates', 'Workloads', 'Jobs', 'Access'].map((item, index) => (
          <span key={item} data-on={index === 0 || undefined}>{item}</span>
        ))}
      </nav>
      <div className="sc-main">
        <Bar crumbs={['Workspaces', 'Platform team']}><Pill state={ready ? 'done' : 'run'}>{ready ? 'All healthy' : 'Provisioning 1'}</Pill></Bar>
        <p className="sc-title">Environments</p>
        <ul className="sc-rows">
          {environments.map((environment, index) => {
            const fresh = index === 2;
            const done = !fresh || ready;
            return (
              <li key={environment.name} className="sc-env" data-fresh={fresh || undefined}>
                <span className="sc-name">{environment.name}<span className="sc-dim">{environment.detail}</span></span>
                <Track value={fresh ? progress : 1} />
                <Pill state={done ? 'done' : 'run'}>{done ? 'Running' : `${Math.round(progress * 100)}%`}</Pill>
              </li>
            );
          })}
        </ul>
        <p className="sc-title">Recent deployments</p>
        <ul className="sc-rows">
          {deployments.map((deployment) => (
            <li key={deployment.name} className="sc-line">
              <span className="sc-name">{deployment.name}</span>
              <span className="sc-dim">{deployment.detail}</span>
              <Pill state="done">Deployed</Pill>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

const tree: [string, number][] = [
  ['cluster:', 0], ['spec:', 1], ['nodePools:', 2], ['- name: default', 3], ['config:', 3], ['resources:', 4],
  ['limits:', 5], ['cpu: "4"', 6], ['memory: 16Gi', 6], ['networking:', 4], ['policy: restricted', 5], ['ingress: …', 5],
];

/** Before: a tree of nested settings. After: a template, three fields, the rest tucked away. */
export function CoProvision() {
  const step = useClock(4, 2100, 3);
  const after = step >= 2;
  return (
    <div className="sc sc-swap" data-phase={after ? 'after' : 'before'}>
      <Bar crumbs={['Templates', 'New deployment']}><Tag>{after ? 'After' : 'Before'}</Tag></Bar>
      <div className="sc-layers">
        <div className="sc-layer sc-tree">
          {tree.map(([line, depth], index) => (
            <span key={line} style={vars({ '--depth': depth, '--i': index })}>{line}</span>
          ))}
        </div>
        <div className="sc-layer sc-form">
          <div className="sc-template" style={vars({ '--i': 0 })}>
            <span className="sc-glyph" />
            <span className="sc-name">Web service<span className="sc-dim">Container, autoscaling, HTTPS</span></span>
            <Pill state="done">Template</Pill>
          </div>
          {[['Name', 'checkout-api'], ['Environment', 'Staging'], ['Size', 'Medium, 2 to 6 pods']].map(([label, value], index) => (
            <span key={label} className="sc-field" style={vars({ '--i': index + 1 })}>
              <span className="sc-label">{label}</span>
              <span className="sc-input">{value}</span>
            </span>
          ))}
          <span className="sc-more" style={vars({ '--i': 4 })}>
            <span>Advanced settings</span>
            <span className="sc-dim">12 fields, sensible defaults</span>
          </span>
          <span className="sc-actions" style={vars({ '--i': 5 })}><span className="sc-btn">Deploy</span></span>
        </div>
      </div>
    </div>
  );
}

const notes: [string, number][] = [
  ['Nested config to set one node limit', 0],
  ['Who can deploy to production?', 1],
  ['A job failed, no reason shown', 2],
  ['A standard VM takes six screens', 0],
  ['Roles differ per resource', 1],
  ['Which tenant is degraded?', 2],
  ['Too many tabs to find a setting', 3],
  ['Large tables are hard to scan', 3],
];
const clusters = ['Provisioning', 'Access', 'Visibility', 'Navigation'];

/** A PRD's worth of pain points, sorted into the four themes the redesign answered. */
export function CoSynthesis() {
  const step = useClock(11, 850, 10);
  const sorted = Math.min(step, notes.length);
  return (
    <div className="sc sc-synth">
      <Bar crumbs={['Discovery', 'PRD synthesis']}><Tag>{sorted} of {notes.length} clustered</Tag></Bar>
      <div className="sc-split">
        <ul className="sc-notes">
          {notes.map(([note], index) => <li key={note} data-done={index < sorted || undefined}>{note}</li>)}
        </ul>
        <div className="sc-clusters">
          {clusters.map((cluster, group) => {
            const count = notes.filter(([, owner], index) => owner === group && index < sorted).length;
            return (
              <div key={cluster} className="sc-cluster" data-full={count === 2 || undefined}>
                <span className="sc-cluster-head"><span>{cluster}</span><span className="sc-dim">{count}</span></span>
                <ul>
                  {notes.map(([note, owner], index) => owner === group && <li key={note} data-in={index < sorted || undefined}>{note}</li>)}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

const people = ['Asha', 'Ben', 'Chen'];
const spaces = ['Production', 'Staging', 'Sandbox'];
const grants = [
  ['Admin', 'Admin', 'Admin'],
  ['View', 'Deploy', 'Admin'],
  ['None', 'View', 'Deploy'],
];
const verbs: Record<string, string> = { Admin: 'manage', Deploy: 'deploy to', View: 'view', None: 'not see' };
const picks = [[1, 0], [2, 0], [1, 1], [2, 2]];

/** Access that reads like a sentence, with the flat grid it comes from underneath. */
export function CoRbac() {
  const step = useClock(4, 2300, 0);
  const [person, space] = picks[step];
  const role = grants[person][space];
  return (
    <div className="sc sc-rbac">
      <Bar crumbs={['Access', 'Workspaces']}><Tag>3 people, 3 workspaces</Tag></Bar>
      <p className="sc-sentence" key={step}>
        <span className="sc-token">{people[person]}</span>
        <span>can</span>
        <span className="sc-token" data-tone={role === 'None' ? 'open' : undefined}>{verbs[role]}</span>
        <span className="sc-token">{spaces[space]}</span>
      </p>
      <table className="sc-matrix">
        <thead><tr><th />{spaces.map((name) => <th key={name}>{name}</th>)}</tr></thead>
        <tbody>
          {people.map((name, row) => (
            <tr key={name}>
              <th>{name}</th>
              {spaces.map((space_, column) => (
                <td key={space_} data-hot={(row === person && column === space) || undefined} data-none={grants[row][column] === 'None' || undefined}>
                  {grants[row][column] === 'None' ? 'No access' : grants[row][column]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const jobs = ['Provision cluster', 'Apply network policy', 'Sync templates', 'Rotate certificates', 'Scale node pool'];
// q queued · r running · f failed · d done, one letter per frame
const script = ['rrdddddd', 'qrrddddd', 'qqrffrdd', 'qqqrrrdd', 'qqqqrrrd'];
const jobState: Record<string, { state: State; label: string; fill: number }> = {
  q: { state: 'wait', label: 'Queued', fill: 0 },
  r: { state: 'run', label: 'Running', fill: 0.55 },
  f: { state: 'open', label: 'Failed', fill: 0.7 },
  d: { state: 'done', label: 'Succeeded', fill: 1 },
};

/** Every job, its state and, when one fails, the reason in words. */
export function CoJobs() {
  const step = useClock(8, 1150, 4);
  const failed = script.findIndex((line) => line[step] === 'f');
  const retried = script[2][step] !== 'f' && step >= 5;
  return (
    <div className="sc sc-jobs">
      <Bar crumbs={['Jobs', 'Today']}><Tag>{script.filter((line) => line[step] === 'd').length} of 5 done</Tag></Bar>
      <ul className="sc-rows">
        {jobs.map((job, index) => {
          const current = jobState[script[index][step]];
          return (
            <li key={job} className="sc-job" data-state={current.state}>
              <span className="sc-name">{job}{index === 2 && retried && <span className="sc-dim">Retried with fallback region</span>}</span>
              <Track value={current.fill} />
              <Pill state={current.state}>{current.label}</Pill>
            </li>
          );
        })}
      </ul>
      <p className="sc-reason" data-show={failed >= 0 || undefined}>
        <strong>Sync templates failed.</strong> Quota reached in us-east. Retry in eu-west?
        <span className="sc-btn">Retry</span>
      </p>
    </div>
  );
}

/* ---------- AI onboarding ---------- */

const milestones = ['Offer signed', 'Accounts', 'Equipment', 'Day one', 'First week'];
const owners = ['HR', 'IT', 'IT', 'the manager', 'the manager'];
const others = [
  { name: 'Priya N.', role: 'Data analyst', done: 4 },
  { name: 'Tom K.', role: 'Support lead', done: 2 },
];

/** One tracker for the whole journey: where a new hire is, and what is holding them. */
export function ObJourney() {
  const step = useClock(7, 1250, 3);
  const done = Math.min(step, milestones.length);
  const ready = done === milestones.length;
  return (
    <div className="sc sc-journey">
      <Bar crumbs={['Onboarding', 'Journeys']}><Pill state={ready ? 'done' : 'run'}>{ready ? 'Settled in' : 'In progress'}</Pill></Bar>
      <div className="sc-person">
        <span className="sc-avatar">SR</span>
        <span className="sc-name">Sam R.<span className="sc-dim">Platform engineer, starts Monday</span></span>
      </div>
      <ol className="sc-milestones" style={vars({ '--p': done / milestones.length })}>
        {milestones.map((milestone, index) => (
          <li key={milestone} data-state={index < done ? 'done' : index === done ? 'run' : 'wait'}>
            <span className="sc-mark" />
            <span>{milestone}</span>
          </li>
        ))}
      </ol>
      <p className="sc-waiting" data-show={!ready || undefined}>
        <span className="sc-open" />Next: {milestones[Math.min(done, milestones.length - 1)].toLowerCase()}, owned by {owners[Math.min(done, milestones.length - 1)]}
      </p>
      <ul className="sc-rows sc-others">
        {others.map((other) => (
          <li key={other.name} className="sc-line">
            <span className="sc-name">{other.name}<span className="sc-dim">{other.role}</span></span>
            <Track value={other.done / milestones.length} />
            <span className="sc-dim">{other.done} of 5</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

const answers: [string, State][] = [['Laptop shipped, arrives Friday', 'done'], ['Accounts created', 'done'], ['Badge photo still missing', 'open']];

/** Ask, and the assistant answers with the journey's real state and the next move. */
export function ObAssistant() {
  const step = useClock(8, 1100, 7);
  return (
    <div className="sc sc-chat">
      <Bar crumbs={['Onboarding', 'Assistant']}><Tag>Reads every journey</Tag></Bar>
      <div className="sc-thread">
        <p className="sc-msg sc-me">What is still open for Sam’s first day?</p>
        {step === 1 && <p className="sc-msg sc-typing" aria-hidden="true"><span /><span /><span /></p>}
        {step >= 2 && (
          <div className="sc-msg sc-bot">
            <p>Two of three are done. One needs you:</p>
            <ul>
              {answers.map(([answer, state], index) => (
                <li key={answer} data-show={step >= index + 3 || undefined} data-state={state}>
                  <span className="sc-mark" />{answer}
                </li>
              ))}
            </ul>
          </div>
        )}
        {step >= 6 && (
          <div className="sc-chips">
            <span className="sc-btn">Ask Sam for a photo</span>
            <span className="sc-ghost">Open journey</span>
          </div>
        )}
      </div>
      <div className="sc-composer">Ask about any new hire</div>
    </div>
  );
}

const beforeSteps = ['Offer form', 'Email IT', 'Raise ticket', 'Chase ticket', 'Order laptop', 'Approve order', 'Badge request', 'Training sign-up', 'Manager intro', 'Day-one check'];
const afterSteps = ['Start the journey', 'Assistant fills the gaps', 'Ready for day one'];

/** The same onboarding as hand-offs, then as one journey. */
export function ObCollapse() {
  const step = useClock(4, 2200, 3);
  const after = step >= 2;
  return (
    <div className="sc sc-swap sc-collapse" data-phase={after ? 'after' : 'before'}>
      <Bar crumbs={['Onboarding', 'Process map']}><Tag>{after ? 'After' : 'Before'}</Tag></Bar>
      <div className="sc-layers">
        <ol className="sc-layer sc-chain">
          {beforeSteps.map((item, index) => <li key={item} style={vars({ '--i': index })}>{item}</li>)}
        </ol>
        <ol className="sc-layer sc-chain sc-chain-after">
          {afterSteps.map((item, index) => <li key={item} style={vars({ '--i': index })}><span className="sc-num">{index + 1}</span>{item}</li>)}
        </ol>
      </div>
      <div className="sc-effort">
        <span className="sc-label">Onboarding complexity</span>
        <Track value={after ? 0.3 : 1} />
        <strong>{after ? 'About 30%' : '100%'}</strong>
      </div>
    </div>
  );
}

/* ---------- Cloud administration ---------- */

const wizardSteps: [string, [string, string][]][] = [
  ['Basics', [['Name', 'analytics-prod'], ['Region', 'us-east-1']]],
  ['Network', [['Network', 'vpc-core'], ['Subnet', '10.0.4.0/24'], ['Firewall', 'Restricted']]],
  ['Compute', [['Instance type', 'General, 8 vCPU'], ['Count', '6']]],
  ['Storage', [['Volume', '500 GB SSD'], ['Backups', 'Nightly, 14 days']]],
  ['Access', [['Owners', 'Platform team'], ['Approvers', 'Ops leads']]],
  ['Review', []],
];

/** Six steps, one at a time, always showing where you are and what is left. */
export function CdWizard() {
  const step = useClock(6, 1500, 2);
  const [name, fields] = wizardSteps[step];
  const last = step === wizardSteps.length - 1;
  return (
    <div className="sc sc-wizard">
      <Bar crumbs={['Environments', 'Create']}><Tag>Step {step + 1} of 6</Tag></Bar>
      <div className="sc-wizard-body">
        <ol className="sc-stepper">
          {wizardSteps.map(([label], index) => (
            <li key={label} data-state={index < step ? 'done' : index === step ? 'run' : 'wait'}>
              <span className="sc-num">{index + 1}</span>{label}
            </li>
          ))}
        </ol>
        <div className="sc-panel" key={step}>
          <p className="sc-title">{name}</p>
          {last ? (
            <ul className="sc-rows">
              {wizardSteps.slice(0, -1).map(([label]) => (
                <li key={label} className="sc-line"><span className="sc-name">{label}</span><Pill state="done">Complete</Pill></li>
              ))}
            </ul>
          ) : (
            fields.map(([label, value]) => (
              <span key={label} className="sc-field"><span className="sc-label">{label}</span><span className="sc-input">{value}</span></span>
            ))
          )}
          <span className="sc-actions"><span className="sc-ghost">Back</span><span className="sc-btn">{last ? 'Create environment' : 'Next'}</span></span>
        </div>
      </div>
    </div>
  );
}

/** One component audit: the same controls, drawn three ways, then drawn once. */
export function CdCarbon() {
  const step = useClock(4, 2100, 3);
  const after = step >= 2;
  return (
    <div className="sc sc-carbon" data-phase={after ? 'after' : 'before'}>
      <Bar crumbs={['Components', 'Audit']}><Tag>{after ? 'One system' : 'Three teams, three styles'}</Tag></Bar>
      <div className="sc-specimens">
        <div className="sc-specimen">
          <span className="sc-label">Buttons</span>
          <span className="sc-specimen-row">{['Save', 'Create', 'Apply'].map((label, index) => <span key={label} className="sc-cb" data-v={index}>{label}</span>)}</span>
        </div>
        <div className="sc-specimen">
          <span className="sc-label">Inputs</span>
          <span className="sc-specimen-row">{['Environment name', 'Region'].map((label, index) => <span key={label} className="sc-ci" data-v={index}>{label}</span>)}</span>
        </div>
        <div className="sc-specimen">
          <span className="sc-label">Status</span>
          <span className="sc-specimen-row">{['Running', 'Stopped', 'Failed'].map((label, index) => <span key={label} className="sc-cs" data-v={index}>{label}</span>)}</span>
        </div>
      </div>
    </div>
  );
}

const formFields = [['Environment name', 'analytics-prod'], ['Region', 'us-east-1'], ['Owner email', 'ops@']];

/** Keyboard first: focus walks the form in reading order, and errors arrive in words. */
export function CdA11y() {
  const step = useClock(5, 1300, 4);
  const focus = step === 4 ? 2 : step;
  return (
    <div className="sc sc-a11y">
      <Bar crumbs={['Environments', 'Settings']}><Tag>Keyboard only</Tag></Bar>
      <div className="sc-a11y-body">
        <div className="sc-form-static">
          {formFields.map(([label, value], index) => (
            <span key={label} className="sc-field" data-focus={focus === index || undefined} data-error={(step === 4 && index === 2) || undefined}>
              <span className="sc-label">{label}</span>
              <span className="sc-input">{value}<span className="sc-order">{index + 1}</span></span>
            </span>
          ))}
          <p className="sc-error" data-show={step === 4 || undefined}>Add the domain, for example ops@company.com</p>
          <span className="sc-actions"><span className="sc-btn" data-focus={focus === 3 || undefined}>Save changes<span className="sc-order">4</span></span></span>
        </div>
        <ul className="sc-audit">
          <li><span className="sc-label">Focus order</span>Follows the reading order</li>
          <li><span className="sc-label">Text contrast</span>4.5 to 1 or more</li>
          <li><span className="sc-label">Errors</span>Said in words, not colour alone</li>
        </ul>
      </div>
    </div>
  );
}

/* ---------- Developer experience ---------- */

// A seamless loop: 48 samples drawn twice, the line slides left by one period.
function line(sample: (index: number) => number) {
  return Array.from({ length: 97 }, (_, index) => `${((index * 200) / 96).toFixed(2)},${(38 - sample(index % 48) * 32).toFixed(1)}`).join(' ');
}
const cpu = line((i) => 0.42 + Math.sin(i / 3.1) * 0.12 + Math.sin(i / 1.3) * 0.05);
const gpu = line((i) => 0.5 + Math.sin(i / 4.2) * 0.1 + (i > 30 && i < 42 ? 0.28 : 0) + Math.sin(i * 1.7) * 0.04);

function Spark({ points, label, value, hot }: { points: string; label: string; value: string; hot?: boolean }) {
  return (
    <div className="sc-chart" data-hot={hot || undefined}>
      <span className="sc-chart-head"><span className="sc-label">{label}</span><strong>{value}</strong></span>
      <svg viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true">
        <g className="sc-wave"><polyline points={points} vectorEffect="non-scaling-stroke" /></g>
      </svg>
    </div>
  );
}

const fleet = [['prod-us-east', 'done'], ['ml-gpu-pool', 'open'], ['staging', 'done']] as const;

/** Clusters, workloads and signals in one view; an alert points at the workload it hurts. */
export function DxSignals() {
  const step = useClock(6, 1300, 3);
  const alert = step >= 2 && step < 5;
  return (
    <div className="sc sc-app">
      <nav className="sc-side sc-fleet" aria-hidden="true">
        <span className="sc-label">Clusters</span>
        {fleet.map(([name, tone]) => (
          <span key={name} data-on={name === 'ml-gpu-pool' || undefined}>
            <span className="sc-state" data-state={tone === 'open' && alert ? 'open' : 'done'} />{name}
          </span>
        ))}
      </nav>
      <div className="sc-main">
        <Bar crumbs={['Clusters', 'ml-gpu-pool']}><Pill state={alert ? 'open' : 'done'}>{alert ? '1 alert' : 'Healthy'}</Pill></Bar>
        <div className="sc-charts">
          <Spark points={cpu} label="CPU" value="46%" />
          <Spark points={gpu} label="GPU memory" value={alert ? '92%' : '61%'} hot={alert} />
        </div>
        <p className="sc-reason" data-show={alert || undefined}>
          <strong>GPU memory at 92%</strong> on training-job-7 for 6 minutes
          <span className="sc-btn">Open workload</span>
        </p>
        <ul className="sc-rows">
          {[['training-job-7', 'ml'], ['feature-store', 'data'], ['model-serve', 'ml']].map(([name, space]) => (
            <li key={name} className="sc-line" data-hot={(alert && name === 'training-job-7') || undefined}>
              <span className="sc-name">{name}</span>
              <span className="sc-dim">{space}</span>
              <Pill state={alert && name === 'training-job-7' ? 'open' : 'done'}>{alert && name === 'training-job-7' ? 'Under pressure' : 'Healthy'}</Pill>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

const ready = [2, 2, 3, 3, 4, 4];

/** A workload scaling up, pod by pod, with the reason beside it. */
export function DxWorkloads() {
  const step = useClock(6, 1200, 5);
  const count = ready[step];
  const scaling = count < 4;
  return (
    <div className="sc sc-workloads">
      <Bar crumbs={['Workloads', 'platform']}><Tag>4 workloads</Tag></Bar>
      <div className="sc-wl-body">
        <ul className="sc-rows">
          {[['api-gateway', 4], ['ingest-worker', 6], ['web-frontend', 3], ['model-serve', 2]].map(([name, total], index) => {
            const live = index === 0 ? count : (total as number);
            return (
              <li key={name as string} className="sc-line sc-wl" data-hot={index === 0 || undefined}>
                <span className="sc-name">{name}</span>
                <span className="sc-pods">
                  {Array.from({ length: total as number }, (_, pod) => <span key={pod} data-on={pod < live || undefined} />)}
                </span>
                <span className="sc-dim">{live}/{total}</span>
                <Pill state={index === 0 && scaling ? 'run' : 'done'}>{index === 0 && scaling ? 'Scaling' : 'Healthy'}</Pill>
              </li>
            );
          })}
        </ul>
        <aside className="sc-drawer">
          <p className="sc-title">api-gateway</p>
          <span className="sc-field"><span className="sc-label">Replicas</span><span className="sc-input">2 → 4</span></span>
          <span className="sc-field"><span className="sc-label">Why</span><span className="sc-input">CPU above 70% for 5 minutes</span></span>
          <span className="sc-field"><span className="sc-label">Next check</span><span className="sc-input">In 30 seconds</span></span>
        </aside>
      </div>
    </div>
  );
}

const responsiveRows = [['api-gateway', '4/4'], ['ingest-worker', '6/6'], ['web-frontend', '3/3']];

/** The same workloads at two widths: a table on the desk, cards in the hand. */
export function DxResponsive() {
  const step = useClock(3, 1500, 0);
  return (
    <div className="sc sc-responsive">
      <Bar crumbs={['Workloads', 'Every width']}><Tag>Desktop and phone</Tag></Bar>
      <div className="sc-devices">
        <div className="sc-device sc-desk">
          <span className="sc-device-head"><span>Name</span><span>Ready</span><span>Status</span></span>
          {responsiveRows.map(([name, readyCount], index) => (
            <span key={name} className="sc-device-row" data-hot={index === step || undefined}>
              <span>{name}</span><span className="sc-dim">{readyCount}</span><Pill state="done">Healthy</Pill>
            </span>
          ))}
        </div>
        <div className="sc-device sc-phone">
          {responsiveRows.map(([name, readyCount], index) => (
            <span key={name} className="sc-card" data-hot={index === step || undefined}>
              <span className="sc-name">{name}</span>
              <span className="sc-card-meta"><span className="sc-dim">{readyCount} ready</span><Pill state="done">Healthy</Pill></span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export const sceneRegistry = {
  'co-workspace': CoWorkspace,
  'co-provision': CoProvision,
  'co-synthesis': CoSynthesis,
  'co-rbac': CoRbac,
  'co-jobs': CoJobs,
  'ob-journey': ObJourney,
  'ob-assistant': ObAssistant,
  'ob-collapse': ObCollapse,
  'cd-wizard': CdWizard,
  'cd-carbon': CdCarbon,
  'cd-a11y': CdA11y,
  'dx-signals': DxSignals,
  'dx-workloads': DxWorkloads,
  'dx-responsive': DxResponsive,
};

export type SceneId = keyof typeof sceneRegistry;
