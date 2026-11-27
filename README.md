# Projeto — Testes e Qualidade de Software

> 🚧 **Status do projeto: EM DESENVOLVIMENTO**
>
> O projeto ainda não foi concluído. Algumas etapas da atividade estão em andamento, incluindo a implementação e execução dos testes automatizados.

## 📌 Sobre o projeto

Este repositório contém o projeto desenvolvido para a atividade avaliativa AV2 da disciplina **Engenharia de Requisitos, Teste e Qualidade de Software**.

O objetivo é dar continuidade ao projeto desenvolvido na disciplina de HTML, implementando novas funcionalidades com JavaScript e aplicando testes automatizados para avaliar o funcionamento e o desempenho da aplicação.

## 🎯 Objetivos

- Implementar, no mínimo, três novas funcionalidades utilizando JavaScript.
- Desenvolver e executar testes de carga e de estresse.
- Aplicar testes de regressão e integração.
- Analisar os resultados obtidos durante a execução dos testes.
- Organizar e documentar os scripts de teste no código-fonte do projeto.

## 🛠️ Tecnologias e ferramentas

- **HTML5:** estruturação das páginas.
- **CSS3:** estilização e apresentação visual.
- **JavaScript:** implementação das funcionalidades.
- **Grafana k6:** execução dos testes de carga e estresse.
- **Playwright:** ferramenta prevista para automação dos testes de navegador.
- **Visual Studio Code:** ambiente de desenvolvimento.

## 🧪 Testes automatizados

### 1. Testes de desempenho — Grafana k6

Foram desenvolvidos scripts utilizando o Grafana k6 para avaliar o comportamento da aplicação diante de diferentes níveis de acesso.

**Teste de carga (`teste-carga.js`)**

Avalia o comportamento da aplicação com uma quantidade definida de usuários virtuais durante um período determinado.

**Teste de estresse (`teste-estresse.js`)**

Aumenta progressivamente a quantidade de usuários virtuais, permitindo observar como a aplicação e o servidor respondem ao aumento da carga.

Os resultados são analisados considerando métricas como:

- Quantidade de requisições HTTP.
- Tempo de resposta.
- Percentual de requisições com falha.
- Verificações bem-sucedidas.
- Quantidade de usuários virtuais.

### 2. Testes de regressão

**Status: Implementado**

O teste de regressão verifica se o conteúdo, os menus e as funcionalidades principais continuam presentes.

**Teste de regressão (`teste-regressao.js`)**

Valida o título da página, os quatro menus e os controles de interação, com 50 usuários virtuais durante 1 minuto.

### 3. Testes de integração

**Status: Implementado**

O teste de integração verifica o funcionamento conjunto entre a página HTML, seus estilos, seu JavaScript e suas imagens.

**Teste de integração (`teste-integracao.js`)**

Faz requisições para o HTML, CSS, JavaScript e as duas imagens, com 70 usuários virtuais durante 1 minuto.

## ▶️ Execução dos testes de desempenho

É necessário ter o Grafana k6 instalado e o projeto em execução por meio de um servidor local, como o Live Server.

No terminal, estando na pasta principal do projeto, execute:

**Teste de carga:**

```bash
k6 run projeto/tests/performance/teste-carga.js
```

**Teste de estresse:**

```bash
k6 run projeto/tests/performance/teste-estresse.js
```

**Teste de regressão:**

```bash
k6 run projeto/tests/performance/teste-regressao.js
```

**Teste de integração:**

```bash
k6 run projeto/tests/performance/teste-integracao.js
```

Se o projeto estiver publicado ou executado em outra porta ou endereço, use o parâmetro `BASE_URL`:

```bash
k6 run -e BASE_URL=http://127.0.0.1:5500/Whendel-Lisa-main projeto/tests/performance/teste-regressao.js
```

Os resultados são apresentados diretamente no terminal após a execução. Os testes verificam respostas HTTP e não simulam cliques no navegador.

## 📊 Resultados dos testes

Os resultados obtidos durante a execução dos testes são registrados por meio de capturas de tela, permitindo documentar e comparar o comportamento da aplicação em diferentes cenários.

As evidências devem ser armazenadas em `projeto/tests/resultados/`, organizadas por tipo de teste. Os prints de regressão e integração ficam, respectivamente, em `teste regressao/` e `teste integracao/`.

## 🎓 Contexto acadêmico

**Disciplina:** Engenharia de Requisitos, Teste e Qualidade de Software  
**Atividade:** Avaliativa AV2  
**Curso:** Análise e Desenvolvimento de Sistemas

Projeto desenvolvido como atividade acadêmica, com o objetivo de aplicar conhecimentos de desenvolvimento web e práticas de teste de software.

---

*Projeto em desenvolvimento. Este README será atualizado conforme novas etapas forem concluídas.*
