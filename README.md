# QuadroGov (QG) — Governança Corporativa & ERP Matricial


> **🇺🇸 English Summary below** | Repositório oficial de distribuição de binários compilados e aplicação Web PWA do **QuadroGov (QG)**. *(Nota: Todo o código-fonte proprietário encontra-se protegido e excluído deste repositório público.)*

---

## 🚀 Acesso Rápido & Downloads

* 🌐 **Aplicação Web (PWA):** [Abrir QuadroGov Online](https://mlopes75.github.io/QuadroGov/)
* 📦 **Instaladores Oficiais (Releases):** [Aceder à última versão (v1.2.0)](https://github.com/mlopes75/quadrogov/releases/latest)
* 🏠 **Portfólio Central:** [Voltar ao Hub mlopes75](https://mlopes75.github.io/)

### Pacotes Disponíveis na Release `v1.2.0`

| Plataforma | Ficheiro de Distribuição | Instruções Rápidas |
| :--- | :--- | :--- |
| **Android Mobile** | `QuadroGov_Android_v1.2.0.apk` | Descarregar nas *Releases* e instalar no dispositivo Android. |
| **Windows Desktop (x64)** | `QuadroGov_Windows_x64_v1.2.0.zip` | Extrair o ficheiro `.zip` e executar `governance_app.exe`. |
| **Web / Browser (PWA)** | Publicado em `/docs` | Aceder pelo navegador e clicar em *Instalar App*. |

---

## 🔐 Segurança & Arquitetura Criptográfica (Zero-Trust Offline)

* **Derivação de Chaves:** **Argon2id** (cofre e credenciais) com retrocompatibilidade automática.
* **Autenticação Multi-Fator:** **MFA TOTP (RFC 6238)** de 6 dígitos + **FIDO2 / WebAuthn Passkeys (Ed25519)** + bloqueio automático por inatividade (15 min) e *Rate Limiter* persistente.
* **Integridade Tamper-Proof:** Cifra **AES-256-GCM** em repouso, canal P2P **X25519 + AAD** vinculado ao cofre, trilha de auditoria encadeada **SHA-256** e verificação *sidecar* `.sha256` em cada escrita atómica.
* **Sincronização P2P & TURN:** Emparelhamento direto por QR Code / PIN 2FA com sinalização cifrada e suporte a relay **Cloudflare TURN / Coturn**.

---

## 🏛️ Módulos Corporativos & Suíte ERP Integrada

O **QuadroGov (QG)** organiza a operação empresarial em **8 Departamentos Matriciais (D00–D07)** mais o **Centro Executivo ERP & BI**:

* **D00 — Governança & Qualidade:** Matriz de controlos 63-bit, Não-Conformidades & **CAPA**, metodologia **8D**, matriz **FMEA (NPR)**, cartas de controlo **SPC (UCL/LCL)**, dossiês **PPAP/APQP** e auditorias **ISO 9001, 14001, 45001 e 22301**.
* **D01 — Jurídico & Societário:** Livro de atas digitais (CA, AG, Conselho Fiscal), gestão de contratos com **CLM Redlining**, registo de **Propriedade Intelectual**, gestão de litígios e inventário **RGPD (ROPA, DPIA e pedidos DSAR 30 dias)**.
* **D02 — Recursos Humanos:** Quadro de pessoal, processamento salarial PT (**TSU, IRS, XML DMR e Relatório Único**), mapa automático de férias (**Art. 239.º/241.º CT**), picagem de ponto (QR Code, NFC e **Geofencing GPS**), avaliação **9-Box e 360º**, *Skills Matrix*, workflows *Onboarding/Offboarding*, simulações multi-país (**PT/ES/BR**) e Canal de Denúncias (**Lei n.º 93/2021**).
* **D03 — Financeiro & Contabilidade:** Plano de Contas **SNC completo (Classes 1–8)**, faturação certificada com **ATCUD / QR Fiscal AT**, exportação **XML SAF-T (PT)**, Declaração Periódica de **IVA**, **IRC trimestral**, **IES/DA**, retenções na fonte (Recibos Verdes), fecho de exercício (`811/818`), conciliação bancária CSV, ativo fixo/depreciações, estudo de viabilidade (**VAL/TIR**) e câmbios em tempo real (**21 moedas BCE + Ouro 24k + Escudo/Conto**).
* **D04 — Sustentabilidade (ESG):** Inventário **GHG Protocol** (Scopes 1, 2 e 3 em tCO₂e), relato **CSRD / ESRS (E1–E5, S1–S4, G1)**, Matriz de **Dupla Materialidade**, metas **SBTi**, *Supply Chain ESG Scoring* e alinhamento com a **Taxonomia da UE**.
* **D05/D06 — Auditoria & Segurança TI:** Gestão de incidentes **NIS2 / RGPD** (contagem decrescente legal de 72h CNPD), inventário **ISO 27001** e auditoria estrutural *Tree / Graphify*.
* **D07 — Operações & Logística:** Inventário por SKU com leitura QR/código de barras, valoração **FEFO / PMP / FIFO**, planeamento **MRP**, stock à consignação, requisições de compra, *Scorecard* de fornecedores, indicador **OEE**, Guias de Remessa AT em PDF e controlo de frota/calibrações.
* **Centro ERP, Projetos & BI:** Pipeline **CRM** (oportunidades e comissões), gestão de projetos (**WBS & Gantt**), cotações **RFQ**, **POS / E-commerce**, faturação eletrónica **EDI / PEPPOL BIS 3.0 (UBL 2.1 XML)**, despesas de viagem, **Webhooks HMAC-SHA256**, extrator inteligente de documentos (**OCR Parser**), pesquisa **Full-Text Global** e **Pivot Tables**.

---

## 🇺🇸 English Overview

**QuadroGov (QG)** is an **Offline-First Corporate Governance & Matrix ERP** suite for **Web, Windows, and Android**, built with **Argon2id**, **AES-256-GCM**, **MFA TOTP / FIDO2 Passkeys**, and **SHA-256** tamper-proof audit trails.

* **Live Web App:** [Web App](https://mlopes75.github.io/QuadroGov/)
* **Desktop & Mobile Binaries:** Available under the [Releases](https://github.com/mlopes75/quadrogov/releases/latest) tab (`QuadroGov_Windows_x64_v1.2.0.zip` and `QuadroGov_Android_v1.2.0.apk`).
* **Key Capabilities:** Full Portuguese SNC accounting & SAF-T (PT) / PEPPOL UBL 2.1 e-invoicing, HR payroll & 360º/9-Box appraisal, MRP/OEE/PMP inventory & logistics, ISO 9001/14001/27001/45001 quality & FMEA/SPC, GDPR ROPA/DPIA/DSAR legal suite, CSRD/ESRS sustainability & EU Taxonomy, CRM pipeline, WBS/Gantt projects, OCR document parser, and global full-text search.
* *(Note: Proprietary source code is excluded from this public distribution repository.)*
