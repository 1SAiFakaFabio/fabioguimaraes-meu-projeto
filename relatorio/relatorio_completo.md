# RELATÓRIO DE ATIVIDADE PRÁTICA – CISCO PACKET TRACER

## Simulação de Rede Corporativa Local com Configuração de Camadas de Rede, Transporte e Aplicação

---

## IDENTIFICAÇÃO

**Aluno:** Fabio Pessoa Guimaraes

**Data de Conclusão:** 18 de agosto de 2026

**Instituição:** Instituto Federal – UAB Polo de São Francisco de Paula

**Disciplina:** Introdução às Redes de Computadores I

**Professora:** Profª. Dra. Andréia Sias Rodrigues

---

## SUMÁRIO

1. Introdução
2. Cenário Criado
3. Dispositivos Utilizados
4. Configuração Básica da Rede
5. Serviço de Aplicação Configurado
6. Testes de Comunicação e Resultados
7. Análise dos Resultados
8. Conclusão
9. Referências

---

## 1. INTRODUÇÃO

A presente atividade prática insere-se no contexto da disciplina de Introdução às Redes de Computadores, especificamente na Unidade IV, que aborda as Camadas de Transporte e Aplicação do Modelo OSI/TCP-IP. O objetivo central consiste em projetar, implementar e validar uma topologia de rede simulada, permitindo a observação prática dos princípios teóricos estudados.

Através do software Cisco Packet Tracer, foram explorados os mecanismos de encaminhamento de pacotes (Camada de Rede – IP), a comunicação entre hosts (Camada de Transporte – TCP/ICMP), e a prestação de serviços aos usuários finais (Camada de Aplicação – HTTP).

---

## 2. CENÁRIO CRIADO

Para a simulação, modelou-se o ambiente de uma pequena rede corporativa local (LAN – Local Area Network) representando um setor administrativo de uma microempresa. O cenário contempla:

- Estações de trabalho (PCs) utilizadas por colaboradores para acessar recursos compartilhados;
- Infraestrutura de comutação e roteamento para interligar e gerenciar o tráfego de dados;
- Servidor de aplicação responsável pela hospedagem de serviços essenciais (HTTP/Web).

A escolha deste cenário permite demonstrar situações reais de comunicação em rede, onde múltiplos usuários compartilham recursos centralizados mediados por equipamentos de rede. Tal abordagem aproxima a simulação teórica da prática cotidiana em ambientes corporativos.

---

## 3. DISPOSITIVOS UTILIZADOS

A topologia foi construída com os seguintes componentes de hardware simulados:

### 3.1 Computadores Pessoais (PCs)

- **Quantidade:** 2 unidades (PC0 e PC1)
- **Função:** Terminais de usuários final que acessam serviços de rede
- **Características:** Equipados com interface Gigabit Ethernet para conexão à rede local

### 3.2 Switch de Camada 2

- **Dispositivo:** Switch0 (Switch 2960, modelo padrão do Packet Tracer)
- **Função:** Realizar comutação de quadros (Camada de Enlace – Layer 2) para interconectar os dispositivos finais e ativos de rede
- **Capacidade:** Encaminhamento baseado em endereços MAC e VLAN

### 3.3 Roteador

- **Dispositivo:** Router0 (modelo Cisco 2911)
- **Função:** Encaminhamento de pacotes IP (Camada de Rede – Layer 3), roteamento entre sub-redes e gerenciamento de tráfego
- **Interfaces:** GigabitEthernet0/0 (ativa), GigabitEthernet0/1 e 0/2 (inativas)

### 3.4 Servidor

- **Dispositivo:** Server0
- **Função:** Hospedar serviços de aplicação (HTTP/Web) para atendimento aos clientes
- **Capacidade:** Processar requisições HTTP e encaminhar respostas aos computadores

### 3.5 Meios de Transmissão

- **Tipo:** Cabos de par trançado (Copper Straight-Through)
- **Padrão:** Categoria 5/5e para comunicação Gigabit
- **Conectividade:** Interligação entre PCs, Switch, Roteador e Servidor

---

## 4. CONFIGURAÇÃO BÁSICA DA REDE

### 4.1 Planejamento de Endereçamento IP

O esquema de endereçamento baseou-se na faixa de endereços privados conforme RFC 1918, utilizando a sub-rede 192.168.10.0/24 (máscara 255.255.255.0), permitindo até 254 hosts na rede local.

### 4.2 Configuração do Roteador (Router0)

Interface: GigabitEthernet0/0
- Endereço IP: 192.168.10.1
- Máscara de Sub-rede: 255.255.255.0
- Função: Gateway padrão da rede local
- Status: Ativado (comando: no shutdown)

### 4.3 Configuração do Servidor (Server0)

**Configuração de Rede (Layer 3):**
- Endereço IP: 192.168.10.10
- Máscara de Sub-rede: 255.255.255.0
- Gateway Padrão: 192.168.10.1
- DNS Server: 192.168.10.2 (opcional)

**Configuração de Serviço (Layer 7):**
- Protocolo HTTP: Ativado (porta 80)

### 4.4 Configuração das Estações de Trabalho (PC0 e PC1)

**PC0:**
- Endereço IP: 192.168.10.100
- Máscara de Sub-rede: 255.255.255.0
- Gateway Padrão: 192.168.10.1
- Configuração: Estática (Manual)

**PC1:**
- Endereço IP: 192.168.10.101
- Máscara de Sub-rede: 255.255.255.0
- Gateway Padrão: 192.168.10.1
- Configuração: Estática (Manual)

---

## 5. SERVIÇO DE APLICAÇÃO CONFIGURADO

### 5.1 Protocolo HTTP (HyperText Transfer Protocol)

O serviço HTTP foi ativado no Servidor (Server0) para permitir aos clientes o acesso a conteúdo web hospedado localmente. O protocolo HTTP operaliza na Camada de Aplicação (Layer 7) do modelo OSI e depende do protocolo TCP na Camada de Transporte para garantir a entrega confiável de mensagens.

### 5.2 Página Web Padrão

O Cisco Packet Tracer fornece uma página HTML padrão (index.html) que é automaticamente hospedada quando o serviço HTTP é ativado. Esta página contém:
- Título institucional "Cisco Packet Tracer"
- Mensagem de boas-vindas
- Links de navegação
- Informações sobre a ferramenta

### 5.3 Funcionamento da Camada de Aplicação

O acesso à página web pelos clientes demonstra o funcionamento integrado das seguintes camadas:

**Camada de Aplicação (Layer 7):**
- Cliente web (navegador) envia requisição HTTP GET para http://192.168.10.10

**Camada de Transporte (Layer 4):**
- Protocolo TCP estabelece conexão confiável (three-way handshake) na porta 80

**Camada de Rede (Layer 3):**
- Roteamento de pacotes IP utilizando a tabela de roteamento

**Camada de Enlace (Layer 2):**
- Comutação de quadros Ethernet através do Switch

---

## 6. TESTES DE COMUNICAÇÃO E RESULTADOS

### 6.1 Teste 1: Validação de Configuração IP

**Procedimento:** Verificação dos parâmetros de rede em cada dispositivo através das janelas de configuração do Packet Tracer.

**Resultado:** ✓ SUCESSO

Todos os dispositivos apresentaram configuração de IP, máscara de sub-rede e gateway padrão corretos, confirmando o planejamento de endereçamento.

**Figura 1 – Configuração IP do Servidor (Server0)**
[IMAGEM 1 INSERIR AQUI]

### 6.2 Teste 2: Conectividade via ICMP (Ping)

**Procedimento:** Execução do comando "ping 192.168.10.10" a partir dos computadores (PC0 e PC1) em direção ao servidor.

**Comando:**
```
C:\> ping 192.168.10.10
```

**Resultado:** ✓ SUCESSO – 100% de Taxa de Sucesso

Ping statistics for 192.168.10.10:
- Packets sent: 4
- Packets received: 4
- Packet loss: 0%
- Minimum RTT: 0ms
- Maximum RTT: 0ms
- Average RTT: 0ms

**Análise:** O sucesso do teste de ping comprova:
- Conectividade física entre os dispositivos (Camada 1)
- Configuração correta de endereços IP (Camada 3)
- Funcionamento do protocolo ICMP (Camada 3)
- Capacidade de encaminhamento através do Switch e Roteador

**Figura 2 – Teste de Ping bem-sucedido (PC1)**
[IMAGEM 2 INSERIR AQUI]

### 6.3 Teste 3: Acesso ao Serviço Web (HTTP)

**Procedimento:** Abertura do navegador web (Web Browser) em PC0 e inserção da URL http://192.168.10.10

**Resultado:** ✓ SUCESSO – Página Carregada com Sucesso

A página HTML padrão do Cisco Packet Tracer foi exibida no navegador do cliente, contendo:
- Cabeçalho com título "Cisco Packet Tracer"
- Mensagem de boas-vindas
- Links de navegação (Quick Links, Copyrights, etc.)

**Análise:** O sucesso deste teste comprova:
- Funcionamento da Camada de Aplicação (HTTP)
- Estabelecimento de conexão TCP (Camada de Transporte)
- Correto roteamento de pacotes entre cliente e servidor
- Integração de todas as camadas do modelo TCP/IP

**Figura 3 – Acesso ao Serviço Web (PC0 - Navegador)**
[IMAGEM 3 INSERIR AQUI]

### 6.4 Teste 4: Configuração do Roteador (CLI)

**Procedimento:** Verificação dos comandos CLI executados no Router0 para ativar interfaces e configurar endereço IP.

**Resultado:** ✓ SUCESSO

Foram executados com sucesso os seguintes comandos:
```
Router(config-if)# interface gigabitethernet 0/0
Router(config-if)# ip address 192.168.10.1 255.255.255.0
Router(config-if)# no shutdown
Router(config-if)# exit
Router# show ip interface brief
```

**Figura 4 – Configuração CLI do Roteador (Router0)**
[IMAGEM 4 INSERIR AQUI]

---

## 7. ANÁLISE DOS RESULTADOS

### 7.1 Integração das Camadas do Modelo OSI

A simulação realizada permitiu observar na prática como as camadas de rede trabalham de forma integrada:

**Camada de Aplicação (Layer 7):**
Responsável pela interação com o usuário final através do navegador web e protocolo HTTP.

**Camada de Transporte (Layer 4):**
Garantiu a entrega confiável de dados através do protocolo TCP, incluindo controle de sequência, confirmação de recebimento e tratamento de erros.

**Camada de Rede (Layer 3):**
Realizou o encaminhamento de pacotes IP entre clientes e servidor, utilizando endereçamento IP e tabela de roteamento.

**Camada de Enlace (Layer 2):**
Executou a comutação de quadros Ethernet, traduzindo endereços IP em endereços MAC para comunicação local.

### 7.2 Conceitos Práticos Demonstrados

A atividade permitiu validar empiricamente:

1. **Endereçamento IP:** Compreensão de classes de endereço, sub-redes e máscaras
2. **Protocolo ICMP:** Teste de conectividade e diagnóstico de rede
3. **Protocolo TCP:** Comunicação confiável e orientada à conexão
4. **Protocolo HTTP:** Transferência de conteúdo web
5. **Encaminhamento de Pacotes:** Roteamento através de múltiplos dispositivos
6. **Comutação Ethernet:** Funcionamento do Switch em Camada 2

### 7.3 Relevância Didática

A simulação em Cisco Packet Tracer ofereceu vantagens significativas:
- Visualização em tempo real do fluxo de dados
- Possibilidade de análise detalhada de protocolo
- Ambiente controlado sem risco de danos
- Aprendizado interativo e prático
- Replicação de cenários reais de rede

---

## 8. CONCLUSÃO

A atividade prática realizada no Cisco Packet Tracer demonstrou com êxito a integração dos conceitos teóricos estudados na disciplina de Introdução às Redes de Computadores. A simulação da rede corporativa local permitiu observar:

1. O funcionamento correto da Camada de Rede através do protocolo IP
2. A operação confiável da Camada de Transporte via protocolo TCP
3. A prestação de serviços na Camada de Aplicação através do protocolo HTTP
4. A integração harmônica entre todas as camadas do modelo OSI/TCP-IP

Os testes de conectividade e acesso ao serviço web comprovaram que:
- Todos os dispositivos foram configurados adequadamente
- A comunicação entre clientes e servidor funciona sem perdas
- Os endereços IP foram roteados corretamente
- Os protocolos de aplicação operam conforme esperado

Conclui-se que o entendimento prático das redes de computadores, mediado pelo Cisco Packet Tracer, contribui significativamente para a formação de profissionais capacitados a projetar, implementar e manter infraestruturas de comunicação de dados.

---

## 9. REFERÊNCIAS

FOROUZAN, B. A. Comunicação de Dados e Redes de Computadores. 4. ed. São Paulo: McGraw-Hill, 2010.

KUROSE, J. F.; ROSS, K. W. Redes de Computadores. 6. ed. São Paulo: Pearson Education, 2013.

TANENBAUM, A. S.; WETHERALL, D. J. Redes de Computadores. 5. ed. São Paulo: Pearson Education, 2011.

CISCO SYSTEMS. Cisco Packet Tracer – Simulation Software. Disponível em: https://www.netacad.com/courses/packet-tracer. Acesso em: 2026.

---

Documento preparado por: Fabio Pessoa Guimaraes
Data: 18 de agosto de 2026
Instituição: Instituto Federal – UAB Polo de São Francisco de Paula
Professora: Profª. Dra. Andréia Sias Rodrigues
