update public.bus_sync_users
set active = false
where phone = '8612805926'
  and role = 'bus_ic'
  and bus_number = 1;

insert into public.bus_sync_users (phone, role, bus_number, active)
values ('8617805926', 'bus_ic', 1, true)
on conflict (phone) do update
set role = excluded.role,
    bus_number = excluded.bus_number,
    active = excluded.active;
