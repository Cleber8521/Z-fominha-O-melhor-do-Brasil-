-- Zé Fominha - estrutura segura para Supabase
-- Execute no SQL Editor do projeto. Revise nomes e dados antes de publicar.

create extension if not exists pgcrypto;

create table if not exists public.products (
  id text primary key,
  name text not null,
  description text not null default '',
  price_cents integer not null check (price_cents >= 0),
  category text not null,
  icon text not null default 'lunch_dining',
  image_url text,
  available boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.addresses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  label text not null,
  name text not null,
  phone text not null,
  postal_code text not null,
  street text not null,
  number text not null,
  neighborhood text not null,
  city text not null,
  state text not null,
  complement text not null default '',
  reference text not null default '',
  is_default boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  public_code text not null unique,
  user_id uuid references auth.users(id) on delete set null,
  customer_name text not null,
  customer_phone text not null,
  address jsonb not null,
  payment_method text not null,
  cash_change_cents integer,
  subtotal_cents integer not null check (subtotal_cents >= 0),
  delivery_cents integer not null default 0 check (delivery_cents >= 0),
  delivery_fee_cents integer not null default 0 check (delivery_fee_cents >= 0),
  total_cents integer not null check (total_cents >= 0),
  items jsonb not null default '[]'::jsonb,
  observations text not null default '',
  status text not null default 'Enviado ao WhatsApp',
  created_at timestamptz not null default now()
);

alter table public.orders
  add column if not exists items jsonb not null default '[]'::jsonb;
alter table public.orders
  add column if not exists delivery_fee_cents integer not null default 0;
update public.orders
set delivery_fee_cents = delivery_cents
where delivery_fee_cents = 0 and delivery_cents > 0;
alter table public.orders
  alter column status set default 'Enviado ao WhatsApp';
update public.orders
set status = 'Enviado ao WhatsApp'
where status = 'pending';
alter table public.orders
  drop constraint if exists orders_delivery_fee_cents_check;
alter table public.orders
  add constraint orders_delivery_fee_cents_check check (delivery_fee_cents >= 0);

create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id text not null references public.products(id),
  quantity integer not null check (quantity between 1 and 99),
  unit_price_cents integer not null check (unit_price_cents >= 0),
  options jsonb not null default '{}'::jsonb
);

create index if not exists idx_addresses_user_id on public.addresses(user_id);
create index if not exists idx_addresses_default on public.addresses(user_id, is_default);
create index if not exists idx_orders_user_id on public.orders(user_id);
create index if not exists idx_orders_created_at on public.orders(created_at desc);
create index if not exists idx_orders_user_created_at on public.orders(user_id, created_at desc);
create index if not exists idx_order_items_order_id on public.order_items(order_id);
create index if not exists idx_products_available on public.products(available, category, sort_order);

alter table public.products enable row level security;
alter table public.addresses enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;

drop policy if exists "public can read available products" on public.products;
create policy "public can read available products"
  on public.products for select
  to anon, authenticated
  using (available = true);

drop policy if exists "users read own addresses" on public.addresses;
create policy "users read own addresses"
  on public.addresses for select to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "users insert own addresses" on public.addresses;
create policy "users insert own addresses"
  on public.addresses for insert to authenticated
  with check ((select auth.uid()) = user_id);

drop policy if exists "users update own addresses" on public.addresses;
create policy "users update own addresses"
  on public.addresses for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

drop policy if exists "users delete own addresses" on public.addresses;
create policy "users delete own addresses"
  on public.addresses for delete to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "users read own orders" on public.orders;
create policy "users read own orders"
  on public.orders for select to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "users insert own orders" on public.orders;
create policy "users insert own orders"
  on public.orders for insert to authenticated
  with check (
    (select auth.uid()) = user_id
    and status = 'Enviado ao WhatsApp'
  );

drop policy if exists "users read own order items" on public.order_items;
create policy "users read own order items"
  on public.order_items for select to authenticated
  using (
    exists (
      select 1 from public.orders o
      where o.id = order_items.order_id
        and o.user_id = (select auth.uid())
    )
  );

grant select, insert, update, delete on public.addresses to authenticated;
grant select, insert on public.orders to authenticated;
grant select on public.order_items to authenticated;
grant select on public.products to anon, authenticated;

-- Cria pedidos a partir do navegador sem confiar no preço enviado.
-- Antes de ativar, configure o catálogo em public.products e taxa/entrega no painel.
create or replace function public.create_order(
  p_customer_name text,
  p_customer_phone text,
  p_address jsonb,
  p_payment text,
  p_items jsonb,
  p_delivery_cents integer default 0,
  p_observations text default ''
) returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  v_order_id uuid;
  v_public_code text;
  v_subtotal integer := 0;
  v_item jsonb;
  v_product public.products%rowtype;
  v_quantity integer;
begin
  if length(trim(coalesce(p_customer_name,''))) < 2 then raise exception 'Nome inválido'; end if;
  if p_items is null or jsonb_typeof(p_items) <> 'array' or jsonb_array_length(p_items) = 0 then raise exception 'Carrinho vazio'; end if;
  if coalesce(p_delivery_cents,0) < 0 then raise exception 'Entrega inválida'; end if;

  v_public_code := 'ZF-' || upper(substr(replace(gen_random_uuid()::text,'-',''),1,10));
  insert into public.orders (
    public_code,user_id,customer_name,customer_phone,address,payment_method,
    subtotal_cents,delivery_cents,delivery_fee_cents,total_cents,observations,status
  ) values (
    v_public_code,(select auth.uid()),trim(p_customer_name),trim(p_customer_phone),p_address,p_payment,
    0,p_delivery_cents,p_delivery_cents,0,coalesce(p_observations,''),'Enviado ao WhatsApp'
  ) returning id into v_order_id;

  for v_item in select * from jsonb_array_elements(p_items)
  loop
    v_quantity := greatest(1, least(99, coalesce((v_item->>'quantity')::integer,0)));
    if v_quantity < 1 then raise exception 'Quantidade inválida'; end;

    select * into v_product
    from public.products
    where id = v_item->>'product_id' and available = true;
    if not found then raise exception 'Produto indisponível: %', v_item->>'product_id'; end;

    insert into public.order_items(order_id,product_id,quantity,unit_price_cents,options)
    values (v_order_id,v_product.id,v_quantity,v_product.price_cents,coalesce(v_item->'options','{}'::jsonb));
    v_subtotal := v_subtotal + v_product.price_cents * v_quantity;
  end loop;

  update public.orders
  set subtotal_cents=v_subtotal,
      total_cents=v_subtotal+p_delivery_cents
  where id=v_order_id;

  return v_order_id;
end;
$$;

revoke all on function public.create_order(text,text,jsonb,text,jsonb,integer,text) from public;
grant execute on function public.create_order(text,text,jsonb,text,jsonb,integer,text) to authenticated;
