export const BATCH_ONE_BUS_NUMBERS = [1, 3, 11, 12, 31, 32, 21, 22, 41, 42];
const batchOneBusNumbers = new Set(BATCH_ONE_BUS_NUMBERS);

export const BUS_ASSIGNMENTS = [
  { bus_no: 1, ngo_name: 'Pratham Organization', pickup_point: 'Kurla East / Thakkarbapa', bus_ic_name: 'ESM LA Ishwar Adhikari', bus_ic_phone: '8617805926', site: 'NMD', children: 36, ngo_volunteers: 2, ril_volunteers: 1, total: 42 },
  { bus_no: 2, ngo_name: 'Pratham Organization', pickup_point: 'Thakkarbapa', bus_ic_name: 'ESM LA Manohar Lal', bus_ic_phone: '8544978581', site: 'NMD', children: 24, ngo_volunteers: 2, ril_volunteers: 1, total: 30 },
  { bus_no: 3, ngo_name: 'Pratham Organization', pickup_point: 'Mankhurd / Govandi', bus_ic_name: 'ESM LA Ved Pal', bus_ic_phone: '7384551576', site: 'NMD', children: 36, ngo_volunteers: 2, ril_volunteers: 1, total: 42 },
  { bus_no: 4, ngo_name: 'Pratham Organization', pickup_point: 'Govandi', bus_ic_name: 'CSA LA Yashwant', bus_ic_phone: '9351578319', site: 'NMD', children: 24, ngo_volunteers: 2, ril_volunteers: 1, total: 30 },
  { bus_no: 11, ngo_name: 'Dnyanprasarak Shiksha Sanstha', pickup_point: 'Airoli', bus_ic_name: 'TREE BIKRAM LIMBU', bus_ic_phone: '9402584560', site: 'RCP', children: 44, ngo_volunteers: 3, ril_volunteers: 1, total: 51 },
  { bus_no: 12, ngo_name: 'Dnyanprasarak Shiksha Sanstha', pickup_point: 'Airoli', bus_ic_name: 'UDAY PATIL', bus_ic_phone: '9714826820', site: 'RCP', children: 44, ngo_volunteers: 3, ril_volunteers: 1, total: 51 },
  { bus_no: 13, ngo_name: 'Dnyanprasarak Shiksha Sanstha', pickup_point: 'Airoli', bus_ic_name: 'H B SUNWAR', bus_ic_phone: '8692907310', site: 'RCP', children: 44, ngo_volunteers: 3, ril_volunteers: 1, total: 51 },
  { bus_no: 14, ngo_name: 'Dnyanprasarak Shiksha Sanstha', pickup_point: 'Airoli', bus_ic_name: 'MOHINDER PAUL', bus_ic_phone: '9103403942', site: 'RCP', children: 25, ngo_volunteers: 2, ril_volunteers: 1, total: 31 },
  { bus_no: 15, ngo_name: 'Dnyanprasarak Shiksha Sanstha', pickup_point: 'Airoli', bus_ic_name: 'B T PATIL', bus_ic_phone: '9921460374', site: 'RCP', children: 25, ngo_volunteers: 2, ril_volunteers: 1, total: 31 },
  { bus_no: 16, ngo_name: 'Dnyanprasarak Shiksha Sanstha', pickup_point: 'Airoli', bus_ic_name: 'BHIM BDR CHAND', bus_ic_phone: '9157250980', site: 'RCP', children: 25, ngo_volunteers: 2, ril_volunteers: 1, total: 31 },
  { bus_no: 17, ngo_name: 'Dnyanprasarak Shiksha Sanstha', pickup_point: 'Airoli', bus_ic_name: 'DEV KR SHRESTHA', bus_ic_phone: '7388382236', site: 'RCP', children: 25, ngo_volunteers: 2, ril_volunteers: 1, total: 31 },
  { bus_no: 18, ngo_name: 'Dnyanprasarak Shiksha Sanstha', pickup_point: 'Airoli', bus_ic_name: 'BALVINDER KUMAR', bus_ic_phone: '7889623705', site: 'RCP', children: 11, ngo_volunteers: 1, ril_volunteers: 1, total: 16 },
  { bus_no: 21, ngo_name: 'Oscar Foundation', pickup_point: 'Govandi / Mankhurd', bus_ic_name: 'CSA LA Jitendra Rathore', bus_ic_phone: '9343314392', site: 'NMD', children: 25, ngo_volunteers: 2, ril_volunteers: 1, total: 31 },
  { bus_no: 22, ngo_name: 'Oscar Foundation', pickup_point: 'Govandi / Mankhurd', bus_ic_name: 'SANGRAM SINGH', bus_ic_phone: '9103294471', site: 'PMD', children: 25, ngo_volunteers: 2, ril_volunteers: 1, total: 31 },
  { bus_no: 23, ngo_name: 'Oscar Foundation', pickup_point: 'Govandi / Mankhurd', bus_ic_name: 'SUCHAN DUTTA', bus_ic_phone: '7051038283', site: 'PMD', children: 25, ngo_volunteers: 2, ril_volunteers: 1, total: 31 },
  { bus_no: 24, ngo_name: 'Oscar Foundation', pickup_point: 'Govandi / Mankhurd', bus_ic_name: 'GARJEET SINGH', bus_ic_phone: '8491021964', site: 'PMD', children: 25, ngo_volunteers: 2, ril_volunteers: 1, total: 31 },
  { bus_no: 25, ngo_name: 'Oscar Foundation', pickup_point: 'Govandi / Mankhurd', bus_ic_name: 'PREM K SHRESTHA', bus_ic_phone: '7054201624', site: 'PMD', children: 25, ngo_volunteers: 2, ril_volunteers: 1, total: 31 },
  { bus_no: 26, ngo_name: 'Oscar Foundation', pickup_point: 'Govandi / Mankhurd', bus_ic_name: 'GANESH SINGH', bus_ic_phone: '7006485628', site: 'PMD', children: 25, ngo_volunteers: 2, ril_volunteers: 1, total: 31 },
  { bus_no: 31, ngo_name: 'Rayat Shikshan Sanstha', pickup_point: 'Kandivli', bus_ic_name: 'Satish Patil', bus_ic_phone: '9779063912', site: 'RIL', children: 14, ngo_volunteers: 1, ril_volunteers: 1, total: 19 },
  { bus_no: 32, ngo_name: 'Rayat Shikshan Sanstha', pickup_point: 'Kandivli', bus_ic_name: 'Min Bahadur Balal', bus_ic_phone: '9301269467', site: 'RIL', children: 14, ngo_volunteers: 1, ril_volunteers: 1, total: 19 },
  { bus_no: 33, ngo_name: 'Rayat Shikshan Sanstha', pickup_point: 'Kandivli', bus_ic_name: 'Sukhdeep Singh', bus_ic_phone: '7002199378', site: 'RIL', children: 14, ngo_volunteers: 1, ril_volunteers: 1, total: 19 },
  { bus_no: 34, ngo_name: 'Rayat Shikshan Sanstha', pickup_point: 'Kandivli', bus_ic_name: 'Vikas Rana', bus_ic_phone: '8696107569', site: 'RIL', children: 14, ngo_volunteers: 1, ril_volunteers: 1, total: 19 },
  { bus_no: 35, ngo_name: 'Rayat Shikshan Sanstha', pickup_point: 'Kandivli', bus_ic_name: 'Dipen Subba', bus_ic_phone: '7478483657', site: 'RLS', children: 13, ngo_volunteers: 1, ril_volunteers: 1, total: 18 },
  { bus_no: 36, ngo_name: 'Rayat Shikshan Sanstha', pickup_point: 'Kandivli', bus_ic_name: 'Jagnarayan', bus_ic_phone: '9682510884', site: 'RLS', children: 13, ngo_volunteers: 1, ril_volunteers: 1, total: 18 },
  { bus_no: 37, ngo_name: 'Rayat Shikshan Sanstha', pickup_point: 'Kandivli', bus_ic_name: 'Dilip Jadhav', bus_ic_phone: '9082649598', site: 'RLS', children: 13, ngo_volunteers: 1, ril_volunteers: 1, total: 18 },
  { bus_no: 41, ngo_name: 'Reliance Foundation - ECCE', pickup_point: 'Thane Rabodi', bus_ic_name: 'Pradeep Kumar Pandey', bus_ic_phone: '8446309408', site: 'RCP', children: 10, ngo_volunteers: 2, ril_volunteers: 1, total: 15, capacity: 16 },
  { bus_no: 42, ngo_name: 'Reliance Foundation - ECCE', pickup_point: 'Thane (Kopri)', bus_ic_name: 'SUNNETH KANNOTH', bus_ic_phone: '8289903392', site: 'RCP', children: 10, ngo_volunteers: 3, ril_volunteers: 1, total: 16, capacity: 16, food_count: 16, ngo_spoc_name: 'Lalita Sonavane', ngo_spoc_phone: '077159 91550', ril_spoc_name: 'Kartika Kachway', ril_spoc_phone: '098675 83712', return_schedule: { depot_departure: '13:30', jwc_boarding: '13:45', jwc_departure: '14:05', drop_point: 'Thane (Kopri)' } }
].map((assignment) => ({
  ...assignment,
  batch: batchOneBusNumbers.has(assignment.bus_no) ? 'Batch 1' : 'Batch 2'
}));

export const EVENT_TOTALS = {
  busCount: BUS_ASSIGNMENTS.length,
  childCount: BUS_ASSIGNMENTS.reduce((sum, bus) => sum + bus.children, 0),
  personCount: BUS_ASSIGNMENTS.reduce((sum, bus) => sum + bus.total, 0)
};

const createInitialBus = (assignment) => {
  const otherStaff = assignment.total - assignment.children - assignment.ngo_volunteers - assignment.ril_volunteers;
  return {
    ...assignment,
    bus_number: assignment.bus_no,
    bus_label: `Bus #${assignment.bus_no}`,
    depot: assignment.site,
    assigned_location: `${assignment.site} • ${assignment.pickup_point}`,
    planned_children: assignment.children,
    planned_ngo_volunteers: assignment.ngo_volunteers,
    planned_ril_volunteers: assignment.ril_volunteers,
    planned_other_staff: otherStaff,
    planned_total: assignment.total,
    planned_capacity: assignment.capacity ?? null,
    planned_food_count: assignment.food_count ?? null,
    onboard_boys: 0,
    onboard_girls: 0,
    onboard_children: assignment.children,
    onboard_ngo_volunteers: assignment.ngo_volunteers,
    onboard_ril_volunteers: assignment.ril_volunteers,
    onboard_other_staff: otherStaff,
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
    return_boys: 0,
    return_girls: 0,
    return_children: assignment.children,
    return_ngo_volunteers: assignment.ngo_volunteers,
    return_ril_volunteers: assignment.ril_volunteers,
    return_other_staff: otherStaff,
    return_headcount_verified: false,
    return_headcount_time: '',
    return_reached_drop: false,
    return_drop_time: '',
    ngo_undertaking_signed: false,
    ngo_feedback_note: '',
    ngo_poc_signature: '',
    ngo_undertaking_time: ''
  };
};

export const INITIAL_BUS_FLEET = BUS_ASSIGNMENTS.map(createInitialBus);

const commandRoster = [
  { full_name: 'Mr. Birendra Kalhan', phone: '9029080111', role_label: 'Over All Incharge', assigned_location: 'Overall Event Command', site: 'All Sites', ngo_name: 'All NGOs' },
  { full_name: 'Mr. Imran Sutar', phone: '7021797186', role_label: 'Zone IC-1', assigned_location: 'Pratham Organization, Dnyanprasarak Shiksha Sanstha, Oscar Foundation', site: 'Zone 1', ngo_name: 'Pratham Organization, Dnyanprasarak Shiksha Sanstha, Oscar Foundation' },
  { full_name: 'Mr. Jasmeet Banga', phone: '9773145313', role_label: 'Zone IC-2', assigned_location: 'Rayat Shikshan Sanstha, Reliance Foundation - ECCE', site: 'Zone 2', ngo_name: 'Rayat Shikshan Sanstha, Reliance Foundation - ECCE' },
  { full_name: 'Mr Adrin Fernando', phone: '8657392736', role_label: 'Depot IC', assigned_location: 'DAIS', site: 'DAIS', ngo_name: 'All NGOs' },
  { full_name: 'Mr. Saurabh Thakur', phone: '9213004210', role_label: 'Control Room Officer -1', assigned_location: 'Control Room', site: 'Control Room', ngo_name: 'All NGOs' },
  { full_name: 'Mr. Udit Sharma', phone: '8780675140', role_label: 'Control Room Officer -2', assigned_location: 'Control Room', site: 'Control Room', ngo_name: 'All NGOs' },
  { full_name: 'Mr. Yash Gusain', phone: '8755992889', role_label: 'Traffic', assigned_location: 'Traffic Control', site: 'Traffic', ngo_name: 'All NGOs' }
];

export const INITIAL_ROSTER_USERS = [
  ...commandRoster.map((staff, index) => ({
    user_id: `command-${index + 1}`,
    ...staff,
    role: 'control_room_ic',
    depot: staff.site,
    bus_no: null,
    status: 'ACTIVE'
  })),
  ...BUS_ASSIGNMENTS.map((bus) => ({
    user_id: `bus-${bus.bus_no}`,
    full_name: bus.bus_ic_name,
    phone: bus.bus_ic_phone,
    role: 'bus_ic',
    role_label: 'Bus Incharge (Bus IC)',
    bus_no: bus.bus_no,
    site: bus.site,
    depot: bus.site,
    ngo_name: bus.ngo_name,
    assigned_location: `${bus.batch} • Bus #${bus.bus_no} • ${bus.site} • ${bus.pickup_point}`,
    pickup_point: bus.pickup_point,
    children_count: bus.children,
    ngo_volunteers: bus.ngo_volunteers,
    ril_volunteers: bus.ril_volunteers,
    total_count: bus.total,
    batch: bus.batch,
    capacity: bus.capacity ?? null,
    food_count: bus.food_count ?? null,
    ngo_spoc_name: bus.ngo_spoc_name ?? null,
    ngo_spoc_phone: bus.ngo_spoc_phone ?? null,
    ril_spoc_name: bus.ril_spoc_name ?? null,
    ril_spoc_phone: bus.ril_spoc_phone ?? null,
    status: 'ACTIVE'
  }))
];

export const FLEET_STORAGE_KEY = 'jio_wonderland_2026_fleet_v1';
export const USERS_STORAGE_KEY = 'jio_wonderland_2026_users_v1';

const LIVE_TELEMETRY_FIELDS = [
  'onboard_boys', 'onboard_girls', 'onboard_children', 'onboard_ngo_volunteers',
  'onboard_ril_volunteers', 'onboard_other_staff', 'stage1_reported', 'stage1_time',
  'food_loaded', 'sticker_pasted', 'first_aid_loaded', 'supplies_issue_reason',
  'stage3_departed', 'stage3_time', 'stage4_reached_pickup', 'stage4_time',
  'stage5_time', 'stage5_boarded', 'stage6_reached_nmacc', 'stage6_time',
  'stage7_seated', 'stage7_time', 'return_departed', 'return_departed_time',
  'return_boys', 'return_girls', 'return_children', 'return_ngo_volunteers',
  'return_ril_volunteers', 'return_other_staff', 'return_headcount_verified',
  'return_headcount_time', 'return_reached_drop', 'return_drop_time',
  'ngo_undertaking_signed', 'ngo_feedback_note', 'ngo_poc_signature',
  'ngo_undertaking_time'
];

export function getLiveFleet() {
  try {
    const raw = localStorage.getItem(FLEET_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        const savedByBusNumber = new Map(parsed.map((bus) => [
          Number(bus.bus_number || bus.bus_no || bus.busNumber),
          bus
        ]));
        const fleet = INITIAL_BUS_FLEET.map((initialBus) => {
          const savedBus = savedByBusNumber.get(initialBus.bus_number);
          if (!savedBus) return initialBus;
          return LIVE_TELEMETRY_FIELDS.reduce((mergedBus, field) => ({
            ...mergedBus,
            [field]: savedBus[field] ?? initialBus[field]
          }), initialBus);
        });
        localStorage.setItem(FLEET_STORAGE_KEY, JSON.stringify(fleet));
        return fleet;
      }
    }
  } catch {
    // Continue with the event roster when cached data is invalid.
  }
  localStorage.setItem(FLEET_STORAGE_KEY, JSON.stringify(INITIAL_BUS_FLEET));
  return INITIAL_BUS_FLEET;
}

export function saveLiveFleet(updatedFleet) {
  localStorage.setItem(FLEET_STORAGE_KEY, JSON.stringify(updatedFleet));
  return updatedFleet;
}

export function getProvisionedUsers() {
  try {
    const raw = localStorage.getItem(USERS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        const savedByPhone = new Map(parsed.map((user) => [String(user.phone || '').replace(/\D/g, ''), user]));
        return INITIAL_ROSTER_USERS.map((user) => ({
          ...(savedByPhone.get(user.phone) || {}),
          ...user
        })).concat(parsed.filter((user) =>
          !['8612805926', '9527471253'].includes(String(user.phone || '').replace(/\D/g, ''))
          && !INITIAL_ROSTER_USERS.some((rosterUser) =>
            String(rosterUser.phone || '').replace(/\D/g, '') === String(user.phone || '').replace(/\D/g, '')
          )
        ));
      }
    }
  } catch {
    // Continue with the event roster when cached data is invalid.
  }
  localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(INITIAL_ROSTER_USERS));
  return INITIAL_ROSTER_USERS;
}

export function saveProvisionedUsers(updatedUsers) {
  localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(updatedUsers));
  return updatedUsers;
}
