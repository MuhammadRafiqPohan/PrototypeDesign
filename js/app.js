/**
 * KINETA Mobilitas — Interactive Prototype Controller
 * Stack: Alpine.js + GSAP ScrollTrigger + Motion + Lenis + Lucide
 * Performance: GPU-accelerated animations ONLY (transform & opacity)
 */

window.kinetaApp = function kinetaApp() {
  return {
    activeSection: 'beranda',
    scrolled: false,
    mobileMenuOpen: false,

    // Fleet filtering & pricing state
    fleetCategory: 'Semua',
    billingMode: 'harian',

    // Interactive Rental Business Process Roadmap state (1..6)
    activeRoadmapStep: 1,
    roadmapSteps: [
      {
        step: 1,
        code: '01',
        phase: 'Pra-Reservasi',
        title: 'Pemilihan Armada & Simulasi Tarif Instan',
        sla: '± 60 Detik',
        owner: 'Pelanggan via Web / Aplikasi',
        summary:
          'Pelanggan memilih kategori kendaraan, durasi sewa, titik serah terima, serta skema lepas kunci atau pengemudi dengan rincian biaya transparan.',
        checklist: [
          'Filter real-time ketersediaan unit di 14 kota hub',
          'Kalkulasi otomatis tarif harian/bulanan all-inclusive',
          'Opsi tambahan asuransi ekstra & layanan antar-jemput',
        ],
      },
      {
        step: 2,
        code: '02',
        phase: 'Verifikasi Digital',
        title: 'Verifikasi Identitas Elektronik (e-KYC)',
        sla: '± 90 Detik',
        owner: 'Sistem Biometrik KINETA',
        summary:
          'Validasi e-KTP, SIM A aktif, dan pencocokan biometrik wajah secara instan tanpa penahanan dokumen fisik maupun survei manual.',
        checklist: [
          'Enkripsi data identitas berstandar keamanan perbankan',
          'Verifikasi otomatis keabsahan SIM A untuk lepas kunci',
          'Jalur ekspres korporat bagi akun perusahaan terdaftar',
        ],
      },
      {
        step: 3,
        code: '03',
        phase: 'Kesepakatan & Pembayaran',
        title: 'Kontrak Digital & Pembayaran Terintegrasi',
        sla: 'Instan',
        owner: 'Portal Pembayaran KINETA',
        summary:
          'Penandatanganan perjanjian sewa elektronik yang sah secara hukum disertai pembayaran fleksibel melalui VA, QRIS, kartu, atau invoice B2B.',
        checklist: [
          'Kontrak digital ringkas dengan cakupan asuransi jelas',
          'Pembayaran Virtual Account, QRIS, & termin korporat',
          'Penerbitan faktur pajak otomatis bagi klien bisnis',
        ],
      },
      {
        step: 4,
        code: '04',
        phase: 'Pra-Jalan & Serah Terima',
        title: 'Audit 64-Titik & Aktivasi Kunci Digital',
        sla: '< 3 Menit',
        owner: 'Tim Teknis Hub & Aplikasi',
        summary:
          'Teknisi memastikan kondisi ban, rem, sanitasi kabin, dan daya baterai >90%. Pelanggan membuka mobil langsung memakai smartphone atau menerima pengantaran.',
        checklist: [
          'Laporan foto kondisi awal 360° tersimpan di aplikasi',
          'Aktivasi Kunci Digital NFC/BLE & pra-pendinginan kabin',
          'Opsi pengantaran langsung ke bandara, kantor, atau rumah',
        ],
      },
      {
        step: 5,
        code: '05',
        phase: 'Selama Masa Sewa',
        title: 'Perjalanan Aktif & Dukungan Telemetri 24/7',
        sla: 'Siaga 24/7',
        owner: 'Pusat Komando Telemetri',
        summary:
          'Pemantauan kesehatan kendaraan secara real-time selama perjalanan, akses pengisian daya SPKLU mitra, serta jaminan unit pengganti darurat.',
        checklist: [
          'Integrasi navigasi lokasi pengisian cepat SPKLU terdekat',
          'Bantuan darurat di jalan & unit pengganti maksimal 2 jam',
          'Perpanjangan durasi sewa satu klik langsung dari ponsel',
        ],
      },
      {
        step: 6,
        code: '06',
        phase: 'Pasca-Sewa',
        title: 'Pengembalian Fleksibel & Rilis Deposit Otomatis',
        sla: '± 5 Menit',
        owner: 'Hub Pengembalian / Kurir',
        summary:
          'Unit dikembalikan di hub KINETA mana pun atau dijemput kurir. Inspeksi cepat menerbitkan berita acara digital, laporan emisi, dan rilis deposit.',
        checklist: [
          'Pencocokan kondisi akhir transparan berbasis foto awal',
          'Ringkasan perjalanan & laporan penghematan emisi CO₂',
          'Pengembalian dana deposit otomatis tanpa tunggu lama',
        ],
      },
    ],

    // Technology Module Switcher state
    activeTechIndex: 0,
    techModules: [
      {
        id: 'booking',
        step: '01',
        title: 'Pemesanan Instan & Verifikasi Biometrik',
        telemetryLabel: 'Waktu Persetujuan Rata-Rata',
        telemetryValue: '42 Detik',
        battery: '98,6% SoH',
        climate: '21,0° C Siap',
        keyStatus: 'e-KYC Terverifikasi',
      },
      {
        id: 'digital-key',
        step: '02',
        title: 'Kunci Digital & Akses Tanpa Kontak',
        telemetryLabel: 'Keandalan Akses Offline',
        telemetryValue: '99,97%',
        battery: '99,1% SoH',
        climate: 'Pra-Dingin Aktif',
        keyStatus: 'NFC / UWB Aktif',
      },
      {
        id: 'telemetry',
        step: '03',
        title: 'Telemetri Prediktif & Manajemen Armada',
        telemetryLabel: 'Parameter Dipantau / Detik',
        telemetryValue: '128 Sensor',
        battery: 'Diagnostik Prima',
        climate: 'Kabin Optimal',
        keyStatus: 'GPS & SoH Terhubung',
      },
    ],

    // Booking / Tariff Simulator Modal State
    modalOpen: false,
    bookingConfirmed: false,
    selectedVehicleId: 'ioniq-5',
    selectedSolutionTitle: '',
    rentalDays: 3,
    withDriver: false,
    pickupHub: 'SCBD Jakarta Selatan',
    customerName: '',
    customerWhatsapp: '',

    // Footer corporate catalog form state
    footerEmail: '',
    footerSubmitted: false,

    vehicles: [
      {
        id: 'ioniq-5',
        name: 'Hyundai Ioniq 5 Signature Long Range',
        category: 'Listrik (EV)',
        tagline: 'Crossover Elektrik Futuristik',
        image: 'images/fleet-ev-crossover.jpg',
        priceDaily: 1350000,
        priceMonthly: 24500000,
        powertrain: '100% Listrik',
        range: '481 km',
        charging: '18 mnt (10-80% DC)',
      },
      {
        id: 'byd-seal',
        name: 'BYD Seal Performance AWD',
        category: 'Sedan Bisnis',
        tagline: 'Sedan Performa Aerodinamis',
        image: 'images/fleet-sedan.jpg',
        priceDaily: 1650000,
        priceMonthly: 29800000,
        powertrain: '100% Listrik AWD',
        range: '580 km',
        charging: '26 mnt (30-80% DC)',
      },
      {
        id: 'alphard-hev',
        name: 'Toyota Alphard 2.5 Hybrid Executive',
        category: 'MPV Premium',
        tagline: 'Lounge Eksekutif Bergerak',
        image: 'images/fleet-mpv.jpg',
        priceDaily: 2450000,
        priceMonthly: 44000000,
        powertrain: 'Hybrid Elektrik',
        range: '950+ km',
        charging: 'Self-Charging HEV',
      },
      {
        id: 'kia-ev9',
        name: 'KIA EV9 GT-Line Flagship SUV',
        category: 'SUV Eksekutif',
        tagline: 'SUV Elektrik 3-Baris Berkarakter',
        image: 'images/fleet-suv.jpg',
        priceDaily: 2850000,
        priceMonthly: 51000000,
        powertrain: 'Dual-Motor AWD EV',
        range: '497 km',
        charging: '24 mnt (800V DC)',
      },
      {
        id: 'denza-d9',
        name: 'Denza D9 Electric Executive MPV',
        category: 'MPV Premium',
        tagline: 'MPV Listrik Jarak Jauh',
        image: 'images/fleet-mpv.jpg',
        priceDaily: 2200000,
        priceMonthly: 39500000,
        powertrain: '100% Listrik',
        range: '600 km',
        charging: '30 mnt (Dual-Gun DC)',
      },
      {
        id: 'polestar-4',
        name: 'Polestar 4 Long Range Dual Motor',
        category: 'Listrik (EV)',
        tagline: 'SUV Coupé Minimalis Nordik',
        image: 'images/fleet-ev-crossover.jpg',
        priceDaily: 2100000,
        priceMonthly: 37900000,
        powertrain: 'Dual-Motor AWD EV',
        range: '590 km',
        charging: '30 mnt (200 kW DC)',
      },
    ],

    lenisInstance: null,

    init() {
      // Render Lucide outline icons
      if (window.lucide && typeof window.lucide.createIcons === 'function') {
        window.lucide.createIcons();
      }

      // Track scrolled navbar state
      window.addEventListener(
        'scroll',
        () => {
          this.scrolled = window.scrollY > 36;
        },
        { passive: true }
      );

      // Escape key closes modal or mobile menu
      window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          if (this.modalOpen) this.closeModal();
          if (this.mobileMenuOpen) this.mobileMenuOpen = false;
        }
      });

      this.initMotionAndScroll();
    },

    initMotionAndScroll() {
      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;

      // Active section observer (works even if reduced motion is enabled)
      const sectionIds = [
        'beranda',
        'perusahaan',
        'solusi',
        'armada',
        'inovasi',
        'peta-jalan',
        'kontak',
      ];

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              this.activeSection = entry.target.id;
            }
          });
        },
        { rootMargin: '-40% 0px -45% 0px', threshold: 0.01 }
      );

      sectionIds.forEach((id) => {
        const el = document.getElementById(id);
        if (el) observer.observe(el);
      });

      if (prefersReducedMotion) return;

      // Initialize Lenis smooth scroll
      if (typeof window.Lenis === 'function') {
        this.lenisInstance = new window.Lenis({
          duration: 1.15,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          smoothWheel: true,
        });

        if (typeof window.ScrollTrigger !== 'undefined') {
          this.lenisInstance.on('scroll', window.ScrollTrigger.update);
        }

        if (typeof window.gsap !== 'undefined') {
          window.gsap.ticker.add((time) => {
            this.lenisInstance.raf(time * 1000);
          });
          window.gsap.ticker.lagSmoothing(0);
        } else {
          const raf = (time) => {
            this.lenisInstance.raf(time);
            requestAnimationFrame(raf);
          };
          requestAnimationFrame(raf);
        }
      }

      // Initialize GSAP + ScrollTrigger GPU-only animations
      if (typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined') {
        const gsap = window.gsap;
        const ScrollTrigger = window.ScrollTrigger;
        gsap.registerPlugin(ScrollTrigger);

        // Hero entrance (transform & opacity only, non-blocking)
        gsap.from('.hero-reveal', {
          y: 26,
          opacity: 0,
          duration: 0.9,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });

        // Subtle Hero image parallax (transform only)
        const heroImg = document.getElementById('hero-parallax-img');
        const heroSec = document.getElementById('beranda');
        if (heroImg && heroSec) {
          gsap.to(heroImg, {
            yPercent: 9,
            scale: 1.06,
            ease: 'none',
            scrollTrigger: {
              trigger: heroSec,
              start: 'top top',
              end: 'bottom top',
              scrub: 1.1,
            },
          });
        }

        // Scroll-triggered GPU stagger reveals (immediateRender: false keeps static DOM visible for SEO!)
        document.querySelectorAll('.reveal-group').forEach((group) => {
          const items = group.querySelectorAll('.reveal-item');
          if (!items.length) return;
          gsap.from(items, {
            y: 28,
            opacity: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: 'power3.out',
            immediateRender: false,
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: group,
              start: 'top 80%',
              once: true,
            },
          });
        });

        // Vertical Roadmap Scroll-Scrubbed Progress Line (scaleY ONLY — GPU accelerated)
        const roadmapLine = document.getElementById('roadmap-progress-line');
        const roadmapList = document.getElementById('roadmap-steps-list');
        if (roadmapLine && roadmapList) {
          gsap.fromTo(
            roadmapLine,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: roadmapList,
                start: 'top 72%',
                end: 'bottom 68%',
                scrub: 0.75,
              },
            }
          );
        }
      }

      // Initialize Motion One subtle micro-entrance if loaded
      if (window.Motion && typeof window.Motion.inView === 'function') {
        window.Motion.inView('.motion-pop', ({ target }) => {
          window.Motion.animate(
            target,
            { opacity: [0.85, 1], transform: ['translateY(14px)', 'translateY(0px)'] },
            { duration: 0.65, easing: [0.16, 1, 0.3, 1] }
          );
        });
      }
    },

    scrollToSection(sectionId) {
      this.mobileMenuOpen = false;
      const target = document.getElementById(sectionId);
      if (!target) return;

      if (this.lenisInstance) {
        this.lenisInstance.scrollTo(target, { offset: -76, duration: 1.2 });
      } else {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    },

    setRoadmapStep(stepNumber) {
      this.activeRoadmapStep = stepNumber;
    },

    get currentRoadmap() {
      return (
        this.roadmapSteps.find((s) => s.step === this.activeRoadmapStep) ||
        this.roadmapSteps[0]
      );
    },

    get roadmapScaleX() {
      return this.activeRoadmapStep / this.roadmapSteps.length;
    },

    get currentTech() {
      return this.techModules[this.activeTechIndex] || this.techModules[0];
    },

    get selectedVehicle() {
      return (
        this.vehicles.find((v) => v.id === this.selectedVehicleId) ||
        this.vehicles[0]
      );
    },

    get estimatedTotal() {
      const driverCost = this.withDriver ? 350000 : 0;
      return (this.selectedVehicle.priceDaily + driverCost) * this.rentalDays;
    },

    formatIdr(amount) {
      return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        maximumFractionDigits: 0,
      }).format(amount);
    },

    openModal(vehicleId = null, solutionTitle = '', forceDriver = false) {
      if (vehicleId) this.selectedVehicleId = vehicleId;
      this.selectedSolutionTitle = solutionTitle || '';
      if (forceDriver) this.withDriver = true;
      this.bookingConfirmed = false;
      this.modalOpen = true;
      this.mobileMenuOpen = false;
      if (this.lenisInstance) this.lenisInstance.stop();
    },

    closeModal() {
      this.modalOpen = false;
      if (this.lenisInstance) this.lenisInstance.start();
    },

    confirmBooking() {
      this.bookingConfirmed = true;
    },

    submitFooterForm() {
      if (!this.footerEmail.trim()) return;
      this.footerSubmitted = true;
      this.footerEmail = '';
    },
  };
};
