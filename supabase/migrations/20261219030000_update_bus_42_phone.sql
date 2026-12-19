update public.bus_sync_users
set active = false
where phone = '9527471253'
  and role = 'bus_ic'
  and bus_number = 42;

insert into public.bus_sync_users (phone, role, bus_number, active)
values ('8289903392', 'bus_ic', 42, true)
on conflict (phone) do update
set role = excluded.role,
    bus_number = excluded.bus_number,
    active = excluded.active;
