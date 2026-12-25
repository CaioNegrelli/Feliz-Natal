# 🎄 Presente de Natal — Luiza Beduski

Site interativo feito com amor por **Caio Negrelli**.

---

## 📁 Estrutura de pastas

```
natal/
├── index.html
├── assets/
│   ├── css/style.css
│   ├── js/
│   │   ├── app.js           ← orquestrador principal
│   │   ├── neve.js          ← animação de neve
│   │   ├── memoria.js       ← jogo da memória
│   │   ├── quebracabeca.js  ← puzzle 3x3
│   │   ├── coracoes.js      ← chuva de corações
│   │   ├── constelacao.js   ← conecte as estrelas
│   │   └── final.js        ← carta, countdown, galeria
│   └── fotos/
│       ├── memoria/         ← 8 fotos para o jogo da memória
│       ├── quebracabeca/    ← 1 foto para o puzzle
│       └── galeria/         ← fotos da galeria final
```

---

## 📸 Fotos — o que colocar onde

### Jogo da Memória (`assets/fotos/memoria/`)
Coloque **8 fotos** com os nomes:
```
foto1.jpg  foto2.jpg  foto3.jpg  foto4.jpg
foto5.jpg  foto6.jpg  foto7.jpg  foto8.jpg
```
Depois abra `assets/js/memoria.js` e atualize o campo `legenda` de cada foto com uma descrição.

### Quebra-Cabeça (`assets/fotos/quebracabeca/`)
Coloque **1 foto** com o nome exato:
```
quebracabeca.jpg
```
(A foto dos dois rindo com o sol nascendo — a mais especial 💛)

### Galeria Final (`assets/fotos/galeria/`)
Coloque suas fotos com os nomes:
```
galeria1.jpg  galeria2.jpg  galeria3.jpg
galeria4.jpg  galeria5.jpg  galeria6.jpg
```
Depois abra `assets/js/final.js` e atualize o campo `legenda` de cada foto.

---

## 🚀 Como colocar no ar (GitHub Pages)

1. Crie um repositório no GitHub (pode ser privado ou público)
2. No terminal, dentro da pasta `natal/`:
```bash
git init
git add .
git commit -m "🎄 Presente de Natal para Luiza"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/NOME_DO_REPO.git
git push -u origin main
```
3. No GitHub: **Settings → Pages → Source: Deploy from branch `main` → Save**
4. Em 2 minutos o link `https://SEU_USUARIO.github.io/NOME_DO_REPO` está no ar

---

## 🔑 Senha de entrada
`amorzinho`
Dica exibida no site: *"não podemos nos chamar assim em público"*

## 📅 Data do reencontro no countdown
`03/01/2027` — atualize em `assets/js/app.js` se mudar.

---

## 🎮 Sequência dos jogos
1. 🃏 Jogo da Memória (8 pares de fotos)
2. 🧩 Quebra-Cabeça 3×3
3. ❤️ Chuva de Corações (coletar 30 em 30 segundos)
4. ⭐ Constelação (conectar 10 estrelas formando um coração)
5. 💌 Surpresa Final (carta + countdown + galeria + mapa)

---

Feito com ❤️ — Natal 2024
