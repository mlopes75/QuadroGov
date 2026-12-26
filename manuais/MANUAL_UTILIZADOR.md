# Manual do Utilizador — QuadroGov (QG)

## 1. Primeiro Acesso & Segurança da Conta
- **Entrar no Cofre:** Introduza o seu **ID de Utilizador** e **Senha** no ecrã inicial.
- **Autenticação Multi-Fator (MFA TOTP):** Se o administrador ativou o MFA na sua conta, abra a aplicação autenticadora no telemóvel (Google Authenticator / Microsoft Authenticator) e introduza o código dinâmico de **6 dígitos**.
- **Bloqueio Automático:** Por segurança, após **15 minutos sem atividade**, a sessão bloqueia automaticamente e regressa ao ecrã de autenticação.

---

## 2. Ligar o Telemóvel ao PC (Sincronização P2P sem Servidor)
1. **No PC (Anfitrião):** Clique no ícone **Rede / P2P** na barra superior e abra o separador **Emparelhar Dispositivo**. Será exibido um **QR Code** e um **PIN numérico de 6 dígitos**.
2. **No Telemóvel:** Aponte a câmara do telemóvel ao QR Code (ou abra o link/app móvel). O telemóvel abrirá diretamente o ecrã **Introduza o PIN da Sala**.
3. **Confirmar:** Digite o PIN mostrado no PC e clique em **Conectar ao Anfitrião**. Toda a troca de dados ocorre cifrada de ponta a ponta (X25519 + AES-256-GCM).

---

## 3. Guia Rápido por Departamento (D00 a D07)
- **D00 — Governança & Qualidade:**
  - Registar Não-Conformidades, ações **CAPA / 8D**, matriz de risco **FMEA**, cartas de controlo **SPC** e gerar o Dossiê Técnico PDF assinado.
- **D01 — Jurídico & Societário:**
  - Lavrar Atas (CA, AG, Conselho Fiscal), comparar versões de contratos (**CLM Redlining**), registar Propriedade Intelectual e gerir pedidos **RGPD (DSAR 30 dias)**.
- **D02 — Recursos Humanos:**
  - **Picagem de Ponto:** Registar entrada/saída por QR Code, NFC ou **Geofencing GPS**.
  - **Férias & Recibos:** Consultar saldo automático de férias (Art. 241.º CT), avaliação **9-Box / 360º** e **Canal de Denúncias (Blind Drop)** anónimo.
- **D03 — Financeiro & Contabilidade:**
  - Lançar movimentos no Diário **SNC**, emitir faturas com **ATCUD / QR Code**, consultar câmbios em tempo real (**BCE / Ouro / Escudo**) e exportar **SAF-T (PT)**.
- **D04 — Sustentabilidade (ESG):**
  - Registar consumos de energia/combustíveis (**Scopes 1, 2 e 3**), preencher Dupla Materialidade e exportar o relatório **CSRD / Inline XBRL**.
- **D05/D06 — Auditoria & Segurança TI:**
  - Reportar incidentes **NIS2 / RGPD** (com contador legal de 72h), gerir ativos **ISO 27001** e registar fornecedores/testes **DORA**.
- **D07 — Operações & Logística:**
  - Ler códigos QR/barras de artigos SKU, emitir Guias de Remessa AT em PDF, correr planeamento **MRP** e calcular **OEE**.