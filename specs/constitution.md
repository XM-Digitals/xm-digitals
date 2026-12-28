# SatuPintu Constitution

Project-specific rules that apply to every change. Generic Angular and TypeScript
rules live in `AGENTS.md`. These rules are absolute; where they differ from `AGENTS.md`,
this file wins.

## Architecture (Clean Architecture + Shell Layout)

### Structure

```
src/app/
├── core/                         # Pure business contracts & application services
│   ├── domain/                   # *.domain.ts — pure TS entities, types, interfaces
│   └── service/                  # *.service.ts — state (signals), use cases (ModelService, SeoService, ThemeService, UiModalService, UiToastService)
├── data/                         # Data sources, constants, DTO models, & mocks
│   ├── constant/                 # *.constant.ts — static configuration & navigation constants
│   ├── mock/                     # *.mock.ts — mock datasets for development & TDD
│   └── model/                    # *.model.ts — raw API response shapes (DTOs)
├── presentation/                 # All UI layers
│   ├── ui/                       # Stateless UI atoms/molecules (icon, modal, omni-chat, toast)
│   ├── theme/                    # Global app shell (layout, header, footer) wrapping <router-outlet />
│   └── pages/                    # Route feature groups (canonical reference: home/)
│       └── <page-group>/         # e.g. home/, chat/, api/, info/
│           ├── landing-<page-group>/  # Smart page presenter (e.g. home/landing-home, api/landing-api, info/landing-info)
│           ├── <detail-page>/    # Nested page presenter (e.g. api/detail-api)
│           ├── component/        # Section components used only by this page group
│           └── service/          # UI-only signal state used only by this page group (when needed)
├── shared/                       # Cross-cutting smart components, directives, helpers, & pipes
│   ├── component/                # Reusable modal contents & shared widgets (shared-modal, login-modal)
│   ├── directive/
│   ├── helper/
│   └── pipe/
├── app.ts
├── app.config.ts
├── app.routes.ts
└── app.routes.server.ts
```

### Dependency rule

Dependencies point inward only:

`presentation / shared → core/service → data → core/domain`

- **Canonical Reference (`presentation/pages/home/`)**: Treat `src/app/presentation/pages/home/` (together with `presentation/theme/` and `presentation/ui/`) as the golden reference implementation for the entire repository. Every new **public landing** page group (`home/`, `api/`, etc.) MUST mirror `home/` in `landing-<page-group>/` layout, lazy `loadComponent` route setup, `@defer (on viewport; hydrate on viewport)` with height-matched `.defer-placeholder` for indexable below-fold content, root-scoped `ViewEncapsulation.None` SCSS, mobile-first breakpoints, and colocated `*.spec.ts` tests.
- **Page-group exceptions**: `chat/` is a full-screen app page and does not require `@defer`; `info/landing-info` is a shared content page for multiple info routes; `api/detail-api` is the nested detail route. All still follow lazy `loadComponent`, root-scoped SCSS, mobile-first breakpoints, and colocated specs.
- **Shared info pages**: `/dokumentasi`, `/faq`, `/privacy`, and `/terms` use one `pages/info/landing-info` component selected via route `data.docType`; content lives in `INFO_DOCS_CONTENT`. Add an info page by extending `InfoModalType`, content, route, and prerender entry — do not duplicate the page group.
- **core/domain**: pure TypeScript (`*.domain.ts`). Interfaces, types, enums, and domain contracts. MUST NOT import `@angular/*`, `data/*`, `core/service/*`, or any browser/Node API.
- **data**: constants (`*.constant.ts`), mock datasets (`*.mock.ts`), and API DTO shapes (`*.model.ts`). May import types from `core/domain` only. MUST NOT import `@angular/*` or `core/service`.
- **core/service**: own all HTTP, storage, SEO, theme, modal, toast, and state access (`@Injectable({ providedIn: 'root' })`, `signal()`, `computed()`). Maps `data/model` DTOs into `core/domain` shapes. MUST NOT import from `presentation` or `shared`.
  - A service never imports a component class. `UiModalService` is generic (`open<T, D>(component: Type<T>, config?: ModalConfig<D>)`) and stores only `Type<unknown>` plus its payload (read via `injectModalData<D>()`), so `core/service` never depends on concrete modal components (just like `MatDialog`). Callers may use standard static imports, or dynamic `import()` only when a modal carries heavy dependencies.
  - `shared-modal` renders `modal.component()` dynamically via `NgComponentOutlet` with `modal.customInjector()`, so adding new modals never requires editing `shared-modal`.
- **presentation**:
  - `presentation/ui/`: stateless UI primitives (`icon`, `modal`, `omni-chat`, `toast`) receiving data via `input()` and emitting via `output()`.
  - `presentation/theme/`: global layout shell (`layout`, `header`, `footer`) rendering `<app-header />`, `<main id="main-content"><router-outlet /></main>`, `<app-footer />`, and `<app-shared-modal />`. May use `core/service`, `core/domain`, `presentation/ui`, and `shared/component`.
  - `presentation/pages/<page-group>/`: smart page presenters and dumb section components (`component/`) using `core/service`, `core/domain`, `presentation/ui`, and `shared/component`. MUST NOT call `HttpClient` or `localStorage` directly.
- **shared/component**: cross-cutting interactive components (such as `shared-modal` and `login-modal` rendered via `NgComponentOutlet`). `shared/directive`, `shared/helper`, and `shared/pipe` hold cross-cutting directives, helpers, and pipes.

### Domain and API data

- Mock data lives in `data/mock/<name>.mock.ts` and is consumed by `core/service` or page presenters until the real API exists.
- Never inject raw or unvalidated HTML strings into `[innerHTML]`. Any HTML generated from Markdown or external data MUST pass through the centralized sanitizer service (`DOMPurify` with strict allowlist) before rendering.
- Do not use `any` for data crossing a layer boundary; type it.
- Mark simulated behavior (fake login, fake payment, fake chat replies) with a `TODO(simulasi)` comment.

### Component Standards, Performance & Testing

- **Mandatory Component Decorator Settings**: Every `@Component` (including `app.ts`) MUST explicitly configure:
  - `encapsulation: ViewEncapsulation.None`
  - `changeDetection: ChangeDetectionStrategy.OnPush`
  This overrides the "do not set OnPush explicitly" default guidance.
- **Services**: singleton services use `@Injectable({ providedIn: 'root' })` and `inject()`. This overrides the `@Service` preference from the Angular default guidance.
- **Signals-First Reactivity**: Manage all component and service state using Angular Signals (`signal()`, `computed()`, `input()`, `output()`, `effect()`) so components remain fully compatible with `OnPush` and Zoneless change detection.
- **Lazy Loading & `@defer`**:
  - Every page group is lazy loaded directly via `loadComponent` in `app.routes.ts` pointing to `presentation/pages/<page-group>/landing-<page-group>/landing-<page-group>` (e.g. `pages/api/landing-api/landing-api`; nested detail routes use e.g. `pages/api/detail-api/detail-api`; shared info pages use `pages/info/landing-info/landing-info`). Create a `<page-group>.routes.ts` only when a feature group has nested child routes.
  - Content that must be indexed (section copy, footer links) has to be present in the server-rendered HTML. A plain `@defer (on viewport)` renders only its `@placeholder` on the server, so never use it for indexed content.
  - For below-the-fold sections and `app-footer`, use incremental hydration with an explicit main trigger: `@defer (on viewport; hydrate on viewport)` with `withIncrementalHydration()` enabled in `app.config.ts`. Confirm first that the installed Angular version supports it (`npm ls @angular/core`).
  - After the first use, verify once in the built SSR output (`npm run build`, then `npm run serve:ssr:satupintu`, then view-source) that the section's text and links are in the HTML.
  - Always provide a height-matched `@placeholder` to prevent CLS.
  - Use `@defer (when ...)` or `@defer (on idle)` for modals, toasts, and floating chat widgets (these are not indexed content).
- **File & Folder Hygiene**:
  - Keep `*.spec.ts` next to their source files so Vitest (`npm test`) stays green at every step.
  - Do not keep empty folders; create folders only when they contain files.
  - Templates and styles always live in separate files (`templateUrl` / `styleUrl`). Never write inline `template:` or `styles:`.

## UI & Styling

### Encapsulation & Root-Scoping Rules (CRITICAL)

- Because every component uses `encapsulation: ViewEncapsulation.None`, Angular outputs global CSS.
- **Strict Root Scoping**: Every component `.scss` file MUST wrap 100% of its rules inside its exact component tag selector (e.g., `app-hero-section { ... }`, `app-header { ... }`). Never leave un-scoped top-level classes in a component stylesheet.
- **Forbidden Selectors**: NEVER use `:host`, `:host-context(...)`, or `::ng-deep` anywhere in component `.scss` files (they have no effect under `ViewEncapsulation.None`).
- **Host Display**: Set `display: block; width: 100%; min-width: 0;` (or `display: contents;` for fixed overlay wrappers like `app-modal`, `app-toast`, `app-omni-chat`) directly on the component's root tag selector.

### Mobile-First & Responsive Layout

- **Strict Mobile-First**: Write all base CSS rules for narrow mobile viewports (`< 640px`) first without media queries, then scale up progressively using `@media (min-width: 640px)`, `@media (min-width: 768px)`, and `@media (min-width: 1024px)`.
- **Zero Horizontal Overflow**: Always apply `min-width: 0` (and `max-width: 100%` / `overflow-x: auto` where needed) on CSS Grid and Flexbox children containing text, code blocks, or tables so layouts never overflow on `360px` mobile screens.

### Tokens, Theme & Primitives

- Styling is SCSS only. No Tailwind, CSS frameworks, or external UI component libraries.
- Design tokens (colors, radius, fonts, spacing) are CSS custom properties in `src/styles.scss`. Dark mode overrides variables under `html.dark` in `src/styles.scss`.
- Component SCSS must not contain `.dark` selectors and must not hard-code theme colors—always reference `var(--...)` tokens. Surfaces that stay dark in both themes (console terminal, toast, chat modal header) use shared role-based tokens (such as `--surface-dark`, `--surface-dark-border`, `--surface-dark-text`) defined once in `src/styles.scss` and reused by every such component, never hard-coded hex values or per-component duplicates.
- Shared utility/primitive classes live in `src/styles/_primitives.scss` (`.container-xl`, `.pill-badge`, `.section-heading-md`, `.body-copy`, `.brand-logo`, etc.). Never duplicate or redefine global primitive classes inside component `.scss` files.
- No static inline `style` attributes in HTML templates. Only dynamic values via `[style.<property>]`.
- Icons are inline SVG rendered by one `Icon` component (`app-icon`) using Lucide path data (keep the ISC attribution comment).
- Modals are built on the native `<dialog>` element (`showModal()`) via `app-modal` in an SSR-safe way.
- Fonts come from Google Fonts, loaded with `preconnect` and `display=swap`.

## Rendering

- Configure per-route rendering strategy in `src/app/app.routes.server.ts` using `RenderMode`.
- Static content pages → Prerender (SSG). Dynamic or per-user pages → Server (SSR). Client-only pages → Client.
- Shared info routes (`/dokumentasi`, `/faq`, `/privacy`, `/terms`) are prerendered through `pages/info/landing-info` + route `data.docType`.
- Auth/private/user-specific pages MUST NOT be prerendered; use `RenderMode.Client` or SSR as appropriate, set `noindex`, and never render user data or tokens into static HTML or `TransferState`.
- Before using any `RenderMode` value, check the names actually exported by the installed `@angular/ssr` version and the existing contents of `app.routes.server.ts`. Do not guess API names.

## SEO & Structured Data

- A single `SeoService` in `core/service/seo.service.ts` manages title, meta description, canonical URL, `noindex`, and all JSON-LD via `inject(DOCUMENT)`. Components never build JSON-LD or meta tags manually.
- Every public, indexable page must set a title, a meta description, and a canonical URL.
- Canonical URL, `og:url`, and JSON-LD URLs follow the trailing-slash convention (e.g. `/api/`, `/api/<slug>/`, `/chat/`, `/faq/`). `routerLink` paths stay non-trailing-slash so the address bar remains `/api`. Always build these values through `SeoService` so the convention stays consistent.
- Pages that should not be indexed (login, dashboards, other private pages) must set `noindex` and must not emit JSON-LD.
- Apply the `modern-web-guidance` skill: semantic HTML, WCAG AA accessibility, performance.

## Browser APIs & Portability

- Browser-only APIs (`window`, `localStorage`, `matchMedia`, `ResizeObserver`, `IntersectionObserver`, `requestAnimationFrame`) run inside `afterNextRender()` or `isPlatformBrowser()` and clean up via `DestroyRef`.
- Animations respect `prefers-reduced-motion`.
- The theme preference is owned by `ThemeService`. It reads `localStorage` and `matchMedia` for the theme only in the browser, inside `afterNextRender()`, never in the constructor or during server rendering.
- Templates must not branch on the theme (no `@if (theme.isDark())` that swaps markup, icons, or `aria-label` text). The first client render must match the server HTML, or hydration fails. Render both variants (for example both the sun and the moon icon) and control their visibility via CSS custom properties (`--theme-icon-sun-display`, `--theme-icon-moon-display`) driven by `html.dark` in `src/styles.scss` (never put `.dark` inside component `.scss`). Use a static `aria-label` (for example "Ganti tema") with `aria-pressed` when the state must be announced.
- Do not use OS- or Node.js-specific APIs (`fs`, `path`, Node `crypto`) in application or component code. Use official Angular abstractions (`afterNextRender()`, `HttpClient`, `DOCUMENT`).
- The Angular app must stay portable across Cloudflare Pages/Workers and other static/SSR hosts. Auth backend/admin constraints are defined in Section 7 (Supabase + API Gateway on Cloudflare; no GCP/AWS in MVP without ADR).

## Dependencies

- Do not add a dependency without stating the reason in the plan and getting approval first. Prefer built-in TypeScript/Angular features over a new package.

## Prototype Fidelity

- A prototype in `specs/local/` is the single source of truth for the copy, structure, order, and design of the page it covers. Read it section by section.
- Never write text or data (headings, labels, model names, prices, numbers) that is not in the prototype. If something is missing, ask; do not invent it.
- A prototype is a visual reference only. Never copy its CDN scripts, Tailwind, inline `onclick` handlers, or global JavaScript into the app.
- After finishing each page or section, run `node scripts/check-content.mjs specs/local/<page>.html src/app` (for example `specs/local/home.html`) and resolve every line under "ONLY IN APP": remove it, or ask the developer to confirm it. Report "MISSING IN APP" lines that are not simply caused by values split across interpolation.

## Security & Zero-Trust Policy (IDE-Agnostic Constitution)

> **MANDATORY FOR ALL AI AGENTS & DEVELOPERS:** Aturan di bawah ini berlaku mutlak terlepas dari IDE atau AI assistant yang digunakan.

### 1. Larangan Akses File Sensitif & Credential
- **DILARANG KERAS** membaca, membuka, mem-parse, atau menampilkan isi file environment dan rahasia: `.env`, `.env.*` (kecuali `.env.example`), `.dev.vars`, `*.pem`, `*.key`, `*.cert`, `credentials.json`, atau file konfigurasi lokal yang berisi secret.
- **DILARANG** menjalankan perintah terminal untuk menginspeksi environment/secret seperti `cat .env`, `printenv`, `env`, `echo $SECRET`, atau `wrangler secret list`.
- **DILARANG** menyisipkan, me-log, atau menuliskan API key, token, password, atau secret ke dalam kode sumber, komentar, file test (`.spec.ts`), maupun output chat.
- Jika membutuhkan variabel environment baru, AI agent **HANYA** boleh menambahkan nama key dengan nilai placeholder kosong/dummy di `.env.example` dan meminta developer mengisinya secara manual.

### 2. Batas Keamanan Client-Side Angular (Frontend Boundary)
- Kode Angular berjalan di browser publik; **TIDAK BOLEH** ada secret key (LLM provider API key, admin secret, database credential, service role key) di dalam `src/environments/`, service, maupun komponen.
- Seluruh request ke model AI, auth, atau API eksternal yang membutuhkan secret key **WAJIB** melewati **API Gateway (Cloudflare Worker)**; frontend DILARANG memanggil backend/Supabase langsung.
- Pastikan `.env`, `.env.*`, `.dev.vars`, dan `.wrangler/` selalu tercatat di `.gitignore`. Dilarang melakukan `git add -f` pada file rahasia.

### 3. Sanitasi XSS & Keamanan Rendering Output AI (`/chat`)
- **DILARANG** menggunakan `DomSanitizer.bypassSecurityTrustHtml()`, `bypassSecurityTrustScript()`, `bypassSecurityTrustUrl()`, atau `bypassSecurityTrustResourceUrl()` kecuali melalui fungsi sanitasi terpusat yang telah diaudit.
- Semua respons teks/Markdown dari AI yang dirender ke DOM (`[innerHTML]`) **WAJIB** disanitasi terlebih dahulu (menggunakan library seperti `DOMPurify` dengan allowlist tag HTML yang ketat) untuk mencegah serangan **Stored/Reflected XSS** maupun **Prompt-Injection XSS**.
- **Proteksi Markdown Exfiltration:** Saat merender Markdown dari output AI, blokir atau sanitasi URL berbahaya (`javascript:`, `data:text/html`) dan batasi pemuatan gambar eksternal tak dikenal (`![img](https://...)`) yang dapat dimanfaatkan untuk membocorkan konteks percakapan melalui query parameter.
- Gunakan property binding standar Angular (`{{ value }}`, `[textContent]`) sebagai default untuk input user.

### 4. Manajemen Sesi, Token & Privasi Data
- **DILARANG** menyimpan token autentikasi (access/refresh token, JWT, dsb.) di `localStorage`, `sessionStorage`, `IndexedDB`, atau `TransferState` untuk auth user. Auth user WAJIB memakai cookie `HttpOnly; Secure; SameSite=Lax` yang di-set oleh API Gateway (Cloudflare Worker).
- **DILARANG** mencetak data sensitif pengguna, header `Authorization`, token sesi, atau isi prompt penuh ke `console.log` / `console.error` pada build production.
- Semua tautan eksternal yang menggunakan `target="_blank"` **WAJIB** menyertakan atribut `rel="noopener noreferrer"` untuk mencegah *tabnabbing*.

### 5. Keamanan SSR & Isolasi State (`outputMode: server`)
- **DILARANG** menyimpan state spesifik pengguna (user session, auth headers, chat history) di variabel global/module-level di luar siklus hidup Angular Dependency Injection, untuk mencegah kebocoran data antar-pengguna (*cross-request state pollution*) saat Server-Side Rendering.
- Akses ke API khusus browser (`window`, `document`, `localStorage`, `navigator`) **WAJIB** dibungkus dengan `isPlatformBrowser(this.platformId)` atau `afterNextRender()`.

### 6. Catatan Fase MVP (CI/CD Exception)
- Selama fase MVP, eksekusi `npm test` pada `.github/workflows/deploy.yml` dinonaktifkan sementara untuk mempercepat iterasi deploy. AI agent **tidak boleh** mengaktifkan ulang step unit test di workflow CI/CD tanpa instruksi eksplisit dari tech lead, namun tetap wajib menjaga agar aplikasi lolos `npm run build` tanpa error.

### 7. Integrasi User & Auth (MANDATORY)

- Semua request auth frontend WAJIB melalui **API Gateway (Cloudflare Worker)** di origin **`https://api.satupintu.ai`** dengan prefix `/api/v1/*` (cross-origin dari `https://satupintu.ai`). Frontend DILARANG memanggil Supabase/Go backend langsung dan DILARANG menaruh Supabase URL/key di bundle frontend.
- Karena cross-origin, semua request wajib menyertakan credentials (`HttpClient` `withCredentials: true` / `fetch` `credentials: 'include'`) dan hanya boleh ke origin API Gateway yang terdaftar. CORS wajib allowlist origin FE + credentials; `Access-Control-Allow-Origin: *` dengan credentials DILARANG. Pengaturan credentials/CORS dipusatkan di HTTP/auth service + interceptor, bukan per komponen.
- Cookie sesi di-set API Gateway di host `api.satupintu.ai`; FE DILARANG mencoba membaca atau menulis cookie auth/CSRF lintas origin dari JavaScript.
- Kontrak API Gateway bersifat cookie-only: frontend TIDAK menerima, membaca, atau menyimpan access/refresh token. Token dari Supabase/backend hanya diterima API Gateway di sisi server lalu diubah menjadi cookie HttpOnly.
- CSRF: cookie `__Host-sp_csrf` berada di host API Gateway dan tidak bisa dibaca JS FE lintas origin. Token CSRF WAJIB diperoleh dari response/endpoint API Gateway, disimpan hanya di memori (bukan `localStorage`/`sessionStorage`/`IndexedDB`/`TransferState`), dan dikirim lewat header `X-CSRF-Token` untuk request state-changing. Jangan menaruh token CSRF di URL/HTML.
- Backend auth MVP: Supabase Auth + Supabase Postgres; MFA wajib **TOTP native Supabase**. Tidak ada GCP/AWS atau provider baru tanpa ADR.
- Alur user: register tidak auto-login; email verification wajib; login = password + TOTP; forgot/reset mengikuti kontrak API Gateway. Pending state MFA tidak boleh menyimpan token di JavaScript.
- Route auth/user console (login, daftar, verifikasi, reset password) WAJIB `noindex`, tidak boleh di-prerender dengan data user, dan tidak boleh memuat token di HTML/`TransferState`.
- Semua HTTP auth terpusat di `core/service` (mis. `AuthService`) beserta interceptor credentials/CSRF; component/page DILARANG memanggil `HttpClient` auth secara langsung.
- Refresh token ditangani terpusat dengan single-flight saat menerima `401`; logout WAJIB memanggil backend, bukan hanya membersihkan state frontend.
- Route guard hanya untuk UX; jangan percaya data otorisasi di client. Data user diambil dari `GET https://api.satupintu.ai/api/v1/user`.
- Data user hardcoded/simulasi harus ditandai `TODO(simulasi)` dan hanya diganti setelah endpoint resmi tersedia.
- DILARANG menampilkan password, TOTP, token, cookie, atau data sensitif di log, error, analytics, atau URL. Error auth ditampilkan lewat interpolasi teks, bukan HTML.
- Admin console adalah sistem terpisah (domain terpisah + Cloudflare Zero Trust Access) dan TIDAK boleh dimasukkan ke aplikasi frontend user ini.
- Dokumen arsitektur/security tim BE disimpan di repositori privat terpisah dan TIDAK boleh di-commit ke repo frontend ini.
- Semua penyimpangan dari aturan ini wajib melalui ADR yang disetujui manusia.

## Verification

- Before finishing any task, run `npm run build` (and `npm test` when modifying existing tested components; during MVP, CI/CD runs `npm run build` only).
- There must be no TypeScript errors and no SSR hydration errors.