# 📊 RELATÓRIO DE ATIVIDADE PRÁTICA – CISCO PACKET TRACER

## Simulação de Rede Corporativa Local com Configuração de Camadas de Rede, Transporte e Aplicação

---

### 📋 IDENTIFICAÇÃO

- **Aluno:** Fabio Pessoa Guimaraes
- **Data de Conclusão:** 18 de agosto de 2026
- **Instituição:** Instituto Federal – UAB Polo de São Francisco de Paula
- **Disciplina:** Introdução às Redes de Computadores I
- **Professora:** Profª. Dra. Andréia Sias Rodrigues

---

## 📑 CONTEÚDO

Este repositório contém:

1. ✅ **Relatório completo** (Markdown + Word)
2. ✅ **Formatação ABNT** (Times New Roman, 1,5 espaçamento, margens 2,5cm)
3. ✅ **Imagens da simulação** (Server0, PC1, PC0, Router0)
4. ✅ **Referências bibliográficas** (ABNT)
5. ✅ **Scripts de conversão** (para PDF/Word)

---

## 📂 ESTRUTURA DO REPOSITÓRIO

```
relatorio-cisco-packet-tracer/
├── README.md                              (este arquivo)
├── relatorio_completo.md                  (relatório em Markdown)
├── relatorio_completo.docx                (relatório em Word - ABNT)
├── relatorio_completo.pdf                 (relatório em PDF - ABNT)
├── imagens/
│   ├── 01_server0_configuracao_ip.png     (Figura 1)
│   ├── 02_pc1_teste_ping.png              (Figura 2)
│   ├── 03_pc0_navegador_web.png           (Figura 3)
│   └── 04_router0_cli_configuracao.png    (Figura 4)
├── scripts/
│   ├── markdown_para_word.py              (converter Markdown → Word)
│   └── markdown_para_pdf.py               (converter Markdown → PDF)
└── topologia/
    └── rede_corporativa.pkt               (arquivo Cisco Packet Tracer)
```

---

## 🎯 RESUMO DA ATIVIDADE

### Cenário
Simulação de uma rede corporativa local (LAN) de um setor administrativo com:
- 2 PCs (clientes)
- 1 Switch (comutação Camada 2)
- 1 Roteador (roteamento Camada 3)
- 1 Servidor (serviços Camada 7)

### Endereçamento
```
Rede: 192.168.10.0/24
├── Router (Gateway):    192.168.10.1
├── Servidor:            192.168.10.10
├── PC0:                 192.168.10.100
└── PC1:                 192.168.10.101
```

### Serviços Configurados
- ✅ HTTP (Web Server) na porta 80
- ✅ Página web padrão do Cisco Packet Tracer

### Testes Realizados
1. ✅ **Validação de Configuração IP** - SUCESSO
2. ✅ **Teste de Ping (ICMP)** - 100% sucesso (0% packet loss)
3. ✅ **Acesso ao Serviço Web (HTTP)** - Página carregada com sucesso
4. ✅ **Configuração CLI do Roteador** - Interfaces UP e configuradas

### Camadas Integradas
- **Camada 7 (Aplicação):** HTTP - Navegador web
- **Camada 4 (Transporte):** TCP - Conexão confiável
- **Camada 3 (Rede):** IP - Roteamento de pacotes
- **Camada 2 (Enlace):** Ethernet - Comutação de quadros

---

## 📸 IMAGENS DA SIMULAÇÃO

### Figura 1: Configuração IP do Servidor (Server0)
![Server0 Config](imagens/01_server0_configuracao_ip.png)

### Figura 2: Teste de Ping bem-sucedido (PC1)
![PC1 Ping](imagens/02_pc1_teste_ping.png)

### Figura 3: Acesso ao Serviço Web (PC0 - Navegador)
![PC0 Navegador](imagens/03_pc0_navegador_web.png)

### Figura 4: Configuração CLI do Roteador (Router0)
![Router0 CLI](imagens/04_router0_cli_configuracao.png)

---

## 🔧 COMO USAR

### 1️⃣ Visualizar o Relatório

**Em Markdown:**
```bash
cat relatorio_completo.md
```

**Em Word (ABNT):**
- Abra `relatorio_completo.docx` no Microsoft Word

**Em PDF:**
- Abra `relatorio_completo.pdf` em qualquer leitor

### 2️⃣ Converter Markdown para Word

```bash
python scripts/markdown_para_word.py
```

### 3️⃣ Converter Markdown para PDF

```bash
python scripts/markdown_para_pdf.py
```

---

## 📝 CONTEÚDO DO RELATÓRIO

1. **Introdução** - Contextualização da atividade
2. **Cenário Criado** - Descrição do ambiente simulado
3. **Dispositivos Utilizados** - Lista detalhada de hardware
4. **Configuração Básica da Rede** - Endereçamento IP e parâmetros
5. **Serviço de Aplicação Configurado** - HTTP e Camada 7
6. **Testes de Comunicação e Resultados** - 4 testes práticos
7. **Análise dos Resultados** - Integração das camadas OSI
8. **Conclusão** - Resumo das aprendizagens
9. **Referências** - Bibliografia em formato ABNT

---

## 📚 REFERÊNCIAS BIBLIOGRÁFICAS

- FOROUZAN, B. A. **Comunicação de Dados e Redes de Computadores**. 4. ed. São Paulo: McGraw-Hill, 2010.
- KUROSE, J. F.; ROSS, K. W. **Redes de Computadores**. 6. ed. São Paulo: Pearson Education, 2013.
- TANENBAUM, A. S.; WETHERALL, D. J. **Redes de Computadores**. 5. ed. São Paulo: Pearson Education, 2011.
- CISCO SYSTEMS. **Cisco Packet Tracer – Simulation Software**. Disponível em: https://www.netacad.com/courses/packet-tracer

---

## ✅ CHECKLIST DA ATIVIDADE

- ✅ Topologia de rede criada
- ✅ Dispositivos configurados (PCs, Switch, Roteador, Servidor)
- ✅ Endereçamento IP planejado e implementado
- ✅ Serviço HTTP configurado
- ✅ Testes de conectividade realizados
- ✅ Relatório documentado
- ✅ Imagens capturadas
- ✅ Formatação ABNT aplicada
- ✅ Referências adicionadas

---

## 📧 INFORMAÇÕES DO ALUNO

- **Nome:** Fabio Pessoa Guimaraes
- **Data:** 18 de agosto de 2026
- **Instituição:** Instituto Federal – UAB Polo de São Francisco de Paula
- **Disciplina:** Introdução às Redes de Computadores I
- **Professora:** Profª. Dra. Andréia Sias Rodrigues
- **GitHub:** https://github.com/1SAiFakaFabio

---

## 📄 LICENÇA

Este projeto é fornecido para fins educacionais.

---

**Documento preparado com:** Cisco Packet Tracer + GitHub Copilot  
**Última atualização:** 18 de agosto de 2026
