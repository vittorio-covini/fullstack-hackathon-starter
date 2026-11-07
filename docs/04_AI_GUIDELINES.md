# AI e IDE — linee guida comuni

## Libertà degli strumenti
Ogni partecipante sceglie IDE, plugin e modello AI. Nessun tool specifico è obbligatorio. Le istruzioni del repository prevalgono sulle preferenze personali per gli standard condivisi del progetto.

## Fonte di verità
`AGENTS.md` contiene regole trasversali per gli agenti. I documenti `docs/` approfondiscono Git, GitHub, release e setup. File `CLAUDE.md`, `GEMINI.md`, `.github/copilot-instructions.md`, `.cursor/rules/`, `.windsurf/rules/` sono adattatori brevi. Non tutti i tool caricano automaticamente `AGENTS.md` o leggono link ai file: verificare supporto/versione e, se necessario, fornire esplicitamente i documenti all'agente.

## Regole AI
- Lo sviluppatore è responsabile di ogni modifica generata dall'AI e deve poterla spiegare.
- Non autorizzare push su `main`/`develop`, auto-merge, tag release e comandi distruttivi agli agenti.
- Non inserire secrets, token o dati riservati in prompt, log o file versionati.
- L'AI non deve inventare risultati di test: dichiarare cosa è stato effettivamente eseguito.
- Preferire cambiamenti piccoli, testabili e compatibili con architettura e stile.
- Non introdurre dipendenze o cambiare stack senza discussione.
- Human review indipendente obbligatoria anche per PR create con AI.

## Skill
Le skill in `.agents/skills/` sono procedure riutilizzabili in formato `SKILL.md`. Il loro caricamento è specifico del tool. Dove un tool richiede un'altra posizione, usare adapter, symlink solo se supportati, o copia controllata generata; mai presumere compatibilità universale.

## Come lavorare con AI
1. Indicare issue/requisito e documenti architetturali.
2. Chiedere piano sintetico e rischi prima di modifiche grandi.
3. Riesaminare diff e comandi suggeriti.
4. Eseguire test con Docker e fare commit/PR come da standard.
5. Esplicitare nella PR se e come è stato usato AI, solo se la policy del team lo richiede; non includere prompt contenenti dati sensibili.
