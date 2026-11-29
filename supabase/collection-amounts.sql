-- Habilita S/ 2, 3, 4 y 5 sin invalidar los registros anteriores.
alter table public.collected_amounts
  drop constraint if exists collected_amounts_amount_check;
alter table public.collected_amounts
  add constraint collected_amounts_amount_check
  check (amount in (0.10, 0.20, 0.30, 0.40, 0.50, 0.60, 0.70, 0.80, 0.90, 1.00, 2.00, 3.00, 4.00, 5.00));
