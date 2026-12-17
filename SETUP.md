# Инструкция: как работать с проектом

## 1. Что нужно установить (один раз на каждой машине)

- **Git**: https://git-scm.com/download/win
- **Node.js LTS** (версия 20.19+ или 22.12+): https://nodejs.org

Проверка, что всё установлено:

```bash
git --version
node -v
npm -v
```

Если git ещё не настроен на этой машине, задайте автора коммитов:

```bash
git config --global user.name "nurbergenkenzhegaliyev-prog"
git config --global user.email "nurbergen.kenzhegaliyev@gmail.com"
```

## 2. Первый запуск на новой машине

```bash
git clone https://github.com/nurbergenkenzhegaliyev-prog/3d-well-model.git
cd 3d-well-model
npm install          # установка зависимостей (папка node_modules)
npm run build        # проверка: TypeScript + сборка
npm run dev          # запуск, откроется http://localhost:5173
```

Остановить dev-сервер: `Ctrl + C` в терминале.

> ⚠ Сборка `npm run build` ещё ни разу не запускалась: на первой машине
> `npm install` блокировал Kaspersky (см. раздел 5). При первом запуске на
> новой машине возможны ошибки TypeScript. Их нужно исправить.

## 3. Ежедневная работа

**Перед началом работы** заберите последние изменения с GitHub:

```bash
git pull
```

**После работы** сохраните изменения и отправьте их на GitHub:

```bash
git status                       # что изменилось
git add -A                       # добавить все изменения
git commit -m "Что сделано"      # сохранить с описанием
git push                         # отправить на GitHub
```

Правило: **pull перед работой, push после работы.** Тогда версии на разных
машинах не разойдутся.

Если вы изменили `package.json` или забрали чужие изменения в нём, ещё раз
выполните `npm install`.

## 4. Полезные команды

| Команда             | Что делает                                   |
| ------------------- | -------------------------------------------- |
| `npm run dev`       | запуск для разработки (http://localhost:5173) |
| `npm run build`     | проверка типов + сборка в папку `dist/`       |
| `npm run preview`   | просмотр собранной версии из `dist/`          |
| `npm run typecheck` | только проверка TypeScript                    |
| `git log --oneline` | история коммитов                              |
| `git diff`          | что именно изменилось в файлах                |

## 5. Если на машине Kaspersky и `npm install` не работает

Признак: `npm install` долго висит или выдаёт ошибку сертификата
(`UNABLE_TO_VERIFY_LEAF_SIGNATURE`, `SELF_SIGNED_CERT_IN_CHAIN`).

Причина: Kaspersky проверяет HTTPS-трафик и подменяет сертификаты своим.
Если его сертификат не установлен в Windows, npm не доверяет соединению.

Решения:

1. В Kaspersky: *Настройки → Сетевые параметры → Проверка защищённых
   соединений*. Переустановите сертификат или добавьте `registry.npmjs.org` в
   исключения. Если Kaspersky управляется централизованно, обратитесь к
   администратору.
2. Работайте на машине без такой проверки трафика.

Git и GitHub при этом работали нормально: clone, pull и push не затронуты.

## 6. Чего НЕ добавлять в git

Это уже прописано в `.gitignore`:

- `node_modules/`: зависимости, восстанавливаются через `npm install`;
- `dist/`: результат сборки;
- `.node/` и `node-v*-win-x64.zip`: portable-версия Node.js.
