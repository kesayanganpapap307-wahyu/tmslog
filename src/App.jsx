import React, { useState, useMemo, useEffect } from 'react';

// ============================================================================
// KOMPONEN IKON SVG MANDIRI (Mencegah error import eksternal / layar putih)
// ============================================================================
const Icon = ({ name, className = 'w-4 h-4' }) => {
  const props = {
    className,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round',
    strokeLinejoin: 'round'
  };

  switch (name) {
    case 'truck':
      return (
        <svg {...props}>
          <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
          <path d="M15 18H9" />
          <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" />
          <circle cx="17" cy="18" r="2" />
          <circle cx="7" cy="18" r="2" />
        </svg>
      );
    case 'smartphone':
      return (
        <svg {...props}>
          <rect width="14" height="20" x="5" y="2" rx="2" ry="2" />
          <path d="M12 18h.01" />
        </svg>
      );
    case 'building':
      return (
        <svg {...props}>
          <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z" />
          <path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2" />
          <path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2" />
          <path d="M10 6h4" />
          <path d="M10 10h4" />
          <path d="M10 14h4" />
          <path d="M10 18h4" />
        </svg>
      );
    case 'bell':
      return (
        <svg {...props}>
          <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
          <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
        </svg>
      );
    case 'wallet':
      return (
        <svg {...props}>
          <path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1" />
          <path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" />
        </svg>
      );
    case 'scale':
      return (
        <svg {...props}>
          <path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" />
          <path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" />
          <path d="M7 21h10" />
          <path d="M12 3v18" />
          <path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2" />
        </svg>
      );
    case 'receipt':
      return (
        <svg {...props}>
          <path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z" />
          <path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8" />
          <path d="M12 17.5v-11" />
        </svg>
      );
    case 'alert':
      return (
        <svg {...props}>
          <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
          <path d="M12 9v4" />
          <path d="M12 17h.01" />
        </svg>
      );
    case 'check':
      return (
        <svg {...props}>
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
          <path d="m9 11 3 3L22 4" />
        </svg>
      );
    case 'clock':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </svg>
      );
    case 'camera':
      return (
        <svg {...props}>
          <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
          <circle cx="12" cy="13" r="3" />
        </svg>
      );
    case 'send':
      return (
        <svg {...props}>
          <path d="m22 2-7 20-4-9-9-4Z" />
          <path d="M22 2 11 13" />
        </svg>
      );
    case 'arrowRight':
      return (
        <svg {...props}>
          <path d="M5 12h14" />
          <path d="m12 5 7 7-7 7" />
        </svg>
      );
    case 'plus':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="10" />
          <path d="M8 12h8" />
          <path d="M12 8v8" />
        </svg>
      );
    case 'x':
      return (
        <svg {...props}>
          <path d="M18 6 6 18" />
          <path d="m6 6 12 12" />
        </svg>
      );
    case 'printer':
      return (
        <svg {...props}>
          <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
          <path d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6" />
          <rect x="6" y="14" width="12" height="8" rx="1" />
        </svg>
      );
    case 'eye':
      return (
        <svg {...props}>
          <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      );
    case 'wrench':
      return (
        <svg {...props}>
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
        </svg>
      );
    case 'shield':
      return (
        <svg {...props}>
          <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      );
    case 'history':
      return (
        <svg {...props}>
          <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
          <path d="M3 3v5h5" />
          <path d="M12 7v5l4 2" />
        </svg>
      );
    case 'clipboard':
      return (
        <svg {...props}>
          <rect width="8" height="4" x="8" y="2" rx="1" ry="1" />
          <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
          <path d="m9 14 2 2 4-4" />
        </svg>
      );
    default:
      return null;
  }
};

// ============================================================================
// DATA AWAL & MASTER RUTE (SESUAI DOKUMEN PT. CARITA UFUK TIMUR -> PT PKP)
// ============================================================================
const INITIAL_ROUTES = [
  {
    id: 'RT-01',
    origin: 'Pabrik Wood Chip Carita',
    destination: 'PT PKP',
    distanceKm: 145,
    solarAmount: 850000,
    driverAllowance: 650000,
    ratePerKg: 190
  },
  {
    id: 'RT-02',
    origin: 'Pabrik Wood Chip Carita',
    destination: 'PT Indah Kiat Serang',
    distanceKm: 95,
    solarAmount: 550000,
    driverAllowance: 450000,
    ratePerKg: 165
  },
  {
    id: 'RT-03',
    origin: 'Pabrik Wood Chip Carita',
    destination: 'PT Sinar Energi Cilegon',
    distanceKm: 115,
    solarAmount: 650000,
    driverAllowance: 500000,
    ratePerKg: 175
  }
];

const DRIVER_ACCOUNTS = [
  { plate: 'BG 8374 ON', name: 'Pak Dedi', phone: '0812-7890-1122' },
  { plate: 'BG 8894 OG', name: 'Pak Hendra', phone: '0813-6655-4433' },
  { plate: 'BG 8895 OG', name: 'Pak Budi', phone: '0852-9988-7766' },
  { plate: 'BG 8702 DR', name: 'Pak Agus', phone: '0821-3344-5566' }
];

// Tahap:
// 1 = Order Muat Dijadwalkan (Giliran Supir ajukan UJ)
// 2 = UJ Diajukan (Giliran Admin/Kasir cairkan UJ)
// 3 = UJ Cair (Giliran Supir timbang kosong & isi pabrik + foto struk)
// 4 = Dalam Perjalanan (Giliran Supir input timbang bongkar tujuan + foto struk)
// 5 = Bukti Bongkar Terkirim (Giliran Admin verifikasi masuk invoice)
// 6 = Selesai & Masuk Invoice
const INITIAL_SHIPMENTS = [
  {
    id: 'SHP-001',
    orderCode: 'ORD-2026-1201',
    customer: 'PT. Carita Ufuk Timur',
    plateNumber: 'BG 8374 ON',
    driverName: 'Pak Dedi',
    driverPhone: '0812-7890-1122',
    routeId: 'RT-01',
    destination: 'PT PKP',
    cargo: 'Wood Chip',
    ratePerKg: 190,
    stage: 1,
    scheduleDate: '06 Des 2026',
    ujSolar: 850000,
    ujSupir: 650000,
    ujStatus: 'Belum Diajukan',
    taraWeight: null,
    brutoWeight: null,
    nettoMuat: null,
    sjNumber: null,
    loadDate: null,
    originPhoto: null,
    nettoBongkar: null,
    qcDeductionPct: 3.5,
    unloadDate: null,
    unloadPhoto: null,
    incident: null
  },
  {
    id: 'SHP-002',
    orderCode: 'ORD-2026-1201',
    customer: 'PT. Carita Ufuk Timur',
    plateNumber: 'BG 8894 OG',
    driverName: 'Pak Hendra',
    driverPhone: '0813-6655-4433',
    routeId: 'RT-01',
    destination: 'PT PKP',
    cargo: 'Wood Chip',
    ratePerKg: 190,
    stage: 2,
    scheduleDate: '06 Des 2026',
    ujSolar: 850000,
    ujSupir: 650000,
    ujStatus: 'Menunggu Approval Admin',
    taraWeight: null,
    brutoWeight: null,
    nettoMuat: null,
    sjNumber: null,
    loadDate: null,
    originPhoto: null,
    nettoBongkar: null,
    qcDeductionPct: 3.5,
    unloadDate: null,
    unloadPhoto: null,
    incident: null
  },
  {
    id: 'SHP-003',
    orderCode: 'ORD-2026-1201',
    customer: 'PT. Carita Ufuk Timur',
    plateNumber: 'BG 8895 OG',
    driverName: 'Pak Budi',
    driverPhone: '0852-9988-7766',
    routeId: 'RT-01',
    destination: 'PT PKP',
    cargo: 'Wood Chip',
    ratePerKg: 190,
    stage: 3,
    scheduleDate: '06 Des 2026',
    ujSolar: 850000,
    ujSupir: 650000,
    ujStatus: 'Dicairkan',
    taraWeight: 7420,
    brutoWeight: null,
    nettoMuat: null,
    sjNumber: null,
    loadDate: '6-Des',
    originPhoto: null,
    nettoBongkar: null,
    qcDeductionPct: 3.5,
    unloadDate: null,
    unloadPhoto: null,
    incident: null
  },
  {
    id: 'SHP-004',
    orderCode: 'ORD-2026-1201',
    customer: 'PT. Carita Ufuk Timur',
    plateNumber: 'BG 8702 DR',
    driverName: 'Pak Agus',
    driverPhone: '0821-3344-5566',
    routeId: 'RT-01',
    destination: 'PT PKP',
    cargo: 'Wood Chip',
    ratePerKg: 190,
    stage: 4,
    scheduleDate: '06 Des 2026',
    ujSolar: 850000,
    ujSupir: 650000,
    ujStatus: 'Dicairkan',
    taraWeight: 7350,
    brutoWeight: 22300,
    nettoMuat: 14950,
    sjNumber: 'SJ/EPI/2612/089',
    loadDate: '6-Des',
    originPhoto: 'struk_timbang_pabrik_BG8702DR.jpg',
    nettoBongkar: null,
    qcDeductionPct: 3.5,
    unloadDate: null,
    unloadPhoto: null,
    incident: null
  },
  {
    id: 'SHP-005',
    orderCode: 'ORD-2026-1201',
    customer: 'PT. Carita Ufuk Timur',
    plateNumber: 'BG 8374 ON',
    driverName: 'Pak Dedi',
    driverPhone: '0812-7890-1122',
    routeId: 'RT-01',
    destination: 'PT PKP',
    cargo: 'Wood Chip',
    ratePerKg: 190,
    stage: 5,
    scheduleDate: '05 Des 2026',
    ujSolar: 850000,
    ujSupir: 650000,
    ujStatus: 'Dicairkan',
    taraWeight: 7400,
    brutoWeight: 22350,
    nettoMuat: 14950,
    sjNumber: 'SJ/EPI/2612/084',
    loadDate: '5-Des',
    originPhoto: 'struk_timbang_pabrik_084.jpg',
    nettoBongkar: 14094,
    qcDeductionPct: 3,
    unloadDate: '6-Des',
    unloadPhoto: 'struk_bongkar_PKP_8374ON.jpg',
    incident: null
  },
  {
    id: 'SHP-006',
    orderCode: 'ORD-2026-1201',
    customer: 'PT. Carita Ufuk Timur',
    plateNumber: 'BG 8702 DR',
    driverName: 'Pak Agus',
    driverPhone: '0821-3344-5566',
    routeId: 'RT-01',
    destination: 'PT PKP',
    cargo: 'Wood Chip',
    ratePerKg: 190,
    stage: 6,
    scheduleDate: '05 Des 2026',
    ujSolar: 850000,
    ujSupir: 650000,
    ujStatus: 'Dicairkan',
    taraWeight: 7350,
    brutoWeight: 21330,
    nettoMuat: 13980,
    sjNumber: 'SJ/EPI/2612/085',
    loadDate: '5-Des',
    originPhoto: 'struk_timbang_pabrik_085.jpg',
    nettoBongkar: 13278,
    qcDeductionPct: 3.5,
    unloadDate: '6-Des',
    unloadPhoto: 'struk_bongkar_PKP_8702DR.jpg',
    incident: null
  }
];

// 13 baris riwayat invoice sebelumnya sesuai dokumen PDF terlampir
const HISTORICAL_INVOICE_ROWS = [
  { id: 'H-01', loadDate: '29-Nov', unloadDate: '30-Nov', plateNumber: 'BG 8374 ON', destination: 'PT PKP', cargo: 'Wood Chip', nettoMuat: 13990, nettoBongkar: 13171, ratePerKg: 190, qcDeductionPct: 4 },
  { id: 'H-02', loadDate: '29-Nov', unloadDate: '30-Nov', plateNumber: 'BG 8894 OG', destination: 'PT PKP', cargo: 'Wood Chip', nettoMuat: 13960, nettoBongkar: 13152, ratePerKg: 190, qcDeductionPct: 4 },
  { id: 'H-03', loadDate: '30-Nov', unloadDate: '1-Des', plateNumber: 'BG 8895 OG', destination: 'PT PKP', cargo: 'Wood Chip', nettoMuat: 15230, nettoBongkar: 14782, ratePerKg: 190, qcDeductionPct: 3 },
  { id: 'H-04', loadDate: '30-Nov', unloadDate: '1-Des', plateNumber: 'BG 8374 ON', destination: 'PT PKP', cargo: 'Wood Chip', nettoMuat: 15440, nettoBongkar: 14600, ratePerKg: 190, qcDeductionPct: 3.5 },
  { id: 'H-05', loadDate: '1-Des', unloadDate: '2-Des', plateNumber: 'BG 8894 OG', destination: 'PT PKP', cargo: 'Wood Chip', nettoMuat: 15690, nettoBongkar: 14870, ratePerKg: 190, qcDeductionPct: 3.5 },
  { id: 'H-06', loadDate: '2-Des', unloadDate: '2-Des', plateNumber: 'BG 8895 OG', destination: 'PT PKP', cargo: 'Wood Chip', nettoMuat: 15500, nettoBongkar: 14640, ratePerKg: 190, qcDeductionPct: 4 },
  { id: 'H-07', loadDate: '2-Des', unloadDate: '2-Des', plateNumber: 'BG 8374 ON', destination: 'PT PKP', cargo: 'Wood Chip', nettoMuat: 15110, nettoBongkar: 14272, ratePerKg: 190, qcDeductionPct: 3.5 },
  { id: 'H-08', loadDate: '2-Des', unloadDate: '3-Des', plateNumber: 'BG 8895 OG', destination: 'PT PKP', cargo: 'Wood Chip', nettoMuat: 15830, nettoBongkar: 15111, ratePerKg: 190, qcDeductionPct: 3.5 },
  { id: 'H-09', loadDate: '2-Des', unloadDate: '3-Des', plateNumber: 'BG 8374 ON', destination: 'PT PKP', cargo: 'Wood Chip', nettoMuat: 15540, nettoBongkar: 14725, ratePerKg: 190, qcDeductionPct: 3.5 },
  { id: 'H-10', loadDate: '3-Des', unloadDate: '4-Des', plateNumber: 'BG 8894 OG', destination: 'PT PKP', cargo: 'Wood Chip', nettoMuat: 15690, nettoBongkar: 14880, ratePerKg: 190, qcDeductionPct: 3.5 },
  { id: 'H-11', loadDate: '3-Des', unloadDate: '4-Des', plateNumber: 'BG 8374 ON', destination: 'PT PKP', cargo: 'Wood Chip', nettoMuat: 15950, nettoBongkar: 15151, ratePerKg: 190, qcDeductionPct: 3 },
  { id: 'H-12', loadDate: '4-Des', unloadDate: '5-Des', plateNumber: 'BG 8895 OG', destination: 'PT PKP', cargo: 'Wood Chip', nettoMuat: 15800, nettoBongkar: 14996, ratePerKg: 190, qcDeductionPct: 3.5 },
  { id: 'H-13', loadDate: '4-Des', unloadDate: '5-Des', plateNumber: 'BG 8702 DR', destination: 'PT PKP', cargo: 'Wood Chip', nettoMuat: 14090, nettoBongkar: 13461, ratePerKg: 190, qcDeductionPct: 3.5 }
];

const INITIAL_NOTIFICATIONS = [
  {
    id: 'NTF-001',
    targetRole: 'admin',
    targetPlate: 'BG 8894 OG',
    targetLabel: 'Push ke Admin & Kasir',
    title: 'Pengajuan UJ Borongan Baru',
    message: 'Pak Hendra (BG 8894 OG) mengajukan UJ Rp 1.500.000 untuk rute PT PKP.',
    timestamp: '08:15 WIB',
    category: 'INFO',
    read: false
  },
  {
    id: 'NTF-002',
    targetRole: 'driver',
    targetPlate: 'BG 8895 OG',
    targetLabel: 'Push ke HP Supir: Pak Budi (BG 8895 OG)',
    title: 'Uang Jalan Borongan Cair',
    message: 'UJ Rp 1.500.000 telah dicairkan. Silakan masuk timbangan pabrik asal.',
    timestamp: '07:45 WIB',
    category: 'SUCCESS',
    read: true
  }
];

const formatRupiah = (val) => 'Rp ' + Number(val || 0).toLocaleString('id-ID');
const formatNumber = (val) => Number(val || 0).toLocaleString('id-ID');

// ============================================================================
// KOMPONEN UTAMA APLIKASI
// ============================================================================
export default function App() {
  // Peran aktif: 'admin' atau 'driver'
  const [role, setRole] = useState('admin');
  const [selectedDriverPlate, setSelectedDriverPlate] = useState('BG 8374 ON');
  const [driverTab, setDriverTab] = useState('tugas'); // 'tugas' | 'riwayat'

  // Tab Admin: 'monitoring' | 'rute' | 'invoice'
  const [adminTab, setAdminTab] = useState('monitoring');
  const [stageFilter, setStageFilter] = useState('ALL');

  // Data Master & Transaksi
  const [routes, setRoutes] = useState(INITIAL_ROUTES);
  const [shipments, setShipments] = useState(INITIAL_SHIPMENTS);

  // Form inline untuk Mode Supir (keyed by shipment.id)
  const [driverForms, setDriverForms] = useState({});

  // Push Notification Banner (Lockscreen / Heads-Up PWA) & Log Real-Time
  const [pushBannerEnabled, setPushBannerEnabled] = useState(true);
  const [activePushBanner, setActivePushBanner] = useState(null);
  const [showNotificationLog, setShowNotificationLog] = useState(false);
  const [notificationLogs, setNotificationLogs] = useState(INITIAL_NOTIFICATIONS);

  // Toast kecil bawah
  const [toast, setToast] = useState(null);

  // Modals
  const [showNewOrderModal, setShowNewOrderModal] = useState(false);
  const [newOrderForm, setNewOrderForm] = useState({
    customer: 'PT. Carita Ufuk Timur',
    routeId: 'RT-01',
    plateNumber: 'BG 8374 ON',
    scheduleDate: '07 Des 2026'
  });

  const [showNewRouteModal, setShowNewRouteModal] = useState(false);
  const [editingRouteId, setEditingRouteId] = useState(null);
  const [newRouteForm, setNewRouteForm] = useState({
    origin: 'Pabrik Wood Chip Carita',
    destination: '',
    distanceKm: 120,
    solarAmount: 700000,
    driverAllowance: 550000,
    ratePerKg: 185
  });

  const [proofModalShipment, setProofModalShipment] = useState(null);

  // PWA Install Prompt
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [isStandalone, setIsStandalone] = useState(false);

  useEffect(() => {
    const checkStandalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      window.navigator.standalone === true;
    setIsStandalone(checkStandalone);

    const onBeforeInstallPrompt = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };
    const onAppInstalled = () => {
      setDeferredPrompt(null);
      setIsStandalone(true);
    };

    window.addEventListener('beforeinstallprompt', onBeforeInstallPrompt);
    window.addEventListener('appinstalled', onAppInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', onBeforeInstallPrompt);
      window.removeEventListener('appinstalled', onAppInstalled);
    };
  }, []);

  const handleInstallPwa = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice;
      if (choice.outcome === 'accepted') {
        setDeferredPrompt(null);
        triggerToast(
          'Aplikasi Diinstall',
          'EPI TMS sedang dipasang ke perangkat Anda.'
        );
      }
      return;
    }
    triggerToast(
      'Cara Install Aplikasi',
      'Buka menu browser (⋮ di Chrome Android / Share di Safari) lalu pilih "Install app" atau "Tambahkan ke Layar Utama".'
    );
  };

  // Modal Lapor Kendala di Jalan (Pecah Ban / Mogok / Darurat)
  const [incidentModalShipment, setIncidentModalShipment] = useState(null);
  const [incidentForm, setIncidentForm] = useState({
    category: 'Pecah Ban',
    location: 'KM 68 Jalur Lintas Serang',
    handlingType: 'Butuh Transfer Dana Darurat',
    costAmount: 850000,
    notes: 'Ban belakang kanan pecah, sedang bongkar di bengkel ban terdekat.',
    damagePhotoName: 'foto_ban_pecah.jpg',
    receiptPhotoName: 'nota_bengkel_ban.jpg'
  });

  // ==========================================================================
  // HELPER NOTIFIKASI & TOAST
  // ==========================================================================
  const triggerToast = (title, message, tone = 'emerald') => {
    setToast({ title, message, tone });
    setTimeout(() => {
      setToast((prev) => (prev && prev.title === title ? null : prev));
    }, 3600);
  };

  const dispatchPushNotification = ({
    targetRole,
    targetPlate,
    targetLabel,
    title,
    message,
    category = 'INFO'
  }) => {
    const now = new Date();
    const timeStr =
      String(now.getHours()).padStart(2, '0') +
      ':' +
      String(now.getMinutes()).padStart(2, '0') +
      ' WIB';

    const newItem = {
      id: 'NTF-' + Date.now(),
      targetRole,
      targetPlate,
      targetLabel,
      title,
      message,
      timestamp: timeStr,
      category,
      read: false
    };

    setNotificationLogs((prev) => [newItem, ...prev]);
    if (pushBannerEnabled) {
      setActivePushBanner(newItem);
    }
  };

  const handleNotificationJump = (notif) => {
    setNotificationLogs((prev) =>
      prev.map((n) => (n.id === notif.id ? { ...n, read: true } : n))
    );
    setActivePushBanner(null);
    setShowNotificationLog(false);

    if (notif.targetRole === 'driver') {
      if (notif.targetPlate) setSelectedDriverPlate(notif.targetPlate);
      setDriverTab('tugas');
      setRole('driver');
    } else {
      setAdminTab('monitoring');
      setStageFilter('ALL');
      setRole('admin');
    }
  };

  const unreadCount = useMemo(
    () => notificationLogs.filter((n) => !n.read).length,
    [notificationLogs]
  );

  // ==========================================================================
  // DATA DERIVED / KPI CALCULATIONS
  // ==========================================================================
  const activeDriverAccount = useMemo(
    () =>
      DRIVER_ACCOUNTS.find((d) => d.plate === selectedDriverPlate) ||
      DRIVER_ACCOUNTS[0],
    [selectedDriverPlate]
  );

  const driverActiveTasks = useMemo(
    () =>
      shipments.filter(
        (s) => s.plateNumber === selectedDriverPlate && s.stage < 6
      ),
    [shipments, selectedDriverPlate]
  );

  const driverCompletedTasks = useMemo(
    () =>
      shipments.filter(
        (s) => s.plateNumber === selectedDriverPlate && s.stage === 6
      ),
    [shipments, selectedDriverPlate]
  );

  const filteredAdminShipments = useMemo(() => {
    if (stageFilter === 'DRIVER') {
      return shipments.filter((s) => s.stage === 1 || s.stage === 3 || s.stage === 4);
    }
    if (stageFilter === 'ADMIN') {
      return shipments.filter((s) => s.stage === 2 || s.stage === 5);
    }
    if (stageFilter === 'DONE') {
      return shipments.filter((s) => s.stage === 6);
    }
    return shipments;
  }, [shipments, stageFilter]);

  const kpiStats = useMemo(() => {
    const disbursed = shipments.filter((s) => s.ujStatus === 'Dicairkan');
    const totalUJOut = disbursed.reduce(
      (sum, s) => sum + s.ujSolar + s.ujSupir,
      0
    );

    const verifiedLive = shipments.filter((s) => s.stage === 6 && s.nettoBongkar);
    const verifiedInvoices = [...HISTORICAL_INVOICE_ROWS, ...verifiedLive];

    const totalNettoMuat = verifiedInvoices.reduce(
      (sum, r) => sum + (r.nettoMuat || 0),
      0
    );
    const totalNettoBongkar = verifiedInvoices.reduce(
      (sum, r) => sum + (r.nettoBongkar || 0),
      0
    );
    const totalInvoiceBill = verifiedInvoices.reduce(
      (sum, r) => sum + (r.nettoBongkar || 0) * (r.ratePerKg || 190),
      0
    );

    return {
      activeOrderCount: shipments.length,
      disbursedCount: disbursed.length,
      totalUJOut,
      verifiedInvoices,
      totalNettoMuat,
      totalNettoBongkar,
      totalSusut: Math.max(0, totalNettoMuat - totalNettoBongkar),
      totalInvoiceBill
    };
  }, [shipments]);

  // ==========================================================================
  // HANDLERS OPERASIONAL 5 TAHAP (SUPIR & ADMIN)
  // ==========================================================================
  const updateDriverFormField = (shipmentId, field, value) => {
    setDriverForms((prev) => ({
      ...prev,
      [shipmentId]: {
        ...(prev[shipmentId] || {}),
        [field]: value
      }
    }));
  };

  // Tahap 1 -> 2: Supir mengajukan Uang Jalan Borongan
  const handleDriverRequestUJ = (shipmentId) => {
    const target = shipments.find((s) => s.id === shipmentId);
    if (!target) return;

    setShipments((prev) =>
      prev.map((s) =>
        s.id === shipmentId
          ? { ...s, stage: 2, ujStatus: 'Menunggu Approval Admin' }
          : s
      )
    );

    triggerToast(
      'Pengajuan UJ Terkirim',
      `Klaim UJ ${formatRupiah(target.ujSolar + target.ujSupir)} untuk ${target.plateNumber} diteruskan ke Kasir.`
    );

    dispatchPushNotification({
      targetRole: 'admin',
      targetPlate: target.plateNumber,
      targetLabel: 'Push ke Admin & Kasir',
      title: `Pengajuan UJ Borongan (${target.plateNumber})`,
      message: `${target.driverName} mengajukan UJ ${formatRupiah(
        target.ujSolar + target.ujSupir
      )} untuk tujuan ${target.destination}.`,
      category: 'INFO'
    });
  };

  // Tahap 2 -> 3: Admin menyetujui & mencairkan UJ
  const handleAdminApproveUJ = (shipmentId) => {
    const target = shipments.find((s) => s.id === shipmentId);
    if (!target) return;

    setShipments((prev) =>
      prev.map((s) =>
        s.id === shipmentId ? { ...s, stage: 3, ujStatus: 'Dicairkan' } : s
      )
    );

    triggerToast(
      'Uang Jalan Dicairkan',
      `Dana ${formatRupiah(target.ujSolar + target.ujSupir)} cair ke ${target.driverName} (${target.plateNumber}).`
    );

    dispatchPushNotification({
      targetRole: 'driver',
      targetPlate: target.plateNumber,
      targetLabel: `Push ke HP Supir: ${target.driverName} (${target.plateNumber})`,
      title: 'Uang Jalan Borongan Cair!',
      message: `UJ ${formatRupiah(
        target.ujSolar + target.ujSupir
      )} sudah cair. Silakan masuk timbangan pabrik asal.`,
      category: 'SUCCESS'
    });
  };

  // Tahap 3 -> 4: Supir input timbang kosong & isi pabrik asal + foto struk
  const handleDriverSubmitOriginScale = (shipment) => {
    const form = driverForms[shipment.id] || {};
    const tara = Number(form.tara ?? shipment.taraWeight ?? 7400);
    const bruto = Number(form.bruto ?? 22500);

    if (bruto <= tara) {
      triggerToast(
        'Input Timbangan Tidak Valid',
        'Berat Isi (Bruto) harus lebih besar dari Berat Kosong (Tara).',
        'rose'
      );
      return;
    }

    const nettoMuat = bruto - tara;
    const sjNumber = `SJ/EPI/2612/0${Math.floor(90 + Math.random() * 9)}`;
    const originPhoto =
      form.photoName ||
      `struk_timbang_pabrik_${shipment.plateNumber.replace(/\s+/g, '')}.jpg`;

    setShipments((prev) =>
      prev.map((s) =>
        s.id === shipment.id
          ? {
              ...s,
              stage: 4,
              taraWeight: tara,
              brutoWeight: bruto,
              nettoMuat,
              sjNumber,
              loadDate: '6-Des',
              originPhoto
            }
          : s
      )
    );

    triggerToast(
      'Surat Jalan Terbit & Berangkat',
      `Netto Muat ${formatNumber(nettoMuat)} Kg (${sjNumber}). Armada menuju ${shipment.destination}.`
    );

    dispatchPushNotification({
      targetRole: 'admin',
      targetPlate: shipment.plateNumber,
      targetLabel: 'Push ke Admin Operasional',
      title: `Armada Berangkat — ${sjNumber}`,
      message: `${shipment.driverName} (${shipment.plateNumber}) selesai muat Netto ${formatNumber(
        nettoMuat
      )} Kg menuju ${shipment.destination}.`,
      category: 'INFO'
    });
  };

  // Tahap 4 -> 5: Supir input timbang bongkar tujuan + foto struk
  const handleDriverSubmitDestinationScale = (shipment) => {
    const form = driverForms[shipment.id] || {};
    const nettoBongkar = Number(
      form.bongkar ?? Math.round((shipment.nettoMuat || 14000) * 0.95)
    );
    const qcPct = Number(form.qcPct ?? 3.5);
    const unloadPhoto =
      form.unloadPhotoName ||
      `struk_bongkar_${shipment.plateNumber.replace(/\s+/g, '')}.jpg`;

    setShipments((prev) =>
      prev.map((s) =>
        s.id === shipment.id
          ? {
              ...s,
              stage: 5,
              nettoBongkar,
              qcDeductionPct: qcPct,
              unloadDate: '6-Des',
              unloadPhoto
            }
          : s
      )
    );

    triggerToast(
      'Bukti Bongkar Terkirim',
      `Netto Bongkar ${formatNumber(nettoBongkar)} Kg dikirim ke Admin untuk verifikasi invoice.`
    );

    dispatchPushNotification({
      targetRole: 'admin',
      targetPlate: shipment.plateNumber,
      targetLabel: 'Push ke Admin Billing',
      title: `Bukti Bongkar Masuk (${shipment.plateNumber})`,
      message: `${shipment.driverName} mengunggah struk bongkar ${shipment.destination} (Netto: ${formatNumber(
        nettoBongkar
      )} Kg). Siap verifikasi invoice.`,
      category: 'SUCCESS'
    });
  };

  // Tahap 5 -> 6: Admin verifikasi bongkar masuk invoice
  const handleAdminVerifyUnload = (shipmentId) => {
    const target = shipments.find((s) => s.id === shipmentId);
    if (!target) return;

    setShipments((prev) =>
      prev.map((s) => (s.id === shipmentId ? { ...s, stage: 6 } : s))
    );

    triggerToast(
      'Terverifikasi Masuk Invoice',
      `Ritase ${target.plateNumber} (${formatNumber(target.nettoBongkar)} Kg) resmi masuk rekap tagihan.`
    );
  };

  // ==========================================================================
  // HANDLERS KENDALA DI JALAN (PECAH BAN / MOGOK / DANA DARURAT)
  // ==========================================================================
  const openIncidentModal = (shipment) => {
    const cleanPlate = shipment.plateNumber.replace(/\s+/g, '');
    setIncidentForm({
      category: shipment.incident?.category || 'Pecah Ban',
      location: shipment.incident?.location || 'KM 68 Jalur Lintas Serang',
      handlingType:
        shipment.incident?.handlingType || 'Butuh Transfer Dana Darurat',
      costAmount: shipment.incident?.costAmount ?? 850000,
      notes:
        shipment.incident?.notes ||
        'Ban belakang kanan pecah, sedang bongkar di bengkel ban terdekat.',
      damagePhotoName:
        shipment.incident?.damagePhoto || `foto_ban_pecah_${cleanPlate}.jpg`,
      receiptPhotoName:
        shipment.incident?.receiptPhoto || `nota_bengkel_${cleanPlate}.jpg`
    });
    setIncidentModalShipment(shipment);
  };

  const handleSubmitIncident = (e) => {
    e.preventDefault();
    if (!incidentModalShipment) return;

    const costAmount =
      incidentForm.handlingType === 'Laporan Delay Saja (Tanpa Biaya)'
        ? 0
        : Math.max(0, Number(incidentForm.costAmount) || 0);

    const newIncident = {
      status: 'active',
      category: incidentForm.category,
      location: incidentForm.location.trim() || 'KM 68 Jalur Lintas Serang',
      handlingType: incidentForm.handlingType,
      costAmount,
      notes: incidentForm.notes.trim() || 'Kendala operasional di perjalanan.',
      damagePhoto: incidentForm.damagePhotoName,
      receiptPhoto: incidentForm.receiptPhotoName,
      reportedAt: 'Baru saja',
      fundStatus:
        costAmount > 0 ? 'Menunggu Approval Admin' : 'Tanpa Biaya Tambahan'
    };

    setShipments((prev) =>
      prev.map((s) =>
        s.id === incidentModalShipment.id ? { ...s, incident: newIncident } : s
      )
    );

    const plate = incidentModalShipment.plateNumber;
    const driverName = incidentModalShipment.driverName;
    setIncidentModalShipment(null);

    triggerToast(
      `Laporan Kendala Terkirim (${plate})`,
      `${newIncident.category} di ${newIncident.location}. Status armada ditandai Darurat.`,
      'rose'
    );

    if (role === 'admin') {
      dispatchPushNotification({
        targetRole: 'driver',
        targetPlate: plate,
        targetLabel: `Push ke HP Supir: ${driverName} (${plate})`,
        title: `Kendala Dicatat Admin — ${newIncident.category}`,
        message: `Laporan di ${newIncident.location} telah dicatat Admin Kantor.`,
        category: 'EMERGENCY'
      });
    } else {
      dispatchPushNotification({
        targetRole: 'admin',
        targetPlate: plate,
        targetLabel: 'ALERT DARURAT → Push ke Admin & Kasir',
        title: `DARURAT: ${newIncident.category} (${plate})`,
        message: `${driverName} melapor di ${newIncident.location}. ${
          costAmount > 0
            ? `Pengajuan dana darurat: ${formatRupiah(costAmount)}.`
            : 'Laporan delay perjalanan tanpa biaya.'
        }`,
        category: 'EMERGENCY'
      });
    }
  };

  const handleApproveIncidentFund = (shipmentId) => {
    const target = shipments.find((s) => s.id === shipmentId);
    if (!target || !target.incident) return;

    setShipments((prev) =>
      prev.map((s) =>
        s.id === shipmentId && s.incident
          ? {
              ...s,
              incident: { ...s.incident, fundStatus: 'Dicairkan / Ditransfer' }
            }
          : s
      )
    );

    triggerToast(
      'Dana Darurat Disetujui',
      `Transfer ${formatRupiah(target.incident.costAmount)} untuk ${target.plateNumber} berhasil dicatat.`
    );

    dispatchPushNotification({
      targetRole: 'driver',
      targetPlate: target.plateNumber,
      targetLabel: `Push ke HP Supir: ${target.driverName} (${target.plateNumber})`,
      title: 'Dana Darurat Perbaikan Disetujui!',
      message: `Klaim ${target.incident.category} sebesar ${formatRupiah(
        target.incident.costAmount
      )} telah ditransfer.`,
      category: 'SUCCESS'
    });
  };

  const handleResolveIncident = (shipmentId) => {
    const target = shipments.find((s) => s.id === shipmentId);
    if (!target) return;

    setShipments((prev) =>
      prev.map((s) =>
        s.id === shipmentId && s.incident
          ? { ...s, incident: { ...s.incident, status: 'resolved' } }
          : s
      )
    );

    triggerToast(
      'Kendala Selesai',
      `Armada ${target.plateNumber} kembali melanjutkan perjalanan normal.`
    );
  };

  // ==========================================================================
  // HANDLERS TAMBAH ORDER BARU & MASTER RUTE BARU
  // ==========================================================================
  const handleCreateNewOrder = (e) => {
    e.preventDefault();
    const route =
      routes.find((r) => r.id === newOrderForm.routeId) || routes[0];
    const driver =
      DRIVER_ACCOUNTS.find((d) => d.plate === newOrderForm.plateNumber) ||
      DRIVER_ACCOUNTS[0];

    const newItem = {
      id: 'SHP-00' + (shipments.length + 1),
      orderCode: 'ORD-2026-1201',
      customer: newOrderForm.customer,
      plateNumber: driver.plate,
      driverName: driver.name,
      driverPhone: driver.phone,
      routeId: route.id,
      destination: route.destination,
      cargo: 'Wood Chip',
      ratePerKg: route.ratePerKg,
      stage: 1,
      scheduleDate: newOrderForm.scheduleDate,
      ujSolar: route.solarAmount,
      ujSupir: route.driverAllowance,
      ujStatus: 'Belum Diajukan',
      taraWeight: null,
      brutoWeight: null,
      nettoMuat: null,
      sjNumber: null,
      loadDate: null,
      originPhoto: null,
      nettoBongkar: null,
      qcDeductionPct: 3.5,
      unloadDate: null,
      unloadPhoto: null,
      incident: null
    };

    setShipments((prev) => [newItem, ...prev]);
    setShowNewOrderModal(false);
    triggerToast(
      'Order Muat Baru Ditambahkan',
      `Jadwal muat ${driver.plate} (${driver.name}) tujuan ${route.destination} diterbitkan.`
    );

    dispatchPushNotification({
      targetRole: 'driver',
      targetPlate: driver.plate,
      targetLabel: `Push ke HP Supir: ${driver.name} (${driver.plate})`,
      title: 'Jadwal Order Muat Baru!',
      message: `Anda ditugaskan muat Wood Chip tujuan ${route.destination} (${newOrderForm.scheduleDate}). Segera ajukan Uang Jalan.`,
      category: 'INFO'
    });
  };

  const openCreateRouteModal = () => {
    setEditingRouteId(null);
    setNewRouteForm({
      origin: 'Pabrik Wood Chip Carita',
      destination: '',
      distanceKm: 120,
      solarAmount: 700000,
      driverAllowance: 550000,
      ratePerKg: 185
    });
    setShowNewRouteModal(true);
  };

  const openEditRouteModal = (route) => {
    setEditingRouteId(route.id);
    setNewRouteForm({
      origin: route.origin,
      destination: route.destination,
      distanceKm: route.distanceKm,
      solarAmount: route.solarAmount,
      driverAllowance: route.driverAllowance,
      ratePerKg: route.ratePerKg
    });
    setShowNewRouteModal(true);
  };

  const handleSaveRoute = (e) => {
    e.preventDefault();
    if (!newRouteForm.destination.trim()) return;

    const normalized = {
      origin: newRouteForm.origin.trim() || 'Pabrik Wood Chip Carita',
      destination: newRouteForm.destination.trim(),
      distanceKm: Number(newRouteForm.distanceKm) || 0,
      solarAmount: Number(newRouteForm.solarAmount) || 0,
      driverAllowance: Number(newRouteForm.driverAllowance) || 0,
      ratePerKg: Number(newRouteForm.ratePerKg) || 0
    };

    if (editingRouteId) {
      setRoutes((prev) =>
        prev.map((r) => (r.id === editingRouteId ? { ...r, ...normalized } : r))
      );
      setShowNewRouteModal(false);
      setEditingRouteId(null);
      triggerToast(
        'Master Rute Diperbarui',
        `Rute ${normalized.destination} (UJ ${formatRupiah(
          normalized.solarAmount + normalized.driverAllowance
        )}) berhasil diperbarui.`
      );
      return;
    }

    const nextNum =
      routes.reduce((max, r) => {
        const n = Number(String(r.id).replace(/\D+/g, '')) || 0;
        return Math.max(max, n);
      }, 0) + 1;
    const created = {
      id: `RT-${String(nextNum).padStart(2, '0')}`,
      ...normalized
    };

    setRoutes((prev) => [...prev, created]);
    setShowNewRouteModal(false);
    setNewRouteForm({
      origin: 'Pabrik Wood Chip Carita',
      destination: '',
      distanceKm: 120,
      solarAmount: 700000,
      driverAllowance: 550000,
      ratePerKg: 185
    });
    triggerToast(
      'Master Rute Ditambahkan',
      `Rute ${created.destination} (UJ ${formatRupiah(
        created.solarAmount + created.driverAllowance
      )}) berhasil disimpan.`
    );
  };

  const handleDeleteRoute = (route) => {
    const activeOrders = shipments.filter(
      (s) => s.routeId === route.id && s.stage < 6
    );
    if (activeOrders.length > 0) {
      triggerToast(
        'Rute Sedang Digunakan',
        `Rute ${route.destination} (${route.id}) tidak dapat dihapus karena masih ada ${activeOrders.length} order muatan aktif.`,
        'error'
      );
      return;
    }
    if (routes.length <= 1) {
      triggerToast(
        'Tidak Dapat Dihapus',
        'Minimal harus ada 1 master rute aktif.',
        'error'
      );
      return;
    }
    const remaining = routes.filter((r) => r.id !== route.id);
    setRoutes(remaining);
    if (newOrderForm.routeId === route.id && remaining[0]) {
      setNewOrderForm((prev) => ({ ...prev, routeId: remaining[0].id }));
    }
    triggerToast(
      'Master Rute Dihapus',
      `Rute ${route.destination} (${route.id}) telah dihapus.`
    );
  };

  // ==========================================================================
  // RENDER UI
  // ==========================================================================
  return (
    <div className="min-h-screen bg-slate-100 text-slate-800 font-sans antialiased">
      {/* ==================================================================== */}
      {/* FLOATING HEADS-UP PWA PUSH NOTIFICATION BANNER (LOCKSCREEN STYLE)    */}
      {/* ==================================================================== */}
      {activePushBanner && (
        <div className="fixed top-4 inset-x-0 z-[110] flex justify-center px-4 pointer-events-none">
          <div
            className={`pointer-events-auto w-full max-w-md rounded-2xl shadow-2xl border p-4 backdrop-blur-md transition-all ${
              activePushBanner.category === 'EMERGENCY'
                ? 'bg-rose-950/95 border-rose-500 text-white'
                : 'bg-slate-900/95 border-slate-700 text-white'
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${
                    activePushBanner.category === 'EMERGENCY'
                      ? 'bg-rose-600 text-white'
                      : 'bg-emerald-500 text-slate-950'
                  }`}
                >
                  <Icon
                    name={
                      activePushBanner.category === 'EMERGENCY' ? 'alert' : 'bell'
                    }
                    className="w-5 h-5"
                  />
                </div>
                <div className="text-xs space-y-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="font-extrabold uppercase tracking-wider text-[10px] text-emerald-400">
                      EPI LOGISTICS PWA
                    </span>
                    <span className="text-slate-400">•</span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/10 text-amber-300">
                      {activePushBanner.targetLabel}
                    </span>
                  </div>
                  <p className="font-extrabold text-sm text-white">
                    {activePushBanner.title}
                  </p>
                  <p className="text-slate-200 leading-relaxed">
                    {activePushBanner.message}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActivePushBanner(null)}
                className="text-slate-400 hover:text-white cursor-pointer"
              >
                <Icon name="x" className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-3 pt-2.5 border-t border-white/10 flex items-center justify-end gap-2 text-xs">
              <button
                type="button"
                onClick={() => setActivePushBanner(null)}
                className="px-3 py-1 rounded-lg text-slate-300 hover:text-white cursor-pointer"
              >
                Tutup
              </button>
              <button
                type="button"
                onClick={() => handleNotificationJump(activePushBanner)}
                className="px-3.5 py-1 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold cursor-pointer"
              >
                Buka Sekarang
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* TOAST STATUS KONFIRMASI BAWAH                                        */}
      {/* ==================================================================== */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-[105] max-w-sm bg-slate-900 text-white rounded-2xl shadow-xl border border-slate-700 p-3.5 flex items-start gap-3">
          <div
            className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${
              toast.tone === 'rose'
                ? 'bg-rose-500/20 text-rose-400'
                : 'bg-emerald-500/20 text-emerald-400'
            }`}
          >
            <Icon
              name={toast.tone === 'rose' ? 'alert' : 'check'}
              className="w-4 h-4"
            />
          </div>
          <div className="text-xs">
            <p className="font-bold text-white">{toast.title}</p>
            <p className="text-slate-300 mt-0.5 leading-relaxed">{toast.message}</p>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* TOP BAR: ROLE SWITCHER (ADMIN VS SUPIR) & NOTIFICATION BELL          */}
      {/* ==================================================================== */}
      <header className="bg-slate-950 text-white sticky top-0 z-40 shadow-md print:hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-3 border-b border-slate-800">
          {/* Segmented Role Switcher */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex bg-slate-900 p-1 rounded-xl border border-slate-700">
              <button
                type="button"
                onClick={() => setRole('admin')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-extrabold transition-all cursor-pointer ${
                  role === 'admin'
                    ? 'bg-emerald-500 text-slate-950 shadow-xs'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <Icon name="building" className="w-3.5 h-3.5" />
                <span>Mode Admin Kantor</span>
              </button>

              <button
                type="button"
                onClick={() => setRole('driver')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-extrabold transition-all cursor-pointer ${
                  role === 'driver'
                    ? 'bg-amber-400 text-slate-950 shadow-xs'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <Icon name="smartphone" className="w-3.5 h-3.5" />
                <span>Mode Supir (Mobile App)</span>
              </button>
            </div>

            {/* Pemilih Akun Supir saat Mode Supir aktif */}
            {role === 'driver' && (
              <div className="flex items-center gap-1.5 bg-slate-800 border border-slate-700 rounded-xl px-2.5 py-1.5">
                <span className="text-[11px] text-amber-400 font-bold">Akun:</span>
                <select
                  value={selectedDriverPlate}
                  onChange={(e) => setSelectedDriverPlate(e.target.value)}
                  className="bg-transparent text-xs font-bold text-white focus:outline-none cursor-pointer"
                >
                  {DRIVER_ACCOUNTS.map((d) => (
                    <option key={d.plate} value={d.plate} className="bg-slate-900">
                      {d.name} — {d.plate}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          {/* Notification Bell & Status */}
          <div className="flex items-center gap-2.5">
            <span className="hidden md:inline-flex items-center gap-1.5 text-[11px] text-slate-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              Sinkronisasi Real-Time Aktif
            </span>

            {!isStandalone && (
              <button
                type="button"
                onClick={handleInstallPwa}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-extrabold transition-all cursor-pointer"
              >
                <Icon name="smartphone" className="w-3.5 h-3.5" />
                <span>Install App</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setShowNotificationLog(true)}
              className="relative flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-bold text-white transition-all cursor-pointer"
            >
              <Icon name="bell" className="w-4 h-4 text-amber-400" />
              <span>Log Push</span>
              {unreadCount > 0 && (
                <span className="px-1.5 py-0.2 rounded-full bg-rose-600 text-white text-[10px] font-extrabold">
                  {unreadCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Sub-Header Khusus Admin Kantor */}
        {role === 'admin' && (
          <div className="bg-slate-900">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500 text-slate-950 font-extrabold flex items-center justify-center shadow-md">
                  <Icon name="truck" className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-extrabold text-base tracking-tight">
                      EPI LOGISTICS TMS
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                      Wood Chip Fleet
                    </span>
                  </div>
                  <p className="text-xs text-slate-400">
                    Kontrol Order Muat, UJ Borongan, Timbangan & Invoice Customer
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="flex items-center bg-slate-800 p-1 rounded-xl border border-slate-700 text-xs">
                  <button
                    type="button"
                    onClick={() => setAdminTab('monitoring')}
                    className={`px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer ${
                      adminTab === 'monitoring'
                        ? 'bg-emerald-500 text-slate-950'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    Alur 5 Tahap
                  </button>
                  <button
                    type="button"
                    onClick={() => setAdminTab('rute')}
                    className={`px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer ${
                      adminTab === 'rute'
                        ? 'bg-emerald-500 text-slate-950'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    Master Rute & UJ
                  </button>
                  <button
                    type="button"
                    onClick={() => setAdminTab('invoice')}
                    className={`px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer ${
                      adminTab === 'invoice'
                        ? 'bg-emerald-500 text-slate-950'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    Rekap & Invoice
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setShowNewOrderModal(true)}
                  className="px-3.5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs flex items-center gap-1.5 cursor-pointer"
                >
                  <Icon name="plus" className="w-4 h-4" />
                  <span>Order Muat Baru</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* ==================================================================== */}
      {/* REAL-TIME PUSH NOTIFICATION LOG DRAWER (SLIDE-OVER)                  */}
      {/* ==================================================================== */}
      {showNotificationLog && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs z-[90] flex justify-end">
          <div className="w-full max-w-md bg-white h-full shadow-2xl border-l border-slate-200 flex flex-col">
            <div className="bg-slate-900 text-white p-4 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Icon name="bell" className="w-5 h-5 text-amber-400" />
                <div>
                  <h3 className="font-extrabold text-sm">
                    Log Push Notification Real-Time
                  </h3>
                  <p className="text-[11px] text-slate-400">
                    Simulasi notifikasi layar kunci HP Supir & Admin Kantor
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowNotificationLog(false)}
                className="text-slate-400 hover:text-white cursor-pointer"
              >
                <Icon name="x" className="w-5 h-5" />
              </button>
            </div>

            {/* Pengaturan Simulasi Banner & Tombol Tes */}
            <div className="p-3.5 bg-slate-50 border-b border-slate-200 space-y-2.5 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-700">
                  Banner Push Layar Kunci (Heads-Up)
                </span>
                <button
                  type="button"
                  onClick={() => setPushBannerEnabled((v) => !v)}
                  className={`px-3 py-1 rounded-full font-extrabold text-[11px] cursor-pointer ${
                    pushBannerEnabled
                      ? 'bg-emerald-600 text-white'
                      : 'bg-slate-300 text-slate-700'
                  }`}
                >
                  {pushBannerEnabled ? 'AKTIF' : 'NONAKTIF'}
                </button>
              </div>

              <button
                type="button"
                onClick={() =>
                  dispatchPushNotification({
                    targetRole: role === 'admin' ? 'driver' : 'admin',
                    targetPlate: selectedDriverPlate,
                    targetLabel:
                      role === 'admin'
                        ? `Push ke HP Supir (${selectedDriverPlate})`
                        : 'Push ke Admin Kantor',
                    title: 'Tes Koneksi Push Notification PWA',
                    message:
                      'Notifikasi latar belakang aktif meski aplikasi sedang tidak dibuka di layar.',
                    category: 'SUCCESS'
                  })
                }
                className="w-full py-2 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Icon name="send" className="w-3.5 h-3.5 text-amber-400" />
                <span>Tes Kirim Push Notifikasi</span>
              </button>
            </div>

            {/* Daftar Riwayat Notifikasi */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {notificationLogs.map((notif) => (
                <div
                  key={notif.id}
                  onClick={() => handleNotificationJump(notif)}
                  className={`rounded-2xl p-3.5 border transition-all cursor-pointer ${
                    notif.category === 'EMERGENCY'
                      ? 'bg-rose-50 border-rose-300 hover:border-rose-500'
                      : !notif.read
                      ? 'bg-amber-50/70 border-amber-300 hover:border-amber-500'
                      : 'bg-white border-slate-200 hover:border-slate-400'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span
                      className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full ${
                        notif.category === 'EMERGENCY'
                          ? 'bg-rose-600 text-white'
                          : notif.targetRole === 'driver'
                          ? 'bg-amber-200 text-amber-950'
                          : 'bg-emerald-100 text-emerald-900'
                      }`}
                    >
                      {notif.targetLabel}
                    </span>
                    <span className="text-[10px] text-slate-400">
                      {notif.timestamp}
                    </span>
                  </div>
                  <p className="text-xs font-extrabold text-slate-900">
                    {notif.title}
                  </p>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    {notif.message}
                  </p>
                  <div className="mt-2 pt-1.5 border-t border-slate-200/70 flex items-center justify-between text-[11px] font-bold text-blue-700">
                    <span>Klik untuk buka halaman terkait</span>
                    <Icon name="arrowRight" className="w-3 h-3" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* KONTEN UTAMA: MODE SUPIR (MOBILE APP) VS MODE ADMIN KANTOR           */}
      {/* ==================================================================== */}
      {role === 'driver' ? (
        <main className="py-6 px-4 flex flex-col items-center">
          {/* Info Hak Akses Supir */}
          <div className="w-full max-w-md mb-4 bg-white border border-slate-300 rounded-2xl p-3.5 flex items-center gap-3 shadow-xs">
            <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
              <Icon name="shield" className="w-5 h-5" />
            </div>
            <div className="text-xs text-slate-600">
              <p className="font-bold text-slate-900">
                Aplikasi Khusus Supir (Mobile View)
              </p>
              <p className="mt-0.5">
                Tarif customer & tagihan disembunyikan. Gunakan tombol merah di bawah untuk melapor kendala seperti <strong>Pecah Ban</strong>.
              </p>
            </div>
          </div>

          {/* Bingkai Smartphone */}
          <div className="w-full max-w-md bg-slate-50 rounded-[2.5rem] border-[8px] border-slate-900 shadow-2xl overflow-hidden flex flex-col min-h-[700px] relative">
            {/* Status Bar HP */}
            <div className="bg-slate-950 text-white px-6 pt-2.5 pb-2 flex items-center justify-between text-[11px] font-semibold">
              <span>09:41</span>
              <div className="w-20 h-4 bg-black rounded-full" />
              <span className="text-emerald-400 font-bold">5G • 98%</span>
            </div>

            {/* Header Profil Supir */}
            <div className="bg-slate-900 text-white px-5 pt-2 pb-5 rounded-b-3xl shadow-md">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-amber-400 text-slate-950 font-extrabold flex items-center justify-center">
                    <Icon name="truck" className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-amber-400 font-bold">
                      EPI Driver App
                    </span>
                    <h2 className="text-base font-bold leading-tight">
                      {activeDriverAccount.name}
                    </h2>
                    <p className="text-xs font-mono text-slate-300">
                      Armada: {activeDriverAccount.plate}
                    </p>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-[11px] font-semibold">
                  ● Online
                </span>
              </div>
            </div>

            {/* Isi Konten HP Supir */}
            <div className="flex-1 p-4 space-y-4 overflow-y-auto pb-24">
              {driverTab === 'riwayat' ? (
                <>
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                    Riwayat Ritase Selesai ({driverCompletedTasks.length})
                  </h3>
                  {driverCompletedTasks.length === 0 ? (
                    <div className="bg-white rounded-2xl p-6 text-center border border-slate-200 text-xs text-slate-500">
                      Belum ada ritase selesai untuk armada {activeDriverAccount.plate}.
                    </div>
                  ) : (
                    driverCompletedTasks.map((t) => (
                      <div
                        key={t.id}
                        className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs space-y-2 text-xs"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-mono font-bold text-slate-900">
                            {t.sjNumber || t.id}
                          </span>
                          <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold text-[10px]">
                            ✓ Terverifikasi
                          </span>
                        </div>
                        <div className="flex justify-between text-slate-600">
                          <span>Tujuan Bongkar:</span>
                          <span className="font-bold text-slate-900">
                            {t.destination} ({t.unloadDate})
                          </span>
                        </div>
                        <div className="flex justify-between text-slate-600">
                          <span>Netto Muat → Bongkar:</span>
                          <span className="font-mono font-bold text-slate-900">
                            {formatNumber(t.nettoMuat)} → {formatNumber(t.nettoBongkar)} Kg
                          </span>
                        </div>
                        <div className="flex justify-between pt-2 border-t border-slate-100">
                          <span className="text-slate-500">UJ Borongan Diterima:</span>
                          <span className="font-bold text-amber-700">
                            {formatRupiah(t.ujSolar + t.ujSupir)}
                          </span>
                        </div>
                      </div>
                    ))
                  )}
                </>
              ) : driverActiveTasks.length === 0 ? (
                <div className="bg-white rounded-3xl p-6 text-center border border-slate-200 shadow-xs space-y-3">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                    <Icon name="check" className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold text-sm text-slate-900">
                    Semua Tugas Selesai!
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Tidak ada antrean muat aktif untuk unit{' '}
                    <strong>{activeDriverAccount.plate}</strong>. Silakan tunggu jadwal order baru dari Admin Kantor.
                  </p>
                </div>
              ) : (
                driverActiveTasks.map((s) => {
                  const totalUJ = s.ujSolar + s.ujSupir;
                  const scaleForm = driverForms[s.id] || {
                    tara: s.taraWeight || 7400,
                    bruto: 22500,
                    photoName: `struk_timbang_pabrik_${s.plateNumber.replace(/\s+/g, '')}.jpg`,
                    bongkar: Math.round((s.nettoMuat || 14000) * 0.95),
                    qcPct: 3.5,
                    unloadPhotoName: `struk_bongkar_${s.plateNumber.replace(/\s+/g, '')}.jpg`
                  };
                  const liveNettoMuat = Math.max(
                    0,
                    (Number(scaleForm.bruto) || 0) - (Number(scaleForm.tara) || 0)
                  );
                  const hasActiveIncident =
                    s.incident && s.incident.status === 'active';

                  return (
                    <div
                      key={s.id}
                      className="bg-white rounded-3xl p-4 border border-slate-200 shadow-sm space-y-3.5"
                    >
                      {/* TOMBOL DARURAT / KENDALA DI JALAN (PECAH BAN / MOGOK) */}
                      {hasActiveIncident ? (
                        <div className="bg-rose-600 text-white rounded-2xl p-3.5 space-y-2.5 shadow-sm">
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex items-center gap-2">
                              <Icon
                                name="alert"
                                className="w-5 h-5 text-amber-300 shrink-0"
                              />
                              <div>
                                <p className="text-xs font-extrabold uppercase">
                                  Kendala Aktif: {s.incident.category}
                                </p>
                                <p className="text-[11px] text-rose-100">
                                  Lokasi: {s.incident.location}
                                </p>
                              </div>
                            </div>
                            <span className="px-2 py-0.5 rounded-full bg-white/20 text-[10px] font-bold">
                              Darurat
                            </span>
                          </div>

                          <div className="bg-rose-950/40 rounded-xl p-2.5 text-[11px] space-y-1">
                            <div className="flex justify-between">
                              <span className="text-rose-200">Penanganan:</span>
                              <span className="font-bold">
                                {s.incident.handlingType}
                              </span>
                            </div>
                            {s.incident.costAmount > 0 && (
                              <div className="flex justify-between">
                                <span className="text-rose-200">Dana Darurat:</span>
                                <span className="font-bold text-amber-300">
                                  {formatRupiah(s.incident.costAmount)} (
                                  {s.incident.fundStatus})
                                </span>
                              </div>
                            )}
                          </div>

                          <button
                            type="button"
                            onClick={() => handleResolveIncident(s.id)}
                            className="w-full py-2.5 px-3 rounded-xl bg-white hover:bg-rose-50 text-rose-700 font-extrabold text-xs flex items-center justify-center gap-1.5 cursor-pointer"
                          >
                            <Icon
                              name="check"
                              className="w-4 h-4 text-emerald-600"
                            />
                            <span>Kendala Selesai & Lanjut Jalan</span>
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => openIncidentModal(s)}
                          className="w-full py-2.5 px-3.5 rounded-2xl bg-gradient-to-r from-rose-600 to-orange-600 hover:from-rose-500 hover:to-orange-500 text-white font-extrabold text-xs flex items-center justify-center gap-2 shadow-sm cursor-pointer"
                        >
                          <Icon
                            name="alert"
                            className="w-4 h-4 text-amber-200 shrink-0"
                          />
                          <span>Lapor Kendala di Jalan (Pecah Ban / Mogok)</span>
                        </button>
                      )}

                      {/* Info Order */}
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="text-[10px] font-bold uppercase text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                            Order #{s.orderCode}
                          </span>
                          <h4 className="font-extrabold text-sm text-slate-900 mt-1.5">
                            {s.customer}
                          </h4>
                          <p className="text-xs text-slate-500">
                            Muatan: <strong>{s.cargo}</strong> • {s.scheduleDate}
                          </p>
                        </div>
                        <span className="px-2.5 py-1 rounded-full bg-slate-900 text-white font-bold text-[11px]">
                          Tahap {s.stage}/5
                        </span>
                      </div>

                      {/* Rute */}
                      <div className="bg-slate-50 rounded-2xl p-3 border border-slate-200 flex items-center justify-between text-xs">
                        <div>
                          <span className="text-[10px] text-slate-400 block">
                            Asal Muat
                          </span>
                          <span className="font-bold text-slate-800">
                            Pabrik Carita
                          </span>
                        </div>
                        <Icon
                          name="arrowRight"
                          className="w-4 h-4 text-emerald-600"
                        />
                        <div className="text-right">
                          <span className="text-[10px] text-slate-400 block">
                            Tujuan Bongkar
                          </span>
                          <span className="font-extrabold text-emerald-700">
                            {s.destination}
                          </span>
                        </div>
                      </div>

                      {/* TAHAP 1: PENGAJUAN UANG JALAN BORONGAN */}
                      {s.stage === 1 && (
                        <div className="space-y-3">
                          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-3.5 space-y-2 text-xs">
                            <p className="font-bold text-amber-950">
                              Rincian UJ Borongan Rute {s.destination}:
                            </p>
                            <div className="flex justify-between">
                              <span className="text-amber-900/75">
                                Jatah Solar (PP):
                              </span>
                              <span className="font-mono font-bold text-slate-900">
                                {formatRupiah(s.ujSolar)}
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-amber-900/75">
                                Uang Jalan & Makan Supir:
                              </span>
                              <span className="font-mono font-bold text-slate-900">
                                {formatRupiah(s.ujSupir)}
                              </span>
                            </div>
                            <div className="flex justify-between pt-2 border-t border-amber-200 font-extrabold text-amber-950">
                              <span>Total Pengajuan UJ:</span>
                              <span>{formatRupiah(totalUJ)}</span>
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => handleDriverRequestUJ(s.id)}
                            className="w-full py-3 px-4 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs flex items-center justify-center gap-2 shadow-sm cursor-pointer"
                          >
                            <Icon name="wallet" className="w-4 h-4" />
                            <span>Ajukan Uang Jalan Borongan</span>
                          </button>
                        </div>
                      )}

                      {/* TAHAP 2: MENUNGGU APPROVAL KASIR */}
                      {s.stage === 2 && (
                        <div className="bg-amber-50 border border-amber-300 rounded-2xl p-3.5 text-xs space-y-1.5">
                          <div className="flex items-center gap-2 font-bold text-amber-900">
                            <Icon
                              name="clock"
                              className="w-4 h-4 text-amber-600"
                            />
                            <span>Menunggu Pencairan UJ oleh Admin / Kasir</span>
                          </div>
                          <p className="text-amber-800/85 leading-relaxed">
                            Pengajuan <strong>{formatRupiah(totalUJ)}</strong> sudah masuk ke kantor. Setelah cair, form timbang pabrik terbuka otomatis.
                          </p>
                        </div>
                      )}

                      {/* TAHAP 3: INPUT TIMBANG PABRIK ASAL (TARA & BRUTO) */}
                      {s.stage === 3 && (
                        <div className="space-y-3 text-xs">
                          <div className="bg-blue-50 border border-blue-200 rounded-2xl p-3 space-y-1">
                            <div className="flex items-center justify-between font-bold text-blue-900">
                              <span>✓ UJ Cair ({formatRupiah(totalUJ)})</span>
                              <span className="px-2 py-0.5 rounded-full bg-blue-600 text-white text-[10px]">
                                Timbang Pabrik
                              </span>
                            </div>
                            <p className="text-blue-800/80">
                              Isi berat kosong (Tara) & berat isi (Bruto) lalu unggah foto struk timbangan.
                            </p>
                          </div>

                          <div className="grid grid-cols-2 gap-2.5">
                            <div>
                              <label className="block font-bold text-slate-700 mb-1">
                                Berat Kosong / Tara (Kg)
                              </label>
                              <input
                                type="number"
                                value={scaleForm.tara ?? 7400}
                                onChange={(e) =>
                                  updateDriverFormField(
                                    s.id,
                                    'tara',
                                    e.target.value
                                  )
                                }
                                className="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono font-bold text-slate-900"
                              />
                            </div>
                            <div>
                              <label className="block font-bold text-slate-700 mb-1">
                                Berat Isi / Bruto (Kg)
                              </label>
                              <input
                                type="number"
                                value={scaleForm.bruto ?? 22500}
                                onChange={(e) =>
                                  updateDriverFormField(
                                    s.id,
                                    'bruto',
                                    e.target.value
                                  )
                                }
                                className="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono font-bold text-slate-900"
                              />
                            </div>
                          </div>

                          <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-2.5 flex items-center justify-between">
                            <span className="font-bold text-emerald-900">
                              Netto Muat Pabrik:
                            </span>
                            <span className="font-mono font-extrabold text-sm text-emerald-800">
                              {formatNumber(liveNettoMuat)} Kg
                            </span>
                          </div>

                          <div>
                            <label className="block font-bold text-slate-700 mb-1">
                              Foto Struk Timbang Pabrik Asal
                            </label>
                            <div className="flex items-center justify-between px-3 py-2 rounded-xl border border-dashed border-blue-400 bg-blue-50/40">
                              <span className="font-mono text-[11px] text-slate-700 truncate">
                                {scaleForm.photoName}
                              </span>
                              <label className="text-blue-700 font-bold cursor-pointer shrink-0 ml-2 flex items-center gap-1">
                                <Icon name="camera" className="w-3.5 h-3.5" />
                                <span>Ganti Foto</span>
                                <input
                                  type="file"
                                  accept="image/*"
                                  className="hidden"
                                  onChange={(e) =>
                                    updateDriverFormField(
                                      s.id,
                                      'photoName',
                                      e.target.files?.[0]?.name ||
                                        scaleForm.photoName
                                    )
                                  }
                                />
                              </label>
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => handleDriverSubmitOriginScale(s)}
                            className="w-full py-3 px-4 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-extrabold text-xs flex items-center justify-center gap-2 shadow-sm cursor-pointer"
                          >
                            <Icon name="send" className="w-4 h-4" />
                            <span>Kirim Data Timbang & Mulai Jalan</span>
                          </button>
                        </div>
                      )}

                      {/* TAHAP 4: PENGIRIMAN & TIMBANG BONGKAR TUJUAN */}
                      {s.stage === 4 && (
                        <div className="space-y-3 text-xs">
                          <div className="bg-indigo-50 border border-indigo-200 rounded-2xl p-3 space-y-1">
                            <div className="flex justify-between">
                              <span className="text-indigo-900/75">
                                No. Surat Jalan:
                              </span>
                              <span className="font-mono font-bold text-indigo-950">
                                {s.sjNumber}
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-indigo-900/75">
                                Netto Muat Pabrik:
                              </span>
                              <span className="font-mono font-bold text-slate-900">
                                {formatNumber(s.nettoMuat)} Kg
                              </span>
                            </div>
                          </div>

                          <div>
                            <label className="block font-bold text-slate-700 mb-1">
                              Netto Bongkar Tujuan (Kg)
                            </label>
                            <input
                              type="number"
                              value={
                                scaleForm.bongkar ??
                                Math.round((s.nettoMuat || 14000) * 0.95)
                              }
                              onChange={(e) =>
                                updateDriverFormField(
                                  s.id,
                                  'bongkar',
                                  e.target.value
                                )
                              }
                              className="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono font-bold text-emerald-800"
                            />
                          </div>

                          <div>
                            <label className="block font-bold text-slate-700 mb-1">
                              Foto Struk Timbang Tujuan & SJ TTD
                            </label>
                            <div className="flex items-center justify-between px-3 py-2 rounded-xl border border-dashed border-emerald-400 bg-emerald-50/40">
                              <span className="font-mono text-[11px] text-slate-700 truncate">
                                {scaleForm.unloadPhotoName}
                              </span>
                              <label className="text-emerald-700 font-bold cursor-pointer shrink-0 ml-2 flex items-center gap-1">
                                <Icon name="camera" className="w-3.5 h-3.5" />
                                <span>Upload Foto</span>
                                <input
                                  type="file"
                                  accept="image/*"
                                  className="hidden"
                                  onChange={(e) =>
                                    updateDriverFormField(
                                      s.id,
                                      'unloadPhotoName',
                                      e.target.files?.[0]?.name ||
                                        scaleForm.unloadPhotoName
                                    )
                                  }
                                />
                              </label>
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() =>
                              handleDriverSubmitDestinationScale(s)
                            }
                            className="w-full py-3 px-4 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs flex items-center justify-center gap-2 shadow-sm cursor-pointer"
                          >
                            <Icon name="check" className="w-4 h-4" />
                            <span>Upload Bukti Bongkar Tujuan</span>
                          </button>
                        </div>
                      )}

                      {/* TAHAP 5: MENUNGGU VERIFIKASI ADMIN */}
                      {s.stage === 5 && (
                        <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-3.5 text-xs space-y-1.5">
                          <div className="flex items-center gap-2 font-bold text-emerald-900">
                            <Icon
                              name="check"
                              className="w-4 h-4 text-emerald-600"
                            />
                            <span>
                              Bukti Bongkar Terkirim (
                              {formatNumber(s.nettoBongkar)} Kg)
                            </span>
                          </div>
                          <p className="text-emerald-800/85">
                            Menunggu verifikasi Admin Kantor untuk masuk ke rekap tagihan customer.
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>

            {/* Navigasi Bawah Smartphone */}
            <div className="bg-white border-t border-slate-200 px-6 py-2.5 flex items-center justify-around absolute bottom-0 inset-x-0">
              <button
                type="button"
                onClick={() => setDriverTab('tugas')}
                className={`flex flex-col items-center gap-1 text-[11px] cursor-pointer ${
                  driverTab === 'tugas'
                    ? 'text-emerald-600 font-extrabold'
                    : 'text-slate-400 hover:text-slate-700 font-medium'
                }`}
              >
                <Icon name="clipboard" className="w-5 h-5" />
                <span>Tugas Aktif</span>
              </button>

              <button
                type="button"
                onClick={() => setDriverTab('riwayat')}
                className={`flex flex-col items-center gap-1 text-[11px] cursor-pointer ${
                  driverTab === 'riwayat'
                    ? 'text-emerald-600 font-extrabold'
                    : 'text-slate-400 hover:text-slate-700 font-medium'
                }`}
              >
                <Icon name="history" className="w-5 h-5" />
                <span>Riwayat & UJ</span>
              </button>

              <button
                type="button"
                onClick={() => setRole('admin')}
                className="flex flex-col items-center gap-1 text-[11px] text-slate-400 hover:text-slate-700 font-medium cursor-pointer"
              >
                <Icon name="building" className="w-5 h-5" />
                <span>Ke Admin</span>
              </button>
            </div>
          </div>
        </main>
      ) : (
        /* ================================================================== */
        /* MODE ADMIN KANTOR (DASHBOARD WEB)                                  */
        /* ================================================================== */
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
          {/* KPI Cards */}
          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 print:hidden">
            <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Unit Order Aktif
                </span>
                <div className="w-8 h-8 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center">
                  <Icon name="truck" className="w-4 h-4" />
                </div>
              </div>
              <div className="mt-3">
                <div className="text-2xl font-extrabold text-slate-900">
                  {kpiStats.activeOrderCount} Unit
                </div>
                <p className="text-xs text-slate-500 mt-1">
                  Batch #ORD-2026-1201 • Wood Chip
                </p>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Uang Jalan (UJ) Cair
                </span>
                <div className="w-8 h-8 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center">
                  <Icon name="wallet" className="w-4 h-4" />
                </div>
              </div>
              <div className="mt-3">
                <div className="text-xl font-extrabold text-slate-900">
                  {formatRupiah(kpiStats.totalUJOut)}
                </div>
                <p className="text-xs text-slate-500 mt-1">
                  Dari{' '}
                  <strong className="text-amber-700">
                    {kpiStats.disbursedCount}
                  </strong>{' '}
                  unit dicairkan
                </p>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Netto Bongkar Terverifikasi
                </span>
                <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center">
                  <Icon name="scale" className="w-4 h-4" />
                </div>
              </div>
              <div className="mt-3">
                <div className="text-xl font-extrabold text-slate-900">
                  {formatNumber(kpiStats.totalNettoBongkar)}{' '}
                  <span className="text-sm font-semibold text-slate-500">
                    Kg
                  </span>
                </div>
                <p className="text-xs text-slate-500 mt-1">
                  Susut / QC:{' '}
                  <strong className="text-rose-600">
                    {formatNumber(kpiStats.totalSusut)} Kg
                  </strong>
                </p>
              </div>
            </div>

            <div className="bg-slate-900 rounded-2xl p-5 border border-slate-800 shadow-xs">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                  Total Siap Invoice
                </span>
                <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-300 flex items-center justify-center">
                  <Icon name="receipt" className="w-4 h-4" />
                </div>
              </div>
              <div className="mt-3">
                <div className="text-xl font-extrabold text-white">
                  {formatRupiah(kpiStats.totalInvoiceBill)}
                </div>
                <p className="text-xs text-slate-300 mt-1">
                  PT. Carita Ufuk Timur •{' '}
                  <span className="text-emerald-300 font-semibold">
                    Rp 190/kg
                  </span>
                </p>
              </div>
            </div>
          </section>

          {/* TAB 1: MONITORING 5 TAHAP & KENDALA PERJALANAN */}
          {adminTab === 'monitoring' && (
            <div className="space-y-5">
              {/* Filter Bar */}
              <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h2 className="text-base font-extrabold text-slate-900">
                    Monitoring Operasional & Kendala Perjalanan
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Pantau progres 5 tahap tiap unit, setujui UJ borongan, verifikasi bukti bongkar, dan tangani laporan kendala jalan.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-1.5 bg-slate-100 p-1 rounded-xl text-xs">
                  {[
                    { id: 'ALL', label: 'Semua Unit' },
                    { id: 'DRIVER', label: 'Giliran Supir' },
                    { id: 'ADMIN', label: 'Perlu Approval Admin' },
                    { id: 'DONE', label: 'Selesai Invoice' }
                  ].map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setStageFilter(f.id)}
                      className={`px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer ${
                        stageFilter === f.id
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Kartu Armada */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {filteredAdminShipments.map((s) => {
                  const totalUJ = s.ujSolar + s.ujSupir;
                  const hasActiveIncident =
                    s.incident && s.incident.status === 'active';
                  const isDriverTurn =
                    s.stage === 1 || s.stage === 3 || s.stage === 4;

                  return (
                    <div
                      key={s.id}
                      className={`bg-white rounded-2xl border shadow-xs p-5 flex flex-col justify-between gap-4 transition-all ${
                        hasActiveIncident
                          ? 'border-rose-400 ring-2 ring-rose-500/20'
                          : 'border-slate-200 hover:shadow-md'
                      }`}
                    >
                      <div className="space-y-3.5">
                        {/* Header Kartu */}
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-mono font-extrabold text-base text-slate-900 bg-slate-100 px-2.5 py-0.5 rounded-lg border border-slate-300">
                                {s.plateNumber}
                              </span>
                              <span className="text-xs font-semibold text-slate-500">
                                {s.driverName} ({s.driverPhone})
                              </span>
                            </div>
                            <p className="text-xs text-slate-500 mt-1">
                              {s.customer} • Tujuan:{' '}
                              <strong className="text-slate-900">
                                {s.destination}
                              </strong>
                            </p>
                          </div>

                          <span
                            className={`px-2.5 py-1 rounded-full text-[11px] font-bold shrink-0 ${
                              s.stage === 6
                                ? 'bg-emerald-100 text-emerald-800'
                                : isDriverTurn
                                ? 'bg-amber-100 text-amber-900'
                                : 'bg-blue-100 text-blue-900'
                            }`}
                          >
                            {s.stage === 6
                              ? '✓ Selesai Invoice'
                              : isDriverTurn
                              ? `Tahap ${s.stage}: Giliran Supir`
                              : `Tahap ${s.stage}: Giliran Admin`}
                          </span>
                        </div>

                        {/* Kotak Peringatan Kendala Aktif */}
                        {hasActiveIncident && (
                          <div className="bg-rose-50 border border-rose-300 rounded-xl p-3.5 space-y-2.5 text-xs">
                            <div className="flex items-start justify-between gap-2">
                              <div className="flex items-center gap-2 text-rose-800 font-extrabold">
                                <Icon
                                  name="alert"
                                  className="w-4 h-4 text-rose-600 shrink-0"
                                />
                                <span>
                                  KENDALA DI JALAN:{' '}
                                  {s.incident.category.toUpperCase()}
                                </span>
                              </div>
                              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-600 text-white">
                                {s.incident.reportedAt}
                              </span>
                            </div>

                            <div className="space-y-1 text-rose-950">
                              <p>
                                <strong>Lokasi:</strong> {s.incident.location} •{' '}
                                <strong>Opsi:</strong> {s.incident.handlingType}
                              </p>
                              <p className="text-rose-800 italic">
                                "{s.incident.notes}"
                              </p>
                              <p className="text-[11px] font-mono text-rose-700">
                                Lampiran: {s.incident.damagePhoto} |{' '}
                                {s.incident.receiptPhoto}
                              </p>
                            </div>

                            {s.incident.costAmount > 0 && (
                              <div className="bg-white border border-rose-200 rounded-lg p-2.5 flex items-center justify-between gap-2">
                                <div>
                                  <span className="text-[11px] text-slate-500 block">
                                    Biaya Darurat (Di luar UJ):
                                  </span>
                                  <span className="font-mono font-extrabold text-sm text-rose-700">
                                    {formatRupiah(s.incident.costAmount)}
                                  </span>
                                </div>
                                {s.incident.fundStatus ===
                                'Menunggu Approval Admin' ? (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      handleApproveIncidentFund(s.id)
                                    }
                                    className="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-bold text-[11px] cursor-pointer"
                                  >
                                    Setujui & Cairkan Dana Darurat
                                  </button>
                                ) : (
                                  <span className="px-2.5 py-1 rounded-lg bg-emerald-100 text-emerald-800 font-bold text-[11px]">
                                    ✓ {s.incident.fundStatus}
                                  </span>
                                )}
                              </div>
                            )}

                            <div className="flex justify-end">
                              <button
                                type="button"
                                onClick={() => handleResolveIncident(s.id)}
                                className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-bold text-[11px] cursor-pointer"
                              >
                                Tandai Kendala Selesai
                              </button>
                            </div>
                          </div>
                        )}

                        {/* Detail Tahapan */}
                        <div className="bg-slate-50 rounded-xl p-3 border border-slate-200 space-y-1.5 text-xs">
                          <div className="flex justify-between">
                            <span className="text-slate-500">
                              UJ Borongan (Solar + Supir):
                            </span>
                            <span className="font-mono font-bold text-slate-900">
                              {formatRupiah(totalUJ)} ({s.ujStatus})
                            </span>
                          </div>
                          {s.nettoMuat && (
                            <div className="flex justify-between">
                              <span className="text-slate-500">
                                Netto Muat & No. SJ:
                              </span>
                              <span className="font-mono font-bold text-blue-700">
                                {formatNumber(s.nettoMuat)} Kg • {s.sjNumber}
                              </span>
                            </div>
                          )}
                          {s.nettoBongkar && (
                            <div className="flex justify-between">
                              <span className="text-slate-500">
                                Netto Bongkar Tujuan:
                              </span>
                              <span className="font-mono font-extrabold text-emerald-700">
                                {formatNumber(s.nettoBongkar)} Kg
                              </span>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Tombol Aksi Admin */}
                      <div className="flex flex-wrap items-center gap-2 pt-1">
                        {s.stage === 2 && (
                          <button
                            type="button"
                            onClick={() => handleAdminApproveUJ(s.id)}
                            className="flex-1 py-2.5 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs flex items-center justify-center gap-1.5 cursor-pointer"
                          >
                            <Icon name="wallet" className="w-4 h-4" />
                            <span>
                              Approve & Cairkan UJ ({formatRupiah(totalUJ)})
                            </span>
                          </button>
                        )}

                        {s.stage === 5 && (
                          <button
                            type="button"
                            onClick={() => handleAdminVerifyUnload(s.id)}
                            className="flex-1 py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs flex items-center justify-center gap-1.5 cursor-pointer"
                          >
                            <Icon name="check" className="w-4 h-4" />
                            <span>Verifikasi Bongkar & Masuk Invoice</span>
                          </button>
                        )}

                        {(s.stage === 1 || s.stage === 3 || s.stage === 4) && (
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedDriverPlate(s.plateNumber);
                              setDriverTab('tugas');
                              setRole('driver');
                            }}
                            className="flex-1 py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer"
                          >
                            <Icon
                              name="smartphone"
                              className="w-3.5 h-3.5 text-amber-600"
                            />
                            <span>Buka di HP {s.driverName}</span>
                          </button>
                        )}

                        {(s.nettoMuat || s.nettoBongkar) && (
                          <button
                            type="button"
                            onClick={() => setProofModalShipment(s)}
                            className="py-2.5 px-3 rounded-xl border border-slate-300 hover:bg-slate-50 text-slate-700 font-bold text-xs flex items-center gap-1 cursor-pointer"
                          >
                            <Icon name="eye" className="w-3.5 h-3.5" />
                            <span>Bukti</span>
                          </button>
                        )}

                        {s.stage < 6 && !hasActiveIncident && (
                          <button
                            type="button"
                            onClick={() => openIncidentModal(s)}
                            className="py-2.5 px-3 rounded-xl border border-rose-300 bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold text-xs flex items-center gap-1 cursor-pointer"
                          >
                            <Icon name="alert" className="w-3.5 h-3.5" />
                            <span>Lapor / Input Kendala</span>
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 2: MASTER RUTE & UANG JALAN BORONGAN */}
          {adminTab === 'rute' && (
            <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
              <div className="p-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h2 className="text-base font-extrabold text-slate-900">
                    Master Rute & Tarif Uang Jalan (UJ) Borongan
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Setiap tujuan customer memiliki rincian borongan Solar dan Uang Jalan Supir yang berbeda.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={openCreateRouteModal}
                  className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                >
                  <Icon name="plus" className="w-4 h-4" />
                  <span>Tambah Master Rute</span>
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold uppercase text-slate-500">
                      <th className="py-3 px-4">Kode</th>
                      <th className="py-3 px-4">Asal Muat</th>
                      <th className="py-3 px-4">Tujuan Bongkar</th>
                      <th className="py-3 px-4 text-right">Jarak</th>
                      <th className="py-3 px-4 text-right">Solar (PP)</th>
                      <th className="py-3 px-4 text-right">UJ Supir</th>
                      <th className="py-3 px-4 text-right bg-amber-50 text-amber-900">
                        Total UJ Borongan
                      </th>
                      <th className="py-3 px-4 text-right">Tarif Customer</th>
                      <th className="py-3 px-4 text-center">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {routes.map((r) => {
                      const hasActiveOrder = shipments.some(
                        (s) => s.routeId === r.id && s.stage < 6
                      );
                      return (
                        <tr key={r.id} className="hover:bg-slate-50">
                        <td className="py-3 px-4 font-mono font-bold">
                          {r.id}
                        </td>
                        <td className="py-3 px-4">{r.origin}</td>
                        <td className="py-3 px-4 font-bold text-emerald-700">
                          {r.destination}
                        </td>
                        <td className="py-3 px-4 text-right text-slate-600">
                          {r.distanceKm} km
                        </td>
                        <td className="py-3 px-4 text-right font-mono">
                          {formatRupiah(r.solarAmount)}
                        </td>
                        <td className="py-3 px-4 text-right font-mono">
                          {formatRupiah(r.driverAllowance)}
                        </td>
                        <td className="py-3 px-4 text-right font-mono font-extrabold text-amber-900 bg-amber-50/50">
                          {formatRupiah(r.solarAmount + r.driverAllowance)}
                        </td>
                        <td className="py-3 px-4 text-right font-mono font-bold">
                          Rp {r.ratePerKg}/kg
                        </td>
                        <td className="py-3 px-4 text-center">
                          <div className="inline-flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => openEditRouteModal(r)}
                              className="px-2.5 py-1 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 text-xs font-bold cursor-pointer"
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              disabled={hasActiveOrder}
                              onClick={() => handleDeleteRoute(r)}
                              title={
                                hasActiveOrder
                                  ? 'Tidak dapat dihapus selama masih ada order muatan aktif'
                                  : 'Hapus master rute'
                              }
                              className={`px-2.5 py-1 rounded-lg border text-xs font-bold ${
                                hasActiveOrder
                                  ? 'border-slate-200 bg-slate-100 text-slate-400 cursor-not-allowed'
                                  : 'border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-700 cursor-pointer'
                              }`}
                            >
                              Hapus
                            </button>
                          </div>
                        </td>
                      </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 3: REKAP & PREVIEW INVOICE (PT. CARITA UFUK TIMUR) */}
          {adminTab === 'invoice' && (
            <div className="space-y-4">
              <div className="bg-white rounded-2xl p-4 border border-slate-200 flex items-center justify-between print:hidden">
                <div>
                  <h3 className="text-sm font-extrabold text-slate-900">
                    Preview Rekap Invoice Pengiriman Wood Chip
                  </h3>
                  <p className="text-xs text-slate-500">
                    Otomatis merekap seluruh ritase yang telah diverifikasi selesai bongkar.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center gap-2 cursor-pointer"
                >
                  <Icon name="printer" className="w-4 h-4" />
                  <span>Cetak / Simpan PDF</span>
                </button>
              </div>

              <div className="bg-white rounded-2xl border border-slate-300 shadow-sm p-6 sm:p-8 max-w-5xl mx-auto">
                <div className="flex flex-col sm:flex-row justify-between items-start border-b-2 border-slate-900 pb-5 gap-4">
                  <div>
                    <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                      INVOICE
                    </h1>
                    <div className="mt-3 space-y-1 text-xs sm:text-sm">
                      <p>
                        <span className="text-slate-500 inline-block w-24">
                          Kepada Yth
                        </span>
                        : <strong>PT. Carita Ufuk Timur</strong>
                      </p>
                      <p>
                        <span className="text-slate-500 inline-block w-24">
                          Periode
                        </span>
                        : Pengiriman 29 Nov - 6 Des 2026
                      </p>
                    </div>
                  </div>
                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-right">
                    <span className="text-xs font-bold uppercase text-slate-500">
                      Total Tagihan
                    </span>
                    <div className="text-2xl font-extrabold text-emerald-700 mt-1">
                      {formatRupiah(kpiStats.totalInvoiceBill)}
                    </div>
                  </div>
                </div>

                <div className="mt-5 overflow-x-auto">
                  <table className="w-full text-xs border-collapse border border-slate-300">
                    <thead>
                      <tr className="bg-slate-100 font-bold text-center">
                        <th className="border border-slate-300 py-2 px-2">No.</th>
                        <th className="border border-slate-300 py-2 px-2">
                          Tgl Muat
                        </th>
                        <th className="border border-slate-300 py-2 px-2">
                          Tgl Bongkar
                        </th>
                        <th className="border border-slate-300 py-2 px-2">
                          NO POLISI
                        </th>
                        <th className="border border-slate-300 py-2 px-2">
                          TUJUAN
                        </th>
                        <th className="border border-slate-300 py-2 px-2">
                          BARANG
                        </th>
                        <th className="border border-slate-300 py-2 px-2 text-right">
                          MUAT (Kg)
                        </th>
                        <th className="border border-slate-300 py-2 px-2 text-right">
                          NETTO BONGKAR
                        </th>
                        <th className="border border-slate-300 py-2 px-2 text-right">
                          HARGA (Rp/kg)
                        </th>
                        <th className="border border-slate-300 py-2 px-2 text-right">
                          TOTAL (Rp)
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {kpiStats.verifiedInvoices.map((row, idx) => (
                        <tr key={row.id}>
                          <td className="border border-slate-300 py-2 px-2 text-center">
                            {idx + 1}
                          </td>
                          <td className="border border-slate-300 py-2 px-2 text-center">
                            {row.loadDate}
                          </td>
                          <td className="border border-slate-300 py-2 px-2 text-center">
                            {row.unloadDate}
                          </td>
                          <td className="border border-slate-300 py-2 px-2 text-center font-mono font-bold">
                            {row.plateNumber}
                          </td>
                          <td className="border border-slate-300 py-2 px-2 text-center">
                            {row.destination}
                          </td>
                          <td className="border border-slate-300 py-2 px-2 text-center">
                            {row.cargo}
                          </td>
                          <td className="border border-slate-300 py-2 px-2 text-right font-mono">
                            {formatNumber(row.nettoMuat)}
                          </td>
                          <td className="border border-slate-300 py-2 px-2 text-right font-mono font-bold">
                            {formatNumber(row.nettoBongkar)}
                          </td>
                          <td className="border border-slate-300 py-2 px-2 text-right font-mono">
                            {row.ratePerKg}
                          </td>
                          <td className="border border-slate-300 py-2 px-2 text-right font-mono font-bold">
                            {formatNumber(
                              (row.nettoBongkar || 0) * row.ratePerKg
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                    <tfoot>
                      <tr className="bg-slate-100 font-bold">
                        <td
                          colSpan={6}
                          className="border border-slate-300 py-2.5 px-3 text-center"
                        >
                          TOTAL
                        </td>
                        <td className="border border-slate-300 py-2.5 px-2 text-right font-mono">
                          {formatNumber(kpiStats.totalNettoMuat)}
                        </td>
                        <td className="border border-slate-300 py-2.5 px-2 text-right font-mono text-emerald-700">
                          {formatNumber(kpiStats.totalNettoBongkar)}
                        </td>
                        <td className="border border-slate-300 py-2.5 px-2 text-right">
                          -
                        </td>
                        <td className="border border-slate-300 py-2.5 px-2 text-right font-mono">
                          {formatNumber(kpiStats.totalInvoiceBill)}
                        </td>
                      </tr>
                    </tfoot>
                  </table>
                </div>

                <div className="mt-6 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 text-xs sm:text-sm">
                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-1">
                    <p className="font-bold underline mb-1">Pembayaran :</p>
                    <p>
                      <span className="text-slate-500 inline-block w-28">
                        Nama Bank
                      </span>
                      : <strong>BCA KCP Labuan</strong>
                    </p>
                    <p>
                      <span className="text-slate-500 inline-block w-28">
                        No. Rekening
                      </span>
                      : <strong className="font-mono">4931096545</strong>
                    </p>
                    <p>
                      <span className="text-slate-500 inline-block w-28">
                        Atas Nama
                      </span>
                      : <strong>EPI</strong>
                    </p>
                  </div>

                  <div className="text-right">
                    <p>Carita, 6 Desember 2026</p>
                    <p className="font-bold mt-10 border-t border-slate-400 pt-1 px-4 inline-block">
                      EPI Logistics
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>
      )}

      {/* ==================================================================== */}
      {/* MODAL 1: ORDER MUAT BARU (ADMIN)                                     */}
      {/* ==================================================================== */}
      {showNewOrderModal && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-md overflow-hidden">
            <div className="bg-slate-900 text-white px-5 py-4 flex items-center justify-between">
              <h3 className="font-extrabold text-sm">
                Jadwalkan Order Muat Baru
              </h3>
              <button
                type="button"
                onClick={() => setShowNewOrderModal(false)}
                className="text-slate-400 hover:text-white cursor-pointer"
              >
                <Icon name="x" className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateNewOrder} className="p-5 space-y-3.5 text-xs">
              <div>
                <label className="block font-bold text-slate-700 uppercase mb-1">
                  Customer
                </label>
                <input
                  type="text"
                  value={newOrderForm.customer}
                  onChange={(e) =>
                    setNewOrderForm((p) => ({ ...p, customer: e.target.value }))
                  }
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 font-semibold"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 uppercase mb-1">
                  Rute & Tujuan Bongkar
                </label>
                <select
                  value={newOrderForm.routeId}
                  onChange={(e) =>
                    setNewOrderForm((p) => ({ ...p, routeId: e.target.value }))
                  }
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white font-semibold"
                >
                  {routes.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.destination} — UJ{' '}
                      {formatRupiah(r.solarAmount + r.driverAllowance)} (Rp{' '}
                      {r.ratePerKg}/kg)
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 uppercase mb-1">
                    Armada & Supir
                  </label>
                  <select
                    value={newOrderForm.plateNumber}
                    onChange={(e) =>
                      setNewOrderForm((p) => ({
                        ...p,
                        plateNumber: e.target.value
                      }))
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white font-bold"
                  >
                    {DRIVER_ACCOUNTS.map((d) => (
                      <option key={d.plate} value={d.plate}>
                        {d.plate} ({d.name})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 uppercase mb-1">
                    Tanggal Muat
                  </label>
                  <input
                    type="text"
                    value={newOrderForm.scheduleDate}
                    onChange={(e) =>
                      setNewOrderForm((p) => ({
                        ...p,
                        scheduleDate: e.target.value
                      }))
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 font-semibold"
                  />
                </div>
              </div>

              <div className="pt-3 flex justify-end gap-2 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setShowNewOrderModal(false)}
                  className="px-4 py-2 rounded-xl border border-slate-300 font-bold text-slate-700 cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold cursor-pointer"
                >
                  Terbitkan Order Muat
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* MODAL 2: TAMBAH / EDIT MASTER RUTE                                   */}
      {/* ==================================================================== */}
      {showNewRouteModal && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-md overflow-hidden">
            <div className="bg-slate-900 text-white px-5 py-4 flex items-center justify-between">
              <h3 className="font-extrabold text-sm">
                {editingRouteId
                  ? `Edit Master Rute (${editingRouteId})`
                  : 'Tambah Master Rute & UJ Borongan'}
              </h3>
              <button
                type="button"
                onClick={() => {
                  setShowNewRouteModal(false);
                  setEditingRouteId(null);
                }}
                className="text-slate-400 hover:text-white cursor-pointer"
              >
                <Icon name="x" className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveRoute} className="p-5 space-y-3.5 text-xs">
              <div>
                <label className="block font-bold text-slate-700 uppercase mb-1">
                  Asal Muat
                </label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Pabrik Wood Chip Carita"
                  value={newRouteForm.origin}
                  onChange={(e) =>
                    setNewRouteForm((p) => ({
                      ...p,
                      origin: e.target.value
                    }))
                  }
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 font-semibold"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 uppercase mb-1">
                  Tujuan Bongkar (Customer)
                </label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: PT Krakatau Energi"
                  value={newRouteForm.destination}
                  onChange={(e) =>
                    setNewRouteForm((p) => ({
                      ...p,
                      destination: e.target.value
                    }))
                  }
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 font-semibold"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 uppercase mb-1">
                    Jatah Solar (Rp)
                  </label>
                  <input
                    type="number"
                    value={newRouteForm.solarAmount}
                    onChange={(e) =>
                      setNewRouteForm((p) => ({
                        ...p,
                        solarAmount: e.target.value
                      }))
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono font-bold"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 uppercase mb-1">
                    UJ Supir (Rp)
                  </label>
                  <input
                    type="number"
                    value={newRouteForm.driverAllowance}
                    onChange={(e) =>
                      setNewRouteForm((p) => ({
                        ...p,
                        driverAllowance: e.target.value
                      }))
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono font-bold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 uppercase mb-1">
                    Jarak PP (Km)
                  </label>
                  <input
                    type="number"
                    value={newRouteForm.distanceKm}
                    onChange={(e) =>
                      setNewRouteForm((p) => ({
                        ...p,
                        distanceKm: e.target.value
                      }))
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 uppercase mb-1">
                    Tarif Angkut (Rp/kg)
                  </label>
                  <input
                    type="number"
                    value={newRouteForm.ratePerKg}
                    onChange={(e) =>
                      setNewRouteForm((p) => ({
                        ...p,
                        ratePerKg: e.target.value
                      }))
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono font-bold"
                  />
                </div>
              </div>

              <div className="pt-3 flex justify-end gap-2 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => {
                    setShowNewRouteModal(false);
                    setEditingRouteId(null);
                  }}
                  className="px-4 py-2 rounded-xl border border-slate-300 font-bold text-slate-700 cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-extrabold cursor-pointer"
                >
                  {editingRouteId ? 'Simpan Perubahan' : 'Simpan Master Rute'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* MODAL 3: PREVIEW BUKTI STRUK TIMBANG & SURAT JALAN                   */}
      {/* ==================================================================== */}
      {proofModalShipment && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-md overflow-hidden">
            <div className="bg-slate-900 text-white px-5 py-4 flex items-center justify-between">
              <h3 className="font-extrabold text-sm">
                Dokumen Timbang & SJ — {proofModalShipment.plateNumber}
              </h3>
              <button
                type="button"
                onClick={() => setProofModalShipment(null)}
                className="text-slate-400 hover:text-white cursor-pointer"
              >
                <Icon name="x" className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5 space-y-3 text-xs">
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-slate-500">Nomor Surat Jalan:</span>
                  <span className="font-mono font-bold">
                    {proofModalShipment.sjNumber || '-'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">
                    Tara / Bruto / Netto Muat:
                  </span>
                  <span className="font-mono font-bold text-blue-700">
                    {formatNumber(proofModalShipment.taraWeight)} /{' '}
                    {formatNumber(proofModalShipment.brutoWeight)} /{' '}
                    {formatNumber(proofModalShipment.nettoMuat)} Kg
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">File Struk Pabrik Asal:</span>
                  <span className="font-mono text-slate-800">
                    {proofModalShipment.originPhoto || '-'}
                  </span>
                </div>
                {proofModalShipment.nettoBongkar && (
                  <>
                    <div className="flex justify-between pt-2 border-t border-slate-200">
                      <span className="text-slate-500">
                        Netto Bongkar Tujuan:
                      </span>
                      <span className="font-mono font-extrabold text-emerald-700">
                        {formatNumber(proofModalShipment.nettoBongkar)} Kg
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">
                        File Struk Timbang Tujuan:
                      </span>
                      <span className="font-mono text-slate-800">
                        {proofModalShipment.unloadPhoto || '-'}
                      </span>
                    </div>
                  </>
                )}
              </div>
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => setProofModalShipment(null)}
                  className="px-4 py-2 rounded-xl bg-slate-900 text-white font-bold cursor-pointer"
                >
                  Tutup
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* MODAL 4: FORM LAPOR KENDALA DI JALAN (PECAH BAN / MOGOK / DARURAT)   */}
      {/* ==================================================================== */}
      {incidentModalShipment && (
        <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs z-[100] flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-md overflow-hidden my-6">
            <div className="bg-gradient-to-r from-rose-600 to-orange-600 text-white px-5 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Icon name="wrench" className="w-5 h-5 shrink-0" />
                <div>
                  <h3 className="font-extrabold text-sm">
                    Lapor Kendala di Jalan —{' '}
                    {incidentModalShipment.plateNumber}
                  </h3>
                  <p className="text-[11px] text-rose-100">
                    Supir: {incidentModalShipment.driverName} • Rute{' '}
                    {incidentModalShipment.destination}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIncidentModalShipment(null)}
                className="text-rose-100 hover:text-white cursor-pointer"
              >
                <Icon name="x" className="w-5 h-5" />
              </button>
            </div>

            <form
              onSubmit={handleSubmitIncident}
              className="p-5 space-y-3.5 text-xs"
            >
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 uppercase mb-1">
                    Kategori Kendala
                  </label>
                  <select
                    value={incidentForm.category}
                    onChange={(e) =>
                      setIncidentForm((prev) => ({
                        ...prev,
                        category: e.target.value
                      }))
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white font-bold text-slate-900"
                  >
                    <option value="Pecah Ban">Pecah Ban</option>
                    <option value="Ban Bocor / Tambal">
                      Ban Bocor / Tambal
                    </option>
                    <option value="Mesin / Mogok">Mesin / Mogok</option>
                    <option value="Laka / Macet Total">
                      Laka / Macet Total
                    </option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 uppercase mb-1">
                    Lokasi / Posisi KM
                  </label>
                  <input
                    type="text"
                    value={incidentForm.location}
                    onChange={(e) =>
                      setIncidentForm((prev) => ({
                        ...prev,
                        location: e.target.value
                      }))
                    }
                    placeholder="Contoh: KM 68 Tol Serang"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 font-semibold text-slate-900"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 uppercase mb-1">
                  Opsi Penanganan & Biaya Darurat
                </label>
                <select
                  value={incidentForm.handlingType}
                  onChange={(e) =>
                    setIncidentForm((prev) => ({
                      ...prev,
                      handlingType: e.target.value,
                      costAmount:
                        e.target.value === 'Laporan Delay Saja (Tanpa Biaya)'
                          ? 0
                          : prev.costAmount || 850000
                    }))
                  }
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white font-semibold text-slate-900"
                >
                  <option value="Gunakan Ban Serep / Tambal">
                    Gunakan Ban Serep / Reimburse Tambal Ban
                  </option>
                  <option value="Butuh Transfer Dana Darurat">
                    Butuh Transfer Dana Darurat (Beli Ban / Bengkel)
                  </option>
                  <option value="Laporan Delay Saja (Tanpa Biaya)">
                    Laporan Delay Saja (Tanpa Biaya Tambahan)
                  </option>
                </select>
              </div>

              {incidentForm.handlingType !==
                'Laporan Delay Saja (Tanpa Biaya)' && (
                <div>
                  <label className="block font-bold text-slate-700 uppercase mb-1">
                    Nominal Biaya Perbaikan / Ban (Rp)
                  </label>
                  <input
                    type="number"
                    value={incidentForm.costAmount}
                    onChange={(e) =>
                      setIncidentForm((prev) => ({
                        ...prev,
                        costAmount: Number(e.target.value) || 0
                      }))
                    }
                    min={0}
                    step={5000}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono font-extrabold text-rose-700"
                  />
                  <span className="text-[11px] text-slate-500 mt-0.5 block">
                    Dicatat terpisah dari Uang Jalan (UJ) Borongan rutin.
                  </span>
                </div>
              )}

              <div>
                <label className="block font-bold text-slate-700 uppercase mb-1">
                  Keterangan Tambahan
                </label>
                <input
                  type="text"
                  value={incidentForm.notes}
                  onChange={(e) =>
                    setIncidentForm((prev) => ({
                      ...prev,
                      notes: e.target.value
                    }))
                  }
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-slate-800"
                />
              </div>

              <div className="grid grid-cols-2 gap-2.5 pt-1">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Foto Ban / Kerusakan
                  </label>
                  <div className="flex items-center justify-between px-2.5 py-2 rounded-xl border border-dashed border-rose-400 bg-rose-50/60">
                    <span className="font-mono text-[10px] text-rose-900 truncate">
                      {incidentForm.damagePhotoName}
                    </span>
                    <label className="text-rose-700 font-extrabold cursor-pointer shrink-0 ml-1">
                      Pilih
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) =>
                          setIncidentForm((prev) => ({
                            ...prev,
                            damagePhotoName:
                              e.target.files?.[0]?.name || prev.damagePhotoName
                          }))
                        }
                      />
                    </label>
                  </div>
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Foto Nota / Bon Bengkel
                  </label>
                  <div className="flex items-center justify-between px-2.5 py-2 rounded-xl border border-dashed border-amber-400 bg-amber-50/60">
                    <span className="font-mono text-[10px] text-amber-900 truncate">
                      {incidentForm.receiptPhotoName}
                    </span>
                    <label className="text-amber-700 font-extrabold cursor-pointer shrink-0 ml-1">
                      Pilih
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) =>
                          setIncidentForm((prev) => ({
                            ...prev,
                            receiptPhotoName:
                              e.target.files?.[0]?.name || prev.receiptPhotoName
                          }))
                        }
                      />
                    </label>
                  </div>
                </div>
              </div>

              <div className="pt-3 flex justify-end gap-2 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setIncidentModalShipment(null)}
                  className="px-4 py-2 rounded-xl border border-slate-300 font-bold text-slate-700 cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-extrabold flex items-center gap-1.5 shadow-sm cursor-pointer"
                >
                  <Icon name="alert" className="w-4 h-4" />
                  <span>Kirim Laporan Darurat</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}