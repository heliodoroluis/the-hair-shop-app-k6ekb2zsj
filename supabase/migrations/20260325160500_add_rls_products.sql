-- Habilitar RLS na tabela products
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;

-- Remover a política se já existir (idempotência)
DROP POLICY IF EXISTS "Allow public read on products" ON public.products;

-- Criar política permitindo a todos (anon e auth) lerem os produtos
CREATE POLICY "Allow public read on products" ON public.products
  FOR SELECT USING (true);
