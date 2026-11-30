# Pizza 55 — integração final (não reconstruir o site)
O checkout funciona sem banco: os pedidos vão direto para o WhatsApp com itens, quantidades, adicionais e subtotal. O formulário opcional também inclui endereço e pagamento. Não salva dados de clientes em banco nem confirma envio automaticamente.
1. Conecte um projeto Supabase exclusivo. Execute **supabase/setup.sql** uma vez no SQL Editor (não é uma migration aplicada).
2. Crie o usuário proprietário em Authentication > Users e inclua seu UUID em pizza55_admins conforme o SQL. Desative cadastro público se não for utilizado.
3. Configure VITE_SUPABASE_URL e VITE_SUPABASE_PUBLISHABLE_KEY (ou VITE_SUPABASE_ANON_KEY). Nunca use service_role no frontend. O adaptador e login já estão no código.
4. Entre em /admin, confirme dados comerciais, remova itens de demonstração, configure promoção, cadastre fotos reais e salve. Teste anônimo: leitura pública, escrita negada; proprietário: gravação e upload; conta não autorizada: escrita negada.
5. SEO: somente após autorização e conferência dos dados, configure PIZZA55_INDEXABLE=true e PIZZA55_SITE_URL=https://dominio-real. O build gera canonical, metatags sociais, JSON-LD Restaurant, robots e sitemap. Configure Search Console e perfil Google Business; não invente endereço, preços ou avaliações. Em prévia o site permanece noindex.
6. Netlify: npm run build, dist. Confirme o link direto de avaliação no perfil do dono, telefone, horários e preço dos produtos. Abra no celular e teste WhatsApp real sem enviar pedidos de teste sem autorização.
Não refatore CSS/React. Se o Lovable detectar dependência Supabase já instalada, reutilize a versão do projeto. Nenhuma alteração em Supabase foi executada até aqui.
