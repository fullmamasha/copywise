<p align="center">
  <img src="assets/banner.png" alt="The word copywise selected like text on a phone, with an edit menu below offering Copy and Rewrite." width="100%">
</p>

<p align="center">
  <b>A UX writing skill for coding agents.</b><br>
  Copywise reads what a button actually does, then writes the words people see in your interface.<br>
  English, Russian, Ukrainian, and nine more European languages.
</p>

<p align="center">
  <a href="LICENSE"><img alt="MIT License" src="https://img.shields.io/badge/license-MIT-E4572E"></a>
  <a href="https://agentskills.io"><img alt="Agent Skills format" src="https://img.shields.io/badge/format-Agent%20Skills-1B1B1F"></a>
  <a href="#install"><img alt="Works with Claude Code, Codex, Cursor, Copilot, Gemini CLI" src="https://img.shields.io/badge/works%20with-Claude%20Code%20%7C%20Codex%20%7C%20Cursor%20%7C%20Copilot%20%7C%20Gemini-6E6A64"></a>
  <a href="https://github.com/fullmamasha/copywise/stargazers"><img alt="GitHub stars" src="https://img.shields.io/github/stars/fullmamasha/copywise?style=flat&color=E4572E"></a>
</p>

<p align="center">
  <a href="#install">Install</a>&nbsp;&nbsp;&nbsp;
  <a href="#see-the-difference">See the difference</a>&nbsp;&nbsp;&nbsp;
  <a href="#use-it">Use it</a>&nbsp;&nbsp;&nbsp;
  <a href="#the-agent-doesnt-see-copywise">Troubleshooting</a>
</p>

---

Agents write interface text the way they write everything else: “Get started”, “Something went wrong”, “Unlock powerful collaboration”. The words sound fine and tell the person nothing. Copywise gives your agent the habits of a product writer:

- **It reads the code before naming a button.** If the handler opens a review screen, the label says “Review order”. If it charges the card, it says so and shows the amount.
- **It refuses to invent facts.** A network timeout is not a failed payment. A send request is not a delivered email. No fake countdowns, no made-up “3× more leads”.
- **It writes natively in the interface language.** Form of address, the reader’s unknown gender, plural forms, case in variables, and each language’s typography, instead of an English draft translated line by line.

## See the difference

Each row pairs a line agents often write with what Copywise writes for the same screen.

### <img src="https://github.githubassets.com/images/icons/emoji/unicode/1f1fa-1f1f8.png" width="22" height="22" alt=""> English

| What agents usually write | What Copywise writes | Because |
| --- | --- | --- |
| 🚀 Unlock the full potential of your workflow | Assign tasks and see what’s overdue | The screen is a task board with owners and due dates |
| Success! Your changes have been saved successfully! 🎉 | Changes saved | Saving is routine, so the result is enough |
| Oops! Something went wrong. Please try again later. | We couldn’t load your orders. **Reload** | The list request failed and reloading is safe |
| Are you sure you want to proceed? **Yes** / **No** | Delete “Spring catalog”? Its public link will stop working. **Keep catalog** / **Delete catalog** | Deleting breaks a shared link and cannot be undone |
| Fast. Simple. Secure. | Turn tracked hours into an invoice | The app builds invoices from time entries |

### <img src="https://github.githubassets.com/images/icons/emoji/unicode/1f1f7-1f1fa.png" width="22" height="22" alt=""> Русский

| What agents usually write | What Copywise writes | Because |
| --- | --- | --- |
| Откройте для себя мир вкусных возможностей! | Выберите ужины, и мы соберём список покупок | The app builds the list from the chosen recipes |
| Саша пригласил вас в проект | Саша приглашает вас в проект | Sasha can be anyone, and the present tense doesn’t guess the gender |
| 5 рецепта | 5 рецептов | Russian needs one, few, and many forms. A catalog copied from English has two |
| Произошла ошибка. Повторите попытку позже | Не удалось загрузить заказы. **Обновить** | Names what failed and offers a safe retry |

### <img src="https://github.githubassets.com/images/icons/emoji/unicode/1f1fa-1f1e6.png" width="22" height="22" alt=""> Українська

| What agents usually write | What Copywise writes | Because |
| --- | --- | --- |
| Ваш запит був успішно відправлений! | Заявку надіслано | The «-но» form is shorter and drops a Russian calque |
| Вітаємо, Олександр! | Вітаємо, Олександре! | Direct address takes the vocative case |
| Невірний пароль | Неправильний пароль | «Невірний» is a Russian calque. In Ukrainian «вірний» means loyal |
| Сталася помилка | Не вдалося зберегти рецепт | Names what failed instead of announcing an error |

### <img src="https://github.githubassets.com/images/icons/emoji/unicode/1f1e9-1f1ea.png" width="22" height="22" alt=""> Deutsch

| What agents usually write | What Copywise writes | Because |
| --- | --- | --- |
| Kaufen | Zahlungspflichtig bestellen | German law requires the order button to state the payment obligation |
| Ein Fehler ist aufgetreten. | Die Zahlung konnte nicht bestätigt werden. | A timeout doesn’t prove the payment failed |

### <img src="https://github.githubassets.com/images/icons/emoji/unicode/1f1eb-1f1f7.png" width="22" height="22" alt=""> Français

| What agents usually write | What Copywise writes | Because |
| --- | --- | --- |
| Bienvenu(e) sur votre espace! | Bienvenue sur votre espace ! | «Bienvenue» fits any reader, and French puts a narrow non-breaking space before «!» |
| L’application supporte le mode sombre | L’application prend en charge le mode sombre | «Supporter» in this sense is an English calque |

Polish, Spanish, Italian, Portuguese, Czech, Dutch, and Swedish follow the same approach. See [European languages](skills/copywise/references/european-languages.md).

## Install

| Your agent | Fastest route |
| --- | --- |
| Claude Code | `/plugin install copywise --marketplace fullmamasha/copywise` |
| Codex | `$skill-installer install https://github.com/fullmamasha/copywise/tree/main/skills/copywise` |
| Cursor, GitHub Copilot, Gemini CLI, OpenCode, Windsurf, and others | `npx skills@1.9.0 add fullmamasha/copywise --skill copywise -g -y --copy` |
| Claude.ai and Claude Desktop | Upload [copywise.zip](https://github.com/fullmamasha/copywise/releases/latest/download/copywise.zip) in **Customize → Skills** |

<details>
<summary><b>Claude Code</b></summary>

Run this inside Claude Code 2.1.275 or later:

```text
/plugin install copywise --marketplace fullmamasha/copywise
```

On an older version, add the marketplace first:

```text
/plugin marketplace add fullmamasha/copywise
/plugin install copywise@copywise
```

Claude uses the skill on its own when you build or edit interface text. To call it directly, type `/copywise:copywise`. Plugin skills always carry the plugin name as a prefix.

</details>

<details>
<summary><b>Codex</b></summary>

Type this in a Codex session:

```text
$skill-installer install https://github.com/fullmamasha/copywise/tree/main/skills/copywise
```

The installer puts the skill in `~/.codex/skills/copywise`. Start a new session if Codex does not list it right away.

</details>

<details>
<summary><b>Cursor, GitHub Copilot, Gemini CLI, OpenCode, Windsurf, and other agents</b></summary>

With Node.js 22.20 or later:

```sh
npx skills@1.9.0 add fullmamasha/copywise --skill copywise -g -y --copy
```

`-g` installs the skill for your user, so every project sees it. Without `-g`, the skill lands only in the folder where you ran the command. `--copy` writes real files instead of links, which avoids link problems on Windows. The command also covers Claude Code and Codex if they are installed.

Gemini CLI can also install from GitHub directly:

```sh
gemini skills install https://github.com/fullmamasha/copywise.git --path skills/copywise
```

</details>

<details>
<summary><b>Claude.ai and Claude Desktop</b></summary>

1. Download [copywise.zip](https://github.com/fullmamasha/copywise/releases/latest/download/copywise.zip) from the latest release.
2. Open **Customize → Skills**, choose **+**, then **Upload a skill**.
3. Select the ZIP and turn Copywise on.

</details>

<details>
<summary><b>Manual install</b></summary>

Copy the [`skills/copywise`](skills/copywise) folder, not the whole repository, into one of these folders. `SKILL.md` must end up directly inside a folder named `copywise`.

| Agent | For all your projects | For one project |
| --- | --- | --- |
| Claude Code | `~/.claude/skills/copywise` | `.claude/skills/copywise` |
| Codex | `~/.agents/skills/copywise` | `.agents/skills/copywise` |
| Cursor | `~/.cursor/skills/copywise` | `.cursor/skills/copywise` |
| GitHub Copilot in VS Code | `~/.copilot/skills/copywise` | `.github/skills/copywise` |
| Gemini CLI | `~/.gemini/skills/copywise` | `.gemini/skills/copywise` |
| OpenCode | `~/.config/opencode/skills/copywise` | `.opencode/skills/copywise` |

Cursor, Copilot, Gemini CLI, and OpenCode also read `.agents/skills`, so one copy there serves all of them. Claude Code does not read `.agents/skills`.

If your agent has no skill support, add this to its instructions with the real path: *Before writing interface text, read `path/to/copywise/SKILL.md` and follow it.*

</details>

## Use it

Copywise starts on its own when the agent writes or edits text people see in a product. To make that dependable on feature work, add one line to your project instructions (`CLAUDE.md`, `AGENTS.md`, or your agent’s rules file):

> Use Copywise whenever you create or change text that a person sees in the interface.

Then give it a real task. Name the voice or the interface language when it differs from the project.

**Build from an idea**

> Build a saved-recipes screen for a cooking app. The first recipe is saved from the recipe browser. Use Copywise. Keep it playful and write the interface in Russian.

**Edit a real flow**

> Use Copywise to review our checkout. Trace both buttons on the review screen. Rewrite anything that leaves shoppers unsure when they will be charged. Keep the existing locale keys.

**Audit a locale file**

> Використай Copywise. Перевір locales/uk.json і виправ рядки, що звучать неприродно. Ключі та змінні не змінюй.

**Write a landing page**

> Use Copywise for a contractor lead service. Contractors choose trades and ZIP codes. The main action opens a partner application. Use a business voice and only the claims in this brief.

Copywise keeps the product’s existing terms and form of address. Four voice profiles cover playful, modern and youthful, business, and financial products, and a playful product still handles a billing problem plainly. When a fact is missing, it writes the strongest accurate line and lists the open question for you.

## The agent doesn’t see Copywise

1. **Check the folder.** `SKILL.md` must sit at `<skills folder>/copywise/SKILL.md`. Copying the whole repository gives `copywise/skills/copywise/SKILL.md`, which agents do not find.
2. **Check the scope.** Without `-g`, `npx skills add` installs into the folder where you ran it. Run it again with `-g`, or run it from the project you open in the agent.
3. **Check the agent’s folder.** Claude Code reads `.claude/skills` and `~/.claude/skills` only. A copy in `.agents/skills` serves Codex, Cursor, and Gemini but not Claude.
4. **Reload.** Claude Code: `/reload-skills`, or `/reload-plugins` for the plugin. Gemini CLI: `/skills reload`. Codex and Cursor: restart. Copilot: start a new chat.
5. **In Claude Code, look for the prefix.** The plugin version is `/copywise:copywise`, not `/copywise`.

Still stuck? [Open an issue](https://github.com/fullmamasha/copywise/issues) with your agent, its version, and where the files ended up.

## What’s inside

| File | What it covers |
| --- | --- |
| [`SKILL.md`](skills/copywise/SKILL.md) | The workflow: read the product, trace each action, write the screen, review, and deliver |
| [Voice and product categories](skills/copywise/references/voice.md) | Four voice profiles, category defaults, and tone shifts inside one flow |
| [Interface patterns](skills/copywise/references/patterns.md) | Buttons, forms, empty states, errors, dialogs, notifications, consent, cancellation |
| [Conversion writing](skills/copywise/references/conversion.md) | Landing pages, pricing, and checkout without invented claims |
| [Reading, typography, and localization](skills/copywise/references/reading.md) | Layout, accessibility, plurals, currency formats |
| [English](skills/copywise/references/english-product-writing.md) | US and UK spelling, capitalization, contractions, dates, and verbs for common actions |
| [Russian](skills/copywise/references/russian-product-writing.md) and [Ukrainian](skills/copywise/references/ukrainian-product-writing.md) | Address, gender, case in variables, plurals, typography, and a casebook. The Ukrainian guide also lists common Russian calques |
| [European languages](skills/copywise/references/european-languages.md) | German, French, Spanish, Italian, Portuguese, Polish, Czech, Dutch, and Swedish |

The [research notes](docs/research.md) link each editorial decision to published guidance.

## Tested with evals

The [evals](evals/README.md) folder holds 22 cases with checkable statements, from a payment timeout to Ukrainian calques and French spacing. With Claude Code 2.1.269 or later, run them from the repository root:

```sh
claude plugin eval . --scaffold --allow-tools Write,Edit --runs 1
```

Each run is a billed model call. Narrow it with `--case 'uk-*'`.

## Contributing

The most useful contribution is a string Copywise got wrong. [Open an issue](https://github.com/fullmamasha/copywise/issues) with the brief, what the agent wrote, and what a good line would say. Native speakers who can review a language reference are especially welcome. Changes go through pull requests.

---

<p align="center">
  Made by <a href="https://github.com/fullmamasha">@fullmamasha</a> for designers and developers who care about the words in their products.<br>
  Free under the <a href="LICENSE">MIT License</a>. If Copywise helped, a star helps other people find it.
</p>
