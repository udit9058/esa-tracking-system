alter table public.bus_sync_users
  drop constraint if exists bus_sync_users_assignment_check;

alter table public.bus_sync_users
  add constraint bus_sync_users_assignment_check
    check (
      (role = 'bus_ic' and bus_number in (
        1, 2, 3, 4, 11, 12, 13, 14, 15, 16, 17, 18,
        21, 22, 23, 24, 25, 26, 31, 32, 33, 34, 35, 36, 37, 41, 42
      ))
      or (role = 'control_room_ic' and bus_number is null)
    );

alter table public.jio_wonderland_2026_bus_telemetry
  drop constraint if exists jio_wonderland_2026_bus_telemetry_bus_number_check,
  add constraint jio_wonderland_2026_bus_telemetry_bus_number_check
    check (bus_number in (
      1, 2, 3, 4, 11, 12, 13, 14, 15, 16, 17, 18,
      21, 22, 23, 24, 25, 26, 31, 32, 33, 34, 35, 36, 37, 41, 42
    ));

insert into public.bus_sync_users (phone, role, bus_number, active)
values ('8289903392', 'bus_ic', 42, true)
on conflict (phone) do update
set role = excluded.role,
    bus_number = excluded.bus_number,
    active = excluded.active;

notify pgrst, 'reload schema';
