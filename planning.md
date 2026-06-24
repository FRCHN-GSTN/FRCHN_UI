# Project Plan: Modern UI/UX Dashboard (Sneat-Inspired)

Rencana pengembangan antarmuka dashboard admin modern menggunakan Bootstrap 5, palet warna kustom, dan optimasi performa.

---

## 1. Spesifikasi Desain & Teknologi

### Teknologi Utama
- **CSS Framework:** Bootstrap 5
- **Typography:**
  - **Headings (Judul/Brand):** Puritan
  - **Body & Data (Tabel/Metrik):** Inter / System-ui
- **Icons:** 4 sets of Icons – FontAwesome, Bootstrap, Feather, Material Icons (1512 SVG Icons)

### Palet Warna (Custom Theme)
- **Primary / Dominant Dark:** `#091413` (Teal-hitam) - Digunakan untuk teks gelap, latar dark-mode.
- **Secondary Dark:** `#285A48` (Hijau tua) - Digunakan untuk header, sidebar active state, accent solid.
- **Medium Accent:** `#408A71` (Teal sedang) - Digunakan untuk border focus, status active, hover state.
- **Primary Light Accent:** `#B0E4CC` (Mint muda) - Digunakan untuk CTA buttons, badges, highlights.

---

## 2. Fitur Utama (Key Features)
- **HTML5 & CSS3**
- **Bootstrap 5** (Menggunakan Bootstrap 5, disesuaikan dari Tailwind v4)
- **Side Navigation Bar**
- **Light & Dark Modes**
- **Multilevel Dropdown Menu Bar**
- **Burger Menu**
- **100+ sets of UI Components**
- **35 sets of Plugins**
- **W3C Validated HTML Pages**
- **Interactive Graphs & Charts**
- **10+ Modules** – Form, Charts, Forms, Icons, Maps, Widgets, etc.
- **7 Authentication Page with 3 Different Layouts**
- **Ecommerce App**
- **40+ Components**
- **20+ Utilities**
- **Grid & List View**
- **2 Error Pages** – 404, 500
- **Accordion**
- **Avatar**
- **Carousel**
- **Grid**
- **Thoughtfully Redesigned Popular Plugins**
- **4 sets of Icons** – FontAwesome, Bootstrap, Feather, Material Icons
- **1512 SVG Icons**
- **Full-width & Classic Layouts**
- **Call-to-Action Buttons**
- **On-Hover Effects**
- **Gulp-Based Workflow**
- **Easy Documentation**
- **Clean Codebase**
- **Multipage Design**
- **Fully Responsive**
- **SEO-Friendly**
- **Sass-supported Codebase**
- **Cross-Browser Compatible**
- **Page-Speed-Optimized**

---

## 3. Playground Layout (Layout Playground)
- **Theme Modes** – Light, Dark & Auto
- **Text Direction** – LTR or RTL
- **Fluid Layout Toggle**
- **4 Navigation Menu** – Vertical, Top, Combo, & Double-Top
- **4 Vertical Navbar Style** – Transparent, Vibrant, Card, Inverted

---

## 4. Paket Rilis (In the Box)
- **HTML Pages**
- **All demo images**
- **JavaScript source files**
- **HTML and CSS files**
- **Libraries & Plugins**

---

## 5. Pustaka & Plugin (Libraries & Plugins)
- **Bootstrap 5**
- **jQuery**
- **Google Fonts** (Puritan & Inter)

---

## 6. Struktur Komponen Dashboard (Sneat-Inspired)

### A. Layout Utama (Shell)
- **Sidebar Navigation:** Collapsible vertical menu, clean style (tanpa border kaku).
- **Floating Navbar:** Menggunakan efek glassmorphism (`backdrop-filter: blur`), profil user, notifikasi, dan search bar.
- **Content Area:** Grid responsive untuk widgets dan charts.

### B. Komponen Prioritas
1. **Header & Sidebar Navigation** (Responsif & Toggleable)
2. **Statistik Widgets / Cards** (Ikon melingkar transparan + Persentase status)
3. **Interactive Charts** (ApexCharts dengan custom theme warna hijau-mint)
4. **Clean Data Table** (Striped, responsive, dengan badge status kustom)
5. **Modern Form & Inputs** (Focus ring `#408A71`, rounded corners)

---

## 7. Phase Pembuatan (Development Roadmap)

### Phase 1: Foundation & Boilerplate
> **Tujuan:** Setup dasar proyek, struktur folder, dan design system global.

- [ ] **1.1** Buat struktur direktori proyek (`assets/css`, `assets/js`, `assets/img`, `html/`, `html-starter/`)
- [ ] **1.2** Setup `index.html` sebagai redirect ke halaman utama
- [ ] **1.3** Buat `assets/css/main.css` dengan custom variables Bootstrap 5 (custom colors, font Puritan & Inter, spacing, shadows, border-radius)
- [ ] **1.4** Buat `assets/js/config.js` untuk konfigurasi template
- [ ] **1.5** Buat `assets/js/main.js` dengan inisialisasi sidebar toggle, dark/light mode switcher, dan utility global
- [ ] **1.6** Setup Google Fonts (Puritan + Inter) dan CDN Bootstrap 5
- [ ] **1.7** Setup 4 sets icon CDN (FontAwesome, Bootstrap Icons, Feather, Material Icons)
- [ ] **1.8** Buat `planning.md` sebagai dokumentasi proyek

---

### Phase 2: Layout Shell & Navigation System
> **Tujuan:** Membangun kerangka layout utama yang reusable di semua halaman.

- [ ] **2.1** Buat template shell HTML dasar (sidebar + navbar + content area)
- [ ] **2.2** Implementasi Sidebar Navigation (vertical, collapsible, multilevel dropdown)
- [ ] **2.3** Implementasi Floating Navbar (glassmorphism, search, profil, notifikasi)
- [ ] **2.4** Implementasi Burger Menu & Mobile Responsive Overlay
- [ ] **2.5** Implementasi Dark/Light/Auto Theme Switcher
- [ ] **2.6** Implementasi Text Direction toggle (LTR/RTL)
- [ ] **2.7** Implementasi Fluid Layout Toggle
- [ ] **2.8** Implementasi 4 Navigation Menu variants (Vertical, Top, Combo, Double-Top)
- [ ] **2.9** Implementasi 4 Vertical Navbar Styles (Transparent, Vibrant, Card, Inverted)
- [ ] **2.10** Implementasi Breadcrumbs component

---

### Phase 3: Core UI Components
> **Tujuan:** Membangun library komponen UI dasar yang digunakan di seluruh halaman.

- [ ] **3.1** Stat Cards / Metrics Widgets (ikon melingkar transparan + persentase status)
- [ ] **3.2** Call-to-Action Buttons (berbagai ukuran, warna, state)
- [ ] **3.3** Badges & Tags
- [ ] **3.4** Avatar components
- [ ] **3.5** Alert / Toast notifications
- [ ] **3.6** Modal (basic, scrolling, centered)
- [ ] **3.7** Accordion
- [ ] **3.8** Progress Bar
- [ ] **3.9** Pagination UI
- [ ] **3.10** Dropdown Menu
- [ ] **3.11** Carousel / Slider
- [ ] **3.12** On-Hover Effects (cards, buttons, images)
- [ ] **3.13** Grid & List View toggle component

---

### Phase 4: Forms & Inputs
> **Tujuan:** Membuat koleksi form lengkap (Horizontal & Vertical layouts).

- [ ] **4.1** Vertical Form Layout (basic inputs, textareas, selects)
- [ ] **4.2** Horizontal Form Layout
- [ ] **4.3** Form Validation states (success, error, warning)
- [ ] **4.4** Custom Checkboxes, Radios, Switches
- [ ] **4.5** Input Groups (prepend, append)
- [ ] **4.6** Date/Time pickers
- [ ] **4.7** File Upload input
- [ ] **4.8** Range Slider
- [ ] **4.9** Contact Form UI

---

### Phase 5: Data Display Components
> **Tujuan:** Komponen untuk menampilkan data (tabel, grafik, widget).

- [ ] **5.1** Data Table (striped, responsive, badge status kustom, sorting)
- [ ] **5.2** Interactive Charts (ApexCharts: Line, Bar, Area, Donut, Pie)
- [ ] **5.3** Widgets (weather, calendar, recent activity, etc.)
- [ ] **5.4** Maps integration placeholder

---

### Phase 6: Authentication Pages (7 Halaman, 3 Layouts)
> **Tujuan:** 7 halaman autentikasi dengan 3 tata letak berbeda.

**Layout 1: Centered Card**
- [ ] **6.1** Login
- [ ] **6.2** Register
- [ ] **6.3** Forgot Password
- [ ] **6.4** Reset Password

**Layout 2: Split Screen (Gambar + Form)**
- [ ] **6.5** Login Split
- [ ] **6.6** Register Split

**Layout 3: Cover / Full Background**
- [ ] **6.7** Login Cover

---

### Phase 7: Dashboard Pages
> **Tujuan:** Halaman-halaman utama dashboard admin.

- [ ] **7.1** Dashboard Analytics (stat cards + charts + table)
- [ ] **7.2** Dashboard Ecommerce (products, orders, revenue charts)
- [ ] **7.3** Dashboard CRM (contacts, deals, pipeline)
- [ ] **7.4** Dashboard Projects (tasks, team, timeline)

---

### Phase 8: Application Pages
> **Tujuan:** Halaman aplikasi fungsional (Ecommerce, dll).

- [ ] **8.1** Product List (Grid View)
- [ ] **8.2** Product List (List View)
- [ ] **8.3** Product Detail
- [ ] **8.4** Shopping Cart
- [ ] **8.5** Checkout
- [ ] **8.6** Order List
- [ ] **8.7** Invoice Page

---

### Phase 9: Extended UI Pages
> **Tujuan:** Halaman demo komponen extended.

- [ ] **9.1** Accordion Page
- [ ] **9.2** Alerts / Toasts Page
- [ ] **9.3** Buttons Page
- [ ] **9.4** Cards Page
- [ ] **9.5** Carousel Page
- [ ] **9.6** Forms Page (Horizontal & Vertical)
- [ ] **9.7** Modals Page
- [ ] **9.8** Pagination Page
- [ ] **9.9** Progress Bar Page
- [ ] **9.10** Tables Page

---

### Phase 10: Error & Utility Pages
> **Tujuan:** Halaman error dan utility pendukung.

- [ ] **10.1** Error 404 Page
- [ ] **10.2** Error 500 Page
- [ ] **10.3** Maintenance Page (opsional)

---

### Phase 11: Layout Playground & Variants
> **Tujuan:** Implementasi fitur playground untuk kustomisasi layout.

- [ ] **11.1** Theme Modes toggle (Light, Dark, Auto)
- [ ] **11.2** Text Direction toggle (LTR / RTL)
- [ ] **11.3** Fluid Layout Toggle
- [ ] **11.4** 4 Navigation Menu previews (Vertical, Top, Combo, Double-Top)
- [ ] **11.5** 4 Vertical Navbar Style previews (Transparent, Vibrant, Card, Inverted)

---

### Phase 12: Responsive Testing & Optimization
> **Tujuan:** Pengujian lintas perangkat dan optimasi performa.

- [ ] **12.1** Test semua halaman di Mobile (320px - 480px)
- [ ] **12.2** Test semua halaman di Tablet (768px - 1024px)
- [ ] **12.3** Test semua halaman di Desktop (1280px - 1920px)
- [ ] **12.4** Test Cross-Browser (Chrome, Firefox, Safari, Edge)
- [ ] **12.5** Validasi W3C HTML
- [ ] **12.6** Optimasi kecepatan halaman (minifikasi CSS/JS, kompresi gambar)
- [ ] **12.7** Audit SEO (meta tags, semantic HTML, heading hierarchy)

---

### Phase 13: Final Documentation & Packaging
> **Tujuan:** Dokumentasi akhir dan packaging rilis.

- [ ] **13.1** Tulis dokumentasi penggunaan template
- [ ] **13.2** Bersihkan kode (remove unused code, konsistensi formatting)
- [ ] **13.3** Buat file `README.md` dengan instruksi instalasi
- [ ] **13.4** Packaging final (struktur folder rapi, semua aset terkumpul)

---

## 8. Target Halaman (46 HTML Pages)

| No | Halaman | Folder / Path | Fase |
|----|---------|---------------|------|
| 1 | `index.html` (Redirect) | `/` | Phase 1 |
| 2 | Login (Centered) | `/html/auth/login.html` | Phase 6 |
| 3 | Register (Centered) | `/html/auth/register.html` | Phase 6 |
| 4 | Forgot Password | `/html/auth/forgot-password.html` | Phase 6 |
| 5 | Reset Password | `/html/auth/reset-password.html` | Phase 6 |
| 6 | Login (Split) | `/html/auth/login-split.html` | Phase 6 |
| 7 | Register (Split) | `/html/auth/register-split.html` | Phase 6 |
| 8 | Login (Cover) | `/html/auth/login-cover.html` | Phase 6 |
| 9 | Dashboard Analytics | `/html/dashboards/analytics.html` | Phase 7 |
| 10 | Dashboard Ecommerce | `/html/dashboards/ecommerce.html` | Phase 7 |
| 11 | Dashboard CRM | `/html/dashboards/crm.html` | Phase 7 |
| 12 | Dashboard Projects | `/html/dashboards/projects.html` | Phase 7 |
| 13 | Product List (Grid) | `/html/ecommerce/product-grid.html` | Phase 8 |
| 14 | Product List (List) | `/html/ecommerce/product-list.html` | Phase 8 |
| 15 | Product Detail | `/html/ecommerce/product-detail.html` | Phase 8 |
| 16 | Shopping Cart | `/html/ecommerce/cart.html` | Phase 8 |
| 17 | Checkout | `/html/ecommerce/checkout.html` | Phase 8 |
| 18 | Order List | `/html/ecommerce/orders.html` | Phase 8 |
| 19 | Invoice | `/html/ecommerce/invoice.html` | Phase 8 |
| 20 | Accordion | `/html/extended-ui/accordion.html` | Phase 9 |
| 21 | Alerts / Toasts | `/html/extended-ui/alerts.html` | Phase 9 |
| 22 | Buttons | `/html/extended-ui/buttons.html` | Phase 9 |
| 23 | Cards | `/html/extended-ui/cards.html` | Phase 9 |
| 24 | Carousel | `/html/extended-ui/carousel.html` | Phase 9 |
| 25 | Forms (Vertical/Basic) | `/html/extended-ui/forms.html` | Phase 9 |
| 26 | Modals | `/html/extended-ui/modals.html` | Phase 9 |
| 27 | Pagination | `/html/extended-ui/pagination.html` | Phase 9 |
| 28 | Progress Bar | `/html/extended-ui/progress.html` | Phase 9 |
| 29 | Tables | `/html/extended-ui/tables.html` | Phase 9 |
| 30 | Timeline | `/html/extended-ui/timeline.html` | Phase 3 |
| 31 | Advanced Forms | `/html/extended-ui/advanced-forms.html` | Phase 4 |
| 32 | Error 404 | `/html/errors/404.html` | Phase 10 |
| 33 | Error 500 | `/html/errors/500.html` | Phase 10 |
| 34 | Layout - Vertical Menu | `/html/vertical-menu-template-no-customizer/layout-vertical.html` | Phase 2 |
| 35 | Layout - Top Menu | `/html/vertical-menu-template-no-customizer/layout-top.html` | Phase 2 |
| 36 | Layout - Combo Menu | `/html/vertical-menu-template-no-customizer/layout-combo.html` | Phase 2 |
| 37 | Layout - Double-Top Menu | `/html/vertical-menu-template-no-customizer/layout-double-top.html` | Phase 2 |
| 38 | Layout - Transparent Navbar | `/html/vertical-menu-template-no-customizer/layout-transparent-navbar.html` | Phase 2 |
| 39 | Layout - Vibrant Navbar | `/html/vertical-menu-template-no-customizer/layout-vibrant-navbar.html` | Phase 2 |
| 40 | Layout - Card Navbar | `/html/vertical-menu-template-no-customizer/layout-card-navbar.html` | Phase 2 |
| 41 | Layout - Inverted Navbar | `/html/vertical-menu-template-no-customizer/layout-inverted-navbar.html` | Phase 2 |
| 42 | Account Settings | `/html/vertical-menu-template-no-customizer/settings.html` | Phase 11 |
| 43 | Help Center | `/html/vertical-menu-template-no-customizer/help-center.html` | Phase 11 |
| 44 | Kanban Board App | `/html/apps/kanban.html` | Phase 11 |
| 45 | Calendar App | `/html/apps/calendar.html` | Phase 11 |
| 46 | Layout Playground | `/html/vertical-menu-template-no-customizer/playground.html` | Phase 11 |
| 47 | Documentation | `/html/vertical-menu-template-no-customizer/documentation.html` | Phase 13 |
