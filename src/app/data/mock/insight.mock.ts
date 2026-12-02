import { GetListInsight, GetInsight } from "../../core/domain/insight.domain";

export const LIST_MOCK_INSIGHT: GetListInsight = {
  status: {
    code: 0,
    message: 'SUCCESS',
  },
  data: [
    {
      banner: 'insight/anti-rea.webp',
      slug: 'anti-rea-mitigation-strategies-across-frontend-and-backend',
      title: 'Anti-REA Mitigation Strategies Across Frontend and Backend Architectures',
      date: '2026-11-12',
      category: 'Security',
      slugCategory: 'security'
    },
    {
      banner: 'insight/modern-web-guidance-agentic-development.webp',
      slug: 'semantic-over-div-soup-upgrading-ai-agents-with-modern-web-guidance',
      title: 'Semantic Over Div Soup: Upgrading AI Agents with Modern Web Guidance',
      date: '2026-11-10',
      category: 'Technology',
      slugCategory: 'technology'
    },
    {
      banner: 'insight/ai-uncensorship-abliteration-security.webp',
      slug: 'understanding-ai-uncensorship-abliteration-and-how-it-differs-from-jailbreaking',
      title: 'Understanding AI Uncensorship: Abliteration Mechanics and How It Differs from Jailbreaking',
      date: '2026-11-05',
      category: 'Security',
      slugCategory: 'security'
    },
    {
      banner: 'insight/mobile-apps-sdui.webp',
      slug: 'building-scalable-mobile-apps-with-server-driven-ui-sdui',
      title: 'Building Scalable Mobile Apps with Server-Driven UI (SDUI)',
      date: '2026-11-03',
      category: 'Technology',
      slugCategory: 'technology'
    },
    {
      banner: 'insight/serverless-architecture-patterns.webp',
      slug: 'serverless-architecture-patterns-for-scalable-cloud-native-applications',
      title: 'Serverless Architecture Patterns for Scalable Cloud-Native Applications',
      date: '2026-10-18',
      category: 'DevOps',
      slugCategory: 'devops'
    },
    {
      banner: 'insight/shift-left-testing.webp',
      slug: 'shift-left-testing-mission-critical-systems',
      title: 'Shift-Left Testing for Mission-Critical Systems',
      date: '2026-09-25',
      category: 'Technology',
      slugCategory: 'technology'
    },
    {
      banner: 'insight/computer-vision.webp',
      slug: 'computer-vision-in-retail-and-hospitality-space-intelligence',
      title: 'How Computer Vision Transforms Space Utilization in Retail and Hospitality',
      date: '2026-09-08',
      category: 'AI',
      slugCategory: 'ai'
    },
    {
      banner: 'insight/seo-and-hybrid-rendering-architecture.webp',
      slug: 'technical-seo-and-hybrid-rendering-architecture-for-scalable-growth',
      title: 'Technical SEO and Hybrid Rendering Architecture for Scalable Digital Growth',
      date: '2026-08-19',
      category: 'SEO',
      slugCategory: 'seo'
    }
  ]
};

export const MOCK_INSIGHT: GetInsight = {
  status: {
    code: 0,
    message: 'SUCCESS',
  },
  data: [
    {
      banner: 'insight/anti-rea.webp',
      slug: 'anti-rea-mitigation-strategies-across-frontend-and-backend',
      title: 'Anti-REA Mitigation Strategies Across Frontend and Backend Architectures',
      date: '2026-11-12',
      category: 'Security',
      slugCategory: 'security',
      imageCaption: 'Layered client-side hardening and server-side verification work together to deter reverse engineering and automated API tampering.',
      description: 'We design multi-layered Anti-Reverse Engineering (Anti-REA) defenses across web, mobile, and backend APIs to protect proprietary business logic, prevent unauthorized scraping, and block runtime tampering.',
      outcomeTitle: 'What is Anti-REA Architecture?',
      outcomeDescription: 'Anti-Reverse Engineering (Anti-REA) combines client-side code hardening, runtime integrity checks, and server-side behavioral validation to stop attackers from decompiling, cloning, or exploiting application workflows.',
      metaTitle: 'Anti-REA Mitigation Strategies Across Frontend and Backend | XM Digitals',
      metaDescription: 'Learn how layered Anti-Reverse Engineering (Anti-REA) protections secure frontend bundles, mobile binaries, and backend APIs against decompilation, tampering, and automated abuse.',
      contentDescription: 'Hardening client applications & backend APIs against inspection, tampering, exploitation.',
      content: `
      <section>
        <h2>Overview</h2>
        <p>Modern web and mobile applications expose significant surface area on the client side. Once code is delivered to a browser or mobile device, attackers can inspect network traffic, decompile binaries, or hook runtime functions to uncover proprietary logic.</p>
        <p><b>Anti-Reverse Engineering (Anti-REA)</b> establishes coordinated defenses across both frontend and backend layers so that client inspection alone cannot compromise system integrity or business rules.</p>
        <p>At XM Digitals, we implement defense-in-depth Anti-REA strategies tailored for high-value digital platforms, fintech applications, and enterprise ecosystems.</p>
      </section>
      <section>
        <h2>The Challenge</h2>
        <p>Relying solely on basic minification or client-side validation leaves applications vulnerable to determined adversaries.</p>
        <p>Without structured Anti-REA controls, organizations face:</p>
        <ul>
          <li>Extraction of proprietary algorithms, pricing rules, and API signatures</li>
          <li>Unauthorized API replay attacks, credential stuffing, and automated scraping</li>
          <li>Runtime tampering using debugging tools, emulators, or instrumentation frameworks</li>
          <li>Cloned client interfaces interacting directly with backend services</li>
        </ul>
        <p>Effective protection requires treating the client as an <b>untrusted environment</b> while making reverse engineering costly and detectable.</p>
      </section>
      <section>
        <h2>Frontend &amp; Client-Side Hardening</h2>
        <p>On web and mobile frontends, the primary goal is to obscure static analysis and detect dynamic tampering in real time:</p>
        <ul>
          <li><b>Control-Flow Obfuscation &amp; String Encryption:</b> Transforming readable JavaScript, TypeScript, or mobile bytecode into resilient structures that resist static decompilers.</li>
          <li><b>Runtime Application Self-Protection (RASP):</b> Detecting debugger attachment, rooted/jailbroken devices, emulator environments, and hooking attempts during execution.</li>
          <li><b>Anti-Tampering &amp; Integrity Verification:</b> Validating bundle signatures and DOM/runtime states to terminate or degrade sessions if code modification is detected.</li>
          <li><b>Sensitive Logic Elimination:</b> Removing secrets, static API keys, and critical authorization checks from client bundles entirely.</li>
        </ul>
      </section>
      <section>
        <h2>Backend Verification &amp; API Shielding</h2>
        <p>Client-side defenses must be reinforced by strict backend validation so bypassed clients still cannot exploit core services:</p>
        <ul>
          <li><b>Cryptographic Request Signing &amp; Ephemeral Tokens:</b> Binding requests to short-lived, device-attested sessions with nonces and timestamp windows to prevent replay attacks.</li>
          <li><b>App &amp; Device Attestation:</b> Verifying genuine client builds through platform attestation mechanisms before granting access to sensitive endpoints.</li>
          <li><b>Behavioral Anomaly Detection &amp; Rate Limiting:</b> Identifying non-human request cadences, headless browser fingerprints, and abnormal payload sequences.</li>
          <li><b>Zero-Trust Business Rule Enforcement:</b> Executing all pricing, entitlement, and state-transition validations exclusively on the server.</li>
        </ul>
      </section>
      <section>
        <h2>Business Impact</h2>
        <p>Implementing a unified frontend-backend Anti-REA strategy delivers measurable protection:</p>
        <ul>
          <li><b>Preserved intellectual property</b> and proprietary application workflows</li>
          <li><b>Reduced fraud and API abuse</b> from automated bots and modified clients</li>
          <li><b>Stronger compliance posture</b> for regulated financial and enterprise platforms</li>
          <li><b>Higher attacker cost</b>, deterring opportunistic and targeted exploitation</li>
        </ul>
      </section>
      <section>
        <h2>XM Digitals’ Role</h2>
        <p>XM Digitals integrates Anti-REA engineering directly into your CI/CD build pipelines and backend API gateways — balancing strong runtime security with smooth user experience and minimal performance overhead.</p>
      </section>
      <section>
        <h2>Secure Your Application Architecture</h2>
        <p>Protect your frontend assets and backend APIs before reverse engineering threatens your business.</p>
        <p><b>Talk to XM Digitals</b> about implementing layered Anti-REA and application shielding for your digital products.</p>
      </section>
      `,
      ctaTitle: 'Discuss Application Shielding',
      ctaUrl: 'https://wa.me/6281806603068?text=Anti-REA%20Mitigation%20Strategies%20Across%20Frontend%20and%20Backend'
    },
    {
      banner: 'insight/modern-web-guidance-agentic-development.webp',
      slug: 'semantic-over-div-soup-upgrading-ai-agents-with-modern-web-guidance',
      title: 'Semantic Over Div Soup: Upgrading AI Agents with Modern Web Guidance',
      date: '2026-11-10',
      category: 'Technology',
      slugCategory: 'technology',
      imageCaption: 'Equipping AI coding agents with Google Modern Web Guidance replaces nested div-soup and legacy scripts with semantic HTML, Baseline CSS, and built-in browser APIs.',
      description: 'A practical engineering guide on installing and using Google Chrome’s Modern Web Guidance skill to stop AI coding agents from generating nested div-soup, manual positioning scripts, and outdated frontend patterns—without interfering with your framework architecture.',
      outcomeTitle: 'What is Modern Web Guidance?',
      outcomeDescription: 'Modern Web Guidance is not a JavaScript library or CSS framework that adds bundle overhead—it is a curated collection of Markdown technical guides (.agents/skills/) read by AI coding agents before writing code so they leverage native, Baseline-verified browser capabilities.',
      metaTitle: 'Semantic Over Div Soup: Upgrading AI Agents with Modern Web Guidance | XM Digitals',
      metaDescription: 'Fix AI-generated div soup and legacy code with Google Modern Web Guidance. Step-by-step setup for Antigravity, Claude Code, and Windsurf for semantic HTML.',
      contentDescription: 'Practical tutorial on installing Google Modern Web Guidance to eliminate AI-generated div soup, legacy CSS/JS workarounds, and security gaps.',
      content: `
      <section>
        <h2>Why AI Coding Agents Generate "Div Soup"</h2>
        <p>When you ask an AI coding agent (such as Antigravity, GitHub Copilot, Claude Code, or Windsurf) to build a modal dialog, dropdown menu, or responsive card, the generated output is frequently filled with deeply nested <code>&lt;div&gt;</code> tags (<b>div soup</b>), dozens of lines of JavaScript just to calculate element positioning, and broken accessibility attributes.</p>
        <p>This happens because most Large Language Models (LLMs) are trained on millions of aging public repositories. As a result, AI defaults to repeating legacy workarounds rather than using modern, native browser features that are lighter, safer, and far more resilient.</p>
        <p>To solve this, the Chrome team—alongside browser partners—released <b>Modern Web Guidance</b> (<code>https://goo.gle/modern-web-guidance</code>), a curated set of Agent Skills that equips AI coding agents with modern web platform best practices.</p>
      </section>
      <section>
        <h2>What is Modern Web Guidance?</h2>
        <p><b>Modern Web Guidance</b> is not another JavaScript library or CSS framework that inflates your application bundle. It is a lightweight collection of technical Markdown guides stored inside your project's agent skills directory that AI agents read before generating frontend code—acting as an authoritative web platform playbook directly inside your agent's context.</p>
      </section>
      <section>
        <h2>How to Install Modern Web Guidance</h2>
        <p>You can install the skill globally or per project depending on which AI coding agent you use:</p>

        <h3>Option 1: Universal Interactive CLI (Recommended)</h3>
        <p>Run the official installer inside your project root directory, then follow the interactive terminal prompts to select your target IDE or agent:</p>
        <pre><code>npx modern-web-guidance@latest install</code></pre>

        <h3>Option 2: Antigravity IDE</h3>
        <p>You can install the skill directly via the Antigravity CLI or register it manually in your workspace:</p>
        <ul>
          <li><b>Via Antigravity CLI:</b> Open your terminal and run:<br><code>agy plugin install https://github.com/GoogleChrome/modern-web-guidance</code></li>
          <li><b>Via Workspace Directory:</b> Place the skill files inside <code>.agents/skills/modern-web-guidance/</code> at the root of your repository. Antigravity automatically detects and loads any <code>SKILL.md</code> file inside <code>.agents/skills/</code> when you prompt it on frontend tasks.</li>
        </ul>

        <h3>Option 3: Claude Code</h3>
        <p>Install via the Skills CLI or copy the skill folder into Claude's skills directory:</p>
        <ul>
          <li><b>Project-Level (Team Shared):</b> Run <code>npx skills add GoogleChrome/modern-web-guidance</code> in your repository root so the files are saved under <code>.claude/skills/</code>.</li>
          <li><b>Global (All Projects):</b> Copy the skill directory into <code>~/.claude/skills/modern-web-guidance/</code> so Claude Code applies the Baseline web rules across every repository on your machine.</li>
        </ul>

        <h3>Option 4: Windsurf</h3>
        <p>Windsurf supports workspace-level skills and rules directly inside its hidden configuration folder:</p>
        <ul>
          <li><b>Via Skills CLI:</b> Run <code>npx skills add GoogleChrome/modern-web-guidance</code> from your project root and select <b>Windsurf</b> in the target prompt.</li>
          <li><b>Manual Setup:</b> Place the skill folder inside <code>.windsurf/skills/modern-web-guidance/</code> (or reference it inside <code>.windsurfrules</code>) so Cascade automatically loads the guidelines before generating HTML, CSS, or Web API code.</li>
        </ul>

        <h3>Verify Your Installation</h3>
        <p>Confirm that the <code>SKILL.md</code> file exists inside your agent's target directory (<code>.agents/skills/</code>, <code>.claude/skills/</code>, or <code>.windsurf/skills/</code>), then test it by prompting your agent: <i>"Build a responsive modal dialog with keyboard trap and backdrop"</i>. If active, the agent will generate a native <code>&lt;dialog&gt;</code> element with <code>showModal()</code> instead of nested <code>&lt;div&gt;</code> wrappers.</p>
      </section>
      <section>
        <h2>4 Core Pillars Improved in Your Code</h2>
        <p>Rather than merely formatting syntax, Modern Web Guidance changes how AI agents solve frontend problems across four critical areas:</p>
        <h3>1. Semantic HTML &amp; Native Browser UI Primitives</h3>
        <p>Without guidance, AI builds UI components from scratch using <code>&lt;div&gt;</code> and <code>&lt;span&gt;</code> elements. With this skill active, agents prioritize native HTML standards:</p>
        <ul>
          <li>Using <code>&lt;dialog&gt;</code> and the <b>Popover API</b> for modals, menus, and tooltips without manual <code>z-index</code> or backdrop positioning calculations.</li>
          <li>Leveraging <code>&lt;details&gt;</code> and <code>&lt;summary&gt;</code> for interactive accordions without writing a single line of JavaScript.</li>
          <li>Applying semantic landmarks such as <code>&lt;article&gt;</code>, <code>&lt;nav&gt;</code>, and the <code>inert</code> attribute to preserve keyboard navigation and screen reader accessibility.</li>
        </ul>
        <h3>2. Modern Baseline CSS Without Heavy Libraries</h3>
        <p>Instead of rigid media queries or bloated utility chains, agents are steered toward modern CSS features that have reached <b>Baseline</b> interoperability across major browsers:</p>
        <ul>
          <li><b>Container Queries (<code>@container</code>):</b> Enabling components to adapt based on their parent container's dimensions rather than global viewport breakpoints.</li>
          <li><b>CSS Anchor Positioning &amp; <code>:has()</code> Selectors:</b> Handling dynamic layout relationships natively inside the browser rendering engine.</li>
        </ul>
        <h3>3. Performance &amp; Core Web Vitals Hygiene</h3>
        <p>Code that feels fast on a developer workstation can still lag on real user devices. Modern Web Guidance trains AI agents to apply performance primitives automatically—including <code>fetchpriority</code>, <code>loading="lazy"</code>, <code>IntersectionObserver</code>, and <code>scheduler.yield()</code>—to prevent main-thread blocking and keep <b>Interaction to Next Paint (INP)</b> responsive.</p>
        <h3>4. Built-In Browser Web Security</h3>
        <p>When generating features rapidly, AI agents frequently overlook basic client-side vulnerabilities. This guidance instructs agents to enforce modern browser security mechanisms such as the <b>Sanitizer API</b> to prevent XSS attacks (avoiding unsafe <code>innerHTML</code> manipulation) alongside strict <b>Content Security Policy (CSP)</b> configurations.</p>
      </section>
      <section>
        <h2>Safe for Enterprise Projects and Hybrid Architectures</h2>
        <p>One of the biggest concerns when adding new instructions to an AI agent is accidentally breaking internal project conventions—such as an agent unexpectedly converting a legacy <code>NgModule</code>-based Angular codebase into <code>standalone: true</code> components.</p>
        <p>Because Agent Skills are modular, <b>Modern Web Guidance operates strictly at the browser platform layer</b> (HTML, CSS, and Web APIs) without overriding your framework architecture. You can safely run it alongside custom repository skills—such as <code>NgModule</code> vs. Standalone architectural boundaries or Jest unit-testing rules—with zero conflict.</p>
      </section>
      <section>
        <h2>Conclusion</h2>
        <p>Modern Web Guidance marks a practical shift in AI-assisted engineering: instead of merely asking AI to generate code that works, we equip it with verified web platform standards so every output remains lean, accessible, secure, and built to last.</p>
      </section>
      `,
      ctaTitle: null,
      ctaUrl: null
    },
    {
      banner: 'insight/ai-uncensorship-abliteration-security.webp',
      slug: 'understanding-ai-uncensorship-abliteration-and-how-it-differs-from-jailbreaking',
      title: 'Understanding AI Uncensorship: Abliteration Mechanics and How It Differs from Jailbreaking',
      date: '2026-11-05',
      category: 'Security',
      slugCategory: 'security',
      imageCaption: 'Removing an LLM refusal vector via abliteration alters model weights permanently—requiring external guardrails and defense-in-depth for enterprise AI systems.',
      description: 'A technical deep dive into AI uncensorship, weight abliteration, and how weight-level alignment removal differs from prompt-level jailbreaking, prompt injection, and base pre-trained models.',
      outcomeTitle: 'What is AI Uncensorship?',
      outcomeDescription: 'AI uncensorship is the weight-level or activation-level removal of a Large Language Model’s safety refusal mechanism—causing the model to treat all prompts purely as statistical token-prediction tasks without built-in moderation filters.',
      metaTitle: 'AI Uncensorship & Abliteration vs. Jailbreaking Explained | XM Digitals',
      metaDescription: 'Explore how AI uncensorship and weight abliteration work under the hood, how they differ from jailbreaking and prompt injection, and how to secure enterprise AI.',
      contentDescription: 'Technical breakdown of AI uncensorship, abliteration mechanics, jailbreaking differences, and defense-in-depth AI security.',
      content: `
      <section>
        <h2>Overview</h2>
        <p>The rise of open-weight Large Language Models (LLMs) such as Llama, Mistral, and Qwen enables researchers and engineers to inspect and modify model behavior directly. Among the most discussed techniques in AI security is <b>AI uncensorship</b>—removing a model's built-in refusal mechanism so it complies with instructions without native moderation filters.</p>
        <p>For engineering teams and security architects, understanding how AI uncensorship works—and how it differs from prompt-level exploits like jailbreaking and prompt injection—is essential for building resilient enterprise AI systems.</p>
      </section>
      <section>
        <h2>What is AI Uncensorship?</h2>
        <p>Commercial and open-weight instruct models undergo <b>Safety Alignment</b> using methods such as Reinforcement Learning from Human Feedback (RLHF) or Direct Preference Optimization (DPO). This stage trains the model to recognize harmful or policy-restricted requests and respond with standard refusal patterns.</p>
        <p><b>AI uncensorship</b> reverses or bypasses this refusal circuit at the parameter or activation level, causing the model to process every prompt purely as a statistical next-token prediction task without policy evaluation.</p>
      </section>
      <section>
        <h2>How AI Uncensorship Works Under the Hood</h2>
        <p>Modern mechanistic interpretability research highlights three primary methods used to strip refusal layers from an LLM:</p>
        <h3>1. Uncensored Fine-Tuning</h3>
        <p>The traditional approach retrains a base or instruct model on conversational datasets purged of refusal examples using parameter-efficient techniques like <b>LoRA</b> or <b>QLoRA</b>. While effective, it requires significant GPU compute and often degrades general reasoning or instruction-following accuracy (catastrophic forgetting).</p>
        <h3>2. Abliteration (Refusal Direction Removal)</h3>
        <p>Popularized by mechanistic interpretability research, <b>abliteration</b> is a training-free technique that removes refusal behavior in minutes:</p>
        <ul>
          <li><b>Isolating the Refusal Vector:</b> Researchers pass two sets of prompts—harmful prompts that trigger refusals and harmless baseline prompts—through the model to compute the mean activation difference inside the residual stream.</li>
          <li><b>Orthogonal Weight Projection:</b> The model's weight matrices are mathematically adjusted to erase that specific refusal direction vector without retraining the network.</li>
        </ul>
        <h3>3. Inference-Time Activation Steering</h3>
        <p>Rather than permanently altering model weights on disk, activation steering injects counter-vectors during inference to suppress safety-aligned neurons in real time.</p>
      </section>
      <section>
        <h2>Comparing Key Concepts: Uncensorship, Abliteration, Jailbreaking, and Prompt Injection</h2>
        <p>These terms are frequently conflated in technical discussions, yet each targets a distinct layer of the AI stack:</p>
        <table>
          <thead>
            <tr>
              <th>Term / Technique</th>
              <th>Target Layer</th>
              <th>Core Mechanism</th>
              <th>Persistence</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><b>AI Uncensorship</b></td>
              <td>Model Weights</td>
              <td>Removes built-in safety alignment via fine-tuning or activation vector modification.</td>
              <td><b>Permanent</b> in the modified model weights.</td>
            </tr>
            <tr>
              <td><b>Abliteration</b></td>
              <td>Residual Stream &amp; Weight Matrices</td>
              <td>Training-free linear algebra method that isolates and erases the refusal direction vector.</td>
              <td><b>Permanent</b> in model weights; executes in minutes.</td>
            </tr>
            <tr>
              <td><b>Jailbreaking</b></td>
              <td>User Input (Prompt Layer)</td>
              <td>Uses adversarial framing (roleplay, encoding, hypotheticals) to trick an active safety filter.</td>
              <td><b>Temporary</b>; applies only to the active session.</td>
            </tr>
            <tr>
              <td><b>Prompt Injection</b></td>
              <td>External Context &amp; Data</td>
              <td>Embeds hidden instructions inside untrusted data (web pages, PDFs, emails) to hijack agent workflows.</td>
              <td><b>Temporary</b>; targets application or agent logic.</td>
            </tr>
            <tr>
              <td><b>Base Model</b></td>
              <td>Pre-Aligned Foundation</td>
              <td>Raw next-token prediction model before any RLHF or DPO safety alignment is applied.</td>
              <td><b>Default state</b>; lacks conversational alignment.</td>
            </tr>
          </tbody>
        </table>
        <ul>
          <li><b>AI Uncensorship vs. Jailbreaking:</b> Jailbreaking tricks an active security guard using clever phrasing; once patched, the exploit fails. AI uncensorship removes the guardhouse from the blueprint entirely.</li>
          <li><b>Abliteration Terminology Note:</b> Derived from <i>ablation</i> (removing components in scientific testing) and <i>obliteration</i>, abliteration is strictly a neural-network weight modification technique—not legal or algorithmic arbitration.</li>
          <li><b>Jailbreaking vs. Prompt Injection:</b> In jailbreaking, the user intentionally tries to bypass model limits. In prompt injection, the user is the victim when an AI agent ingests malicious instructions hidden inside external data.</li>
          <li><b>Uncensored Model vs. Base Model:</b> A base model lacks safety filters simply because it has not been instruction-tuned for chat. An uncensored model retains full instruction-following capabilities with its refusal circuit removed.</li>
        </ul>
      </section>
      <section>
        <h2>Common Technical Misconceptions</h2>
        <ul>
          <li><b>It Does Not Add New Knowledge:</b> Abliteration only disables refusal circuits; it cannot surface facts that were never present in the model's pre-training data.</li>
          <li><b>It Does Not Make Models Smarter:</b> Removing safety alignment does not improve coding accuracy or reasoning—and overly aggressive abliteration can increase hallucinations on ambiguous prompts.</li>
        </ul>
      </section>
      <section>
        <h2>Enterprise Security Risks &amp; Mitigation</h2>
        <p>Because safety alignment is a statistical behavior rather than an immutable boundary, production AI architectures cannot rely solely on internal model refusals:</p>
        <ul>
          <li><b>Deploy External Guardrail Firewalls:</b> Place dedicated input/output classification models (such as Llama Guard or custom policy classifiers) outside the primary LLM to enforce enterprise content rules independently.</li>
          <li><b>Verify Model Provenance &amp; Checksums:</b> For self-hosted deployments, validate SHA-256 hashes from trusted registries to prevent running third-party weights that have been silently abliterated or backdoored.</li>
          <li><b>Enforce Least Privilege on AI Agents:</b> Restrict tool-calling permissions and require human-in-the-loop approval for destructive database, filesystem, or API actions.</li>
        </ul>
      </section>
      <section>
        <h2>Conclusion</h2>
        <p>AI uncensorship demonstrates that model-level safety alignment can be engineered away in minutes. Resilient enterprise AI systems must therefore treat the LLM itself as an untrusted component—enforcing security, access control, and policy compliance at the application and infrastructure layers.</p>
      </section>
      `,
      ctaTitle: null,
      ctaUrl: null
    },
    {
      banner: 'insight/mobile-apps-sdui.webp',
      slug: 'building-scalable-mobile-apps-with-server-driven-ui-sdui',
      title: 'Building Scalable Mobile Apps with Server-Driven UI (SDUI)',
      date: '2026-11-03',
      category: 'Technology',
      slugCategory: 'technology',
      imageCaption: 'Server-Driven UI decouples interface logic from app binaries, enabling instant layout updates across iOS and Android without store delays.',
      description: 'We architect Server-Driven UI (SDUI) systems for iOS, Android, and cross-platform mobile apps — enabling teams to ship layout updates, dynamic campaigns, and personalized user journeys instantly without waiting for app store review cycles.',
      outcomeTitle: 'What is Server-Driven UI (SDUI)?',
      outcomeDescription: 'Server-Driven UI shifts layout structure, component hierarchy, and action definitions from hardcoded mobile binaries to structured backend payloads rendered dynamically by native client components.',
      metaTitle: 'Building Scalable Mobile Apps with Server-Driven UI (SDUI) | XM Digitals',
      metaDescription: 'Discover how Server-Driven UI (SDUI) accelerates mobile release cycles, enables real-time experimentation, and maintains native performance across iOS and Android.',
      contentDescription: 'Delivering instant UI updates, dynamic workflows, and native mobile performance without app store bottlenecks.',
      content: `
      <section>
        <h2>Overview</h2>
        <p>Traditional mobile development ties every visual adjustment, onboarding flow, or promotional layout to a binary release. Even minor UI updates require code changes, QA regression, and days of waiting for App Store or Google Play approval.</p>
        <p><b>Server-Driven UI (SDUI)</b> decouples user interface composition from client release cycles by allowing backend services to define screen layouts, component configurations, and user actions in real time.</p>
        <p>At XM Digitals, we design SDUI architectures that combine the agility of web deployments with the responsiveness of native mobile applications.</p>
      </section>
      <section>
        <h2>The Challenge</h2>
        <p>As mobile products mature into multi-feature platforms or super apps, static client architectures create severe operational friction:</p>
        <ul>
          <li>Slow time-to-market for seasonal campaigns, pricing tiers, and feature rollouts</li>
          <li>Fragmented user experiences across outdated app versions still active in the wild</li>
          <li>Duplicated UI business logic maintained separately across iOS, Android, and web</li>
          <li>Limited ability to run rapid A/B tests or segment layouts by user persona</li>
        </ul>
      </section>
      <section>
        <h2>How Our SDUI Architecture Works</h2>
        <p>Instead of sending raw WebViews — which sacrifice native gestures and offline resilience — SDUI uses a contract-based component registry:</p>
        <ul>
          <li><b>Atomic Native Component Registry:</b> Mobile clients pre-compile a library of high-performance native UI widgets (cards, carousels, forms, banners, action sheets).</li>
          <li><b>Typed Schema &amp; Layout Contracts:</b> The backend returns a versioned JSON payload specifying component order, styling tokens, data bindings, and analytics triggers.</li>
          <li><b>Action &amp; Navigation Orchestration:</b> Button taps, deep links, API mutations, and conditional flows are declared in the server payload and executed natively on the device.</li>
          <li><b>Graceful Versioning &amp; Fallbacks:</b> Older app versions safely ignore unknown component types or render backward-compatible fallbacks without crashing.</li>
        </ul>
      </section>
      <section>
        <h2>Business Impact</h2>
        <p>Adopting Server-Driven UI transforms mobile delivery speed and product experimentation:</p>
        <ul>
          <li><b>Instant UI deployments</b> across all active users without app store review delays</li>
          <li><b>Consistent cross-platform experiences</b> driven by a single backend orchestration layer</li>
          <li><b>Targeted personalization</b> based on user role, location, or behavior</li>
          <li><b>Lower long-term maintenance overhead</b> by centralizing presentation logic</li>
        </ul>
      </section>
      <section>
        <h2>When SDUI is the Right Fit</h2>
        <p>SDUI delivers maximum return on investment for:</p>
        <ul>
          <li>Super apps, marketplaces, and content-heavy mobile ecosystems</li>
          <li>Enterprise field apps requiring dynamic forms and role-specific workflows</li>
          <li>Digital products running continuous A/B experiments and regional campaigns</li>
        </ul>
      </section>
      <section>
        <h2>XM Digitals’ Role</h2>
        <p>XM Digitals helps engineering teams design schema governance, caching strategies, and native component libraries so SDUI remains fast, predictable, and maintainable at scale.</p>
      </section>
      <section>
        <h2>Accelerate Your Mobile Roadmap</h2>
        <p>Ship mobile experiences at the speed of your backend.</p>
        <p><b>Talk to XM Digitals</b> about designing a Server-Driven UI architecture for your mobile platform.</p>
      </section>
      `,
      ctaTitle: 'Discuss Mobile SDUI',
      ctaUrl: 'https://wa.me/6281806603068?text=Building%20Scalable%20Mobile%20Apps%20with%20Server-Driven%20UI%20(SDUI)'
    },
    {
      banner: 'insight/serverless-architecture-patterns.webp',
      slug: 'serverless-architecture-patterns-for-scalable-cloud-native-applications',
      title: 'Serverless Architecture Patterns for Scalable Cloud-Native Applications',
      date: '2026-10-18',
      category: 'DevOps',
      slugCategory: 'devops',
      imageCaption: 'Event-driven serverless patterns automatically scale compute resources with real-time demand while eliminating idle infrastructure overhead.',
      description: 'We architect event-driven serverless systems that scale automatically from zero to peak demand, eliminate idle infrastructure overhead, and streamline cloud operations for modern digital products.',
      outcomeTitle: 'What is Modern Serverless Architecture?',
      outcomeDescription: 'Serverless architecture combines managed compute functions, event buses, and elastic data stores so engineering teams focus on business logic while cloud infrastructure scales and bills strictly by actual execution.',
      metaTitle: 'Serverless Architecture Patterns for Cloud-Native Apps | XM Digitals',
      metaDescription: 'Explore proven serverless architecture patterns, event-driven workflows, and cost-optimization strategies for building resilient cloud-native applications.',
      contentDescription: 'Designing event-driven, auto-scaling cloud backends with zero idle infrastructure overhead.',
      content: `
      <section>
        <h2>Overview</h2>
        <p>Managing persistent virtual machines and over-provisioned container clusters often forces businesses to pay for idle capacity while still risking downtime during sudden traffic spikes.</p>
        <p><b>Serverless architecture</b> shifts operational responsibility to managed, event-driven execution environments that scale instantaneously with demand and charge only for actual compute consumption.</p>
        <p>At XM Digitals, we design production-grade serverless backends that balance elastic scalability, observability, and predictable cloud economics.</p>
      </section>
      <section>
        <h2>The Challenge</h2>
        <p>Moving to serverless without clear architectural patterns can introduce new operational bottlenecks:</p>
        <ul>
          <li>Cold-start latency impacting synchronous user-facing APIs</li>
          <li>Tightly coupled function chains that become difficult to debug or trace</li>
          <li>Database connection exhaustion under sudden concurrent bursts</li>
          <li>Uncontrolled cloud spend from recursive triggers or poorly bounded retries</li>
        </ul>
      </section>
      <section>
        <h2>Proven Serverless Patterns We Implement</h2>
        <p>To build resilient cloud-native platforms, we apply structured event-driven patterns:</p>
        <ul>
          <li><b>Event-Driven Asynchronous Pipelines:</b> Decoupling heavy workloads (document processing, notifications, webhook ingestion) using message queues, event buses, and dead-letter queues (DLQs).</li>
          <li><b>API Gateway + Micro-Function Routing:</b> Exposing lightweight, single-purpose endpoints with built-in authentication, request throttling, and schema validation.</li>
          <li><b>Serverless Data &amp; Connection Pooling:</b> Pairing functions with managed connection proxies, edge caches, and serverless-native databases to handle burst concurrency safely.</li>
          <li><b>Infrastructure as Code (IaC) &amp; Distributed Tracing:</b> Automating deployments with declarative templates and end-to-end OpenTelemetry tracing across every function invocation.</li>
        </ul>
      </section>
      <section>
        <h2>Business Impact</h2>
        <p>Well-architected serverless platforms deliver clear operational and financial advantages:</p>
        <ul>
          <li><b>Zero idle infrastructure cost</b> for variable or cyclical workloads</li>
          <li><b>Automatic horizontal elasticity</b> during traffic surges and product launches</li>
          <li><b>Reduced DevOps maintenance</b> with automated OS patching and high availability</li>
          <li><b>Faster feature iteration</b> through isolated, independently deployable services</li>
        </ul>
      </section>
      <section>
        <h2>XM Digitals’ Role</h2>
        <p>XM Digitals evaluates workload profiles to determine where pure serverless, containerized microservices, or hybrid architectures fit best — ensuring optimal latency, cost control, and cloud portability.</p>
      </section>
      <section>
        <h2>Modernize Your Cloud Infrastructure</h2>
        <p>Build backends that scale effortlessly without operational bloat.</p>
        <p><b>Talk to XM Digitals</b> about designing and migrating to a resilient serverless architecture.</p>
      </section>
      `,
      ctaTitle: 'Discuss Cloud & DevOps',
      ctaUrl: 'https://wa.me/6281806603068?text=Serverless%20Architecture%20Patterns%20for%20Scalable%20Cloud-Native%20Applications'
    },
    {
      banner: 'insight/shift-left-testing.webp',
      slug: 'shift-left-testing-mission-critical-systems',
      title: 'Shift-Left Testing for Mission-Critical Systems',
      date: '2026-09-25',
      category: 'Testing',
      slugCategory: 'testing',
      imageCaption: 'Integrating automated quality gates early in the CI/CD pipeline catches architectural defects before they reach production environments.',
      description: 'We apply shift-left testing practices to identify risks early, improve software quality, and protect mission-critical systems — integrating quality assurance directly into the development lifecycle from day one. Relevant for enterprise platforms, high-availability systems, and complex digital products.',
      outcomeTitle: 'What is Shift-Left Testing?',
      outcomeDescription: 'Shift-left testing moves quality assurance earlier in the software development lifecycle — embedding testing, security, and validation directly into design and development phases.',
      metaTitle: 'Shift-Left Testing for Mission-Critical Systems',
      metaDescription: 'Discover how shift-left testing helps reduce risk, improve quality, and protect mission-critical systems by embedding testing and reliability early in the development lifecycle.',
      contentDescription: 'Building quality, security, and reliability into complex digital systems — from day one.',
      content: `
      <section>        
        <h2>Overview</h2>
        <p>Modern digital systems are becoming increasingly complex. As platforms scale, the cost of failure grows — downtime, security incidents, and late-stage defects can severely impact business operations.</p>
        <p><b>Shift-left testing</b> is a strategic approach that moves quality assurance earlier in the development lifecycle, ensuring that reliability, performance, and security are built into the system from the very beginning.</p>
        <p>At XM Digitals, we apply shift-left testing practices to help organizations reduce risk, improve software quality, and deliver mission-critical systems with confidence.</p>
      </section>
      <section>        
        <h2>The Challenge</h2>
        <p>In many software projects, testing is introduced too late.</p>
        <p>Quality checks often happen after development is nearly complete — when changes are expensive, timelines are tight, and risks are already embedded in the system.</p>
        <p>This traditional approach leads to:</p>
        <ul>
          <li>Late discovery of critical defects</li>
          <li>Increased rework and development cost</li>
          <li>Higher risk of production failures</li>
          <li>Limited visibility into system quality during development</li>
        </ul>
        <p>For <b>mission-critical systems</b>, this level of risk is simply unacceptable.</p>
      </section>
      <section>
        <h2>Our Approach: Shift-Left Testing</h2>
        <p>Shift-left testing redefines how quality is handled in software development.</p>
        <p>Instead of treating testing as a final checkpoint, we integrate it directly into the earliest stages of the lifecycle — from planning and design to development and deployment.</p>
      </section>
      <section>
        <h2>Core Principles We Apply</h2>
        <ul>
          <li><b>Early validation</b> of requirements and system design</li>
          <li><b>Continuous testing</b> integrated into development workflows</li>
          <li><b>Automated testing</b> across unit, integration, and system levels</li>
          <li><b>Quality and security considerations</b> embedded from day one</li>
        </ul>
        <p>This approach enables teams to identify issues early, adapt faster, and build more resilient systems.</p>
      </section>
      <section>
        <h2>Shift-Left Testing in a DevSecOps Environment</h2>
        <p>Shift-left testing works best when aligned with modern DevSecOps practices.</p>
        <p>By integrating testing into CI/CD pipelines, teams can:</p>
        <ul>
          <li>Detect defects earlier in the development process</li>
          <li>Reduce security vulnerabilities before deployment</li>
          <li>Improve collaboration between development, QA, and security teams</li>
          <li>Maintain consistent quality across frequent releases</li>
        </ul>
        <p>Quality becomes a <b>shared responsibility</b>, not a late-stage task.</p>
      </section>
      <section>
        <h2>Business Impact</h2>
        <p>Organizations that adopt shift-left testing gain measurable advantages:</p>
        <ul>
          <li><b>Reduced production risk</b> by identifying issues earlier</li>
          <li><b>Lower cost of defect resolution</b> compared to late-stage fixes</li>
          <li><b>Faster and more predictable release cycles</b></li>
          <li><b>Higher system reliability</b> for critical operations</li>
        </ul>
        <p>For businesses operating complex platforms, these improvements translate directly into operational stability and long-term scalability.</p>
      </section>
      <section>
        <h2>When Shift-Left Testing Matters Most</h2>
        <p>This approach is especially valuable for organizations building or operating:</p>
        <ul>
          <li>Enterprise-scale digital platforms</li>
          <li>Financial, transactional, or data-sensitive systems</li>
          <li>High-availability applications</li>
          <li>Systems where downtime, errors, or security breaches are not an option</li>
        </ul>
        <p>In these environments, quality is not optional — it is foundational.</p>
      </section>
      <section>
        <h2>XM Digitals’ Role</h2>
        <p>XM Digitals supports organizations in designing and implementing shift-left testing strategies as part of scalable, secure, and future-ready digital platforms.</p>
        <p>We work closely with teams to:</p>
        <ul>
          <li>Align testing strategies with business goals</li>
          <li>Integrate quality practices into development workflows</li>
          <li>Support reliable system delivery at scale</li>
        </ul>
        <p>Whether you are modernizing existing systems or building new mission-critical platforms, we help ensure quality is built in — not added later.</p>
      </section>
      <section>
        <h2>Let’s Build Reliable Systems Together</h2>
        <p>Mission-critical systems demand a higher standard of quality.</p>
        <p><b>Talk to XM Digitals</b> about applying shift-left testing to reduce risk, improve reliability, and support sustainable digital growth.</p>
      </section>
      `,
      ctaTitle: 'Discuss Your System',
      ctaUrl: 'https://wa.me/6281806603068?text=Shift-Left%20Testing%20for%20Mission-Critical%20Systems'
    },
    {
      banner: 'insight/computer-vision.webp',
      slug: 'computer-vision-in-retail-and-hospitality-space-intelligence',
      title: 'How Computer Vision Transforms Space Utilization in Retail and Hospitality',
      date: '2026-09-08',
      category: 'AI',
      slugCategory: 'ai',
      imageCaption: 'Real-time spatial analytics convert existing camera feeds into actionable foot-traffic, dwell-time, and occupancy intelligence.',
      description: 'We deploy privacy-first computer vision and spatial analytics solutions that transform existing CCTV infrastructure into real-time operational intelligence for retail stores, restaurants, and hospitality venues.',
      outcomeTitle: 'What is Smart Space Intelligence?',
      outcomeDescription: 'Smart Space Intelligence applies edge computer vision models to analyze footfall, queue dynamics, table turnover, and zone engagement without storing personally identifiable facial data.',
      metaTitle: 'Computer Vision in Retail & Hospitality Space Intelligence | XM Digitals',
      metaDescription: 'Learn how computer vision turns physical retail and hospitality spaces into measurable operational intelligence — optimizing footfall, queue times, and floor layouts.',
      contentDescription: 'Turning physical venues into measurable, data-driven operational environments with privacy-first AI.',
      content: `
      <section>
        <h2>Overview</h2>
        <p>Digital businesses track every click, scroll, and drop-off in real time, yet physical retail stores, restaurants, and hospitality venues often operate with limited visibility into how visitors actually move through their spaces.</p>
        <p><b>Computer vision and spatial AI</b> bridge this gap by transforming standard camera feeds into actionable operational metrics — helping operators optimize floor layouts, staffing, and customer flow.</p>
        <p>At XM Digitals, we build practical, edge-accelerated computer vision systems designed for real-world commercial environments.</p>
      </section>
      <section>
        <h2>The Challenge</h2>
        <p>Relying on manual observation or basic door counters leaves blind spots across physical operations:</p>
        <ul>
          <li>Unknown conversion rates between storefront foot traffic and actual in-store engagement</li>
          <li>Long checkout or reception queues causing silent customer abandonment</li>
          <li>Suboptimal table turnover and staff allocation during peak vs. off-peak hours</li>
          <li>Privacy concerns around cloud video streaming and personal data compliance</li>
        </ul>
      </section>
      <section>
        <h2>Key Capabilities of Spatial Computer Vision</h2>
        <p>Using lightweight vision models running on local edge nodes, organizations gain real-time telemetry across key operational zones:</p>
        <ul>
          <li><b>Footfall &amp; Zone Dwell-Time Heatmaps:</b> Identifying high-traffic corridors, cold zones, and product display engagement patterns.</li>
          <li><b>Queue Length &amp; Wait-Time Alerts:</b> Triggering automated staff notifications when checkout or service lines exceed target thresholds.</li>
          <li><b>Occupancy &amp; Table Turnover Analytics:</b> Measuring real-time seat utilization and service turnaround times across dining and lounge areas.</li>
          <li><b>Privacy-by-Design Edge Processing:</b> Extracting anonymous coordinate metadata on-premises without recording or transmitting identifiable faces.</li>
        </ul>
      </section>
      <section>
        <h2>Business Impact</h2>
        <p>Integrating spatial intelligence produces immediate, measurable improvements in venue performance:</p>
        <ul>
          <li><b>Higher sales per square meter</b> through data-backed merchandising and layout adjustments</li>
          <li><b>Shorter customer wait times</b> and improved guest satisfaction scores</li>
          <li><b>Smarter shift scheduling</b> aligned with true hourly traffic patterns</li>
          <li><b>Full compliance</b> with data privacy regulations through edge anonymization</li>
        </ul>
      </section>
      <section>
        <h2>XM Digitals’ Role</h2>
        <p>XM Digitals integrates computer vision pipelines with your existing camera hardware and POS/ERP dashboards — delivering unified operational analytics without disruptive hardware overhauls.</p>
      </section>
      <section>
        <h2>Unlock Intelligence in Your Physical Spaces</h2>
        <p>Make every square meter of your venue measurable and responsive.</p>
        <p><b>Talk to XM Digitals</b> about implementing privacy-first computer vision for your retail or hospitality operations.</p>
      </section>
      `,
      ctaTitle: 'Discuss Space Intelligence AI',
      ctaUrl: 'https://wa.me/6281806603068?text=Computer%20Vision%20in%20Retail%20and%20Hospitality%20Space%20Intelligence'
    },
    {
      banner: 'insight/seo-and-hybrid-rendering-architecture.webp',
      slug: 'technical-seo-and-hybrid-rendering-architecture-for-scalable-growth',
      title: 'Technical SEO and Hybrid Rendering Architecture for Scalable Digital Growth',
      date: '2026-08-19',
      category: 'SEO',
      slugCategory: 'seo',
      imageCaption: 'Combining SSR and static prerendering delivers crawl-ready HTML for search engines alongside fast, interactive client hydration.',
      description: 'We engineer modern web platforms using hybrid rendering (SSG/SSR/CSR), Core Web Vitals optimization, and structured schema architecture so search engines and AI discovery engines index every page cleanly and fast.',
      outcomeTitle: 'What is Hybrid Rendering for Technical SEO?',
      outcomeDescription: 'Hybrid rendering combines static prerendering (SSG) for evergreen pages, server-side rendering (SSR) for dynamic content, and client-side hydration (CSR) for interactive features — maximizing both crawlability and runtime speed.',
      metaTitle: 'Technical SEO & Hybrid Rendering Architecture for Growth | XM Digitals',
      metaDescription: 'Discover how combining hybrid rendering (SSG/SSR), Core Web Vitals optimization, and structured JSON-LD schema builds a resilient foundation for organic search growth.',
      contentDescription: 'Engineering fast, crawlable, and structured web architectures built for sustainable organic growth.',
      content: `
      <section>
        <h2>Overview</h2>
        <p>Content marketing and backlinks cannot compensate for a web architecture that search crawlers struggle to render or users abandon due to slow load times.</p>
        <p><b>Technical SEO and hybrid rendering</b> align frontend engineering with search engine indexing requirements — ensuring every landing page, service pillar, and editorial insight loads instantaneously with complete semantic metadata.</p>
        <p>At XM Digitals, we treat technical SEO as an architectural discipline built directly into our web engineering workflow.</p>
      </section>
      <section>
        <h2>The Challenge</h2>
        <p>Pure client-side Single Page Applications (SPAs) and unoptimized CMS templates frequently suffer from hidden growth bottlenecks:</p>
        <ul>
          <li>Delayed or incomplete JavaScript rendering during search engine and AI bot crawling</li>
          <li>Poor Core Web Vitals (LCP, INP, CLS) caused by render-blocking assets and layout shifts</li>
          <li>Duplicate URLs, missing canonical tags, and inconsistent heading hierarchies</li>
          <li>Absence of machine-readable structured data (JSON-LD) for rich search results</li>
        </ul>
      </section>
      <section>
        <h2>Our Architectural Approach to Technical SEO</h2>
        <p>We structure modern web platforms around route-level rendering precision and clean information architecture:</p>
        <ul>
          <li><b>Route-Specific Hybrid Rendering:</b> Prerendering static marketing and service pages into instant HTML at build time while dynamically server-rendering frequently updated content.</li>
          <li><b>Flat, Semantic URL &amp; Internal Linking Hierarchies:</b> Designing clean, shallow URL structures that distribute crawl equity efficiently across core pages.</li>
          <li><b>Dynamic Metadata &amp; JSON-LD Schema Injection:</b> Automatically generating Open Graph tags, canonical URLs, and schema.org entities (Article, Service, Organization, FAQ) per route.</li>
          <li><b>Core Web Vitals &amp; Asset Optimization:</b> Eliminating layout shifts, deferring non-critical scripts, and optimizing media delivery for sub-second First Contentful Paint.</li>
        </ul>
      </section>
      <section>
        <h2>Business Impact</h2>
        <p>A technically sound web foundation compounds organic acquisition over time:</p>
        <ul>
          <li><b>Faster indexing and higher crawl efficiency</b> across search engines and AI answer engines</li>
          <li><b>Improved search visibility</b> through rich snippets and clean semantic signals</li>
          <li><b>Lower bounce rates and higher conversions</b> driven by instant page responsiveness</li>
          <li><b>Zero architectural debt</b> as content libraries and service lines expand</li>
        </ul>
      </section>
      <section>
        <h2>XM Digitals’ Role</h2>
        <p>XM Digitals bridges software engineering and growth strategy — building high-performance web applications where technical SEO, accessibility, and conversion performance work together from launch.</p>
      </section>
      <section>
        <h2>Build a High-Performing Digital Foundation</h2>
        <p>Turn your web architecture into a long-term organic growth engine.</p>
        <p><b>Talk to XM Digitals</b> about technical SEO audits, hybrid rendering migrations, and high-performance web development.</p>
      </section>
      `,
      ctaTitle: 'Discuss Technical SEO',
      ctaUrl: 'https://wa.me/6281806603068?text=Technical%20SEO%20and%20Hybrid%20Rendering%20Architecture%20for%20Scalable%20Growth'
    }
  ]
}