alter table public.jio_wonderland_2026_bus_telemetry
  add column if not exists onboard_boys integer not null default 0 check (onboard_boys >= 0),
  add column if not exists onboard_girls integer not null default 0 check (onboard_girls >= 0),
  add column if not exists return_boys integer not null default 0 check (return_boys >= 0),
  add column if not exists return_girls integer not null default 0 check (return_girls >= 0);

notify pgrst, 'reload schema';
