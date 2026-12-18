alter table public.bus_sync_users
  drop constraint if exists bus_sync_users_role_check,
  drop constraint if exists bus_sync_users_assignment_check,
  drop constraint if exists bus_sync_users_bus_number_check;

update public.bus_sync_users
set active = false,
    role = 'control_room_ic',
    bus_number = null;

alter table public.bus_sync_users
  add constraint bus_sync_users_role_check
    check (role in ('bus_ic', 'control_room_ic')),
  add constraint bus_sync_users_assignment_check
    check (
      (role = 'bus_ic' and bus_number in (
        1, 2, 3, 4, 11, 12, 13, 14, 15, 16, 17, 18,
        21, 22, 23, 24, 25, 26, 31, 32, 33, 34, 35, 36, 37, 41
      ))
      or (role = 'control_room_ic' and bus_number is null)
    );

create table if not exists public.jio_wonderland_2026_bus_telemetry (
  bus_number integer primary key check (bus_number in (
    1, 2, 3, 4, 11, 12, 13, 14, 15, 16, 17, 18,
    21, 22, 23, 24, 25, 26, 31, 32, 33, 34, 35, 36, 37, 41
  )),
  stage1_reported boolean not null default false,
  stage1_time text,
  food_loaded boolean not null default false,
  sticker_pasted boolean not null default false,
  first_aid_loaded boolean not null default false,
  supplies_issue_reason text,
  stage3_departed boolean not null default false,
  stage3_time text,
  stage4_reached_pickup boolean not null default false,
  stage4_time text,
  onboard_children integer not null default 0 check (onboard_children >= 0),
  onboard_ngo_volunteers integer not null default 0 check (onboard_ngo_volunteers >= 0),
  onboard_ril_volunteers integer not null default 0 check (onboard_ril_volunteers >= 0),
  onboard_other_staff integer not null default 0 check (onboard_other_staff >= 0),
  stage5_time text,
  stage5_boarded boolean not null default false,
  stage6_reached_nmacc boolean not null default false,
  stage6_time text,
  stage7_seated boolean not null default false,
  stage7_time text,
  return_departed boolean not null default false,
  return_departed_time text,
  return_children integer not null default 0 check (return_children >= 0),
  return_ngo_volunteers integer not null default 0 check (return_ngo_volunteers >= 0),
  return_ril_volunteers integer not null default 0 check (return_ril_volunteers >= 0),
  return_other_staff integer not null default 0 check (return_other_staff >= 0),
  return_headcount_verified boolean not null default false,
  return_headcount_time text,
  return_reached_drop boolean not null default false,
  return_drop_time text,
  ngo_undertaking_signed boolean not null default false,
  ngo_feedback_note text,
  ngo_poc_signature text,
  ngo_undertaking_time text,
  updated_at timestamptz not null default now()
);

alter table public.jio_wonderland_2026_bus_telemetry enable row level security;
revoke all privileges on table public.jio_wonderland_2026_bus_telemetry from public, anon, authenticated;
grant select, insert, update, delete on table public.jio_wonderland_2026_bus_telemetry to service_role;

insert into public.bus_sync_users (phone, role, bus_number, active) values
  ('9029080111', 'control_room_ic', null, true),
  ('7021797186', 'control_room_ic', null, true),
  ('9773145313', 'control_room_ic', null, true),
  ('8657392736', 'control_room_ic', null, true),
  ('9213004210', 'control_room_ic', null, true),
  ('8780675140', 'control_room_ic', null, true),
  ('8755992889', 'control_room_ic', null, true),
  ('8612805926', 'bus_ic', 1, true),
  ('8544978581', 'bus_ic', 2, true),
  ('7384551576', 'bus_ic', 3, true),
  ('9351578319', 'bus_ic', 4, true),
  ('9402584560', 'bus_ic', 11, true),
  ('9714826820', 'bus_ic', 12, true),
  ('8692907310', 'bus_ic', 13, true),
  ('9103403942', 'bus_ic', 14, true),
  ('9921460374', 'bus_ic', 15, true),
  ('9157250980', 'bus_ic', 16, true),
  ('7388382236', 'bus_ic', 17, true),
  ('7889623705', 'bus_ic', 18, true),
  ('9343314392', 'bus_ic', 21, true),
  ('9103294471', 'bus_ic', 22, true),
  ('7051038283', 'bus_ic', 23, true),
  ('8491021964', 'bus_ic', 24, true),
  ('7054201624', 'bus_ic', 25, true),
  ('7006485628', 'bus_ic', 26, true),
  ('9779063912', 'bus_ic', 31, true),
  ('9301269467', 'bus_ic', 32, true),
  ('7002199378', 'bus_ic', 33, true),
  ('8696107569', 'bus_ic', 34, true),
  ('7478483657', 'bus_ic', 35, true),
  ('9682510884', 'bus_ic', 36, true),
  ('9082649598', 'bus_ic', 37, true),
  ('8446309408', 'bus_ic', 41, true)
on conflict (phone) do update
set role = excluded.role,
    bus_number = excluded.bus_number,
    active = excluded.active;

notify pgrst, 'reload schema';
