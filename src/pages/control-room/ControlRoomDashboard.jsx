import React, { useState, useEffect, useRef } from 'react';
import {
  Download, RefreshCw, Trash2, Phone,
  CheckCircle2, Edit3
} from 'lucide-react';
import * as masterData from '../../utils/masterLogisticData';
import { readBusTelemetry, resetAllBusTelemetry, saveBusTelemetry } from '../../lib/busSync';
import { normalizeBusTelemetry } from '../../lib/busTelemetry';
import { useAuth } from '../../context/AuthContext';
import { EVENT_TOTALS } from '../../utils/masterLogisticData';

const DEFAULT_GYM_FLEET = [
  { id: 'Gym Bus 1', busNumber: 1, location: 'Nasik', routeLabel: 'Nasik - Bus 1', started: false, startedTime: '', reachedJwc: false, reachedJwcTime: '', departedRespective: false, departedRespectiveTime: '', reachedRespective: false, reachedRespectiveTime: '' },
  { id: 'Gym Bus 2', busNumber: 2, location: 'Nasik', routeLabel: 'Nasik - Bus 2', started: false, startedTime: '', reachedJwc: false, reachedJwcTime: '', departedRespective: false, departedRespectiveTime: '', reachedRespective: false, reachedRespectiveTime: '' },
  { id: 'Gym Bus 3', busNumber: 3, location: 'Pune', routeLabel: 'Pune - Bus 1', started: false, startedTime: '', reachedJwc: false, reachedJwcTime: '', departedRespective: false, departedRespectiveTime: '', reachedRespective: false, reachedRespectiveTime: '' },
  { id: 'Gym Bus 4', busNumber: 4, location: 'Pune', routeLabel: 'Pune - Bus 2', started: false, startedTime: '', reachedJwc: false, reachedJwcTime: '', departedRespective: false, departedRespectiveTime: '', reachedRespective: false, reachedRespectiveTime: '' },
  { id: 'Gym Bus 5', busNumber: 5, location: 'Pune', routeLabel: 'Pune - Bus 3', started: false, startedTime: '', reachedJwc: false, reachedJwcTime: '', departedRespective: false, departedRespectiveTime: '', reachedRespective: false, reachedRespectiveTime: '' },
  { id: 'Gym Bus 6', busNumber: 6, location: 'Pune', routeLabel: 'Pune - Bus 4', started: false, startedTime: '', reachedJwc: false, reachedJwcTime: '', departedRespective: false, departedRespectiveTime: '', reachedRespective: false, reachedRespectiveTime: '' },
  { id: 'Gym Bus 7', busNumber: 7, location: 'Lonavala', routeLabel: 'Lonavala - Bus 1', started: false, startedTime: '', reachedJwc: false, reachedJwcTime: '', departedRespective: false, departedRespectiveTime: '', reachedRespective: false, reachedRespectiveTime: '' },
  { id: 'Gym Bus 8', busNumber: 8, location: 'Mumbai/Thane', routeLabel: 'Mumbai/Thane - Bus 1', started: false, startedTime: '', reachedJwc: false, reachedJwcTime: '', departedRespective: false, departedRespectiveTime: '', reachedRespective: false, reachedRespectiveTime: '' },
  { id: 'Gym Bus 9', busNumber: 9, location: 'Mumbai/Thane', routeLabel: 'Mumbai/Thane - Bus 2', started: false, startedTime: '', reachedJwc: false, reachedJwcTime: '', departedRespective: false, departedRespectiveTime: '', reachedRespective: false, reachedRespectiveTime: '' },
  { id: 'Gym Bus 10', busNumber: 10, location: 'Mumbai/Thane', routeLabel: 'Mumbai/Thane - Bus 3', started: false, startedTime: '', reachedJwc: false, reachedJwcTime: '', departedRespective: false, departedRespectiveTime: '', reachedRespective: false, reachedRespectiveTime: '' },
  { id: 'Gym Bus 11', busNumber: 11, location: 'Mumbai/Thane', routeLabel: 'Mumbai/Thane - Bus 4', started: false, startedTime: '', reachedJwc: false, reachedJwcTime: '', departedRespective: false, departedRespectiveTime: '', reachedRespective: false, reachedRespectiveTime: '' },
  { id: 'Gym Bus 12', busNumber: 12, location: 'Mumbai/Thane', routeLabel: 'Mumbai/Thane - Bus 5', started: false, startedTime: '', reachedJwc: false, reachedJwcTime: '', departedRespective: false, departedRespectiveTime: '', reachedRespective: false, reachedRespectiveTime: '' },
  { id: 'Gym Bus 13', busNumber: 13, location: 'Mumbai/Thane', routeLabel: 'Mumbai/Thane - Bus 6', started: false, startedTime: '', reachedJwc: false, reachedJwcTime: '', departedRespective: false, departedRespectiveTime: '', reachedRespective: false, reachedRespectiveTime: '' },
  { id: 'Gym Bus 14', busNumber: 14, location: 'Mumbai/Thane', routeLabel: 'Mumbai/Thane - Bus 7 (Reserve)', started: false, startedTime: '', reachedJwc: false, reachedJwcTime: '', departedRespective: false, departedRespectiveTime: '', reachedRespective: false, reachedRespectiveTime: '' }
];

// Keep each event bus keyed by its assigned number, including non-sequential numbers.
function normalizeFleet(rawFleet) {
  const list = Array.isArray(rawFleet) && rawFleet.length > 0 ? rawFleet : (masterData.INITIAL_BUS_FLEET || []);
  return list.map(normalizeBusTelemetry);
}

export default function ControlRoomDashboard() {
  const { profile } = useAuth();
  const busSyncToken = profile?.bus_sync_token;

  // Prevent background polling from overwriting user edits while typing
  const lastLocalEditTimeRef = useRef(0);

  const safeGetFleet = () => {
    try {
      return normalizeFleet(masterData.getLiveFleet());
    } catch (error) {
      console.warn('Unable to load cached bus fleet:', error);
    }
    return normalizeFleet(masterData.INITIAL_BUS_FLEET || []);
  };

  const safeGetUsers = () => (masterData.getProvisionedUsers ? masterData.getProvisionedUsers() : (masterData.INITIAL_ROSTER_USERS || []));

  const safeGetGym = () => {
    try {
      const s = localStorage.getItem('esa_alina_2026_gymnastic_v1');
      if (s) return JSON.parse(s);
    } catch (error) {
      console.warn('Unable to load cached gym fleet:', error);
    }
    return DEFAULT_GYM_FLEET;
  };

  const [fleet, setFleet] = useState(safeGetFleet);
  const [gymFleet, setGymFleet] = useState(safeGetGym);
  const [users] = useState(safeGetUsers);
  const [editingBus, setEditingBus] = useState(null);
  const [syncMessage, setSyncMessage] = useState('');
  const [busSyncError, setBusSyncError] = useState('');

  // SPA Form State for Gymnastic Childrens Tracking
  const [selectedGymBusId, setSelectedGymBusId] = useState('Gym Bus 1');
  const [gymActionStage, setGymActionStage] = useState('started');

  const nowTime = () => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  // Save the current event fleet locally before attempting cloud sync.
  const saveFleetEverywhere = (updatedFleet) => {
    lastLocalEditTimeRef.current = Date.now();
    const cleanFleet = normalizeFleet(updatedFleet);
    setFleet(cleanFleet);
    const jsonStr = JSON.stringify(cleanFleet);
    localStorage.setItem(masterData.FLEET_STORAGE_KEY, jsonStr);
    if (masterData.saveLiveFleet) {
      masterData.saveLiveFleet(cleanFleet);
    }
  };

  const persistBusTelemetry = async (busNumber, changes) => {
    try {
      if (!busSyncToken) {
        throw new Error('Your secure sync session is missing. Sign out and sign in again.');
      }
      await saveBusTelemetry(busSyncToken, busNumber, changes);
      setBusSyncError('');
      return true;
    } catch (error) {
      console.error('Unable to save control-room bus telemetry:', error);
      setBusSyncError(`Could not save bus telemetry to Supabase: ${error.message}`);
      return false;
    }
  };

  const saveGymEverywhere = (updatedGym) => {
    lastLocalEditTimeRef.current = Date.now();
    setGymFleet(updatedGym);
    localStorage.setItem('esa_alina_2026_gymnastic_v1', JSON.stringify(updatedGym));
    if (masterData.saveGymnasticFleet) {
      masterData.saveGymnasticFleet(updatedGym);
    }
  };

  const fetchAllLiveTelemetry = async (force = false) => {
    // Do not overwrite the screen immediately after a local bus edit.
    if (!force && Date.now() - lastLocalEditTimeRef.current < 6000) {
      return false;
    }
    if (!busSyncToken) {
      setFleet(safeGetFleet());
      setGymFleet(safeGetGym());
      setBusSyncError(profile?.bus_sync_warning ? '' : 'Secure bus sync session is missing. Sign out and sign in again.');
      return false;
    }
    try {
      const currentLocal = safeGetFleet();
      const telemetryRows = await readBusTelemetry(busSyncToken);
      const mergedFleet = currentLocal.map((localBus) => {
        const busNumber = Number(localBus.bus_number);
        const telemetry = telemetryRows.find((row) => Number(row.bus_number) === busNumber);
        return telemetry ? normalizeBusTelemetry({ ...localBus, ...telemetry }) : localBus;
      });
      const jsonStr = JSON.stringify(mergedFleet);
      localStorage.setItem(masterData.FLEET_STORAGE_KEY, jsonStr);
      setFleet(mergedFleet);
      setGymFleet(safeGetGym());
      setBusSyncError('');
      return true;
    } catch (error) {
      console.error('Unable to refresh control-room bus telemetry:', error);
      setBusSyncError(`Could not load bus telemetry from Supabase: ${error.message}`);
      setFleet(safeGetFleet());
      setGymFleet(safeGetGym());
      return false;
    }
  };

  useEffect(() => {
    fetchAllLiveTelemetry(true);
    const handleStorage = () => {
      if (Date.now() - lastLocalEditTimeRef.current < 2000) return;
      setFleet(safeGetFleet());
      setGymFleet(safeGetGym());
    };
    window.addEventListener('storage', handleStorage);

    const interval = setInterval(() => {
      fetchAllLiveTelemetry(false);
    }, 4000);

    return () => {
      window.removeEventListener('storage', handleStorage);
      clearInterval(interval);
    };
  }, []);

  const handleManualSync = async () => {
    if (await fetchAllLiveTelemetry(true)) {
      setSyncMessage('Synced latest bus telemetry!');
      setTimeout(() => setSyncMessage(''), 2500);
    }
  };

  // Toggle ONLY the clicked bus row & column cell (auto-saves immediately)
  const handleToggleBusStage = async (targetBusNumber, boolField, timeField) => {
    const nextTime = nowTime();
    let newFieldVal = false;

    const updated = fleet.map((item, idx) => {
      const itemNum = Number(item.bus_number || item.busNumber || idx + 1);
      if (itemNum === Number(targetBusNumber)) {
        newFieldVal = !item[boolField];
        const changes = { [boolField]: newFieldVal };
        if (timeField) {
          changes[timeField] = newFieldVal ? nextTime : '';
        }
        return { ...item, ...changes };
      }
      return item;
    });

    saveFleetEverywhere(updated);
    await persistBusTelemetry(targetBusNumber, {
      [boolField]: newFieldVal,
      ...(timeField ? { [timeField]: newFieldVal ? nextTime : '' } : {})
    });
  };

  const handleToggleSupplies = async (targetBusNumber) => {
    let changes = null;
    const updated = fleet.map((item, idx) => {
      const itemNum = Number(item.bus_number || item.busNumber || idx + 1);
      if (itemNum === Number(targetBusNumber)) {
        const allLoaded = item.food_loaded && item.sticker_pasted && item.first_aid_loaded;
        const nextState = !allLoaded;
        changes = { food_loaded: nextState, sticker_pasted: nextState, first_aid_loaded: nextState };
        return { ...item, ...changes };
      }
      return item;
    });
    saveFleetEverywhere(updated);
    if (changes) await persistBusTelemetry(targetBusNumber, changes);
  };

  const handleUpdateBusCounts = async (targetBusNumber, field, val) => {
    const numVal = Math.max(0, Number(val) || 0);
    const timestamp = nowTime();
    const targetBus = fleet.find((item) => Number(item.bus_number) === Number(targetBusNumber));
    const changes = {
      [field]: numVal,
      stage5_boarded: true,
      stage5_time: timestamp
    };
    if (field === 'onboard_boys' || field === 'onboard_girls') {
      const otherField = field === 'onboard_boys' ? 'onboard_girls' : 'onboard_boys';
      changes.onboard_children = numVal + Number(targetBus?.[otherField] || 0);
    }
    const updated = fleet.map((item, idx) => {
      const itemNum = Number(item.bus_number || item.busNumber || idx + 1);
      if (itemNum === Number(targetBusNumber)) {
        return { ...item, ...changes };
      }
      return item;
    });
    saveFleetEverywhere(updated);
    if (editingBus && Number(editingBus.bus_number) === Number(targetBusNumber)) {
      setEditingBus({ ...editingBus, ...changes });
    }
    await persistBusTelemetry(targetBusNumber, changes);
  };

  // Reset live telemetry while preserving the assigned event roster.
  const handleResetBusICData = async () => {
    if (window.confirm(`Reset all ${fleet.length} Bus IC journey checkpoints, timestamps, and live headcounts?`)) {
      const resetChanges = {
        onboard_boys: 0,
        onboard_girls: 0,
        onboard_children: 0,
        onboard_ngo_volunteers: 0,
        onboard_ril_volunteers: 0,
        onboard_other_staff: 0,
        return_boys: 0,
        return_girls: 0,
        return_children: 0,
        return_ngo_volunteers: 0,
        return_ril_volunteers: 0,
        return_other_staff: 0,
        stage1_reported: false,
        stage1_time: '',
        food_loaded: false,
        sticker_pasted: false,
        first_aid_loaded: false,
        supplies_issue_reason: '',
        stage3_departed: false,
        stage3_time: '',
        stage4_reached_pickup: false,
        stage4_time: '',
        stage5_time: '',
        stage5_boarded: false,
        stage6_reached_nmacc: false,
        stage6_time: '',
        stage7_seated: false,
        stage7_time: '',
        return_departed: false,
        return_departed_time: '',
        return_headcount_verified: false,
        return_headcount_time: '',
        return_reached_drop: false,
        return_drop_time: '',
        ngo_undertaking_signed: false,
        ngo_feedback_note: '',
        ngo_poc_signature: '',
        ngo_undertaking_time: ''
      };
      const resetFleet = fleet.map((b, idx) => {
        const bNum = Number(b.bus_number || b.bus_no || idx + 1);
        return {
          ...b,
          bus_number: bNum,
          busNumber: bNum,
          id: `Bus #${bNum}`,
          ...resetChanges
        };
      });
      saveFleetEverywhere(resetFleet);
      try {
        await resetAllBusTelemetry(busSyncToken);
        setBusSyncError('');
        setSyncMessage(`All ${fleet.length} Bus IC records reset and synced to Supabase!`);
        setTimeout(() => setSyncMessage(''), 3000);
      } catch (error) {
        console.error('Unable to reset all bus telemetry:', error);
        setSyncMessage('');
        setBusSyncError(`Live data was reset on this device, but cloud reset failed: ${error.message}`);
      }
    }
  };

  const exportMasterCSV = () => {
    const headers = "Bus,Site,NGO,Pickup,BusIC,Phone,ReportedOrigin,DepartedDepot,ReachedPickup,OnwardBoys,OnwardGirls,OnwardTotal,ReachedJWC,SeatedTheater,ReturnDepartedJWC,ReturnBoys,ReturnGirls,ReturnTotal,ReachedDropPoint,UndertakingSigned\n";
    const rows = fleet.map((b, idx) => {
      const bNum = b.bus_number || b.bus_no || idx + 1;
      const boys = Number(b.onboard_boys || 0);
      const girls = Number(b.onboard_girls || 0);
      const returnBoys = Number(b.return_boys || 0);
      const returnGirls = Number(b.return_girls || 0);
      return `"Bus #${bNum}","${b.site || b.depot}","${b.ngo_name}","${b.pickup_point || ''}","${b.bus_ic_name}","${b.bus_ic_phone}","${b.stage1_time || 'No'}","${b.stage3_time || 'No'}","${b.stage4_time || 'No'}",${boys},${girls},${boys + girls},"${b.stage6_time || 'No'}","${b.stage7_time || 'No'}","${b.return_departed_time || 'No'}",${returnBoys},${returnGirls},${returnBoys + returnGirls},"${b.return_drop_time || 'No'}","${b.ngo_undertaking_signed ? 'Yes' : 'No'}"`;
    }).join("\n");
    const link = document.createElement("a");
    link.setAttribute("href", "data:text/csv;charset=utf-8," + encodeURIComponent(headers + rows));
    link.setAttribute("download", "Jio_Wonderland_2026_Master_Control_Room_Report.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // =========================================================================
  // 1. ONWARD TRIP DYNAMIC SUMMARY CALCULATIONS
  // =========================================================================
  const totalBuses = fleet.length;
  const reportedOriginCount = fleet.filter(b => b.stage1_reported).length;
  const suppliesLoadedCount = fleet.filter(b => b.food_loaded && b.sticker_pasted && b.first_aid_loaded).length;
  const startedFromDepot = fleet.filter(b => b.stage3_departed).length;
  const reachedPickupPoint = fleet.filter(b => b.stage4_reached_pickup).length;

  const totalBoys = fleet.reduce((sum, b) => sum + Number(b.onboard_boys || 0), 0);
  const totalGirls = fleet.reduce((sum, b) => sum + Number(b.onboard_girls || 0), 0);
  const totalChildren = totalBoys + totalGirls;

  const reachedJwcNmacc = fleet.filter(b => b.stage6_reached_nmacc).length;
  const seatedTheaterCount = fleet.filter(b => b.stage7_seated).length;

  // =========================================================================
  // 2. RETURN TRIP DYNAMIC SUMMARY CALCULATIONS
  // =========================================================================
  const startedFromJwc = fleet.filter(b => b.return_departed).length;
  const reachedDropPoint = fleet.filter(b => b.return_reached_drop).length;
  const undertakingTaken = fleet.filter(b => b.ngo_undertaking_signed).length;
  const returnBoys = fleet.reduce((sum, b) => sum + Number(b.return_boys || 0), 0);
  const returnGirls = fleet.reduce((sum, b) => sum + Number(b.return_girls || 0), 0);
  const returnHeadcount = returnBoys + returnGirls;

  // =========================================================================
  // 3. GYMNASTIC CHILDRENS TRACKING (14 BUSES) CALCULATIONS
  // =========================================================================
  const gymTotal = gymFleet.length;
  const gymStarted = gymFleet.filter(g => g.started).length;
  const gymNotStarted = gymTotal - gymStarted;
  const gymReachedJwc = gymFleet.filter(g => g.reachedJwc).length;
  const gymDepartedRespective = gymFleet.filter(g => g.departedRespective).length;
  const gymReachedRespective = gymFleet.filter(g => g.reachedRespective).length;

  const formatTwoDigits = (n) => String(n).padStart(2, '0');

  const handleGymTick = (busId, field, timeField) => {
    const updated = gymFleet.map(g => {
      if (g.id === busId) {
        const nextVal = !g[field];
        const nextTime = nextVal ? nowTime() : '';
        const extra = (field === 'reachedJwc' && nextVal && !g.started) ? { started: true, startedTime: g.startedTime || nowTime() } : {};
        return { ...g, [field]: nextVal, [timeField]: nextTime, ...extra };
      }
      return g;
    });
    saveGymEverywhere(updated);
  };

  const handleGymSpaSubmit = (e) => {
    e.preventDefault();
    const stamp = nowTime();
    const updated = gymFleet.map(g => {
      if (g.id === selectedGymBusId) {
        if (gymActionStage === 'started') return { ...g, started: true, startedTime: stamp };
        if (gymActionStage === 'reachedJwc') return { ...g, started: true, startedTime: g.startedTime || stamp, reachedJwc: true, reachedJwcTime: stamp };
        if (gymActionStage === 'departedRespective') return { ...g, departedRespective: true, departedRespectiveTime: stamp };
        if (gymActionStage === 'reachedRespective') return { ...g, reachedRespective: true, reachedRespectiveTime: stamp };
        if (gymActionStage === 'reset') return { ...g, started: false, startedTime: '', reachedJwc: false, reachedJwcTime: '', departedRespective: false, departedRespectiveTime: '', reachedRespective: false, reachedRespectiveTime: '' };
      }
      return g;
    });
    saveGymEverywhere(updated);
    setSyncMessage(`${selectedGymBusId} saved with time (${stamp})!`);
    setTimeout(() => setSyncMessage(''), 2500);
  };

  const purpleCardStyle = {
    backgroundColor: '#23074d',
    borderRadius: '18px',
    padding: '20px 18px',
    color: '#ffffff',
    minHeight: '128px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    boxShadow: '0 6px 16px rgba(35, 7, 77, 0.18)',
    border: '1px solid rgba(255, 255, 255, 0.08)'
  };

  const labelStyle = {
    fontSize: '0.76rem',
    letterSpacing: '0.06em',
    textTransform: 'uppercase',
    color: '#cbd5e1',
    fontWeight: 600,
    marginBottom: '6px'
  };

  const valueStyle = {
    fontSize: '2rem',
    fontWeight: 800,
    lineHeight: 1.1,
    color: '#ffffff'
  };

  const subValueStyle = {
    fontSize: '0.8rem',
    color: '#e2e8f0',
    marginTop: '6px',
    fontWeight: 500
  };

  return (
    <div className="container-fluid py-3 px-2 px-md-4" style={{ backgroundColor: '#f8f9fc', minHeight: '100vh' }}>
      {syncMessage && (
        <div className="alert alert-success d-flex align-items-center gap-2 py-2 mb-3 shadow-sm">
          <CheckCircle2 size={18} />
          <span className="fw-semibold small">{syncMessage}</span>
        </div>
      )}
      {profile?.bus_sync_warning && (
        <div className="alert alert-warning py-2 mb-3 shadow-sm">
          Signed in, but bus cloud sync is unavailable. Journey data will remain on this device until the Supabase Edge Function is deployed.
        </div>
      )}
      {busSyncError && <div className="alert alert-danger py-2 mb-3 shadow-sm">{busSyncError}</div>}

      {/* =====================================================================
          DIVISION 1: ONWARD TRIP SUMMARY
         ===================================================================== */}
      <div className="mb-4">
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
          <span
            className="badge rounded-pill px-3 py-2 fw-bold text-white shadow-sm"
            style={{ backgroundColor: '#23074d', fontSize: '0.84rem', letterSpacing: '0.04em' }}
          >
            1. ONWARD TRIP SUMMARY (DEPOT ➔ PICKUP POINT ➔ JWC / NMACC)
          </span>

          <div className="d-flex flex-wrap align-items-center gap-2">
            <button
              onClick={exportMasterCSV}
              className="btn btn-success btn-sm fw-bold px-3 py-1 d-inline-flex align-items-center gap-1 shadow-sm"
            >
              <Download size={14} />
              <span>Export CSV</span>
            </button>
            <button
              onClick={handleResetBusICData}
              className="btn btn-danger btn-sm fw-bold px-3 py-1 d-inline-flex align-items-center gap-1 shadow-sm"
            >
              <Trash2 size={14} />
              <span>Reset All Data</span>
            </button>
            <button
              onClick={handleManualSync}
              className="btn btn-outline-dark btn-sm fw-bold px-3 py-1 d-inline-flex align-items-center gap-1 bg-white shadow-sm"
            >
              <RefreshCw size={14} />
              <span>Sync</span>
            </button>
          </div>
        </div>

        <div className="row g-3">
          <div className="col-6 col-md-4 col-lg">
            <div style={purpleCardStyle}>
              <div style={labelStyle}>TOTAL BUSES</div>
              <div style={valueStyle}>{totalBuses}</div>
              <div style={subValueStyle}>Jio Wonderland / RF ESA Day Fleet</div>
            </div>
          </div>

          <div className="col-6 col-md-4 col-lg">
            <div style={purpleCardStyle}>
              <div style={labelStyle}>STARTED FROM DEPOT</div>
              <div style={valueStyle}>{startedFromDepot} / {totalBuses}</div>
              <div style={subValueStyle}>Departed from Depots</div>
            </div>
          </div>

          <div className="col-6 col-md-4 col-lg">
            <div style={purpleCardStyle}>
              <div style={labelStyle}>REACHED PICKUP POINT</div>
              <div style={valueStyle}>{reachedPickupPoint} / {totalBuses}</div>
              <div style={subValueStyle}>Reported at Pickup Points</div>
            </div>
          </div>

          <div className="col-12 col-md-6 col-lg">
            <div style={purpleCardStyle}>
              <div style={labelStyle}>LIVE CHILD HEADCOUNT</div>
              <div style={valueStyle}>{totalChildren}</div>
              <div style={subValueStyle}>
                Planned: <strong>{EVENT_TOTALS.childCount}</strong> | Boys: <strong>{totalBoys}</strong> | Girls: <strong>{totalGirls}</strong>
              </div>
            </div>
          </div>

          {/* <div className="col-6 col-md-4 col-lg">
            <div style={purpleCardStyle}>
              <div style={labelStyle}>PLANNED TOTAL PERSONS</div>
              <div style={valueStyle}>{EVENT_TOTALS.personCount}</div>
              <div style={subValueStyle}>Children, NGO volunteers, RIL volunteers & staff</div>
            </div>
          </div> */}

          <div className="col-12 col-md-6 col-lg">
            <div style={purpleCardStyle}>
              <div style={labelStyle}>REACHED AT JWC / NMACC</div>
              <div style={valueStyle}>{reachedJwcNmacc} / {totalBuses}</div>
              <div style={subValueStyle}>Arrived at JWC / NMACC</div>
            </div>
          </div>
        </div>
      </div>

      {/* =====================================================================
          DIVISION 2: RETURN TRIP SUMMARY
         ===================================================================== */}
      <div className="mb-4">
        <div className="d-flex align-items-center gap-2 mb-3">
          <span
            className="badge rounded-pill px-3 py-2 fw-bold text-white shadow-sm"
            style={{ backgroundColor: '#23074d', fontSize: '0.84rem', letterSpacing: '0.04em' }}
          >
            2. RETURN TRIP SUMMARY (JWC / JIO WORLD GARDEN ➔ DROP POINT & UNDERTAKING)
          </span>
        </div>

        <div className="row g-3">
          <div className="col-12 col-md-3">
            <div style={purpleCardStyle}>
              <div style={labelStyle}>BUSES STARTED FROM JWC</div>
              <div style={valueStyle}>{startedFromJwc} / {totalBuses}</div>
              <div style={subValueStyle}>Departed JWC for Return</div>
            </div>
          </div>

          <div className="col-12 col-md-3">
            <div style={purpleCardStyle}>
              <div style={labelStyle}>BUSES REACHED AT DROP POINT</div>
              <div style={valueStyle}>{reachedDropPoint} / {totalBuses}</div>
              <div style={subValueStyle}>Reached Respective Drop Point</div>
            </div>
          </div>

          <div className="col-12 col-md-3">
            <div style={purpleCardStyle}>
              <div style={labelStyle}>FEEDBACK & UNDERTAKING TAKEN</div>
              <div style={valueStyle}>{undertakingTaken} / {totalBuses}</div>
              <div style={subValueStyle}>Feedback & Undertaking Collected</div>
            </div>
          </div>
          <div className="col-12 col-md-3">
            <div style={purpleCardStyle}>
              <div style={labelStyle}>RETURN HEADCOUNT</div>
              <div style={valueStyle}>{returnHeadcount}</div>
              <div style={subValueStyle}>Boys: {returnBoys} | Girls: {returnGirls}</div>
            </div>
          </div>
        </div>
      </div>

      {/* =====================================================================
          SECTION 3: ONWARD JOURNEY LIVE TRACKING TABLE (STAGES 1 TO 7)
         ===================================================================== */}
      <div id="onward-tracking-section" className="card border-0 shadow-sm rounded-3 mb-4 overflow-hidden">
        <div className="card-header bg-primary text-white py-3 d-flex flex-wrap justify-content-between align-items-center gap-2">
          <h6 className="fw-bold mb-0">
            ✈️ ONWARD JOURNEY LIVE TRACKING (Stages 1 to 7 — Origin / Kurla Depot ➔ Pickup ➔ JWC / NMACC)
          </h6>
          <div className="d-flex align-items-center gap-2">
            <button
              onClick={handleResetBusICData}
              className="btn btn-danger btn-sm fw-bold px-3 py-1 d-inline-flex align-items-center gap-1 shadow-sm"
            >
              <Trash2 size={14} />
              <span>Reset All Data</span>
            </button>
            <span className="badge bg-white text-primary fw-bold px-3 py-2">
              Click any single checkbox to toggle & auto-save
            </span>
          </div>
        </div>
        <div className="card-body p-0">
          <div className="table-responsive">
            <table className="table table-bordered table-hover align-middle mb-0 text-center">
              <thead className="table-light text-uppercase small fw-bold">
                <tr>
                  <th className="text-start ps-3 py-3">BUS & DEPOT</th>
                  <th className="text-start">NGO, PICKUP & BUS ALLOCATION</th>
                  <th className="text-start">BUS IC & NGO / RIL SPOC</th>
                  <th>1. REPORTED ORIGIN ({reportedOriginCount}/{totalBuses})</th>
                  <th>2. FOOD, STICKER, 1ST AID ({suppliesLoadedCount}/{totalBuses})</th>
                  <th>3. STARTED FROM DEPOT ({startedFromDepot}/{totalBuses})</th>
                  <th>4. REACHED PICKUP ({reachedPickupPoint}/{totalBuses})</th>
                  <th>5. HEADCOUNT (BOYS / GIRLS / TOTAL)</th>
                  <th>6. REACHED JWC / NMACC ({reachedJwcNmacc}/{totalBuses})</th>
                  <th>7. SEATED THEATER ({seatedTheaterCount}/{totalBuses})</th>
                  <th>EDIT</th>
                </tr>
              </thead>
              <tbody>
                {fleet.map((bus, index) => {
                  const bNum = Number(bus.bus_number || bus.busNumber || index + 1);
                  const boys = Number(bus.onboard_boys || 0);
                  const girls = Number(bus.onboard_girls || 0);
                  const rowTotal = boys + girls;
                  const allSup = bus.food_loaded && bus.sticker_pasted && bus.first_aid_loaded;

                  return (
                    <tr key={`onward-bus-${bNum}`}>
                      <td className="text-start ps-3">
                        <div className="fw-bold text-primary">Bus #{bNum}</div>
                        <span className="badge bg-secondary bg-opacity-10 text-dark border small">
                          {bus.site || bus.depot}
                        </span>
                        {bus.batch && <span className="badge bg-light text-dark border ms-1 small">{bus.batch}</span>}
                      </td>
                      <td className="text-start">
                        <div className="fw-bold text-dark">{bus.ngo_name || bus.ngo}</div>
                        <div className="small text-muted">📍 {bus.pickup_point}</div>
                        <div className="small text-muted">
                          Children {bus.planned_children} · NGO Vol {bus.planned_ngo_volunteers} · RIL Vol {bus.planned_ril_volunteers} · Total {bus.planned_total}
                          {bus.planned_capacity != null ? ` · Cap ${bus.planned_capacity}` : ''}
                          {bus.planned_food_count != null ? ` · Food ${bus.planned_food_count}` : ''}
                        </div>
                      </td>
                      <td className="text-start">
                        <div className="fw-bold text-dark">{bus.bus_ic_name || bus.icName}</div>
                        <div className="small text-success fw-semibold">📞 {bus.bus_ic_phone || bus.icPhone}</div>
                        {bus.ngo_spoc_name && <div className="small text-muted">NGO SPOC: {bus.ngo_spoc_name} ({bus.ngo_spoc_phone})</div>}
                        {bus.ril_spoc_name && <div className="small text-muted">RIL SPOC: {bus.ril_spoc_name} ({bus.ril_spoc_phone})</div>}
                        {bus.ngo_poc && <div className="small text-muted">POC: {bus.ngo_poc}</div>}
                      </td>
                      <td>
                        <input
                          type="checkbox"
                          className="form-check-input"
                          style={{ width: '18px', height: '18px', cursor: 'pointer' }}
                          checked={Boolean(bus.stage1_reported)}
                          onChange={() => handleToggleBusStage(bNum, 'stage1_reported', 'stage1_time')}
                        />
                        <div className="small text-muted font-monospace mt-1">{bus.stage1_time || '--:--'}</div>
                      </td>
                      <td>
                        <button
                          type="button"
                          onClick={() => handleToggleSupplies(bNum)}
                          className={`btn btn-sm py-0 px-2 fw-bold ${allSup ? 'btn-success' : 'btn-warning text-dark'}`}
                        >
                          {allSup ? 'Loaded ✓' : 'Pending'}
                        </button>
                        <div className="small text-muted mt-1" style={{ fontSize: '0.72rem' }}>
                          F:{bus.food_loaded ? '✓' : '✗'} S:{bus.sticker_pasted ? '✓' : '✗'} M:{bus.first_aid_loaded ? '✓' : '✗'}
                        </div>
                      </td>
                      <td>
                        <input
                          type="checkbox"
                          className="form-check-input"
                          style={{ width: '18px', height: '18px', cursor: 'pointer' }}
                          checked={Boolean(bus.stage3_departed)}
                          onChange={() => handleToggleBusStage(bNum, 'stage3_departed', 'stage3_time')}
                        />
                        <div className="small text-muted font-monospace mt-1">{bus.stage3_time || '--:--'}</div>
                      </td>
                      <td>
                        <input
                          type="checkbox"
                          className="form-check-input"
                          style={{ width: '18px', height: '18px', cursor: 'pointer' }}
                          checked={Boolean(bus.stage4_reached_pickup)}
                          onChange={() => handleToggleBusStage(bNum, 'stage4_reached_pickup', 'stage4_time')}
                        />
                        <div className="small text-muted font-monospace mt-1">{bus.stage4_time || '--:--'}</div>
                      </td>
                      <td>
                        <div className="fw-bold text-dark small">
                          Boys: {formatTwoDigits(boys)} | Girls: {formatTwoDigits(girls)}
                        </div>
                        <span className="badge bg-light text-dark border mt-1">
                          Total: {formatTwoDigits(rowTotal)}
                        </span>
                        <div className="small text-muted font-monospace mt-1">{bus.stage5_time || '--:--'}</div>
                      </td>
                      <td>
                        <input
                          type="checkbox"
                          className="form-check-input"
                          style={{ width: '18px', height: '18px', cursor: 'pointer' }}
                          checked={Boolean(bus.stage6_reached_nmacc)}
                          onChange={() => handleToggleBusStage(bNum, 'stage6_reached_nmacc', 'stage6_time')}
                        />
                        <div className="small text-muted font-monospace mt-1">{bus.stage6_time || '--:--'}</div>
                      </td>
                      <td>
                        <input
                          type="checkbox"
                          className="form-check-input"
                          style={{ width: '18px', height: '18px', cursor: 'pointer' }}
                          checked={Boolean(bus.stage7_seated)}
                          onChange={() => handleToggleBusStage(bNum, 'stage7_seated', 'stage7_time')}
                        />
                        <div className="small text-muted font-monospace mt-1">{bus.stage7_time || '--:--'}</div>
                      </td>
                      <td>
                        <button
                          type="button"
                          onClick={() => setEditingBus({ ...bus, bus_number: bNum })}
                          className="btn btn-outline-primary btn-sm p-1 px-2"
                          title="Edit Counts"
                        >
                          <Edit3 size={15} />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* =====================================================================
          SECTION 4: RETURN JOURNEY LIVE TRACKING TABLE (JWC ➔ DROP & UNDERTAKING)
         ===================================================================== */}
      <div className="card border-0 shadow-sm rounded-3 mb-5 overflow-hidden">
        <div className="card-header bg-success text-white py-3 d-flex flex-wrap justify-content-between align-items-center gap-2">
          <h6 className="fw-bold mb-0">
            🔄 RETURN JOURNEY LIVE TRACKING (JWC / Jio World Garden ➔ NGO Drop Point & Feedback / Undertaking)
          </h6>
          <span className="badge bg-white text-success fw-bold px-3 py-1">
            Live Return Telemetry & Signed Undertaking Status
          </span>
        </div>
        <div className="card-body p-0">
          <div className="table-responsive">
            <table className="table table-bordered table-hover align-middle mb-0 text-center">
              <thead className="table-light text-uppercase small fw-bold">
                <tr>
                  <th className="text-start ps-3 py-3">BUS & NGO</th>
                  <th className="text-start">DROP LOCATION & BUS IC</th>
                  <th>PLANNED RETURN SCHEDULE</th>
                  <th>1. BUS STARTED FROM JWC / JIO WORLD GARDEN ({startedFromJwc}/{totalBuses})</th>
                  <th>2. RETURN HEADCOUNT (BOYS / GIRLS / TOTAL)</th>
                  <th>3. BUS REACHED AT DROP POINT ({reachedDropPoint}/{totalBuses})</th>
                  <th>4. FEEDBACK & UNDERTAKING TAKEN ({undertakingTaken}/{totalBuses})</th>
                </tr>
              </thead>
              <tbody>
                {fleet.map((bus, index) => {
                  const bNum = Number(bus.bus_number || bus.busNumber || index + 1);
                  const boys = Number(bus.return_boys || 0);
                  const girls = Number(bus.return_girls || 0);
                  const rowTotal = boys + girls;

                  return (
                    <tr key={`return-bus-${bNum}`}>
                      <td className="text-start ps-3">
                        <div className="fw-bold text-success">Bus #{bNum}</div>
                        <div className="small fw-semibold text-dark">{bus.ngo_name || bus.ngo}</div>
                        {bus.batch && <span className="badge bg-light text-dark border small">{bus.batch}</span>}
                      </td>
                      <td className="text-start">
                        <div className="small text-dark fw-semibold">📍 {bus.pickup_point}</div>
                        <div className="small text-muted">IC: {bus.bus_ic_name || bus.icName} ({bus.bus_ic_phone || bus.icPhone})</div>
                      </td>
                      <td className="small">
                        {bus.return_schedule ? (
                          <>
                            <div>DAIS depart: {bus.return_schedule.depot_departure}</div>
                            <div>JWG boarding: {bus.return_schedule.jwc_boarding}</div>
                            <div>JWG depart: {bus.return_schedule.jwc_departure}</div>
                            <div>Drop: {bus.return_schedule.drop_point}</div>
                          </>
                        ) : '—'}
                      </td>
                      <td>
                        <input
                          type="checkbox"
                          className="form-check-input"
                          style={{ width: '18px', height: '18px', cursor: 'pointer' }}
                          checked={Boolean(bus.return_departed)}
                          onChange={() => handleToggleBusStage(bNum, 'return_departed', 'return_departed_time')}
                        />
                        <div className="small text-muted font-monospace mt-1">{bus.return_departed_time || '--:--'}</div>
                      </td>
                      <td>
                        <div className="fw-bold text-dark small">
                          Boys: {formatTwoDigits(boys)} | Girls: {formatTwoDigits(girls)}
                        </div>
                        <span className="badge bg-success bg-opacity-10 text-success border mt-1">
                          Return Total: {formatTwoDigits(rowTotal)}
                        </span>
                        <div className="small text-muted font-monospace mt-1">
                          {bus.return_headcount_verified ? `Verified ${bus.return_headcount_time || ''}` : 'Not verified'}
                        </div>
                      </td>
                      <td>
                        <input
                          type="checkbox"
                          className="form-check-input"
                          style={{ width: '18px', height: '18px', cursor: 'pointer' }}
                          checked={Boolean(bus.return_reached_drop)}
                          onChange={() => handleToggleBusStage(bNum, 'return_reached_drop', 'return_drop_time')}
                        />
                        <div className="small text-muted font-monospace mt-1">{bus.return_drop_time || '--:--'}</div>
                      </td>
                      <td>
                        <input
                          type="checkbox"
                          className="form-check-input"
                          style={{ width: '18px', height: '18px', cursor: 'pointer' }}
                          checked={Boolean(bus.ngo_undertaking_signed)}
                          onChange={() => handleToggleBusStage(bNum, 'ngo_undertaking_signed', 'ngo_undertaking_time')}
                        />
                        <div className="small fw-bold mt-1">
                          {bus.ngo_undertaking_signed ? (
                            <span className="text-success">✓ Undertaking Taken</span>
                          ) : (
                            <span className="text-muted">Pending</span>
                          )}
                        </div>
                        <div className="small text-muted font-monospace">{bus.ngo_undertaking_time || '--:--'}</div>
                        {bus.ngo_feedback_note && (
                          <div className="small text-muted mt-1">{bus.ngo_feedback_note}</div>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* =====================================================================
          EDIT BUS MODAL (FOR STAGE 5 BOYS / GIRLS HEADCOUNT)
         ===================================================================== */}
      {editingBus && (
        <div className="modal d-block" style={{ backgroundColor: 'rgba(0,0,0,0.55)', zIndex: 1055 }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content border-0 rounded-4 shadow">
              <div className="modal-header text-white rounded-top-4" style={{ backgroundColor: '#23074d' }}>
                <h6 className="modal-title fw-bold">
                  Edit Bus Headcount — Bus #{editingBus.bus_number} ({editingBus.ngo_name})
                </h6>
                <button type="button" className="btn-close btn-close-white" onClick={() => setEditingBus(null)}></button>
              </div>
              <div className="modal-body p-4">
                <div className="row g-3">
                  <div className="col-6">
                    <label className="form-label small fw-bold">Boys (Ladke)</label>
                    <input
                      type="number"
                      min="0"
                      className="form-control fw-bold text-center fs-5"
                      value={editingBus.onboard_boys || 0}
                      onChange={(e) => handleUpdateBusCounts(editingBus.bus_number, 'onboard_boys', e.target.value)}
                    />
                  </div>
                  <div className="col-6">
                    <label className="form-label small fw-bold">Girls (Ladkiyan)</label>
                    <input
                      type="number"
                      min="0"
                      className="form-control fw-bold text-center fs-5"
                      value={editingBus.onboard_girls || 0}
                      onChange={(e) => handleUpdateBusCounts(editingBus.bus_number, 'onboard_girls', e.target.value)}
                    />
                  </div>
                </div>
                <div className="small text-muted fw-semibold mt-3">
                  Total children: {Number(editingBus.onboard_boys || 0) + Number(editingBus.onboard_girls || 0)}
                </div>
              </div>
              <div className="modal-footer">
                <button className="btn btn-primary fw-bold px-4" onClick={() => setEditingBus(null)}>
                  Save & Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          START OF OPTIONAL SECTION: 3. GYMNASTIC CHILDRENS TRACKING (14 BUSES)
          (You can delete or comment out from here down to END OF OPTIONAL SECTION)
         ===================================================================== */}
      
      {/* =====================================================================
          END OF OPTIONAL SECTION: 3. GYMNASTIC CHILDRENS TRACKING
         ===================================================================== */}

      {/* =====================================================================
          MASTER USER & ROLE MANAGEMENT
         ===================================================================== */}
      <div id="user-management-section" className="card border-0 shadow-sm rounded-3 mb-4">
        <div className="card-header bg-dark text-white py-3 d-flex justify-content-between align-items-center">
          <div>
            <h6 className="fw-bold mb-1">Jio Wonderland / RF ESA Day 2026 — Master User & Role Management ({users.length} Registered Staff)</h6>
            <p className="text-white-50 small mb-0">All staff sign in with their registered mobile number and event PIN.</p>
          </div>
        </div>
        <div className="card-body p-0">
          <div className="table-responsive">
            <table className="table table-bordered table-hover align-middle mb-0">
              <thead className="table-light text-uppercase small fw-bold">
                <tr>
                  <th className="py-3 ps-3">Full Name</th>
                  <th>Mobile (Login ID)</th>
                  <th>Role</th>
                  <th>Site / Depot</th>
                  <th>Assigned NGO(s)</th>
                  <th>Assignment</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u, idx) => (
                  <tr key={idx}>
                    <td className="ps-3 fw-bold text-dark">{u.full_name}</td>
                    <td>
                      <span className="font-monospace text-primary fw-semibold">
                        <Phone size={14} className="me-1" />
                        {u.phone}
                      </span>
                    </td>
                    <td>
                      <span className="badge bg-primary bg-opacity-10 text-primary border px-2 py-1">
                        {u.role_label || u.role}
                      </span>
                    </td>
                    <td>
                      <span className="badge bg-dark text-white px-2 py-1">
                        {u.site || u.depot || '—'}
                      </span>
                    </td>
                    <td className="small">{u.ngo_name || '—'}</td>
                    <td className="small text-muted">{u.assigned_location || u.pickup_point || '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
