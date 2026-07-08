insert into public.materials (code, name, category, unit, points_per_unit, agent_commission_per_unit, sort_order)
values
  ('PET', 'Plástico PET', 'plastic', 'kg', 120, 0.18, 10),
  ('HDPE', 'Plástico HDPE', 'plastic', 'kg', 110, 0.16, 20),
  ('GLASS', 'Vidro', 'glass', 'kg', 60, 0.08, 30),
  ('PAPER', 'Papel e Cartão', 'paper', 'kg', 75, 0.10, 40),
  ('ALU', 'Alumínio', 'metal', 'kg', 180, 0.25, 50),
  ('STEEL', 'Metal Ferroso', 'metal', 'kg', 90, 0.12, 60),
  ('EWASTE', 'Resíduos Eletrónicos', 'ewaste', 'kg', 220, 0.30, 70)
on conflict (code) do update
set
  name = excluded.name,
  category = excluded.category,
  unit = excluded.unit,
  points_per_unit = excluded.points_per_unit,
  agent_commission_per_unit = excluded.agent_commission_per_unit,
  sort_order = excluded.sort_order;

insert into public.reward_catalog (code, title, description, reward_type, points_cost, cash_value, active, metadata)
values
  ('WALLET_5', 'Saldo Eco Beta €5', 'Conversão de pontos em saldo interno.', 'cash', 5000, 5.00, true, '{"delivery":"wallet"}'),
  ('VOUCHER_10', 'Voucher Parceiro €10', 'Voucher para parceiros aderentes.', 'voucher', 9500, 10.00, true, '{"delivery":"code"}'),
  ('DONATION_TREE', 'Doação para plantação de árvores', 'Doação ecológica financiada por pontos.', 'donation', 3000, null, true, '{"impact":"tree"}')
on conflict (code) do update
set
  title = excluded.title,
  description = excluded.description,
  reward_type = excluded.reward_type,
  points_cost = excluded.points_cost,
  cash_value = excluded.cash_value,
  active = excluded.active,
  metadata = excluded.metadata;

insert into public.badges (code, name, description, icon_name, active)
values
  ('FIRST_DROP', 'Primeira Entrega', 'Concedido ao utilizador após a primeira entrega validada.', 'award', true),
  ('GREEN_AGENT', 'Agente Verde', 'Concedido a agentes com atividade recorrente.', 'star', true),
  ('ECO_COMPANY', 'Empresa Eco', 'Concedido a empresas com programa ativo e certificação.', 'building-2', true)
on conflict (code) do update
set
  name = excluded.name,
  description = excluded.description,
  icon_name = excluded.icon_name,
  active = excluded.active;
