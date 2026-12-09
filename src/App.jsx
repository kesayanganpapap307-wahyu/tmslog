import React, { useState, useMemo, useEffect } from 'react';
import {
  supabase,
  mapRouteFromDb,
  mapRouteToDb,
  mapShipmentFromDb,
  mapShipmentToDb,
  mapHistoricalFromDb,
  mapNotificationFromDb,
  mapNotificationToDb
} from './lib/supabase';
import {
  getPushPermission,
  subscribeToWebPush,
  sendWebPushNotification
} from './lib/push';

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
    case 'eyeOff':
      return (
        <svg {...props}>
          <path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49" />
          <path d="M14.084 14.158a3 3 0 0 1-4.242-4.242" />
          <path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143" />
          <path d="m2 2 20 20" />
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
  // Auth Admin (Supabase Auth)
  const [session, setSession] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [loginIdentifier, setLoginIdentifier] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [loginSubmitting, setLoginSubmitting] = useState(false);
  const [showRecoveryModal, setShowRecoveryModal] = useState(false);
  const [recoveryIdentifier, setRecoveryIdentifier] = useState('');
  const [recoveryPhone, setRecoveryPhone] = useState('');
  const [recoveryCode, setRecoveryCode] = useState('');
  const [recoveryNewPassword, setRecoveryNewPassword] = useState('');
  const [recoveryStep, setRecoveryStep] = useState('identify');
  const [recoveryMessage, setRecoveryMessage] = useState('');
  const [recoveryError, setRecoveryError] = useState('');
  const [recoveryBusy, setRecoveryBusy] = useState(false);
  const [emailRecoveryOpen, setEmailRecoveryOpen] = useState(false);
  const [emailRecoveryPassword, setEmailRecoveryPassword] = useState('');

  // Tab Admin: 'monitoring' | 'rute' | 'invoice'
  const [adminTab, setAdminTab] = useState('monitoring');
  const [stageFilter, setStageFilter] = useState('ALL');

  // Data Master & Transaksi (Disinkronkan dengan Supabase)
  const [routes, setRoutes] = useState([]);
  const [drivers, setDrivers] = useState([]);
  const [driverProfiles, setDriverProfiles] = useState([]);
  const [shipments, setShipments] = useState([]);
  const [historicalInvoices, setHistoricalInvoices] = useState([]);
  const [dbConnected, setDbConnected] = useState(false);
  const [driverLoginAccounts, setDriverLoginAccounts] = useState([]);
  const [driverLoginLoading, setDriverLoginLoading] = useState(false);
  const [driverLoginError, setDriverLoginError] = useState('');
  const [driverLoginSubmitting, setDriverLoginSubmitting] = useState(false);
  const [driverLoginProfile, setDriverLoginProfile] = useState(null);
  const [driverLoginForm, setDriverLoginForm] = useState({ phone: '', password: '' });

  // Form inline untuk Mode Supir (keyed by shipment.id)
  const [driverForms, setDriverForms] = useState({});

  // Push Notification Banner (Lockscreen / Heads-Up PWA) & Log Real-Time
  const [pushBannerEnabled, setPushBannerEnabled] = useState(true);
  const [activePushBanner, setActivePushBanner] = useState(null);
  const [showNotificationLog, setShowNotificationLog] = useState(false);
  const [notificationLogs, setNotificationLogs] = useState([]);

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

  const [showDriverModal, setShowDriverModal] = useState(false);
  const [editingDriverPlate, setEditingDriverPlate] = useState(null);
  const [driverForm, setDriverForm] = useState({
    plate: '',
    name: '',
    phone: '',
    home_origin: 'Pabrik Wood Chip Carita',
    is_active: true
  });

  const [showSupirModal, setShowSupirModal] = useState(false);

  const [loginUsers, setLoginUsers] = useState([]);
  const [usersLoading, setUsersLoading] = useState(false);
  const [showUserModal, setShowUserModal] = useState(false);
  const [userSubmitting, setUserSubmitting] = useState(false);
  const [showNewUserPassword, setShowNewUserPassword] = useState(false);
  const [userForm, setUserForm] = useState({
    email: '',
    phone: '',
    password: '',
    role: 'driver',
    full_name: '',
    driver_profile_id: ''
  });
  const [editingSupirId, setEditingSupirId] = useState(null);
  const [supirForm, setSupirForm] = useState({
    name: '',
    phone: '',
    bank_name: '',
    bank_account: '',
    is_active: true
  });

  const [proofModalShipment, setProofModalShipment] = useState(null);
  const [proofUrls, setProofUrls] = useState({
    origin: null,
    unload: null,
    loading: false
  });

  // PWA Install Prompt & Web Push Permission
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [isStandalone, setIsStandalone] = useState(false);
  const [pushPermission, setPushPermission] = useState(() => getPushPermission());

  // Pengaturan Pembayaran & Tanda Tangan Invoice (disimpan di Supabase)
  const [invoiceSettings, setInvoiceSettings] = useState({
    bankName: 'BCA KCP Labuan',
    bankAccount: '4931096545',
    accountHolder: 'EPI',
    signerName: 'EPI Logistics'
  });
  const [invoiceSaving, setInvoiceSaving] = useState(false);

  const updateInvoiceSetting = (field, value) => {
    setInvoiceSettings((prev) => ({ ...prev, [field]: value }));
  };

  const handleSaveInvoiceSettings = async (e) => {
    if (e?.preventDefault) e.preventDefault();
    setInvoiceSaving(true);
    try {
      const payload = {
        id: 'default',
        bank_name: invoiceSettings.bankName.trim() || 'BCA KCP Labuan',
        bank_account: invoiceSettings.bankAccount.trim() || '-',
        account_holder: invoiceSettings.accountHolder.trim() || 'EPI',
        signer_name: invoiceSettings.signerName.trim() || 'EPI Logistics',
        updated_at: new Date().toISOString()
      };
      const { error } = await supabase
        .from('invoice_settings')
        .upsert(payload, { onConflict: 'id' });
      if (error) {
        triggerToast('Gagal Menyimpan Info Invoice', error.message, 'rose');
        return;
      }
      triggerToast(
        'Info Invoice Tersimpan',
        'Info pembayaran & penandatangan berhasil disimpan ke database.'
      );
    } finally {
      setInvoiceSaving(false);
    }
  };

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

  // Cek sesi login Supabase Auth
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session ?? null);
      setAuthLoading(false);
    });

    const { data: authListener } = supabase.auth.onAuthStateChange(
      (event, nextSession) => {
        setSession(nextSession ?? null);
        if (!nextSession) setDbConnected(false);
        if (event === 'PASSWORD_RECOVERY') setEmailRecoveryOpen(true);
      }
    );

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, []);

  // Load data admin & aktifkan Supabase Realtime setelah login
  useEffect(() => {
    if (!session || session.user?.app_metadata?.role !== 'admin') return;
    let active = true;

    const loadAllData = async () => {
      const [
        routesRes,
        driversRes,
        supirRes,
        shipmentsRes,
        histRes,
        notifRes,
        invSetRes
      ] = await Promise.all([
          supabase.from('routes').select('*').order('id', { ascending: true }),
          supabase.from('drivers').select('*').order('name', { ascending: true }),
          supabase
            .from('driver_profiles')
            .select('*')
            .order('name', { ascending: true }),
          supabase
            .from('shipments')
            .select('*')
            .order('created_at', { ascending: false }),
          supabase
            .from('historical_invoices')
            .select('*')
            .order('id', { ascending: true }),
          supabase
            .from('notifications')
            .select('*')
            .order('created_at', { ascending: false }),
          supabase
            .from('invoice_settings')
            .select('*')
            .eq('id', 'default')
            .maybeSingle()
        ]);

      if (!active) return;

      if (!routesRes.error && routesRes.data) {
        const mappedRoutes = routesRes.data.map(mapRouteFromDb);
        setRoutes(mappedRoutes);
        if (mappedRoutes[0]) {
          setNewOrderForm((prev) =>
            mappedRoutes.some((r) => r.id === prev.routeId)
              ? prev
              : { ...prev, routeId: mappedRoutes[0].id }
          );
        }
      }
      if (!driversRes.error && driversRes.data) {
        setDrivers(driversRes.data);
        if (driversRes.data[0]) {
          setNewOrderForm((prev) =>
            driversRes.data.some((d) => d.plate === prev.plateNumber)
              ? prev
              : { ...prev, plateNumber: driversRes.data[0].plate }
          );
        }
      }
      if (!supirRes.error && supirRes.data) {
        setDriverProfiles(supirRes.data);
      }
      if (!shipmentsRes.error && shipmentsRes.data) {
        setShipments(shipmentsRes.data.map(mapShipmentFromDb));
      }
      if (!histRes.error && histRes.data) {
        setHistoricalInvoices(histRes.data.map(mapHistoricalFromDb));
      }
      if (!notifRes.error && notifRes.data) {
        setNotificationLogs(notifRes.data.map(mapNotificationFromDb));
      }
      if (!invSetRes.error && invSetRes.data) {
        setInvoiceSettings({
          bankName: invSetRes.data.bank_name || 'BCA KCP Labuan',
          bankAccount: invSetRes.data.bank_account || '4931096545',
          accountHolder: invSetRes.data.account_holder || 'EPI',
          signerName: invSetRes.data.signer_name || 'EPI Logistics'
        });
      }
      if (!routesRes.error && !shipmentsRes.error) {
        setDbConnected(true);
      }
      if (getPushPermission() === 'granted') {
        subscribeToWebPush({
          supabase,
          userId: session.user.id,
          role: 'admin',
          requestPermission: false
        }).then((res) => {
          if (res?.ok) setPushPermission('granted');
        });
      }
    };

    loadAllData();

    const channel = supabase
      .channel('tms-admin-realtime')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'shipments' },
        (payload) => {
          if (payload.eventType === 'INSERT') {
            const row = mapShipmentFromDb(payload.new);
            setShipments((prev) =>
              prev.some((s) => s.id === row.id) ? prev : [row, ...prev]
            );
          } else if (payload.eventType === 'UPDATE') {
            const row = mapShipmentFromDb(payload.new);
            setShipments((prev) =>
              prev.map((s) => (s.id === row.id ? row : s))
            );
          } else if (payload.eventType === 'DELETE') {
            setShipments((prev) =>
              prev.filter((s) => s.id !== payload.old.id)
            );
          }
        }
      )
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'routes' },
        (payload) => {
          if (payload.eventType === 'INSERT') {
            const row = mapRouteFromDb(payload.new);
            setRoutes((prev) =>
              prev.some((r) => r.id === row.id) ? prev : [...prev, row]
            );
          } else if (payload.eventType === 'UPDATE') {
            const row = mapRouteFromDb(payload.new);
            setRoutes((prev) => prev.map((r) => (r.id === row.id ? row : r)));
          } else if (payload.eventType === 'DELETE') {
            setRoutes((prev) => prev.filter((r) => r.id !== payload.old.id));
          }
        }
      )
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'drivers' },
        (payload) => {
          if (payload.eventType === 'INSERT') {
            const row = payload.new;
            setDrivers((prev) =>
              prev.some((d) => d.plate === row.plate) ? prev : [...prev, row]
            );
          } else if (payload.eventType === 'UPDATE') {
            const row = payload.new;
            setDrivers((prev) =>
              prev.map((d) => (d.plate === row.plate ? row : d))
            );
          } else if (payload.eventType === 'DELETE') {
            setDrivers((prev) =>
              prev.filter((d) => d.plate !== payload.old.plate)
            );
          }
        }
      )
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'driver_profiles' },
        (payload) => {
          if (payload.eventType === 'INSERT') {
            const row = payload.new;
            setDriverProfiles((prev) =>
              prev.some((s) => s.id === row.id) ? prev : [...prev, row]
            );
          } else if (payload.eventType === 'UPDATE') {
            const row = payload.new;
            setDriverProfiles((prev) =>
              prev.map((s) => (s.id === row.id ? row : s))
            );
          } else if (payload.eventType === 'DELETE') {
            setDriverProfiles((prev) =>
              prev.filter((s) => s.id !== payload.old.id)
            );
          }
        }
      )
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'notifications' },
        (payload) => {
          if (payload.eventType === 'INSERT') {
            const row = mapNotificationFromDb(payload.new);
            setNotificationLogs((prev) =>
              prev.some((n) => n.id === row.id) ? prev : [row, ...prev]
            );
            if (row.targetRole === 'admin') {
              setActivePushBanner(row);
            }
          } else if (payload.eventType === 'UPDATE') {
            const row = mapNotificationFromDb(payload.new);
            setNotificationLogs((prev) =>
              prev.map((n) => (n.id === row.id ? row : n))
            );
          }
        }
      )
      .subscribe();

    return () => {
      active = false;
      supabase.removeChannel(channel);
    };
  }, [session]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError('');
    setLoginSubmitting(true);
    try {
      const identifier = loginIdentifier.trim();
      const credentials = identifier.includes('@')
        ? { email: identifier, password: loginPassword }
        : {
            phone: identifier.startsWith('+')
              ? identifier
              : identifier.startsWith('0')
                ? `+62${identifier.slice(1)}`
                : `+${identifier}`,
            password: loginPassword
          };
      const { data, error } = await supabase.auth.signInWithPassword(credentials);
      if (error) {
        setLoginError(
          error.message === 'Invalid login credentials'
            ? 'Email atau password salah.'
            : error.message
        );
        return;
      }
      if (!['admin', 'driver'].includes(data?.user?.app_metadata?.role)) {
        await supabase.auth.signOut();
        setLoginError('Akun ini tidak memiliki hak akses aplikasi.');
        return;
      }
      setLoginPassword('');
    } finally {
      setLoginSubmitting(false);
    }
  };

  const openRecoveryModal = () => {
    setRecoveryIdentifier(loginIdentifier);
    setRecoveryPhone('');
    setRecoveryCode('');
    setRecoveryNewPassword('');
    setRecoveryStep('identify');
    setRecoveryMessage('');
    setRecoveryError('');
    setShowRecoveryModal(true);
  };

  const handleRequestPasswordRecovery = async (e) => {
    e.preventDefault();
    setRecoveryBusy(true);
    setRecoveryMessage('');
    setRecoveryError('');
    try {
      const identifier = recoveryIdentifier.trim();
      if (identifier.includes('@')) {
        const { error } = await supabase.auth.resetPasswordForEmail(identifier, {
          redirectTo: window.location.origin
        });
        if (error) throw error;
        setRecoveryMessage('Jika email terdaftar, tautan pemulihan sudah dikirim. Periksa inbox dan folder spam.');
        return;
      }

      const digits = identifier.replace(/\D/g, '');
      if (digits.length < 8 || digits.length > 15) {
        throw new Error('Masukkan email admin atau nomor HP sopir yang valid.');
      }
      const phone = digits.startsWith('0')
        ? `+62${digits.slice(1)}`
        : digits.startsWith('62')
          ? `+${digits}`
          : `+${digits}`;
      const { error } = await supabase.auth.signInWithOtp({
        phone,
        options: { shouldCreateUser: false }
      });
      if (error) throw error;
      setRecoveryPhone(phone);
      setRecoveryStep('verify');
      setRecoveryMessage('Kode verifikasi dikirim melalui SMS jika nomor terdaftar.');
    } catch (error) {
      setRecoveryError(error.message || 'Tidak dapat memulai pemulihan password.');
    } finally {
      setRecoveryBusy(false);
    }
  };

  const handleVerifyRecoveryCode = async (e) => {
    e.preventDefault();
    setRecoveryBusy(true);
    setRecoveryMessage('');
    setRecoveryError('');
    try {
      const { data: verified, error: verifyError } = await supabase.auth.verifyOtp({
        phone: recoveryPhone,
        token: recoveryCode,
        type: 'sms'
      });
      if (verifyError) throw verifyError;
      if (verified.user?.app_metadata?.role !== 'driver') {
        await supabase.auth.signOut();
        throw new Error('Akun ini bukan akun sopir. Gunakan email pemulihan untuk akun admin.');
      }

      const { error: updateError } = await supabase.auth.updateUser({
        password: recoveryNewPassword
      });
      if (updateError) throw updateError;

      await supabase.auth.signOut();
      setShowRecoveryModal(false);
      setLoginIdentifier(recoveryIdentifier);
      setLoginPassword('');
      setLoginError('Password berhasil diubah. Silakan masuk dengan password baru.');
    } catch (error) {
      setRecoveryError(error.message || 'Kode tidak valid atau gagal memperbarui password.');
    } finally {
      setRecoveryBusy(false);
    }
  };

  const handleEmailRecoveryPassword = async (e) => {
    e.preventDefault();
    setRecoveryBusy(true);
    setRecoveryError('');
    try {
      const { error } = await supabase.auth.updateUser({ password: emailRecoveryPassword });
      if (error) throw error;
      setEmailRecoveryOpen(false);
      setEmailRecoveryPassword('');
      setRecoveryError('');
      triggerToast('Password Diperbarui', 'Password admin berhasil diubah.');
    } catch (error) {
      setRecoveryError(error.message || 'Gagal memperbarui password.');
    } finally {
      setRecoveryBusy(false);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setDbConnected(false);
    setToast(null);
  };

  const loadDriverLoginAccounts = async () => {
    setDriverLoginLoading(true);
    setDriverLoginError('');
    try {
      const { data, error } = await supabase.functions.invoke('admin-users', {
        body: { action: 'list-drivers' }
      });
      if (error || data?.error) {
        setDriverLoginError(data?.error || error?.message || 'Gagal memuat akun login sopir.');
        return;
      }
      setDriverLoginAccounts(data?.users || []);
    } catch (error) {
      setDriverLoginError(error.message || 'Gagal memuat akun login sopir.');
    } finally {
      setDriverLoginLoading(false);
    }
  };

  const openDriverLoginModal = (profile) => {
    setDriverLoginProfile(profile);
    setDriverLoginForm({ phone: String(profile.phone || '').replace(/\D/g, ''), password: '' });
    setDriverLoginError('');
  };

  const handleCreateDriverLogin = async (e) => {
    e.preventDefault();
    if (!driverLoginProfile) return;
    setDriverLoginSubmitting(true);
    setDriverLoginError('');
    try {
      const { data, error } = await supabase.functions.invoke('admin-users', {
        body: {
          action: 'create-driver',
          driverProfileId: driverLoginProfile.id,
          phone: driverLoginForm.phone,
          password: driverLoginForm.password
        }
      });
      if (error || data?.error) {
        setDriverLoginError(data?.error || error?.message || 'Gagal membuat login sopir.');
        return;
      }
      setDriverLoginProfile(null);
      setDriverLoginForm({ phone: '', password: '' });
      triggerToast('Login Sopir Dibuat', `Akun login ${data.user.phone} terhubung ke ${driverLoginProfile.name}.`);
      await loadDriverLoginAccounts();
    } catch (error) {
      setDriverLoginError(error.message || 'Gagal membuat login sopir.');
    } finally {
      setDriverLoginSubmitting(false);
    }
  };

  useEffect(() => {
    let active = true;
    if (!proofModalShipment) {
      setProofUrls({ origin: null, unload: null, loading: false });
      return;
    }

    const resolveSignedUrl = async (path) => {
      if (!path) return null;
      if (path.startsWith('http://') || path.startsWith('https://')) {
        return path;
      }
      if (!path.includes('/')) return null;
      const { data, error } = await supabase.storage
        .from('shipment-proofs')
        .createSignedUrl(path, 3600);
      if (error || !data?.signedUrl) return null;
      return data.signedUrl;
    };

    setProofUrls({ origin: null, unload: null, loading: true });
    Promise.all([
      resolveSignedUrl(proofModalShipment.originPhoto),
      resolveSignedUrl(proofModalShipment.unloadPhoto)
    ]).then(([origin, unload]) => {
      if (active) {
        setProofUrls({ origin, unload, loading: false });
      }
    });

    return () => {
      active = false;
    };
  }, [proofModalShipment]);

  const handleEnablePush = async () => {
    if (!session?.user?.id) return;
    const res = await subscribeToWebPush({
      supabase,
      userId: session.user.id,
      role: 'admin',
      requestPermission: true
    });
    const nextPerm = getPushPermission();
    setPushPermission(nextPerm);
    if (res.ok) {
      triggerToast(
        'Notifikasi Latar Belakang Aktif',
        'Admin akan menerima notifikasi meski aplikasi sedang ditutup.'
      );
    } else if (nextPerm === 'denied') {
      triggerToast(
        'Izin Notifikasi Ditolak',
        'Aktifkan izin Notifikasi di pengaturan browser/HP untuk situs ini.',
        'rose'
      );
    } else {
      triggerToast(
        'Gagal Mengaktifkan Notif',
        res.reason || 'Browser belum mendukung Web Push.',
        'rose'
      );
    }
  };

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

  const dispatchPushNotification = async ({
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
    await supabase.from('notifications').insert(mapNotificationToDb(newItem));
    sendWebPushNotification({
      supabase,
      targetRole,
      targetPlate,
      title,
      message
    });
  };

  const handleNotificationJump = async (notif) => {
    setNotificationLogs((prev) =>
      prev.map((n) => (n.id === notif.id ? { ...n, read: true } : n))
    );
    await supabase.from('notifications').update({ read: true }).eq('id', notif.id);
    setActivePushBanner(null);
    setShowNotificationLog(false);

    setAdminTab('monitoring');
    setStageFilter('ALL');
  };

  const unreadCount = useMemo(
    () => notificationLogs.filter((n) => !n.read).length,
    [notificationLogs]
  );

  // ==========================================================================
  // DATA DERIVED / KPI CALCULATIONS
  // ==========================================================================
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
    const verifiedInvoices = [...historicalInvoices, ...verifiedLive];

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
  }, [shipments, historicalInvoices]);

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
  const handleAdminApproveUJ = async (shipmentId) => {
    const target = shipments.find((s) => s.id === shipmentId);
    if (!target) return;

    const { error } = await supabase
      .from('shipments')
      .update({
        stage: 3,
        uj_status: 'Dicairkan',
        updated_at: new Date().toISOString()
      })
      .eq('id', shipmentId);

    if (error) {
      triggerToast('Gagal Mencairkan UJ', error.message, 'rose');
      return;
    }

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
  const handleAdminVerifyUnload = async (shipmentId) => {
    const target = shipments.find((s) => s.id === shipmentId);
    if (!target) return;

    const { error } = await supabase
      .from('shipments')
      .update({ stage: 6, updated_at: new Date().toISOString() })
      .eq('id', shipmentId);

    if (error) {
      triggerToast('Gagal Verifikasi Bongkar', error.message, 'rose');
      return;
    }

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

  const handleSubmitIncident = async (e) => {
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

    const { error } = await supabase
      .from('shipments')
      .update({ incident: newIncident, updated_at: new Date().toISOString() })
      .eq('id', incidentModalShipment.id);

    if (error) {
      triggerToast('Gagal Menyimpan Kendala', error.message, 'rose');
      return;
    }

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

    dispatchPushNotification({
      targetRole: 'driver',
      targetPlate: plate,
      targetLabel: `Push ke HP Supir: ${driverName} (${plate})`,
      title: `Kendala Dicatat Admin — ${newIncident.category}`,
      message: `Laporan di ${newIncident.location} telah dicatat Admin Kantor.`,
      category: 'EMERGENCY'
    });
  };

  const handleApproveIncidentFund = async (shipmentId) => {
    const target = shipments.find((s) => s.id === shipmentId);
    if (!target || !target.incident) return;

    const updatedIncident = {
      ...target.incident,
      fundStatus: 'Dicairkan / Ditransfer'
    };
    const { error } = await supabase
      .from('shipments')
      .update({
        incident: updatedIncident,
        updated_at: new Date().toISOString()
      })
      .eq('id', shipmentId);

    if (error) {
      triggerToast('Gagal Mencairkan Dana Darurat', error.message, 'rose');
      return;
    }

    setShipments((prev) =>
      prev.map((s) =>
        s.id === shipmentId && s.incident ? { ...s, incident: updatedIncident } : s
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

  const handleResolveIncident = async (shipmentId) => {
    const target = shipments.find((s) => s.id === shipmentId);
    if (!target) return;

    const updatedIncident = target.incident
      ? { ...target.incident, status: 'resolved' }
      : null;
    if (updatedIncident) {
      const { error } = await supabase
        .from('shipments')
        .update({
          incident: updatedIncident,
          updated_at: new Date().toISOString()
        })
        .eq('id', shipmentId);
      if (error) {
        triggerToast('Gagal Menyelesaikan Kendala', error.message, 'rose');
        return;
      }
    }
    setShipments((prev) =>
      prev.map((s) =>
        s.id === shipmentId && s.incident ? { ...s, incident: updatedIncident } : s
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
  const handleCreateNewOrder = async (e) => {
    e.preventDefault();
    const route =
      routes.find((r) => r.id === newOrderForm.routeId) || routes[0];
    const driver =
      drivers.find((d) => d.plate === newOrderForm.plateNumber) || drivers[0];

    if (!route || !driver) {
      triggerToast(
        'Master Data Belum Lengkap',
        'Tambahkan minimal 1 Master Rute dan 1 Master Truk terlebih dahulu.',
        'rose'
      );
      return;
    }

    const nextNum =
      shipments.reduce((max, s) => {
        const n = Number(String(s.id).replace(/\D+/g, '')) || 0;
        return Math.max(max, n);
      }, 0) + 1;
    const newItem = {
      id: `SHP-${String(nextNum).padStart(3, '0')}`,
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

    const { error } = await supabase
      .from('shipments')
      .insert(mapShipmentToDb(newItem));
    if (error) {
      triggerToast(
        'Gagal Menyimpan Order ke Database',
        error.message,
        'rose'
      );
      return;
    }

    setShipments((prev) =>
      prev.some((s) => s.id === newItem.id) ? prev : [newItem, ...prev]
    );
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

  const handleSaveRoute = async (e) => {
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
      const { error } = await supabase
        .from('routes')
        .update(mapRouteToDb({ id: editingRouteId, ...normalized }))
        .eq('id', editingRouteId);
      if (error) {
        triggerToast('Gagal Memperbarui Rute', error.message, 'rose');
        return;
      }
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

    const { error } = await supabase
      .from('routes')
      .insert(mapRouteToDb(created));
    if (error) {
      triggerToast('Gagal Menyimpan Rute', error.message, 'rose');
      return;
    }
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

  const handleDeleteRoute = async (route) => {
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
    const { error } = await supabase.from('routes').delete().eq('id', route.id);
    if (error) {
      triggerToast('Gagal Menghapus Rute', error.message, 'rose');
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

  const getAvailableSupirForTruck = (excludePlate = null) => {
    const assignedNames = new Set(
      drivers
        .filter((d) => d.plate !== excludePlate)
        .map((d) => d.name.trim().toLowerCase())
    );
    return driverProfiles.filter(
      (s) =>
        s.is_active !== false &&
        !assignedNames.has(s.name.trim().toLowerCase())
    );
  };

  const openCreateDriverModal = () => {
    const available = getAvailableSupirForTruck(null);
    setEditingDriverPlate(null);
    setDriverForm({
      plate: '',
      name: available[0]?.name || '',
      phone: available[0]?.phone || '',
      home_origin: routes[0]?.origin || 'Pabrik Wood Chip Carita',
      is_active: true
    });
    setShowDriverModal(true);
  };

  const openEditDriverModal = (driver) => {
    setEditingDriverPlate(driver.plate);
    setDriverForm({
      plate: driver.plate,
      name: driver.name,
      phone: driver.phone,
      home_origin: driver.home_origin || 'Pabrik Wood Chip Carita',
      is_active: driver.is_active !== false
    });
    setShowDriverModal(true);
  };

  const handleSaveDriver = async (e) => {
    e.preventDefault();
    const plate = driverForm.plate.trim().toUpperCase();
    const name = driverForm.name.trim();
    const phone = driverForm.phone.trim();
    const homeOrigin = 'Semua Wilayah';
    if (!plate || !name || !phone) return;

    const alreadyAssigned = drivers.some(
      (d) =>
        d.plate !== editingDriverPlate &&
        d.name.trim().toLowerCase() === name.toLowerCase()
    );
    if (alreadyAssigned) {
      triggerToast(
        'Supir Sudah Memegang Truk',
        `${name} sudah terdaftar memegang armada lain. Pilih supir yang belum memegang truk.`,
        'rose'
      );
      return;
    }

    if (editingDriverPlate) {
      const updated = {
        plate: editingDriverPlate,
        name,
        phone,
        home_origin: homeOrigin,
        is_active: Boolean(driverForm.is_active)
      };
      setDrivers((prev) =>
        prev.map((d) => (d.plate === editingDriverPlate ? { ...d, ...updated } : d))
      );
      await supabase
        .from('drivers')
        .update({
          name,
          phone,
          home_origin: homeOrigin,
          is_active: updated.is_active
        })
        .eq('plate', editingDriverPlate);
      setShowDriverModal(false);
      setEditingDriverPlate(null);
      triggerToast(
        'Data Supir Diperbarui',
        `${name} (${editingDriverPlate} • ${homeOrigin}) berhasil diperbarui.`
      );
      return;
    }

    if (drivers.some((d) => d.plate === plate)) {
      triggerToast(
        'No. Polisi Sudah Ada',
        `Armada ${plate} sudah terdaftar di Master Supir.`,
        'rose'
      );
      return;
    }

    const created = {
      plate,
      name,
      phone,
      home_origin: homeOrigin,
      is_active: Boolean(driverForm.is_active)
    };
    setDrivers((prev) => [...prev, created]);
    await supabase.from('drivers').insert(created);
    setShowDriverModal(false);
    setDriverForm({
      plate: '',
      name: '',
      phone: '',
      home_origin: routes[0]?.origin || 'Pabrik Wood Chip Carita',
      is_active: true
    });
    triggerToast(
      'Supir Baru Ditambahkan',
      `${name} (${plate} • ${homeOrigin}) berhasil disimpan ke database.`
    );
  };

  const handleDeleteDriver = async (driver) => {
    const activeOrders = shipments.filter(
      (s) => s.plateNumber === driver.plate && s.stage < 6
    );
    if (activeOrders.length > 0) {
      triggerToast(
        'Supir Sedang Bertugas',
        `${driver.name} (${driver.plate}) tidak dapat dihapus karena masih memiliki ${activeOrders.length} order muatan aktif.`,
        'rose'
      );
      return;
    }
    if (drivers.length <= 1) {
      triggerToast(
        'Tidak Dapat Dihapus',
        'Minimal harus ada 1 data supir aktif.',
        'rose'
      );
      return;
    }
    const remaining = drivers.filter((d) => d.plate !== driver.plate);
    setDrivers(remaining);
    await supabase.from('drivers').delete().eq('plate', driver.plate);
    if (newOrderForm.plateNumber === driver.plate && remaining[0]) {
      setNewOrderForm((prev) => ({ ...prev, plateNumber: remaining[0].plate }));
    }
    triggerToast(
      'Data Truk Dihapus',
      `${driver.name} (${driver.plate}) telah dihapus.`
    );
  };

  const openCreateSupirModal = () => {
    setEditingSupirId(null);
    setSupirForm({
      name: '',
      phone: '',
      bank_name: '',
      bank_account: '',
      is_active: true
    });
    setShowSupirModal(true);
  };

  const openEditSupirModal = (supir) => {
    setEditingSupirId(supir.id);
    setSupirForm({
      name: supir.name,
      phone: supir.phone,
      bank_name: supir.bank_name,
      bank_account: supir.bank_account,
      is_active: supir.is_active !== false
    });
    setShowSupirModal(true);
  };

  const handleSaveSupir = async (e) => {
    e.preventDefault();
    const name = supirForm.name.trim();
    const phone = supirForm.phone.trim();
    const bankName = supirForm.bank_name.trim().toUpperCase();
    const bankAccount = supirForm.bank_account.trim();
    if (!name || !phone || !bankName || !bankAccount) return;

    if (editingSupirId) {
      const updated = {
        name,
        phone,
        bank_name: bankName,
        bank_account: bankAccount,
        is_active: Boolean(supirForm.is_active),
        updated_at: new Date().toISOString()
      };
      setDriverProfiles((prev) =>
        prev.map((s) => (s.id === editingSupirId ? { ...s, ...updated } : s))
      );
      await supabase
        .from('driver_profiles')
        .update(updated)
        .eq('id', editingSupirId);
      setShowSupirModal(false);
      setEditingSupirId(null);
      triggerToast('Data Supir Diperbarui', `${name} berhasil diperbarui.`);
      return;
    }

    const payload = {
      name,
      phone,
      bank_name: bankName,
      bank_account: bankAccount,
      is_active: Boolean(supirForm.is_active)
    };
    const { data, error } = await supabase
      .from('driver_profiles')
      .insert(payload)
      .select()
      .single();

    if (error) {
      triggerToast('Gagal Menyimpan Supir', error.message, 'rose');
      return;
    }
    setDriverProfiles((prev) =>
      prev.some((s) => s.id === data.id) ? prev : [...prev, data]
    );
    setShowSupirModal(false);
    setSupirForm({
      name: '',
      phone: '',
      bank_name: '',
      bank_account: '',
      is_active: true
    });
    triggerToast('Supir Baru Ditambahkan', `${name} berhasil disimpan.`);
  };

  const handleDeleteSupir = async (supir) => {
    setDriverProfiles((prev) => prev.filter((s) => s.id !== supir.id));
    await supabase.from('driver_profiles').delete().eq('id', supir.id);
    triggerToast('Data Supir Dihapus', `${supir.name} telah dihapus.`);
  };

  const loadLoginUsers = async () => {
    setUsersLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke('manage-users', {
        body: { action: 'list' }
      });
      if (error || data?.error) {
        triggerToast(
          'Gagal Memuat User Login',
          data?.error || error?.message || 'Tidak dapat mengambil daftar user.',
          'rose'
        );
        return;
      }
      setLoginUsers(data?.users || []);
    } finally {
      setUsersLoading(false);
    }
  };

  const openCreateUserModal = () => {
    setUserForm({
      email: '',
      phone: '',
      password: '',
      role: 'driver',
      full_name: '',
      driver_profile_id: ''
    });
    setShowNewUserPassword(false);
    setShowUserModal(true);
  };

  const handleCreateLoginUser = async (e) => {
    e.preventDefault();
    const email = userForm.email.trim().toLowerCase();
    const phone = userForm.phone.trim();
    const password = userForm.password;
    const fullName = userForm.full_name.trim();
    if (password.length < 6) {
      triggerToast('Input Tidak Valid', 'Password minimal 6 karakter.', 'rose');
      return;
    }
    if (userForm.role === 'admin' && !email) {
      triggerToast('Input Tidak Valid', 'Email wajib diisi untuk Admin.', 'rose');
      return;
    }
    if (userForm.role === 'driver' && !email && !phone) {
      triggerToast(
        'Input Tidak Valid',
        'Untuk Supir, isi minimal No. HP atau Email.',
        'rose'
      );
      return;
    }

    setUserSubmitting(true);
    try {
      const { data, error } = await supabase.functions.invoke('manage-users', {
        body: {
          action: 'create',
          email,
          phone,
          password,
          role: userForm.role,
          full_name: fullName,
          driver_profile_id: userForm.driver_profile_id
        }
      });
      if (error || data?.error) {
        triggerToast(
          'Gagal Membuat User',
          data?.error || error?.message || 'Gagal menambahkan akun login.',
          'rose'
        );
        return;
      }
      if (data?.user) {
        setLoginUsers((prev) => [data.user, ...prev]);
      }
      setShowUserModal(false);
      triggerToast(
        'User Login Dibuat',
        `Akun ${email || phone} (${
          userForm.role === 'admin' ? 'Admin' : 'Supir'
        }) siap digunakan untuk login.`
      );
    } finally {
      setUserSubmitting(false);
    }
  };

  const handleDeleteLoginUser = async (u) => {
    if (u.id === session?.user?.id) {
      triggerToast(
        'Tidak Dapat Dihapus',
        'Akun yang sedang dipakai login tidak bisa dihapus.',
        'rose'
      );
      return;
    }
    const { data, error } = await supabase.functions.invoke('manage-users', {
      body: { action: 'delete', userId: u.id }
    });
    if (error || data?.error) {
      triggerToast(
        'Gagal Menghapus User',
        data?.error || error?.message || 'Gagal menghapus user.',
        'rose'
      );
      return;
    }
    setLoginUsers((prev) => prev.filter((item) => item.id !== u.id));
    triggerToast('User Login Dihapus', `Akun ${u.email} telah dihapus.`);
  };

  // ==========================================================================
  // RENDER UI
  // ==========================================================================
  if (authLoading) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center p-4">
        <div className="flex flex-col items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-emerald-500 text-slate-950 flex items-center justify-center animate-pulse">
            <Icon name="truck" className="w-7 h-7" />
          </div>
          <p className="text-xs font-bold text-slate-300">
            Memeriksa sesi Admin...
          </p>
        </div>
      </div>
    );
  }

  if (!session || !['admin', 'driver'].includes(session.user?.app_metadata?.role)) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-white text-slate-900 rounded-3xl shadow-2xl border border-slate-200 overflow-hidden">
          <div className="bg-slate-900 text-white px-6 py-6 flex items-center gap-3.5 border-b border-slate-800">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500 text-slate-950 flex items-center justify-center shadow-md shrink-0">
              <Icon name="truck" className="w-7 h-7" />
            </div>
            <div>
              <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 mb-1">
                Admin & Supir
              </span>
              <h1 className="text-lg font-extrabold tracking-tight">
                EPI LOGISTICS TMS
              </h1>
            </div>
          </div>

          <form onSubmit={handleLogin} className="p-6 space-y-4">
            <div>
              <h2 className="text-base font-extrabold text-slate-900">
                Masuk ke Aplikasi
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Gunakan email admin atau nomor HP sopir beserta password.
              </p>
            </div>

            {loginError && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold flex items-center gap-2">
                <Icon name="alert" className="w-4 h-4 shrink-0" />
                <span>{loginError}</span>
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                Email Admin / No. HP Sopir
              </label>
              <input
                type="text"
                required
                autoComplete="username"
                placeholder="Email admin atau 081234567890"
                value={loginIdentifier}
                onChange={(e) => setLoginIdentifier(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  autoComplete="current-password"
                  placeholder="••••••••"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  className="w-full pl-3.5 pr-11 py-2.5 rounded-xl border border-slate-300 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={
                    showPassword ? 'Sembunyikan password' : 'Lihat password'
                  }
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-100 cursor-pointer"
                >
                  <Icon
                    name={showPassword ? 'eyeOff' : 'eye'}
                    className="w-4 h-4"
                  />
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loginSubmitting}
              className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-60 text-white font-extrabold text-sm transition-all cursor-pointer"
            >
              {loginSubmitting ? 'Memproses...' : 'Masuk'}
            </button>
            <div className="text-right">
              <button type="button" onClick={openRecoveryModal} className="text-xs font-bold text-emerald-700 hover:text-emerald-800 cursor-pointer">
                Lupa password?
              </button>
            </div>

            {session && session.user?.app_metadata?.role !== 'admin' && (
              <button
                type="button"
                onClick={handleLogout}
                className="w-full py-2.5 rounded-xl border border-slate-300 text-slate-700 font-bold text-xs cursor-pointer"
              >
                Keluar dari Akun Ini
              </button>
            )}

            {!isStandalone && (
              <button
                type="button"
                onClick={handleInstallPwa}
                className="w-full py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Icon name="smartphone" className="w-4 h-4 text-emerald-600" />
                <span>Install Aplikasi Admin (PWA)</span>
              </button>
            )}
          </form>
          {showRecoveryModal && (
            <div className="fixed inset-0 z-[120] flex items-center justify-center bg-slate-950/60 p-4">
              <section className="w-full max-w-md overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
                <header className="flex items-center justify-between bg-slate-900 px-5 py-4 text-white">
                  <div>
                    <h3 className="text-sm font-extrabold">Lupa Password</h3>
                    <p className="mt-0.5 text-[11px] text-slate-400">Pemulihan akun Admin atau Sopir</p>
                  </div>
                  <button type="button" onClick={() => setShowRecoveryModal(false)} className="text-slate-400 hover:text-white" aria-label="Tutup">
                    <Icon name="x" className="w-5 h-5" />
                  </button>
                </header>
                <form onSubmit={recoveryStep === 'identify' ? handleRequestPasswordRecovery : handleVerifyRecoveryCode} className="space-y-3 p-5 text-xs">
                  {recoveryStep === 'identify' ? (
                    <>
                      <p className="text-slate-600">Masukkan email admin atau nomor HP sopir yang terdaftar.</p>
                      <label className="block font-bold uppercase text-slate-700">Email / No. HP</label>
                      <input type="text" required autoComplete="username" placeholder="admin@email.com atau 081234567890" value={recoveryIdentifier} onChange={(e) => setRecoveryIdentifier(e.target.value)} className="-mt-2 w-full rounded-xl border border-slate-300 px-3 py-2.5 font-medium" />
                    </>
                  ) : (
                    <>
                      <p className="text-slate-600">Masukkan kode SMS yang dikirim ke {recoveryPhone}, lalu buat password baru.</p>
                      <label className="block font-bold uppercase text-slate-700">Kode OTP</label>
                      <input type="text" required inputMode="numeric" pattern="[0-9]{6}" maxLength={6} autoComplete="one-time-code" placeholder="6 digit" value={recoveryCode} onChange={(e) => setRecoveryCode(e.target.value.replace(/\D/g, '').slice(0, 6))} className="-mt-2 w-full rounded-xl border border-slate-300 px-3 py-2.5 font-mono" />
                      <label className="block font-bold uppercase text-slate-700">Password Baru</label>
                      <input type="password" required minLength={8} autoComplete="new-password" placeholder="Minimal 8 karakter" value={recoveryNewPassword} onChange={(e) => setRecoveryNewPassword(e.target.value)} className="-mt-2 w-full rounded-xl border border-slate-300 px-3 py-2.5" />
                    </>
                  )}
                  {recoveryMessage && <p role="status" className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 font-semibold text-emerald-800">{recoveryMessage}</p>}
                  {recoveryError && <p role="alert" className="rounded-xl border border-rose-200 bg-rose-50 p-3 font-semibold text-rose-700">{recoveryError}</p>}
                  <div className="flex justify-end gap-2 border-t border-slate-200 pt-3">
                    <button type="button" onClick={() => setShowRecoveryModal(false)} className="rounded-xl border border-slate-300 px-4 py-2 font-bold text-slate-700">Tutup</button>
                    <button type="submit" disabled={recoveryBusy} className="rounded-xl bg-slate-900 px-4 py-2 font-extrabold text-white disabled:opacity-60">{recoveryBusy ? 'Memproses...' : recoveryStep === 'identify' ? 'Kirim Pemulihan' : 'Verifikasi & Ubah Password'}</button>
                  </div>
                </form>
              </section>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (session.user.app_metadata.role === 'driver') {
    const driverName = session.user.app_metadata.driver_name || 'Supir';
    const driverPhone = session.user.app_metadata.phone || '';
    return (
      <div className="min-h-screen bg-slate-100 text-slate-800 font-sans antialiased flex items-center justify-center p-4">
        <section className="w-full max-w-lg bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
          <div className="w-12 h-12 rounded-xl bg-emerald-500 text-slate-950 flex items-center justify-center mb-4">
            <Icon name="truck" className="w-6 h-6" />
          </div>
          <p className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-700">Login Sopir Berhasil</p>
          <h1 className="text-xl font-extrabold text-slate-900 mt-1">Selamat datang, {driverName}</h1>
          {driverPhone && <p className="text-sm text-slate-500 mt-1">{driverPhone}</p>}
          <p className="mt-4 rounded-xl bg-amber-50 border border-amber-200 p-3 text-xs text-amber-900">
            Akun sopir sudah aktif. Halaman tugas dan operasional sopir belum tersedia di aplikasi ini.
          </p>
          <button type="button" onClick={handleLogout} className="mt-5 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold cursor-pointer">
            Keluar
          </button>
        </section>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800 font-sans antialiased">
      {emailRecoveryOpen && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center bg-slate-950/60 p-4">
          <section className="w-full max-w-md overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
            <header className="bg-slate-900 px-5 py-4 text-white">
              <h3 className="text-sm font-extrabold">Atur Password Baru</h3>
              <p className="mt-0.5 text-[11px] text-slate-400">Tautan pemulihan email terverifikasi.</p>
            </header>
            <form onSubmit={handleEmailRecoveryPassword} className="space-y-3 p-5 text-xs">
              <label className="block font-bold uppercase text-slate-700">Password Baru</label>
              <input type="password" required minLength={8} autoComplete="new-password" placeholder="Minimal 8 karakter" value={emailRecoveryPassword} onChange={(e) => setEmailRecoveryPassword(e.target.value)} className="-mt-2 w-full rounded-xl border border-slate-300 px-3 py-2.5" />
              {recoveryError && <p role="alert" className="rounded-xl border border-rose-200 bg-rose-50 p-3 font-semibold text-rose-700">{recoveryError}</p>}
              <button type="submit" disabled={recoveryBusy} className="w-full rounded-xl bg-slate-900 px-4 py-2.5 font-extrabold text-white disabled:opacity-60">{recoveryBusy ? 'Menyimpan...' : 'Simpan Password Baru'}</button>
            </form>
          </section>
        </div>
      )}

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
        <div className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-5 sm:bottom-5 z-[105] sm:max-w-sm bg-slate-900 text-white rounded-2xl shadow-xl border border-slate-700 p-3.5 flex items-start gap-3">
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
      <header className="bg-slate-950 text-white sm:sticky top-0 z-40 shadow-md print:hidden">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-2 sm:gap-3 border-b border-slate-800">
          {/* Identitas Aplikasi Admin Kantor */}
          <div className="flex items-center gap-2">
            <div className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl bg-emerald-500 text-slate-950 text-[11px] sm:text-xs font-extrabold shadow-xs">
              <Icon name="building" className="w-3.5 h-3.5 shrink-0" />
              <span>Admin Kantor</span>
              <span className="hidden sm:inline">— EPI Logistics</span>
            </div>
          </div>

          {/* Notification Bell & Status */}
          <div className="flex flex-wrap items-center justify-end gap-1.5 sm:gap-2.5">
            <span className="hidden md:inline-flex items-center gap-1.5 text-[11px] text-slate-400">
              <span
                className={`w-2 h-2 rounded-full ${
                  dbConnected ? 'bg-emerald-400' : 'bg-amber-400 animate-pulse'
                }`}
              />
              {dbConnected
                ? 'Supabase Real-Time Aktif'
                : 'Menghubungkan Supabase...'}
            </span>

            {pushPermission !== 'granted' && pushPermission !== 'unsupported' && (
              <button
                type="button"
                onClick={handleEnablePush}
                className="flex items-center gap-1 px-2.5 sm:px-3 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-[11px] sm:text-xs font-extrabold transition-all cursor-pointer"
              >
                <Icon name="bell" className="w-3.5 h-3.5 shrink-0" />
                <span>Notif</span>
                <span className="hidden sm:inline">HP</span>
              </button>
            )}

            {!isStandalone && (
              <button
                type="button"
                onClick={handleInstallPwa}
                className="flex items-center gap-1 px-2.5 sm:px-3 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-[11px] sm:text-xs font-extrabold transition-all cursor-pointer"
              >
                <Icon name="smartphone" className="w-3.5 h-3.5 shrink-0" />
                <span>Install</span>
                <span className="hidden sm:inline">App</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setShowNotificationLog(true)}
              className="relative flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-[11px] sm:text-xs font-bold text-white transition-all cursor-pointer"
            >
              <Icon name="bell" className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-400 shrink-0" />
              <span className="hidden sm:inline">Log Push</span>
              {unreadCount > 0 && (
                <span className="px-1.5 py-0.2 rounded-full bg-rose-600 text-white text-[10px] font-extrabold">
                  {unreadCount}
                </span>
              )}
            </button>

            <span className="hidden lg:inline text-[11px] text-slate-300 font-medium">
              {session.user.email}
            </span>

            <button
              type="button"
              onClick={handleLogout}
              className="px-2.5 sm:px-3 py-1.5 rounded-xl bg-rose-600/20 hover:bg-rose-600/30 border border-rose-500/40 text-rose-200 text-[11px] sm:text-xs font-bold transition-all cursor-pointer"
            >
              Keluar
            </button>
          </div>
        </div>

        {/* Sub-Header Khusus Admin Kantor */}
        <div className="bg-slate-900">
            <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-3 flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 sm:gap-3">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-emerald-500 text-slate-950 font-extrabold flex items-center justify-center shadow-md shrink-0">
                  <Icon name="truck" className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                    <span className="font-extrabold text-sm sm:text-base tracking-tight">
                      EPI LOGISTICS TMS
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                      Wood Chip Fleet
                    </span>
                  </div>
                  <p className="hidden sm:block text-xs text-slate-400">
                    Kontrol Order Muat, UJ Borongan, Timbangan & Invoice Customer
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2 w-full md:w-auto">
                <div className="w-full md:w-auto flex items-center gap-1 overflow-x-auto bg-slate-800 p-1 rounded-xl border border-slate-700 text-xs">
                  <button
                    type="button"
                    onClick={() => setAdminTab('monitoring')}
                    className={`px-3 py-1.5 rounded-lg font-bold whitespace-nowrap shrink-0 transition-all cursor-pointer ${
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
                    className={`px-3 py-1.5 rounded-lg font-bold whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                      adminTab === 'rute'
                        ? 'bg-emerald-500 text-slate-950'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    Master Rute & UJ
                  </button>
                  <button
                    type="button"
                    onClick={() => setAdminTab('truk')}
                    className={`px-3 py-1.5 rounded-lg font-bold whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                      adminTab === 'truk'
                        ? 'bg-emerald-500 text-slate-950'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    Master Truk ({drivers.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setAdminTab('supir');
                      loadDriverLoginAccounts();
                    }}
                    className={`px-3 py-1.5 rounded-lg font-bold whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                      adminTab === 'supir'
                        ? 'bg-emerald-500 text-slate-950'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    Master Supir ({driverProfiles.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setAdminTab('invoice')}
                    className={`px-3 py-1.5 rounded-lg font-bold whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                      adminTab === 'invoice'
                        ? 'bg-emerald-500 text-slate-950'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    Rekap & Invoice
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setAdminTab('users');
                      loadLoginUsers();
                    }}
                    className={`px-3 py-1.5 rounded-lg font-bold whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                      adminTab === 'users'
                        ? 'bg-emerald-500 text-slate-950'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    User Login
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setShowNewOrderModal(true)}
                  className="w-full sm:w-auto justify-center px-3.5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs flex items-center gap-1.5 shrink-0 cursor-pointer"
                >
                  <Icon name="plus" className="w-4 h-4" />
                  <span>Order Muat Baru</span>
                </button>
              </div>
            </div>
          </div>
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
                    targetRole: 'admin',
                    targetPlate: DRIVER_ACCOUNTS[0].plate,
                    targetLabel: 'Push ke Admin Kantor',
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
      {/* ==================================================================== */}
      {/* MODE ADMIN KANTOR (DASHBOARD WEB)                                    */}
      {/* ==================================================================== */}
        <main className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6 space-y-4 sm:space-y-6">
          {/* KPI Cards */}
          <section className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4 print:hidden">
            <div className="bg-white rounded-2xl p-3.5 sm:p-5 border border-slate-200 shadow-xs">
              <div className="flex items-center justify-between gap-1">
                <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-slate-500 leading-tight">
                  Unit Order Aktif
                </span>
                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center shrink-0">
                  <Icon name="truck" className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </div>
              </div>
              <div className="mt-2 sm:mt-3">
                <div className="text-lg sm:text-2xl font-extrabold text-slate-900">
                  {kpiStats.activeOrderCount} Unit
                </div>
                <p className="text-[11px] sm:text-xs text-slate-500 mt-1 truncate">
                  Batch #ORD-2026-1201 • Wood Chip
                </p>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-3.5 sm:p-5 border border-slate-200 shadow-xs">
              <div className="flex items-center justify-between gap-1">
                <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-slate-500 leading-tight">
                  Uang Jalan (UJ) Cair
                </span>
                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
                  <Icon name="wallet" className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </div>
              </div>
              <div className="mt-2 sm:mt-3">
                <div className="text-base sm:text-xl font-extrabold text-slate-900 break-words">
                  {formatRupiah(kpiStats.totalUJOut)}
                </div>
                <p className="text-[11px] sm:text-xs text-slate-500 mt-1">
                  Dari{' '}
                  <strong className="text-amber-700">
                    {kpiStats.disbursedCount}
                  </strong>{' '}
                  unit dicairkan
                </p>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-3.5 sm:p-5 border border-slate-200 shadow-xs">
              <div className="flex items-center justify-between gap-1">
                <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-slate-500 leading-tight">
                  Netto Bongkar
                </span>
                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                  <Icon name="scale" className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </div>
              </div>
              <div className="mt-2 sm:mt-3">
                <div className="text-base sm:text-xl font-extrabold text-slate-900">
                  {formatNumber(kpiStats.totalNettoBongkar)}{' '}
                  <span className="text-xs sm:text-sm font-semibold text-slate-500">
                    Kg
                  </span>
                </div>
                <p className="text-[11px] sm:text-xs text-slate-500 mt-1">
                  Susut / QC:{' '}
                  <strong className="text-rose-600">
                    {formatNumber(kpiStats.totalSusut)} Kg
                  </strong>
                </p>
              </div>
            </div>

            <div className="bg-slate-900 rounded-2xl p-3.5 sm:p-5 border border-slate-800 shadow-xs">
              <div className="flex items-center justify-between gap-1">
                <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-emerald-400 leading-tight">
                  Total Siap Invoice
                </span>
                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-emerald-500/20 text-emerald-300 flex items-center justify-center shrink-0">
                  <Icon name="receipt" className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </div>
              </div>
              <div className="mt-2 sm:mt-3">
                <div className="text-base sm:text-xl font-extrabold text-white break-words">
                  {formatRupiah(kpiStats.totalInvoiceBill)}
                </div>
                <p className="text-[11px] sm:text-xs text-slate-300 mt-1 truncate">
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
                          <div className="flex-1 py-2 px-3 rounded-xl bg-slate-100 text-slate-600 font-semibold text-xs flex items-center justify-center gap-1.5">
                            <Icon
                              name="clock"
                              className="w-3.5 h-3.5 text-amber-600"
                            />
                            <span>Menunggu aksi di Aplikasi Supir ({s.driverName})</span>
                          </div>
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

          {/* TAB 2B: MASTER TRUK & ARMADA */}
          {adminTab === 'truk' && (
            <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
              <div className="p-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h2 className="text-base font-extrabold text-slate-900">
                    Master Truk & Armada
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Data unit truk bebas wilayah operasi beserta supir penanggung jawab.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={openCreateDriverModal}
                  className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                >
                  <Icon name="plus" className="w-4 h-4" />
                  <span>Tambah Truk</span>
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold uppercase text-slate-500">
                      <th className="py-3 px-4">No. Polisi</th>
                      <th className="py-3 px-4">Supir / PJ</th>
                      <th className="py-3 px-4">No. HP / WhatsApp</th>
                      <th className="py-3 px-4 text-center">Order Aktif</th>
                      <th className="py-3 px-4 text-center">Status</th>
                      <th className="py-3 px-4 text-center">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {drivers.map((d) => {
                      const activeOrderCount = shipments.filter(
                        (s) => s.plateNumber === d.plate && s.stage < 6
                      ).length;
                      const hasActiveOrder = activeOrderCount > 0;
                      const isActive = d.is_active !== false;
                      return (
                        <tr key={d.plate} className="hover:bg-slate-50">
                          <td className="py-3 px-4 font-mono font-extrabold text-slate-900">
                            {d.plate}
                          </td>
                          <td className="py-3 px-4 font-bold text-slate-800">
                            {d.name}
                          </td>
                          <td className="py-3 px-4 font-mono text-slate-600">
                            {d.phone}
                          </td>
                          <td className="py-3 px-4 text-center font-mono font-bold">
                            {activeOrderCount > 0 ? (
                              <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 text-xs">
                                {activeOrderCount} Unit
                              </span>
                            ) : (
                              <span className="text-slate-400">0</span>
                            )}
                          </td>
                          <td className="py-3 px-4 text-center">
                            <span
                              className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-bold ${
                                isActive
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : 'bg-slate-200 text-slate-600'
                              }`}
                            >
                              {isActive ? 'Aktif' : 'Nonaktif'}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-center">
                            <div className="inline-flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => openEditDriverModal(d)}
                                className="px-2.5 py-1 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 text-xs font-bold cursor-pointer"
                              >
                                Edit
                              </button>
                              <button
                                type="button"
                                disabled={hasActiveOrder}
                                onClick={() => handleDeleteDriver(d)}
                                title={
                                  hasActiveOrder
                                    ? 'Tidak dapat dihapus selama masih ada order muatan aktif'
                                    : 'Hapus data supir'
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

          {/* TAB 2C: MASTER SUPIR (NAMA, NO. HP, BANK, REK. BANK) */}
          {adminTab === 'supir' && (
            <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
              <div className="p-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h2 className="text-base font-extrabold text-slate-900">
                    Master Supir
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Data identitas supir dan rekening bank untuk pencairan Uang Jalan & dana darurat.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={openCreateSupirModal}
                  className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                >
                  <Icon name="plus" className="w-4 h-4" />
                  <span>Tambah Supir</span>
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold uppercase text-slate-500">
                      <th className="py-3 px-4">Nama</th>
                      <th className="py-3 px-4">No. HP</th>
                      <th className="py-3 px-4">Bank</th>
                      <th className="py-3 px-4">Rek. Bank</th>
                      <th className="py-3 px-4 text-center">Login</th>
                      <th className="py-3 px-4 text-center">Status</th>
                      <th className="py-3 px-4 text-center">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {driverProfiles.map((s) => {
                      const isActive = s.is_active !== false;
                      return (
                        <tr key={s.id} className="hover:bg-slate-50">
                          <td className="py-3 px-4 font-bold text-slate-900">
                            {s.name}
                          </td>
                          <td className="py-3 px-4 font-mono text-slate-600">
                            {s.phone}
                          </td>
                          <td className="py-3 px-4 font-bold text-slate-800">
                            {s.bank_name}
                          </td>
                          <td className="py-3 px-4 font-mono font-semibold text-slate-800">
                            {s.bank_account || '-'}
                          </td>
                          <td className="py-3 px-4 text-center">
                            {(() => {
                              const login = driverLoginAccounts.find((account) => account.driverProfileId === s.id);
                              return login ? (
                                <span className="inline-block max-w-48 truncate px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-bold" title={login.phone}>
                                  {login.phone}
                                </span>
                              ) : (
                                <span className="text-slate-400">Belum dibuat</span>
                              );
                            })()}
                          </td>
                          <td className="py-3 px-4 text-center">
                            <span
                              className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-bold ${
                                isActive
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : 'bg-slate-200 text-slate-600'
                              }`}
                            >
                              {isActive ? 'Aktif' : 'Nonaktif'}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-center">
                            <div className="inline-flex items-center gap-1.5">
                              {!driverLoginAccounts.some((account) => account.driverProfileId === s.id) && (
                                <button
                                  type="button"
                                  onClick={() => openDriverLoginModal(s)}
                                  disabled={s.is_active === false || driverLoginLoading}
                                  className="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 disabled:opacity-50 text-white text-xs font-bold cursor-pointer"
                                >
                                  Buat Login
                                </button>
                              )}
                              <button
                                type="button"
                                onClick={() => openEditSupirModal(s)}
                                className="px-2.5 py-1 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 text-xs font-bold cursor-pointer"
                              >
                                Edit
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeleteSupir(s)}
                                className="px-2.5 py-1 rounded-lg border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold cursor-pointer"
                              >
                                Hapus
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                    {driverProfiles.length === 0 && (
                      <tr>
                        <td
                          colSpan={7}
                          className="py-8 text-center text-xs text-slate-400"
                        >
                          Belum ada data supir. Klik &quot;Tambah Supir&quot; untuk menambahkan.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 2D: MANAJEMEN USER LOGIN (ADMIN & SUPIR) */}
          {adminTab === 'users' && (
            <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
              <div className="p-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h2 className="text-base font-extrabold text-slate-900">
                    Manajemen User Login (Supabase Auth)
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Buat akun login baru untuk <strong>Admin Kantor</strong> maupun <strong>Aplikasi Supir</strong>.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={loadLoginUsers}
                    disabled={usersLoading}
                    className="px-3.5 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold cursor-pointer disabled:opacity-60"
                  >
                    {usersLoading ? 'Memuat...' : 'Refresh'}
                  </button>
                  <button
                    type="button"
                    onClick={openCreateUserModal}
                    className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                  >
                    <Icon name="plus" className="w-4 h-4" />
                    <span>Tambah User Login</span>
                  </button>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold uppercase text-slate-500">
                      <th className="py-3 px-4">Email / No. HP Login</th>
                      <th className="py-3 px-4">Nama</th>
                      <th className="py-3 px-4 text-center">Role Akses</th>
                      <th className="py-3 px-4">Login Terakhir</th>
                      <th className="py-3 px-4 text-center">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {loginUsers.map((u) => {
                      const isSelf = u.id === session?.user?.id;
                      const isAdminRole = u.role === 'admin';
                      return (
                        <tr key={u.id} className="hover:bg-slate-50">
                          <td className="py-3 px-4 font-mono font-bold text-slate-900">
                            {u.email || u.phone || '-'}
                            {isSelf && (
                              <span className="ml-2 text-[10px] px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-sans font-bold">
                                Anda
                              </span>
                            )}
                          </td>
                          <td className="py-3 px-4 font-semibold text-slate-700">
                            {u.full_name || '-'}
                          </td>
                          <td className="py-3 px-4 text-center">
                            <span
                              className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-bold ${
                                isAdminRole
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : 'bg-amber-100 text-amber-900'
                              }`}
                            >
                              {isAdminRole ? 'Admin Kantor' : 'Supir'}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-xs text-slate-500 font-mono">
                            {u.last_sign_in_at
                              ? new Date(u.last_sign_in_at).toLocaleString('id-ID')
                              : 'Belum pernah login'}
                          </td>
                          <td className="py-3 px-4 text-center">
                            <button
                              type="button"
                              disabled={isSelf}
                              onClick={() => handleDeleteLoginUser(u)}
                              title={
                                isSelf
                                  ? 'Tidak dapat menghapus akun yang sedang login'
                                  : 'Hapus akun login'
                              }
                              className={`px-2.5 py-1 rounded-lg border text-xs font-bold ${
                                isSelf
                                  ? 'border-slate-200 bg-slate-100 text-slate-400 cursor-not-allowed'
                                  : 'border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-700 cursor-pointer'
                              }`}
                            >
                              Hapus
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                    {!usersLoading && loginUsers.length === 0 && (
                      <tr>
                        <td
                          colSpan={5}
                          className="py-8 text-center text-xs text-slate-400"
                        >
                          Belum ada data user atau klik Refresh untuk memuat.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 3: REKAP & PREVIEW INVOICE (PT. CARITA UFUK TIMUR) */}
          {adminTab === 'invoice' && (
            <div className="space-y-4">
              <div className="bg-white rounded-2xl p-4 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 print:hidden">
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
                  className="w-full sm:w-auto justify-center px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center gap-2 shrink-0 cursor-pointer"
                >
                  <Icon name="printer" className="w-4 h-4" />
                  <span>Cetak / Simpan PDF</span>
                </button>
              </div>

              {/* Pengaturan Info Pembayaran & Tanda Tangan Invoice (tidak ikut tercetak) */}
              <form
                onSubmit={handleSaveInvoiceSettings}
                className="bg-white rounded-2xl p-4 border border-slate-200 print:hidden"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <p className="text-xs font-extrabold text-slate-800 uppercase">
                    Edit Info Pembayaran &amp; Tanda Tangan Invoice
                  </p>
                  <button
                    type="submit"
                    disabled={invoiceSaving}
                    className="px-4 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-60 text-white text-xs font-extrabold cursor-pointer"
                  >
                    {invoiceSaving ? 'Menyimpan...' : 'Simpan'}
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
                  <div>
                    <label className="block font-bold text-slate-600 mb-1">
                      Nama Bank
                    </label>
                    <input
                      type="text"
                      value={invoiceSettings.bankName}
                      onChange={(e) =>
                        updateInvoiceSetting('bankName', e.target.value)
                      }
                      placeholder="Contoh: BCA KCP Labuan"
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 font-semibold"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-600 mb-1">
                      No. Rekening
                    </label>
                    <input
                      type="text"
                      value={invoiceSettings.bankAccount}
                      onChange={(e) =>
                        updateInvoiceSetting('bankAccount', e.target.value)
                      }
                      placeholder="Contoh: 4931096545"
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono font-semibold"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-600 mb-1">
                      Atas Nama
                    </label>
                    <input
                      type="text"
                      value={invoiceSettings.accountHolder}
                      onChange={(e) =>
                        updateInvoiceSetting('accountHolder', e.target.value)
                      }
                      placeholder="Contoh: EPI"
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 font-semibold"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-600 mb-1">
                      Nama Penandatangan
                    </label>
                    <input
                      type="text"
                      value={invoiceSettings.signerName}
                      onChange={(e) =>
                        updateInvoiceSetting('signerName', e.target.value)
                      }
                      placeholder="Contoh: EPI Logistics"
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 font-semibold"
                    />
                  </div>
                </div>
              </form>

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
                      : <strong>{invoiceSettings.bankName || '-'}</strong>
                    </p>
                    <p>
                      <span className="text-slate-500 inline-block w-28">
                        No. Rekening
                      </span>
                      :{' '}
                      <strong className="font-mono">
                        {invoiceSettings.bankAccount || '-'}
                      </strong>
                    </p>
                    <p>
                      <span className="text-slate-500 inline-block w-28">
                        Atas Nama
                      </span>
                      : <strong>{invoiceSettings.accountHolder || '-'}</strong>
                    </p>
                  </div>

                  <div className="text-right">
                    <p>
                      Carita,{' '}
                      {new Date().toLocaleDateString('id-ID', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric'
                      })}
                    </p>
                    <p className="font-bold mt-10 border-t border-slate-400 pt-1 px-4 inline-block">
                      {invoiceSettings.signerName || '-'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>

      {/* ==================================================================== */}
      {/* MODAL 1: ORDER MUAT BARU (ADMIN)                                     */}
      {/* ==================================================================== */}
      {showNewOrderModal && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-md max-h-[90vh] overflow-y-auto">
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
                      {r.origin} → {r.destination} — UJ{' '}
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
                    {drivers.map((d) => (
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

              {(() => {
                const selectedActiveOrders = shipments.filter(
                  (s) =>
                    s.plateNumber === newOrderForm.plateNumber && s.stage < 6
                );
                if (selectedActiveOrders.length === 0) return null;
                const selectedDriver = drivers.find(
                  (d) => d.plate === newOrderForm.plateNumber
                );
                return (
                  <div className="rounded-xl border border-amber-300 bg-amber-50 p-3 text-amber-900 flex items-start gap-2">
                    <Icon
                      name="alert"
                      className="w-4 h-4 text-amber-600 shrink-0 mt-0.5"
                    />
                    <div className="text-[11px] leading-relaxed">
                      <p className="font-extrabold">
                        Peringatan: Armada masih memiliki{' '}
                        {selectedActiveOrders.length} order aktif
                      </p>
                      <p className="mt-0.5">
                        <strong>{newOrderForm.plateNumber}</strong>
                        {selectedDriver ? ` (${selectedDriver.name})` : ''} belum
                        menyelesaikan order sebelumnya. Anda tetap bisa
                        melanjutkan jika ini untuk jadwal ritase berikutnya.
                      </p>
                    </div>
                  </div>
                );
              })()}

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
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-md max-h-[90vh] overflow-y-auto">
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

              {(() => {
                const selectedActiveOrders = shipments.filter(
                  (s) =>
                    s.plateNumber === newOrderForm.plateNumber && s.stage < 6
                );
                if (selectedActiveOrders.length === 0) return null;
                const selectedDriver = drivers.find(
                  (d) => d.plate === newOrderForm.plateNumber
                );
                return (
                  <div className="rounded-xl border border-amber-300 bg-amber-50 p-3 text-amber-900 flex items-start gap-2">
                    <Icon
                      name="alert"
                      className="w-4 h-4 text-amber-600 shrink-0 mt-0.5"
                    />
                    <div className="text-[11px] leading-relaxed">
                      <p className="font-extrabold">
                        Peringatan: Armada masih memiliki{' '}
                        {selectedActiveOrders.length} order aktif
                      </p>
                      <p className="mt-0.5">
                        <strong>{newOrderForm.plateNumber}</strong>
                        {selectedDriver ? ` (${selectedDriver.name})` : ''} belum
                        menyelesaikan order sebelumnya. Anda tetap bisa
                        melanjutkan jika ini untuk jadwal ritase berikutnya.
                      </p>
                    </div>
                  </div>
                );
              })()}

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
      {showDriverModal && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-md max-h-[90vh] overflow-y-auto">
            <div className="bg-slate-900 text-white px-5 py-4 flex items-center justify-between">
              <h3 className="font-extrabold text-sm">
                {editingDriverPlate
                  ? `Edit Data Truk (${editingDriverPlate})`
                  : 'Tambah Truk & Armada Baru'}
              </h3>
              <button
                type="button"
                onClick={() => {
                  setShowDriverModal(false);
                  setEditingDriverPlate(null);
                }}
                className="text-slate-400 hover:text-white cursor-pointer"
              >
                <Icon name="x" className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveDriver} className="p-5 space-y-3.5 text-xs">
              <div>
                <label className="block font-bold text-slate-700 uppercase mb-1">
                  No. Polisi Armada
                </label>
                <input
                  type="text"
                  required
                  disabled={Boolean(editingDriverPlate)}
                  placeholder="Contoh: BG 8107 MY"
                  value={driverForm.plate}
                  onChange={(e) =>
                    setDriverForm((p) => ({ ...p, plate: e.target.value }))
                  }
                  className={`w-full px-3 py-2 rounded-xl border border-slate-300 font-mono font-bold uppercase ${
                    editingDriverPlate ? 'bg-slate-100 text-slate-500' : ''
                  }`}
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 uppercase mb-1">
                  Nama Supir (Dari Master Supir)
                </label>
                {(() => {
                  const availableSupir = getAvailableSupirForTruck(
                    editingDriverPlate
                  );
                  const hasLegacySelected =
                    driverForm.name &&
                    !availableSupir.some(
                      (s) =>
                        s.name.trim().toLowerCase() ===
                        driverForm.name.trim().toLowerCase()
                    );
                  return (
                    <>
                      <select
                        required
                        value={driverForm.name}
                        onChange={(e) => {
                          const pickedName = e.target.value;
                          const matched = driverProfiles.find(
                            (s) => s.name === pickedName
                          );
                          setDriverForm((p) => ({
                            ...p,
                            name: pickedName,
                            phone: matched ? matched.phone : p.phone
                          }));
                        }}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white font-semibold"
                      >
                        <option value="">-- Pilih Supir Tersedia --</option>
                        {hasLegacySelected && (
                          <option value={driverForm.name}>
                            {driverForm.name} (Saat ini)
                          </option>
                        )}
                        {availableSupir.map((s) => (
                          <option key={s.id} value={s.name}>
                            {s.name} — {s.phone}
                          </option>
                        ))}
                      </select>
                      {availableSupir.length === 0 && !editingDriverPlate && (
                        <p className="mt-1 text-[11px] font-semibold text-amber-700">
                          Semua supir aktif di Master Supir sudah memegang truk. Tambahkan supir baru di tab Master Supir terlebih dahulu.
                        </p>
                      )}
                    </>
                  );
                })()}
              </div>

              <div>
                <label className="block font-bold text-slate-700 uppercase mb-1">
                  No. HP / WhatsApp
                </label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: 0812-3456-7890"
                  value={driverForm.phone}
                  onChange={(e) =>
                    setDriverForm((p) => ({ ...p, phone: e.target.value }))
                  }
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono font-semibold"
                />
              </div>

              <label className="flex items-center gap-2 pt-1 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={driverForm.is_active}
                  onChange={(e) =>
                    setDriverForm((p) => ({
                      ...p,
                      is_active: e.target.checked
                    }))
                  }
                  className="rounded border-slate-300"
                />
                  <span className="font-bold text-slate-700">
                    Status Truk Aktif
                  </span>
                </label>

              <div className="pt-3 flex justify-end gap-2 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => {
                    setShowDriverModal(false);
                    setEditingDriverPlate(null);
                  }}
                  className="px-4 py-2 rounded-xl border border-slate-300 font-bold text-slate-700 cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-extrabold cursor-pointer"
                >
                  {editingDriverPlate ? 'Simpan Perubahan' : 'Simpan Truk'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {driverLoginProfile && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-md max-h-[90vh] overflow-y-auto">
            <div className="bg-slate-900 text-white px-5 py-4 flex items-center justify-between">
              <div>
                <h3 className="font-extrabold text-sm">Buat Login Sopir</h3>
                <p className="text-[11px] text-slate-400 mt-0.5">{driverLoginProfile.name} • {driverLoginProfile.phone}</p>
              </div>
              <button type="button" onClick={() => setDriverLoginProfile(null)} className="text-slate-400 hover:text-white cursor-pointer" aria-label="Tutup">
                <Icon name="x" className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleCreateDriverLogin} className="p-5 space-y-3.5 text-xs">
              <p className="text-slate-600">Gunakan nomor HP supir untuk login. Hanya angka yang dapat dimasukkan. Password minimal 8 karakter.</p>
              <div>
                <label className="block font-bold text-slate-700 uppercase mb-1">No. HP Login</label>
                <input type="tel" required inputMode="numeric" pattern="[0-9]{8,15}" maxLength={15} autoComplete="tel" placeholder="081234567890" value={driverLoginForm.phone} onChange={(e) => setDriverLoginForm((p) => ({ ...p, phone: e.target.value.replace(/\D/g, '').slice(0, 15) }))} className="w-full px-3 py-2.5 rounded-xl border border-slate-300 font-mono font-medium" />
              </div>
              <div>
                <label className="block font-bold text-slate-700 uppercase mb-1">Password Awal</label>
                <input type="password" required minLength={8} autoComplete="new-password" placeholder="Minimal 8 karakter" value={driverLoginForm.password} onChange={(e) => setDriverLoginForm((p) => ({ ...p, password: e.target.value }))} className="w-full px-3 py-2.5 rounded-xl border border-slate-300 font-medium" />
              </div>
              {driverLoginError && <p role="alert" className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 font-semibold">{driverLoginError}</p>}
              <div className="pt-3 flex justify-end gap-2 border-t border-slate-200">
                <button type="button" onClick={() => setDriverLoginProfile(null)} className="px-4 py-2 rounded-xl border border-slate-300 font-bold text-slate-700 cursor-pointer">Batal</button>
                <button type="submit" disabled={driverLoginSubmitting} className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:opacity-60 text-white font-extrabold cursor-pointer">{driverLoginSubmitting ? 'Membuat login...' : 'Buat Login Sopir'}</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showSupirModal && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-md max-h-[90vh] overflow-y-auto">
            <div className="bg-slate-900 text-white px-5 py-4 flex items-center justify-between">
              <h3 className="font-extrabold text-sm">
                {editingSupirId ? 'Edit Data Supir' : 'Tambah Data Supir Baru'}
              </h3>
              <button
                type="button"
                onClick={() => {
                  setShowSupirModal(false);
                  setEditingSupirId(null);
                }}
                className="text-slate-400 hover:text-white cursor-pointer"
              >
                <Icon name="x" className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveSupir} className="p-5 space-y-3.5 text-xs">
              <div>
                <label className="block font-bold text-slate-700 uppercase mb-1">
                  Nama Supir
                </label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Pak Anton"
                  value={supirForm.name}
                  onChange={(e) =>
                    setSupirForm((p) => ({ ...p, name: e.target.value }))
                  }
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 font-semibold"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 uppercase mb-1">
                  No. HP
                </label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: 0812-3456-7890"
                  value={supirForm.phone}
                  onChange={(e) =>
                    setSupirForm((p) => ({ ...p, phone: e.target.value }))
                  }
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono font-semibold"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 uppercase mb-1">
                    Bank
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: BCA / BRI / Mandiri"
                    value={supirForm.bank_name}
                    onChange={(e) =>
                      setSupirForm((p) => ({ ...p, bank_name: e.target.value }))
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 font-bold uppercase"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 uppercase mb-1">
                    Rek. Bank
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: 4931096545"
                    value={supirForm.bank_account}
                    onChange={(e) =>
                      setSupirForm((p) => ({
                        ...p,
                        bank_account: e.target.value
                      }))
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono font-semibold"
                  />
                </div>
              </div>

              <label className="flex items-center gap-2 pt-1 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={supirForm.is_active}
                  onChange={(e) =>
                    setSupirForm((p) => ({ ...p, is_active: e.target.checked }))
                  }
                  className="rounded border-slate-300"
                />
                <span className="font-bold text-slate-700">
                  Status Supir Aktif
                </span>
              </label>

              <div className="pt-3 flex justify-end gap-2 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => {
                    setShowSupirModal(false);
                    setEditingSupirId(null);
                  }}
                  className="px-4 py-2 rounded-xl border border-slate-300 font-bold text-slate-700 cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-extrabold cursor-pointer"
                >
                  {editingSupirId ? 'Simpan Perubahan' : 'Simpan Supir'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showUserModal && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-md max-h-[90vh] overflow-y-auto">
            <div className="bg-slate-900 text-white px-5 py-4 flex items-center justify-between">
              <h3 className="font-extrabold text-sm">Tambah User Login Baru</h3>
              <button
                type="button"
                onClick={() => setShowUserModal(false)}
                className="text-slate-400 hover:text-white cursor-pointer"
              >
                <Icon name="x" className="w-5 h-5" />
              </button>
            </div>

            <form
              onSubmit={handleCreateLoginUser}
              className="p-5 space-y-3.5 text-xs"
            >
              <div>
                <label className="block font-bold text-slate-700 uppercase mb-1">
                  Role Akses
                </label>
                <select
                  value={userForm.role}
                  onChange={(e) =>
                    setUserForm((p) => ({ ...p, role: e.target.value }))
                  }
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white font-bold"
                >
                  <option value="driver">Supir (Aplikasi Supir)</option>
                  <option value="admin">Admin Kantor (Dashboard Admin)</option>
                </select>
              </div>

              {userForm.role === 'driver' && driverProfiles.length > 0 && (
                <div>
                  <label className="block font-bold text-slate-700 uppercase mb-1">
                    Ambil Nama dari Master Supir (Opsional)
                  </label>
                  <select
                    value=""
                    onChange={(e) => {
                      if (!e.target.value) return;
                      const picked = driverProfiles.find(
                        (s) => s.name === e.target.value
                      );
                      setUserForm((p) => ({
                        ...p,
                        full_name: e.target.value,
                        phone: picked?.phone || p.phone,
                        driver_profile_id: picked?.id || ''
                      }));
                    }}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-slate-50 font-semibold"
                  >
                    <option value="">-- Pilih dari Master Supir --</option>
                    {driverProfiles.map((s) => (
                      <option key={s.id} value={s.name}>
                        {s.name} ({s.phone})
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div>
                <label className="block font-bold text-slate-700 uppercase mb-1">
                  Nama Lengkap
                </label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Pak Dedi / Staff Admin"
                  value={userForm.full_name}
                  onChange={(e) =>
                    setUserForm((p) => ({ ...p, full_name: e.target.value }))
                  }
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 font-semibold"
                />
              </div>

              {userForm.role === 'driver' && (
                <div>
                  <label className="block font-bold text-slate-700 uppercase mb-1">
                    No. HP Login {!userForm.email.trim() ? '' : '(Opsional)'}
                  </label>
                  <input
                    type="text"
                    required={!userForm.email.trim()}
                    placeholder="Contoh: 0812-3456-7890"
                    value={userForm.phone}
                    onChange={(e) =>
                      setUserForm((p) => ({ ...p, phone: e.target.value }))
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono font-medium"
                  />
                </div>
              )}

              <div>
                <label className="block font-bold text-slate-700 uppercase mb-1">
                  Email Login {userForm.role === 'driver' ? '(Opsional)' : ''}
                </label>
                <input
                  type="email"
                  required={userForm.role === 'admin'}
                  placeholder={
                    userForm.role === 'driver'
                      ? 'Opsional (boleh dikosongkan)'
                      : 'contoh: admin@gmail.com'
                  }
                  value={userForm.email}
                  onChange={(e) =>
                    setUserForm((p) => ({ ...p, email: e.target.value }))
                  }
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 font-medium"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 uppercase mb-1">
                  Password (Minimal 6 Karakter)
                </label>
                <div className="relative">
                  <input
                    type={showNewUserPassword ? 'text' : 'password'}
                    required
                    minLength={6}
                    placeholder="Minimal 6 karakter"
                    value={userForm.password}
                    onChange={(e) =>
                      setUserForm((p) => ({ ...p, password: e.target.value }))
                    }
                    className="w-full pl-3 pr-10 py-2 rounded-xl border border-slate-300 font-medium"
                  />
                  <button
                    type="button"
                    onClick={() => setShowNewUserPassword((v) => !v)}
                    aria-label={
                      showNewUserPassword
                        ? 'Sembunyikan password'
                        : 'Lihat password'
                    }
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-1 rounded-lg text-slate-500 hover:text-slate-800 cursor-pointer"
                  >
                    <Icon
                      name={showNewUserPassword ? 'eyeOff' : 'eye'}
                      className="w-4 h-4"
                    />
                  </button>
                </div>
              </div>

              <div className="pt-3 flex justify-end gap-2 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setShowUserModal(false)}
                  className="px-4 py-2 rounded-xl border border-slate-300 font-bold text-slate-700 cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={userSubmitting}
                  className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:opacity-60 text-white font-extrabold cursor-pointer"
                >
                  {userSubmitting ? 'Menyimpan...' : 'Buat Akun Login'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      {proofModalShipment && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-lg max-h-[90vh] flex flex-col overflow-hidden">
            <div className="bg-slate-900 text-white px-5 py-4 flex items-center justify-between shrink-0">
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
            <div className="p-5 space-y-3 text-xs overflow-y-auto">
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 space-y-2">
                <div className="flex justify-between gap-2">
                  <span className="text-slate-500">Nomor Surat Jalan:</span>
                  <span className="font-mono font-bold">
                    {proofModalShipment.sjNumber || '-'}
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-slate-500">
                    Tara / Bruto / Netto Muat:
                  </span>
                  <span className="font-mono font-bold text-blue-700">
                    {formatNumber(proofModalShipment.taraWeight)} /{' '}
                    {formatNumber(proofModalShipment.brutoWeight)} /{' '}
                    {formatNumber(proofModalShipment.nettoMuat)} Kg
                  </span>
                </div>
                <div className="space-y-1.5 pt-1">
                  <div className="flex justify-between gap-2">
                    <span className="text-slate-500 shrink-0">
                      Struk Pabrik Asal:
                    </span>
                    <span className="font-mono text-slate-800 text-right break-all">
                      {proofModalShipment.originPhoto || '-'}
                    </span>
                  </div>
                  {proofUrls.loading && proofModalShipment.originPhoto && (
                    <p className="text-[11px] text-slate-400">
                      Memuat foto struk pabrik asal...
                    </p>
                  )}
                  {proofUrls.origin && (
                    <div className="space-y-1">
                      <a
                        href={proofUrls.origin}
                        target="_blank"
                        rel="noreferrer"
                        className="block rounded-xl overflow-hidden border border-slate-200 bg-white"
                      >
                        <img
                          src={proofUrls.origin}
                          alt="Foto Struk Pabrik Asal"
                          className="w-full max-h-60 object-contain bg-slate-100"
                        />
                      </a>
                      <a
                        href={proofUrls.origin}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-block text-[11px] font-bold text-blue-600 hover:underline"
                      >
                        Buka foto ukuran penuh ↗
                      </a>
                    </div>
                  )}
                </div>

                {proofModalShipment.nettoBongkar && (
                  <>
                    <div className="flex justify-between gap-2 pt-2 border-t border-slate-200">
                      <span className="text-slate-500">
                        Netto Bongkar Tujuan:
                      </span>
                      <span className="font-mono font-extrabold text-emerald-700">
                        {formatNumber(proofModalShipment.nettoBongkar)} Kg
                      </span>
                    </div>
                    <div className="space-y-1.5 pt-1">
                      <div className="flex justify-between gap-2">
                        <span className="text-slate-500 shrink-0">
                          Struk Timbang Tujuan:
                        </span>
                        <span className="font-mono text-slate-800 text-right break-all">
                          {proofModalShipment.unloadPhoto || '-'}
                        </span>
                      </div>
                      {proofUrls.loading && proofModalShipment.unloadPhoto && (
                        <p className="text-[11px] text-slate-400">
                          Memuat foto struk timbang tujuan...
                        </p>
                      )}
                      {proofUrls.unload && (
                        <div className="space-y-1">
                          <a
                            href={proofUrls.unload}
                            target="_blank"
                            rel="noreferrer"
                            className="block rounded-xl overflow-hidden border border-slate-200 bg-white"
                          >
                            <img
                              src={proofUrls.unload}
                              alt="Foto Struk Timbang Tujuan"
                              className="w-full max-h-60 object-contain bg-slate-100"
                            />
                          </a>
                          <a
                            href={proofUrls.unload}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-block text-[11px] font-bold text-blue-600 hover:underline"
                          >
                            Buka foto ukuran penuh ↗
                          </a>
                        </div>
                      )}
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