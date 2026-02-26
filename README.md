
# 📘 Gerador de Tabuada com Laço `for` – JavaScript

Projeto educacional desenvolvido para demonstrar, de forma prática, a utilização do **laço de repetição `for` em JavaScript**, combinado com operadores de atribuição e manipulação do DOM.

O sistema gera automaticamente a tabuada de um número digitado pelo usuário.

---

## 🎯 Objetivo

Este projeto tem como finalidade:

* Demonstrar o funcionamento do laço `for`
* Aplicar operadores de atribuição (`*=`, `+=`)
* Trabalhar com repetição controlada
* Manipular elementos do DOM
* Gerar conteúdo dinâmico no HTML
* Reforçar lógica matemática básica

---

## 🧠 Conceito Principal: Laço `for`

O laço `for` é utilizado quando sabemos exatamente quantas vezes queremos repetir uma ação.

Estrutura básica:

```javascript
for (inicialização; condição; incremento) {
    // código a ser repetido
}
```

---

## 💻 Funcionamento do Sistema

O usuário:

1. Digita um número
2. Clica no botão "Gerar Tabuada"
3. O sistema calcula automaticamente a tabuada de 1 até 10
4. O resultado é exibido na tela

---

## 🔎 Estrutura Principal do Código

### ✔ Captura do valor digitado

```javascript
let n = Number(document.getElementById("numTabuada").value);
```

---

### ✔ Laço de repetição

```javascript
for (let i = 1; i <= 10; i++) {
```

O contador `i`:

* Começa em 1
* Vai até 10
* Incrementa de 1 em 1

---

### ✔ Uso de operador de atribuição com multiplicação

```javascript
resultado *= i;
```

Equivale a:

```javascript
resultado = resultado * i;
```

---

### ✔ Uso de operador de atribuição com soma

```javascript
conteudo += n + " x " + i + " = " + resultado + "<br>";
```

Isso permite acumular o texto sem apagar o conteúdo anterior.

---

### ✔ Exibição no HTML

```javascript
display.innerHTML = conteudo;
```

O conteúdo é inserido dinamicamente na página.

---

## 🧮 Exemplo de Execução

Se o usuário digitar:

```
5
```

O sistema exibirá:

```
5 x 1 = 5
5 x 2 = 10
5 x 3 = 15
...
5 x 10 = 50
```

---

## 🛠️ Tecnologias Utilizadas

* HTML5
* JavaScript (Vanilla JS)
* Laço `for`
* Operadores de atribuição
* Manipulação do DOM

---

## 📚 Conceitos Trabalhados

* Estruturas de repetição
* Controle de fluxo
* Operadores de atribuição
* Conversão de tipos com `Number()`
* Criação dinâmica de conteúdo
* Organização lógica do código



---




## 👩‍💻 Autora

Paolla Paula Veronez

Estudante de desnvolvimento de sistemas

---

