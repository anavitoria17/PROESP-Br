# Relatório de Justificativa: Otimização de Interface para Avaliação PROESP-Br

![PROESP-Br Logo](https://via.placeholder.com/150x50?text=PROESP-Br) <!-- Placeholder para logo; substitua por imagem real se disponível -->

## Visão Geral

Este repositório contém a implementação de uma interface web modular de alta fidelidade para simular a coleta de dados da avaliação física conforme o Manual PROESP-Br (Projeto Esporte Brasil, versão 2021). O foco principal é aplicar princípios de Interação Humano-Máquina (IHM) para garantir eficiência, prevenção de erros e feedback imediato durante a digitação dos resultados.

O protótipo é dividido em três etapas sequenciais (páginas HTML separadas), utilizando localStorage para persistência de dados entre as etapas. Isso atende aos requisitos da proposta de trabalho, demonstrando conceitos como Lei de Fitts, Lei de Hick-Hyman, Feedback (Shneiderman), Prevenção de Erros, Princípios da Gestalt e Acessibilidade.

## Instalação

1. Clone o repositório:
   ```
   git clone https://github.com/seu-usuario/proesp-interface.git
   ```
2. Abra o arquivo `step1.html` em um navegador moderno (recomendado: Chrome ou Firefox).
3. Navegue pelas etapas usando os botões "Próximo" e "Voltar".

Não há dependências externas; o projeto usa HTML5, CSS3 e JavaScript vanilla.

## Uso

- **Etapa 1 (step1.html)**: Identificação e Triagem. Preencha dados pessoais e responda ao PAR-Q.
- **Etapa 2 (step2.html)**: Antropometria. Insira medidas corporais; o IMC é calculado automaticamente.
- **Etapa 3 (step3.html)**: Testes Motores. Registre resultados dos testes físicos; finalize para ver confirmação.

Os dados são salvos temporariamente no localStorage do navegador. Para reiniciar, limpe o armazenamento local.

## Tecnologias Utilizadas

- **HTML5**: Estrutura semântica para formulários e agrupamentos (ex: `<fieldset>`, `<legend>`).
- **CSS3**: Estilos para layout responsivo, feedback visual (cores semânticas) e aplicação de princípios como Gestalt (espaçamento e proximidade).
- **JavaScript (ES6+)**: Validações dinâmicas, cálculos (ex: IMC), eventos (blur, change, submit) e gerenciamento de estado via localStorage.
- **Sem Frameworks**: Implementação pura para atender aos requisitos de código-fonte limpo.

## Autores

- **Autor 1: [Ana Vitória Chaves Pereira]**: Responsável pelo design de interface, implementação de validações e justificativa de IHM.
- **Autor 2: [Iury de Oliveira]**: Professor e orientador.

Contato: [seu.email@example.com]  
Instituição: [Nome da Universidade ou Curso]  
Data: Dezembro 2025

## Licença

Este projeto atualmente se encontra livre de licenças 

## Aplicação Geral de Princípios de IHM

O design segue os requisitos teóricos obrigatórios da proposta:

- **Lei de Fitts**: Botões como "Próximo", "Voltar" e "Finalizar" possuem padding amplo (15px 25px) e são posicionados no rodapé da tela, facilitando cliques/toques rápidos. Inputs e labels têm altura e cursor indicativos para aumentar a área de interação.
- **Lei de Hick-Hyman**: O fluxo é segmentado em três páginas HTML distintas, reduzindo opções por tela (máximo 5-7 campos por etapa), minimizando tempo de decisão e sobrecarga cognitiva.
- **Feedback Informativo (Shneiderman)**: Validações ocorrem no evento 'blur' para resposta imediata. Mensagens explicam erros (ex: "Valor deve ser positivo") e usam cores semânticas (vermelho para erro, verde para sucesso).
- **Prevenção de Erros**: Inputs 'number' com atributos 'step' e 'min=0' limitam entradas inválidas. Campos obrigatórios (radios) evitam omissões. O PAR-Q exibe alerta dinâmico se "Sim", prevenindo riscos sem interromper o fluxo.
- **Princípios da Gestalt**: Campos relacionados são agrupados em `<fieldset>` com `<legend>`, usando proximidade e similaridade para clareza visual. Espaçamento consistente cria hierarquia.
- **Acessibilidade**: Labels vinculadas via 'for=id'. Foco em inputs via teclado (Tab). Contraste de cores atende WCAG (texto escuro em fundo claro). Testado implicitamente para navegação sem mouse.
- **Modularidade**: Etapas em arquivos HTML/JS separados (pasta 'scripts'), com CSS compartilhado, facilitando manutenção e escalabilidade.

## Justificativas por Campo/Etapa

A seguir, explicação campo por campo, ligando o design aos princípios de IHM e ao Manual PROESP-Br (versão 2021), que define as medidas e testes (ex: página 6 lista Massa Corporal, Estatura, etc.).

### Etapa 1: Identificação e Triagem (step1.html e step1.js)

Esta etapa coleta dados iniciais para triagem, conforme seção 5 do manual (Realizando as Medidas).

- **Nome Completo (input type="text")**: Validação no blur verifica comprimento mínimo de 3 caracteres (prevenção de erros). A borda vermelha e mensagem "Deve ter pelo menos 3 caracteres" fornecem feedback imediato (Shneiderman), destacando o erro visualmente (percepção de cores). Atende Gestalt pela proximidade com outros campos pessoais.
- **Data de Nascimento (input type="date")**: O tipo 'date' previne formatos inválidos (prevenção de erros). Feedback no blur se vazio: mensagem e borda vermelha (Shneiderman). Facilita seleção via calendário, reduzindo tempo de decisão (Hick-Hyman).
- **Sexo Biológico (inputs type="radio")**: Labels clicáveis aumentam área de interação (Fitts). Validação verifica seleção obrigatória, com mensagem "Selecione uma opção" (feedback informativo). Agrupado visualmente (Gestalt: similaridade).
- **Nome da Escola/Turma (input type="text")**: Similar ao Nome Completo, valida comprimento para dados úteis (prevenção de erros). Borda vermelha e mensagem em caso de falha (Shneiderman).
- **PAR-Q Simplificado (inputs type="radio")**: Evento 'change' atualiza feedback dinâmico: alerta vermelho se "Sim" ("Atenção: Consulte um médico...") – prevenção de erros em contexto de saúde, sem bloquear (Shneiderman). Cores destacam risco (percepção).

### Etapa 2: Antropometria (step2.html e step2.js)

Baseado na seção 5.1 do manual (Medidas de Dimensão Corporal: Massa, Estatura, Envergadura).

- **Massa Corporal (Peso) (input type="number", step="0.1")**: Atributo 'step' restringe precisão a 0.1 kg, prevenindo erros de entrada (prevenção). Validação no blur para valores positivos, com borda vermelha e mensagem (Shneiderman). Aciona cálculo de IMC automaticamente (feedback).
- **Estatura (Altura) (input type="number", step="0.1")**: Similar, step=0.1 cm para precisão conforme manual. Borda azul no foco (feedback de interação). Contribui para IMC (Gestalt: campos próximos formam grupo antropométrico).
- **Envergadura (input type="number", step="0.1")**: Validação para positivo (prevenção de erros). Mensagem de erro vermelha (Shneiderman). Posicionado logicamente após altura (hierarquia visual).
- **IMC (Calculado) (input type="text", readonly)**: Calculado via JS (peso / (altura/100)^2). Feedback colorido: verde para normal, amarelo para sobrepeso, vermelho para obesidade (percepção de cores, Shneiderman). Exibe mensagem classificatória (ex: "Peso normal").
- **Feedback de Faixa (div)**: Cor de fundo dinâmica reforça classificação (Gestalt: similaridade por cor), informando usuário sem sobrecarga.

### Etapa 3: Testes Motores (step3.html e step3.js)

Alinhado à seção 5.3 do manual (Aplicando os Testes: Flexibilidade, Resistência, etc.).

- **Sentar e Alcançar (Flexibilidade) (input type="number", step="0.1")**: Step para cm com 1 decimal (precisão do manual). Validação para não negativo, borda vermelha em erro (Shneiderman). Agrupado com outros testes (Gestalt).
- **Resistência Abdominal (Repetições) (input type="number", step="1")**: Inteiro para contagem, min=0 (prevenção). Feedback imediato no blur (Shneiderman).
- **Arremesso de Medicineball (metros) (input type="number", step="0.01")**: Step para 2 decimais, conforme precisão sugerida. Borda vermelha em inválido (feedback).
- **Salto Horizontal (cm) (input type="number", step="0.1")**: Similar, valida não negativo (prevenção de erros).
- **Corrida de 20 Metros (segundos) (input type="number", step="0.01")**: Precisão para tempo, feedback visual (Shneiderman).
- **Teste do Quadrado (segundos) (input type="number", step="0.01")**: Validação no blur, mensagem clara.
- **Corrida de 6 Minutos (metros) (input type="number", step="1")**: Inteiro para distância, prevenção de decimais inválidos.

## Considerações Finais

O protótipo integra fielmente o Manual PROESP-Br, priorizando simplicidade e funcionalidade (citando Da Vinci: "A simplicidade é o grau máximo de sofisticação"). Testes manuais confirmam usabilidade; sugestões futuras incluem integração com backend para armazenamento persistente. Contribuições são bem-vindas via pull requests.

## Referências

- Manual PROESP-Br (2021). Disponível em: [www.proesp.ufrgs.br](http://www.proesp.ufrgs.br).
- Shneiderman, B. (2016). Designing the User Interface.
- Nielsen, J. (1993). Usability Engineering.

---