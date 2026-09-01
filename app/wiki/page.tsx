import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Wiki",
  description: "A working reference for qAI37's approach to quantum-native AI infrastructure.",
};

const SECTIONS = [
  { id: "overview", label: "Overview" },
  { id: "problem", label: "The constraint" },
  { id: "approach", label: "Our approach" },
  { id: "architecture", label: "Architecture" },
  { id: "terms", label: "Key terms" },
];

export default function Wiki() {
  return (
    <div className="p-wiki">
      <section className="wiki-intro">
        <div className="wrap">
          <span className="eyebrow reveal">qAI37 reference</span>
          <h1 className="reveal s1">The <em>wiki.</em></h1>
          <p className="lede reveal s2">A living reference for the ideas, language, and system design behind qAI37&apos;s route to post-silicon AI.</p>
          <p className="wiki-status reveal s3">Knowledge base / version 0.1 / updated September 2026</p>
        </div>
      </section>

      <section className="wiki-body">
        <div className="wrap wiki-layout">
          <aside className="wiki-aside" aria-label="Wiki sections">
            <p className="wiki-nav-title">On this page</p>
            <nav className="wiki-nav">
              {SECTIONS.map((section, index) => <a key={section.id} href={`#${section.id}`}><span>0{index + 1}</span>{section.label}</a>)}
            </nav>
          </aside>

          <article className="wiki-article">
            <section id="overview" className="wiki-section">
              <p className="sec-eyebrow">01 / Overview</p>
              <h2>What is qAI37?</h2>
              <p>qAI37 is building a software access layer between conventional AI workloads and neutral-atom quantum systems. The goal is to make a new computational route usable from the software ecosystems teams already know.</p>
              <p>It is not a replacement for every data center or a bet on one hardware vendor. It is an interface and execution strategy for workloads where today&apos;s compute model becomes costly, slow, or power-bound.</p>
            </section>

            <section id="problem" className="wiki-section">
              <p className="sec-eyebrow">02 / The constraint</p>
              <h2>Why AI infrastructure needs another route.</h2>
              <p>As AI systems take on longer, more complicated work, they need more processing, memory, and energy. Conventional scaling has increasingly meant adding more chips, servers, and data-center capacity.</p>
              <div className="wiki-callout">
                <span className="wiki-callout-label">Working premise</span>
                <p>AI capability should not be rationed by the grid. The next infrastructure layer must improve both scale and power efficiency.</p>
              </div>
              <p>The challenge is not only raw throughput. AI also becomes less efficient when each response has to re-read a growing history of context. qAI37 explores a different execution path designed around persistent working context.</p>
            </section>

            <section id="approach" className="wiki-section">
              <p className="sec-eyebrow">03 / Our approach</p>
              <h2>Hybrid by design.</h2>
              <p>qAI37&apos;s approach joins conventional AI and quantum systems into a hybrid architecture. Existing software remains the familiar access point while specialized work can move to the execution path best suited to it.</p>
              <div className="wiki-principles">
                <div><span>01</span><h3>Vendor-agnostic</h3><p>The access layer is designed to avoid coupling software to a single quantum hardware provider.</p></div>
                <div><span>02</span><h3>Context-aware</h3><p>Working context is treated as a first-class part of computation, not just a history repeatedly sent with every request.</p></div>
                <div><span>03</span><h3>Software-continuous</h3><p>The aim is to change the economics beneath existing workflows, rather than ask teams to abandon their current tools.</p></div>
              </div>
            </section>

            <section id="architecture" className="wiki-section">
              <p className="sec-eyebrow">04 / Architecture</p>
              <h2>From request to execution.</h2>
              <ol className="wiki-flow">
                <li><span>01</span><div><h3>Software interface</h3><p>Applications express work through familiar software environments and APIs.</p></div></li>
                <li><span>02</span><div><h3>qAI37 access layer</h3><p>The system manages the route between a conventional AI workload, its working context, and available quantum resources.</p></div></li>
                <li><span>03</span><div><h3>Neutral-atom systems</h3><p>Specialized quantum hardware provides a new underlying execution option as the ecosystem matures.</p></div></li>
              </ol>
            </section>

            <section id="terms" className="wiki-section">
              <p className="sec-eyebrow">05 / Key terms</p>
              <h2>Shared vocabulary.</h2>
              <dl className="wiki-glossary">
                <div><dt>Neutral atom</dt><dd>An atom controlled in an array with light, used as a programmable element in certain quantum-computing systems.</dd></div>
                <div><dt>Hybrid architecture</dt><dd>A system in which conventional and quantum computing work together, with each handling the work it is suited to perform.</dd></div>
                <div><dt>Working context</dt><dd>The information an AI system needs to continue a task coherently, including prior instructions, decisions, and relevant state.</dd></div>
                <div><dt>Post-silicon AI</dt><dd>A direction for AI infrastructure that expands beyond scaling conventional silicon alone.</dd></div>
              </dl>
            </section>

            <div className="wiki-next">
              <span className="sec-eyebrow">Continue exploring</span>
              <Link href="/mission">Read the mission <span aria-hidden="true">→</span></Link>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}