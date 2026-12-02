import { GetService, GetDetailService } from "../../core/domain/service.domain"

export const MOCK_SERVICE: GetService = {
  status: {
    code: 0,
    message: 'SUCCESS',
  },
  data: [
    {
      slug: 'xm-creative',
      title: 'Creative Digital Services for Strong Brand Presence',
      description: 'XM Creative helps businesses build strong and consistent brand identities through visual design, creative content, and digital storytelling that connect with their audience.',
      outcomeDescription: 'Creative: Brand clarity & visual consistency',
      metaTitle: 'Creative Digital Services | Branding, Design & Content | XM Digitals',
      metaDescription: 'XM Creative provides creative digital services including branding, graphic design, video production, and visual content to help businesses build a strong digital presence.',
      banner: 'assets/images/xm-creative-big.webp',
      ctaTitle:'Talk to Our Creative Team',
      ctaUrl: 'https://wa.me/6281806603068?text=XM%20Creative',
      titleContent: 'Where Strategic Design Meets Distinctive Brand Experiences',
      content: `
        <p><b>XM Creative</b> helps businesses build strong, recognizable digital presences through brand identity, UI/UX design, and visual systems crafted to engage modern audiences. We focus on clarity, usability, and cohesive aesthetics that elevate how customers perceive and interact with your brand across every touchpoint.</p>
        <p>Working closely with product and marketing teams, we translate business positioning into intuitive interfaces, scalable design systems, and compelling digital assets. Our approach ensures every creative decision balances visual impact with functional simplicity and brand consistency.</p>
        <p>Our creative capabilities cover the full spectrum of digital brand experience — from foundational visual identity to interactive product interfaces and campaign assets.</p>
      `,
      serviceCluster: 
      [
        {
          title: 'Core Creative & Design Capabilities',
          serviceSubCluster: [
            {
              title: 'Brand Identity & Visual Guidelines',
              description: 'Logo architecture, color systems, typography, and comprehensive brand books that keep your company recognizable across every touchpoint.',
              link: [
                {
                  ctaTitle: 'Discuss Brand Identity',
                  ctaUrl: 'https://wa.me/6281806603068?text=Brand%20&%20Identity'
                }
              ],
              customBg: null
            },
            {
              title: 'UI/UX Design & Interactive Prototyping',
              description: 'User-centered wireframes, high-fidelity interface designs, and clickable prototypes engineered for seamless web and mobile user journeys.',
              link: [
                {
                  ctaTitle: 'Explore UI/UX Design',
                  ctaUrl: 'https://wa.me/6281806603068?text=UI/UX%20Design'
                }
              ],
              customBg: null
            },
            {
              title: 'Design Systems & Component Libraries',
              description: 'Scalable, developer-ready Figma UI kits and design tokens that accelerate product engineering and maintain visual consistency as your platform grows.',
              link: [
                {
                  ctaTitle: 'Build a Design System',
                  ctaUrl: 'https://wa.me/6281806603068?text=Design%20System'
                }
              ],
              customBg: null
            },
            {
              title: 'Digital Campaign & Motion Assets',
              description: 'High-impact social media visuals, interactive web graphics, and product launch creative assets tailored to elevate your brand perception.',
              link: [
                {
                  ctaTitle: 'Start a Creative Campaign',
                  ctaUrl: 'https://wa.me/6281806603068?text=Creative%20Campaign'
                }
              ],
              customBg: null
            }
          ],
          customCol: 'col-lg-6'
        }
      ],
    },
    {
      slug: 'xm-tech',
      title: 'Web & App Development Services for Growing Businesses',
      description: 'XM Tech helps businesses design and develop reliable digital platforms. As a software house in Jakarta, we work closely with companies to build websites, web applications, and custom digital systems that support long-term growth.',
      outcomeDescription: 'Tech: Scalable and reliable digital platforms built for long-term growth',
      metaTitle: 'Web & App Development Services | Software House Jakarta | XM Digitals',
      metaDescription: 'XM Tech provides web and app development services for businesses that need reliable and scalable digital platforms. As a software house in Jakarta, we build websites, applications, and custom systems tailored to real business needs.',
      banner: 'assets/images/xm-tech-big.webp',
      ctaTitle:'Talk to Our Tech Team',
      ctaUrl: 'https://wa.me/6281806603068?text=XM%20Tech',
      titleContent: 'Where Reliable Engineering Meets Scalable Digital Platforms',
      content: `
        <p><b>XM Tech</b> helps businesses build reliable and scalable digital platforms through web and application development services designed to support real-world business operations and long-term growth. We focus on clean architecture, maintainable systems, and engineering practices that allow digital products to evolve as organizations scale.</p>
        <p>Working closely with internal teams, we develop websites, web applications, and custom digital systems that balance performance, flexibility, and quality. Our approach ensures technology investments deliver measurable value while remaining adaptable to future business and operational needs.</p>
        <p>Our technology capabilities cover the full lifecycle of digital product development — from foundational platforms to quality assurance and business-critical systems.</p>
      `,
      serviceCluster: [
        {
          title: 'Digital Product Capabilities',
          serviceSubCluster: [
            {
              title: 'Web Development',
              description: 'XM Tech delivers professional web development services to help businesses build fast, secure, and scalable websites that support branding, marketing, and long-term growth.',
              link: [
                {
                  ctaTitle: 'Website Development',
                  ctaUrl: '/services/xm-tech/web-development-jakarta'
                },
                {
                  ctaTitle: 'CMS Development',
                  ctaUrl: '/services/xm-tech/cms-development'
                }
              ],
              customBg: 'bg1'
            },
            {
              title: 'Web Applications',
              description: 'We develop custom web applications tailored to business workflows, from internal tools to customer-facing platforms that require performance, security, and scalability.',
              link: [
                {
                  ctaTitle: 'SaaS platform',
                  ctaUrl: '/services/xm-tech/saas-platform'
                },
                {
                  ctaTitle: 'ERP, CRM',
                  ctaUrl: '/services/xm-tech/erp-crm'
                }
              ],
              customBg: 'bg2'
            },
            {
              title: 'Mobile Applications',
              description: 'XM Tech builds mobile applications for Android and iOS that enable businesses to reach users through reliable, user-friendly, and performance-optimized mobile experiences.',
              link: [
                {
                  ctaTitle: 'Mobile Native Apps',
                  ctaUrl: '/services/xm-tech/mobile-native-apps'
                },
                {
                  ctaTitle: 'Mobile Hybrid Apps',
                  ctaUrl: '/services/xm-tech/mobile-hybrid-apps'
                }
              ],
              customBg: 'bg3'
            }
          ],
          customCol: null
        },
        {
          title: 'Engineering & Quality Capabilities',
          serviceSubCluster: [
            {
              title: 'DevOps & CI/CD',
              description: 'XM Tech implements DevOps practices and CI/CD pipelines to automate deployment, improve system reliability, and enable faster, safer product releases across environments.',
              link: [
                {
                  ctaTitle: 'Talk With Us',
                  ctaUrl: 'https://wa.me/6281806603068?text=DevOps%20&%20CI/CD'
                }
              ],
              customBg: null
            },
            {
              title: 'Scalable System Architecture',
              description: 'We design scalable system architectures that support performance, security, and long-term growth — ensuring digital platforms remain stable as usage and complexity increase.',
              link: [
                {
                  ctaTitle: 'Talk With Us',
                  ctaUrl: 'https://wa.me/6281806603068?text=Scalable%20System%20Architecture'
                }
              ],
              customBg: null
            },
            {
              title: 'Shift-Left Testing',
              description: 'Our shift-left testing approach embeds quality assurance early in the development process, helping reduce defects, improve reliability, and accelerate delivery for complex digital systems.',
              link: [
                {
                  ctaTitle: 'Talk With Us',
                  ctaUrl: 'https://wa.me/6281806603068?text=Shift-Left%20Testing'
                }
              ],
              customBg: null
            },
            {
              title: 'Performance & Reliability',
              description: 'We optimize systems for performance, stability, and scalability to ensure applications remain reliable under real-world usage and business growth demands.',
              link: [
                {
                  ctaTitle: 'Talk With Us',
                  ctaUrl: 'https://wa.me/6281806603068?text=Performance%20&%20Reliability'
                }
              ],
              customBg: null
            }
          ],
          customCol: 'col-lg-6'
        },
        {
          title: 'Business-Critical Capabilities',
          serviceSubCluster: [
            {
              title: 'Mission-Critical Systems',
              description: 'XM Tech develops mission-critical systems that support core business operations, where uptime, accuracy, and reliability are essential to organizational success.',
              link: [
                {
                  ctaTitle: 'Talk With Us',
                  ctaUrl: 'https://wa.me/6281806603068?text=Mission-Critical%20Systems'
                }
              ],
              customBg: null
            },
            {
              title: 'Bespoke Enterprise Platforms',
              description: 'We build bespoke enterprise platforms tailored to complex business requirements, enabling organizations to manage operations, data, and integrations in a unified system.',
              link: [
                {
                  ctaTitle: 'Talk With Us',
                  ctaUrl: 'https://wa.me/6281806603068?text=Bespoke%20Enterprise%20Platforms'
                }
              ],
              customBg: null
            }
          ],
          customCol: null
        },
        {
          title: 'Security & Compliance Capabilities',
          serviceSubCluster: [
            {
              title: 'Anti-REA & Application Shielding',
              description: 'Runtime application self-protection (RASP) and anti-reverse engineering defense designed to safeguard web, mobile, and API assets against decompilation, tampering, scraping, and unauthorized logic extraction.',
              link: [
                {
                  ctaTitle: 'Talk With Us',
                  ctaUrl: 'https://wa.me/6281806603068?text=Anti%20REA%20%26%20Application%20Shielding'
                }
              ],
              customBg: 'bg-smoke'
            },
            {
              title: 'Application Security & SAST Auditing',
              description: 'Comprehensive static application security testing (SAST), dependency license auditing, and vulnerability remediation to ensure enterprise applications meet strict security and compliance global standards.',
              link: [
                {
                  ctaTitle: 'Talk With Us',
                  ctaUrl: 'https://wa.me/6281806603068?text=Application%20Security%20%26%20SAST%20Auditing'
                }
              ],
              customBg: 'bg-smoke'
            }
          ],
          customCol: null
        }
      ]
    },
    {
      slug: 'xm-ai',
      title: 'AI Solutions to Automate, Optimize, and Scale Operations',
      description: 'XM AI helps businesses improve efficiency through practical AI solutions, including workflow automation and intelligent systems designed to support real business needs.',
      outcomeDescription: 'AI: Efficiency through intelligent automation',
      metaTitle: 'AI Solutions & Automation Services for Business | XM Digitals',
      metaDescription: 'XM AI provides AI solutions and automation services to help businesses streamline operations, improve efficiency, and scale with confidence.',
      banner: 'assets/images/xm-ai-big.webp',
      ctaTitle:'Talk to Our AI Team',
      ctaUrl: 'https://wa.me/6281806603068?text=XM%20AI',
      titleContent: 'Where Practical Intelligence Meets Operational Efficiency',
      content: `
        <p><b>XM AI</b> helps businesses automate, optimize, and scale operations through practical artificial intelligence solutions tailored to real-world workflows. Rather than unnecessary complexity, we focus on intelligent systems, automated auditing, and seamless AI integration that eliminate operational bottlenecks.</p>
        <p>Working closely with operational and technical teams, we build and integrate domain-trained AI assistants, recommendation engines, and automated workflows directly into your existing infrastructure. Every implementation is engineered with strict data privacy, cost control, and measurable business outcomes in mind.</p>
        <p>Our AI capabilities cover the full lifecycle of enterprise AI adoption — from intelligent decision engines and automated audit systems to workflow orchestration and private enterprise deployment.</p>
      `,
      serviceCluster: [
        {
          title: 'Intelligent & AI-Powered Systems',
          serviceSubCluster: 
          [
            {
              title: 'Custom AI Agents & RAG Knowledge Assistants',
              description: 'Domain-grounded conversational assistants connected securely to your internal SOPs, product catalogs, and databases for accurate support and instant lookup.',
              customBg: null,
              link: [
                {
                  ctaTitle: 'Deploy an AI Assistant',
                  ctaUrl: 'https://wa.me/6281806603068?text=Custom%20AI%20Agent%20Automation'
                }
              ]
            },
            {
              title: 'End-to-End AI Workflow Automation',
              description: 'Automated pipelines connecting your CRM, messaging channels, email, and internal APIs to eliminate repetitive manual operations and daily work.',
              customBg: null,
              link: [
                {
                  ctaTitle: 'Automate Your Workflows',
                  ctaUrl: 'https://wa.me/6281806603068?text=End%20to%20End%20AI%20Workflow%20Automation'
                }
              ]
            },
            {
              title: 'Multi-Model Orchestration & Private Deployment',
              description: 'Flexible integration of leading commercial LLMs or self-hosted open-weights models on your private cloud—giving you full data control without building models from scratch.',
              customBg: null,
              link: [
                {
                  ctaTitle: 'Consult AI Architecture',
                  ctaUrl: 'https://wa.me/6281806603068?text=Consult%20AI%20Architecture'
                }
              ]
            },
            {
              title: 'AI Security, Privacy & Governance Guardrails',
              description: 'PII data masking, prompt-injection protection, access control, and token-usage governance to ensure safe, compliant enterprise AI adoption.',
              customBg: null,
              link: [
                {
                  ctaTitle: 'Secure Your AI Stack',
                  ctaUrl: 'https://wa.me/6281806603068?text=Secure%20Your%20AI%20Stack'
                }
              ]
            }
          ],
          customCol: 'col-lg-6'
        }
      ],
    },
    {
      slug: 'xm-growth',
      title: 'Digital Growth Services to Reach, Engage, and Convert',
      description: 'XM Growth helps businesses grow their online presence, connect with the right audience, and scale sustainably through data-driven digital marketing strategies.',
      outcomeDescription: 'Growth: Visibility, traffic, and conversions',
      metaTitle: 'Digital Growth Services | SEO, SEM & Social Media | XM Digitals',
      metaDescription: 'XM Growth delivers digital growth services including SEO, SEM, and social media marketing to help businesses attract customers and grow online.',
      banner: 'assets/images/xm-growth-big.webp',
      ctaTitle:'Talk to Our Growth Team',
      ctaUrl: 'https://wa.me/6281806603068?text=XM%20Growth',
      titleContent: 'Where Data-Driven Strategy Meets Sustainable Digital Growth',
      content: `
        <p><b>XM Growth</b> helps businesses reach, engage, and convert high-intent audiences through structured digital growth strategies engineered for measurable revenue impact. We focus on technical search visibility, conversion optimization, and targeted acquisition channels that turn digital platforms into consistent growth engines.</p>
        <p>Working closely with leadership and marketing teams, we combine search architecture, funnel experimentation, and performance analytics to optimize every stage of the customer journey. Our approach ensures growth initiatives remain transparent, scalable, and focused on long-term return on investment.</p>
        <p>Our growth capabilities cover the full acquisition and conversion lifecycle — from technical SEO and content roadmaps to conversion rate optimization and performance campaigns.</p>
      `,
      serviceCluster: 
      [
        {
          title: 'Core Growth & Acquisition Capabilities',
          serviceSubCluster: [
            {
              title: 'Technical SEO & Search Visibility',
              description: 'Core Web Vitals optimization, semantic site architecture, SSR/prerender readiness, and keyword strategies that drive compounding organic traffic.',
              customBg: null,
              link: [
                {
                  ctaTitle: 'Boost Organic Visibility',
                  ctaUrl: 'https://wa.me/6281806603068?text=SEO%20Consultation'
                }
              ]
            },
            {
              title: 'Conversion Rate Optimization (CRO)',
              description: 'Funnel audits, landing page experimentation, and user behavior analytics designed to turn existing traffic into qualified leads and sales.',
              customBg: null,
              link: [
                {
                  ctaTitle: 'Optimize Your Funnel',
                  ctaUrl: 'https://wa.me/6281806603068?text=CRO%20Consultation'
                }
              ]
            },
            {
              title: 'Performance Marketing & Paid Acquisition',
              description: 'Targeted search and social ad campaigns managed with transparent attribution and continuous return-on-ad-spend optimization.',
              customBg: null,
              link: [
                {
                  ctaTitle: 'Scale Paid Acquisition',
                  ctaUrl: 'https://wa.me/6281806603068?text=Performance%20Marketing%20Consultation'
                }
              ]
            },
            {
              title: 'Content & Digital Funnel Strategy',
              description: 'Structured multi-channel content roadmaps and lead-nurturing journeys built to guide prospects from initial awareness to action.',
              customBg: null,
              link: [
                {
                  ctaTitle: 'Plan Your Growth Strategy',
                  ctaUrl: 'https://wa.me/6281806603068?text=Content%20Strategy%20Consultation'
                }
              ]
            }
          ],
          customCol: 'col-lg-6'
        }
      ],
    }
  ]
}

export const MOCK_DETAIL_SERVICE: GetDetailService = {
  status: {
    code: 0,
    message: 'SUCCESS',
  },
  data: [
    {
      banner: 'assets/images/xm-digitals-web-development-jakarta.jpg',
      slug: 'xm-tech',
      detailSlug: 'web-development-jakarta',
      title: 'Web Development Services in Jakarta',
      description: 'XM Digitals provides professional web development services in Jakarta for businesses that need reliable, secure, and scalable websites. We help organizations build digital platforms that support branding, marketing, and real operational needs — not just visual presence.',
      metaTitle: 'Web Development Services in Jakarta | Professional Website Development | XM Digitals',
      metaDescription: 'XM Digitals provides professional web development services in Jakarta, helping businesses build secure, scalable, and high-performance websites that support long-term growth.',
      content: `
      <section>
        <h2>Overview</h2>
        <p>XM Digitals delivers professional web development services in Jakarta, helping businesses build secure and scalable digital platforms.</p>
        <p>Our websites are engineered to support branding, performance, and long-term business operations.</p>
      </section>
      <section>
        <h2>Web Development Capabilities</h2>
        <p>Our web development services in Jakarta cover a wide range of business needs, from corporate websites to content-driven platforms and marketing sites.</p>
        <p>The services include:</p>
        <ul>
          <li>Corporate & Company Profile Websites</li>
          <li>Marketing & Campaign Websites</li>
          <li>Custom Website Development</li>
          <li>E-Commerce Website Development</li>
          <li>Website Optimization & Performance Improvement</li>
        </ul>
      </section>
      <section>
        <h2>Who This Service Is For</h2>
        <p>Our web development services are suitable for organizations that require more than basic websites, including:</p>
        <ul>
          <li>Growing businesses & startups</li>
          <li>Mid-size companies</li>
          <li>Enterprises & complex organizations</li>
          <li>Companies operating in regulated or competitive industries</li>
        </ul>
      </section>
      <section>
        <quote>If you’re looking for a reliable web development partner in Jakarta, talk to our team to discuss your business needs and technical requirements.</quote>
      </section>
      `,
      ctaTitle: 'Talk to Our Web Development Team',
      ctaUrl: 'https://wa.me/6281806603068?text=Web%20Development%20Services'
    },
    {
      banner: 'assets/images/xm-digitals-cms-development.jpg',
      slug: 'xm-tech',
      detailSlug: 'cms-development',
      title: 'CMS Development Services',
      description: 'XM Digitals provides CMS development services that help organizations manage, scale, and distribute content efficiently across digital platforms. We build custom CMS solutions tailored to editorial workflows, business operations, and long-term scalability.',
      metaTitle: 'Custom CMS Development Services | Scalable Content Platforms | XM Digitals',
      metaDescription: 'XM Digitals provides CMS development services to help businesses manage content efficiently. We build custom and scalable CMS solutions tailored to real operational and editorial workflows.',
      content: `
      <section>
        <h2>Overview</h2>
        <p>XM Digitals delivers CMS development services for businesses that require more than off-the-shelf content management tools. We design and develop content management systems that support structured content, multi-user collaboration, and complex publishing needs.</p>
        <p>Our CMS solutions are built to scale alongside your organization, ensuring content remains manageable, secure, and adaptable as digital platforms and operational requirements evolve.</p>
      </section>
      <section>
        <h2>CMS Development Capabilities</h2>
        <p>Our CMS development services cover a wide range of use cases, from corporate websites to enterprise-grade content platforms.</p>
        <ul>
          <li>Custom CMS Development</li>
          <li>Headless CMS Architecture</li>
          <li>Corporate &amp; Enterprise CMS Solutions</li>
          <li>Multi-language &amp; Multi-site CMS</li>
          <li>CMS Integration with Internal Systems</li>
          <li>CMS Performance, Security &amp; Scalability Optimization</li>
        </ul>
      </section>
      <section>
        <h2>Types of CMS We Build</h2>
        <p>We develop CMS platforms tailored to specific business and content requirements, including:</p>
        <ul>
          <li>Corporate &amp; Company Profile CMS</li>
          <li>Marketing &amp; Campaign Content Management Systems</li>
          <li>Content-Heavy &amp; Media CMS</li>
          <li>Enterprise &amp; Internal Content Platforms</li>
          <li>Headless CMS for Multi-Channel Content Delivery</li>
        </ul>
      </section>
      <section>
        <h2>Who This Service Is For</h2>
        <p>Our CMS development services are designed for organizations that need structured, reliable, and scalable content management solutions, including:</p>
        <ul>
          <li>Growing businesses and startups</li>
          <li>Mid-size companies managing multiple content stakeholders</li>
          <li>Enterprises with complex content workflows</li>
          <li>Organizations operating across multiple regions or platforms</li>
        </ul>
      </section>
      <section>
        <quote>If you’re looking for a reliable CMS development partner to support your content strategy and digital operations, our team is ready to discuss your requirements and technical needs.</quote>
      </section>
      `,
      ctaTitle: 'Talk to Our CMS Development Team',
      ctaUrl: 'https://wa.me/6281806603068?text=Custom%20CMS%20Development%2020Services'
    },
    {
      banner: 'assets/images/xm-digitals-saas-platform-development.jpg',
      slug: 'xm-tech',
      detailSlug: 'saas-platform',
      title: 'SaaS Platform Development Services',
      description: 'XM Digitals provides SaaS platform development services for businesses building scalable, secure, and multi-tenant digital products. We help organizations design and develop software platforms that support growth, operational efficiency, and long-term product evolution.',
      metaTitle: 'SaaS Platform Development Services | XM Digitals',
      metaDescription: 'XM Digitals provides SaaS platform development services to help businesses build scalable, secure, and multi-tenant software products designed for long-term growth.',
      content: `
      <section>
        <h2>Overview</h2>
        <p>XM Digitals delivers SaaS platform development services for companies that need reliable and scalable software products. We focus on building SaaS solutions that are engineered for real-world usage, long-term maintainability, and evolving business models.</p>
        <p>Our approach combines system architecture, product engineering, and operational readiness to ensure SaaS platforms can grow with users, data, and business complexity.</p>
      </section>
      <section>
        <h2>SaaS Platform Capabilities</h2>
        <p>Our SaaS development services cover the full foundation required to build and operate modern software-as-a-service platforms.</p>
        <ul>
          <li>Custom SaaS Platform Development</li>
          <li>Multi-Tenant Architecture Design</li>
          <li>User Management &amp; Access Control</li>
          <li>Subscription &amp; Billing Integration</li>
          <li>API-First &amp; Integration-Ready Systems</li>
          <li>Scalable Cloud-Based Infrastructure</li>
        </ul>
      </section>
      <section>
        <h2>Types of SaaS Platforms We Build</h2>
        <p>We develop SaaS platforms tailored to different industries and operational needs, including:</p>
        <ul>
          <li>B2B SaaS Platforms</li>
          <li>Internal SaaS Tools &amp; Operational Systems</li>
          <li>Customer-Facing Software Platforms</li>
          <li>Data-Driven &amp; Analytics-Based SaaS Products</li>
          <li>Vertical SaaS Solutions for Specific Industries</li>
        </ul>
      </section>
      <section>
        <h2>Who This Service Is For</h2>
        <p>Our SaaS platform development services are designed for organizations that require robust, scalable software products, including:</p>
        <ul>
          <li>Startups building their first SaaS product</li>
          <li>Growing companies scaling existing SaaS platforms</li>
          <li>Enterprises launching internal or external SaaS solutions</li>
          <li>Organizations transitioning from legacy systems to SaaS models</li>
        </ul>
      </section>
      <section>
        <quote>If you’re planning to build or scale a SaaS platform and need a reliable technology partner, our team is ready to discuss your product vision, technical requirements, and growth objectives.</quote>
      </section>
      `,
      ctaTitle: 'Talk to Our SaaS Development Team',
      ctaUrl: 'https://wa.me/6281806603068?text=SaaS%20Platform%20Development%20Services'
    },
    {
      banner: 'assets/images/xm-digitals-erp-crm-development.jpg',
      slug: 'xm-tech',
      detailSlug: 'erp-crm',
      title: 'ERP & CRM Development Services',
      description: 'XM Digitals delivers custom ERP and CRM development services to help organizations manage operations, customer relationships, and business data through integrated, reliable systems. We build enterprise platforms designed to support real workflows, improve visibility, and scale as business complexity grows.',
      metaTitle: 'ERP & CRM Development Services | Custom Business Systems | XM Digitals',
      metaDescription: 'XM Digitals provides ERP and CRM development services to help businesses manage operations, customers, and data through secure, scalable, and custom-built enterprise systems.',
      content: `
      <section>
        <h2>Overview</h2>
        <p>Modern businesses require centralized systems to manage operations, customers, and decision-making processes. XM Digitals provides ERP and CRM development services that help organizations replace fragmented tools with integrated enterprise platforms.</p>
        <p>Our ERP and CRM solutions are designed around real business workflows, ensuring data accuracy, operational efficiency, and long-term scalability.</p>
      </section>
      <section>
        <h2>ERP & CRM Development Capabilities</h2>
        <p>Our ERP and CRM development services cover a wide range of operational and customer management needs, tailored to each organization’s structure and industry requirements.</p>
        <ul>
          <li>Custom ERP System Development</li>
          <li>CRM System Design & Implementation</li>
          <li>Sales, Marketing, and Customer Data Management</li>
          <li>Finance, Inventory, and Operations Modules</li>
          <li>System Integration with Existing Platforms</li>
          <li>Role-Based Access & Data Security</li>
        </ul>
      </section>
      <section>
        <h2>Enterprise Resource Planning (ERP) Systems</h2>
        <p>Our ERP development services focus on building centralized platforms that connect core business functions such as finance, operations, inventory, and reporting.</p>
        <p>By unifying data and processes into a single system, organizations gain better control, visibility, and efficiency across departments.</p>
      </section>
      <section>
        <h2>Customer Relationship Management (CRM) Systems</h2>
        <p>XM Digitals develops CRM systems that help businesses manage customer data, track interactions, and support sales and service teams with accurate, real-time information.</p>
        <p>Our CRM platforms are built to improve customer experience, streamline communication, and support long-term customer relationships.</p>
      </section>
      <section>
        <h2>Who This Service Is For</h2>
        <p>Our ERP and CRM development services are suitable for organizations that require structured, reliable systems to manage complex operations and customer data, including:</p>
        <ul>
          <li>Growing businesses transitioning from manual or fragmented systems</li>
          <li>Mid-size companies seeking operational efficiency</li>
          <li>Enterprises with complex workflows and reporting needs</li>
          <li>Organizations requiring custom, secure business platforms</li>
        </ul>
      </section>
      <section>
        <quote>If your organization needs a custom ERP or CRM system that aligns with real operational requirements, talk to our team to discuss your business processes and technical needs.</quote>
      </section>
      `,
      ctaTitle: 'Talk to Our ERP & CRM Team',
      ctaUrl: 'https://wa.me/6281806603068?text=ERP%20CRM%20Development%20Services'
    },
    {
      banner: 'assets/images/xm-digitals-mobile-native-apps-development.jpg',
      slug: 'xm-tech',
      detailSlug: 'mobile-native-apps',
      title: 'Mobile Native App Development Services',
      description: 'XM Digitals delivers mobile native app development services for iOS and Android, helping businesses build reliable, high-performance mobile applications. Our apps are engineered for scalability, security, and real-world usage — not just visual appeal.',
      metaTitle: 'Mobile Native App Development Services | iOS & Android Apps | XM Digitals',
      metaDescription: 'XM Digitals provides mobile native app development services for iOS and Android, building secure, high-performance applications designed for scalability and real business use.',
      content: `
      <section>
        <h2>Overview</h2>
        <p>Mobile applications have become essential platforms for customer engagement, internal operations, and digital products. XM Digitals provides mobile native app development services that focus on performance, stability, and long-term maintainability.</p>
        <p>We build native mobile applications designed to integrate seamlessly with business systems, support real user workflows, and scale alongside growing demand.</p>
      </section>
      <section>
        <h2>Mobile Native App Development Capabilities</h2>
        <p>Our mobile native app development services cover the full lifecycle of iOS and Android applications, from architecture design to deployment and optimization.</p>
        <ul>
          <li>iOS Native App Development (Swift)</li>
          <li>Android Native App Development (Kotlin)</li>
          <li>Custom Mobile Application Development</li>
          <li>Backend & API Integration</li>
          <li>Authentication, Security & Data Protection</li>
          <li>App Performance Optimization</li>
        </ul>
      </section>
      <section>
        <h2>Why Native Mobile Applications</h2>
        <p>Native mobile applications provide superior performance, deeper device integration, and better long-term reliability compared to hybrid or generic solutions.</p>
        <p>By leveraging native technologies, businesses gain greater control over user experience, security, and platform-specific capabilities.</p>
      </section>
      <section>
        <h2>Mobile App Use Cases</h2>
        <p>Our mobile native app development services support a wide range of business and product needs, including:</p>
        <ul>
          <li>Customer-facing mobile applications</li>
          <li>Internal business and operational apps</li>
          <li>Digital products and SaaS mobile platforms</li>
          <li>Enterprise mobility solutions</li>
          <li>Apps requiring high performance and security</li>
        </ul>
      </section>
      <section>
        <h2>Who This Service Is For</h2>
        <p>Our mobile native app development services are suitable for organizations that require reliable, scalable, and secure mobile applications, including:</p>
        <ul>
          <li>Startups building mobile-first products</li>
          <li>Growing businesses expanding to mobile platforms</li>
          <li>Enterprises with complex mobile requirements</li>
          <li>Organizations requiring long-term app scalability</li>
        </ul>
      </section>
      <section>
        <quote>If you are planning to build a mobile application that supports real business needs and long-term growth, talk to our team to discuss your mobile app requirements.</quote>
      </section>
      `,
      ctaTitle: 'Talk to Our Mobile App Team',
      ctaUrl: 'https://wa.me/6281806603068?text=Mobile%20Native%20App%20Development%20Services'
    },
    {
      banner: 'assets/images/xm-digitals-mobile-hybrid-apps-development.jpg',
      slug: 'xm-tech',
      detailSlug: 'mobile-hybrid-apps',
      title: 'Mobile Hybrid App Development Services',
      description: 'XM Digitals delivers mobile hybrid app development services for businesses that need efficient, cross-platform mobile applications. We build hybrid apps designed to balance performance, scalability, and development efficiency across iOS and Android platforms.',
      metaTitle: 'Mobile Hybrid App Development Services | Cross-Platform Apps | XM Digitals',
      metaDescription: 'XM Digitals provides mobile hybrid app development services, building cross-platform applications that run efficiently on iOS and Android with a single codebase.',
      content: `
      <section>
        <h2>Overview</h2>
        <p>Mobile hybrid applications offer a practical approach for businesses that want to reach multiple platforms while maintaining development efficiency. XM Digitals provides mobile hybrid app development services focused on reliability, usability, and long-term maintainability.</p>
        <p>Our hybrid apps are built to support real business workflows, integrate with backend systems, and evolve alongside changing product requirements.</p>
      </section>
      <section>
        <h2>Mobile Hybrid App Development Capabilities</h2>
        <p>Our mobile hybrid app development services cover the complete lifecycle of cross-platform mobile applications, from architecture design to deployment.</p>
        <ul>
          <li>Cross-Platform App Development (iOS & Android)</li>
          <li>Hybrid App Architecture & Codebase Design</li>
          <li>Backend & API Integration</li>
          <li>UI/UX Implementation for Mobile Apps</li>
          <li>Authentication, Security & Data Management</li>
          <li>Performance Optimization & Maintenance</li>
        </ul>
      </section>
      <section>
        <h2>Why Hybrid Mobile Applications</h2>
        <p>Hybrid mobile applications allow businesses to launch products faster and manage a single codebase across multiple platforms.</p>
        <p>This approach is well-suited for applications that require broad platform coverage, consistent user experience, and controlled development costs.</p>
      </section>
      <section>
        <h2>Mobile Hybrid App Use Cases</h2>
        <p>Our mobile hybrid app development services are commonly used for:</p>
        <ul>
          <li>Business and internal operational applications</li>
          <li>Customer-facing mobile apps with shared functionality</li>
          <li>MVP and early-stage digital products</li>
          <li>Content-driven and service-based mobile platforms</li>
          <li>Applications requiring faster time-to-market</li>
        </ul>
      </section>
      <section>
        <h2>Who This Service Is For</h2>
        <p>Our mobile hybrid app development services are suitable for organizations that prioritize speed, flexibility, and cross-platform reach, including:</p>
        <ul>
          <li>Startups validating mobile product ideas</li>
          <li>Growing businesses expanding to mobile channels</li>
          <li>Organizations with limited development timelines</li>
          <li>Teams seeking a unified mobile codebase</li>
        </ul>
      </section>
      <section>
        <quote>If you are considering a hybrid mobile application to reach users on multiple platforms efficiently, talk to our team to discuss your project requirements.</quote>
      </section>
      `,
      ctaTitle: 'Talk to Our Mobile App Team',
      ctaUrl: 'https://wa.me/6281806603068?text=Mobile%20Hybrid%20App%20Development%20Services'
    }
  ]
}