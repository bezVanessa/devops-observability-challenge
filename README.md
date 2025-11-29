📊 Desafio Técnico – Observabilidade com Prometheus, Grafana e Node.js

Este repositório contém uma aplicação Node.js que expõe métricas no formato Prometheus, além de toda a stack necessária (Prometheus + Grafana) para monitoramento e visualização.

🚀 1. Pré-requisitos

Antes de executar, certifique-se de ter instalado:

Docker

Docker Compose

Node.js (opcional — apenas se quiser rodar o app fora do Docker)

📦 2. Estrutura do Projeto
├── app/
│   ├── Dockerfile
│   ├── index.js
│   └── package.json
├── deploy/
│   ├── docker-compose.yml
│   ├── prometheus.yml
│   └── grafana/
│       └── provisioning/
│           ├── datasources/
│           │   └── prometheus.yml
│           └── dashboards/
│               ├── dashboards.yaml
│               └── dashboard.json
└── README.md

▶️ 3. Como Executar a Aplicação

Toda a stack pode ser iniciada usando apenas Docker Compose.

📌 Passo 1 — Acesse a pasta deploy/:
cd deploy

📌 Passo 2 — Suba toda a stack:
docker-compose up -d --build


Esse comando irá iniciar:

metrics-demo-app (Node.js)

Prometheus

Grafana

🔍 4. Validando a Execução
✔️ Aplicação Node.js

Acesse:

http://localhost:5000/hello

✔️ Métricas expostas

Acesse:

http://localhost:5000/metrics


Você verá algo como:

http_requests_total{status_code="200"} 1423
logged_in_users 540
...

📈 5. Acessando o Prometheus

Abra seu navegador em:

http://localhost:9090


Execute uma consulta, por exemplo:

rate(http_requests_total[1m])


Se valores forem exibidos, o Prometheus está coletando as métricas corretamente.

📊 6. Acessando o Grafana

Abra o Grafana em:

http://localhost:3000

Login padrão:

Usuário: admin

Senha: admin

O dashboard já é carregado automaticamente, pois foi provisionado.

Dashboard incluído:

Requests por status code

Total de usuários logados

Tempo de resposta (p95)

📁 7. Onde está o dashboard?

O dashboard exportado está em:

deploy/grafana/provisioning/dashboards/dashboard.json


Ele é carregado automaticamente ao iniciar o Grafana.

🛑 8. Como parar os serviços

Na pasta deploy/ execute:

docker-compose down


Para remover volumes também:

docker-compose down -v
