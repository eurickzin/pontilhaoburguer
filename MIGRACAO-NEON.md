# Pontilhão Burguer — migração Neon
Branch: migracao-neon. Produção permanece no Supabase até o corte validado.

## Local
- DATABASE_URL em .env.local (ignorado pelo Git), usando exclusivamente a role pontilhao_app.
- npm ci; npm run dev; abrir http://localhost:4176.
- npm run check. O localhost não envia pedidos reais.

## Corte de produção
1. Autenticar Vercel na conta responsável por pontilhaoburguer (não Cabofriense).
2. Vincular somente ao projeto pontilhaoburguer e confirmar escopo, domínio e configuração de funções Node.
3. Configurar DATABASE_URL como variável sensível, exclusivamente no servidor. Não usar prefixos públicos.
4. Implantar a branch em Preview; validar GET /api/menu?action=menu (17 produtos ou contagem atualizada), login do proprietário com senha existente, sessão/logout e bloqueios anônimos.
5. Confirmar a janela de corte com o proprietário: evitar edição simultânea no Supabase e Neon. Comparar novamente os dados originais e o destino; sincronizar alterações ocorridas desde a cópia, inclusive disponibilidade e alterações de preço, e reconciliar credencial somente se necessário.
6. Publicar em main apenas com o banco configurado e Preview aprovado. Confirmar cardápio, sacola e painel. Não enviar pedidos reais durante testes.
7. Manter Supabase original e release anterior disponíveis para rollback. Em caso de alterações administrativas após o corte, reconciliar dados antes de voltar ao backend anterior.

Não expor a senha, a URL privada ou hashes de autenticação. O hash bcrypt existente foi copiado para o schema privado; sessões anteriores não são migradas. O proprietário deve entrar novamente após o corte. As imagens usam os caminhos originais.
