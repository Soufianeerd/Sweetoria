# Skills d'agents retenus

Sources analysées : `anthropics/skills`, `VoltAgent/awesome-agent-skills`, `finfin/awesome-frontend-skills`, `latent-spaces/brag`, designmd.app. Seuls les skills utiles au projet sont retenus ; ils ne prennent pas le pas sur l'identité Sweetoria (`DESIGN.md` prime).

## Intégrés dans `.claude/skills/`
| Skill | Origine | Licence | Usage ici |
| --- | --- | --- | --- |
| `frontend-design` | anthropics/skills | Apache 2.0 | direction artistique : plan de jetons, refus des défauts génériques, une seule audace |
| `webapp-testing` | anthropics/skills | Apache 2.0 | méthode de test Playwright Python (`tests/test_site.py`) |
| `brag-slim` | latent-spaces/brag | MIT | vidéo de présentation commerciale (à lancer : `/brag-slim`) |

## Appliqués comme référentiels (non copiés)
| Skill | Origine | Installation | Ce qui a été appliqué |
| --- | --- | --- | --- |
| Impeccable (`frontend-design` enrichi) | pbakaus/impeccable | `npx skills add pbakaus/impeccable --skill frontend-design` | anti-patterns typographiques et de couleur |
| UI/UX Pro Max | nextlevelbuilder/ui-ux-pro-max-skill | `npx skills add nextlevelbuilder/ui-ux-pro-max-skill` | zones tactiles ≥ 44 px, hiérarchie, contrastes |
| UI Animation | mblode/agent-skills | `npx skills add mblode/agent-skills --skill ui-animation` | transform/opacity uniquement, reduced-motion |
| Web Design Reviewer | github/awesome-copilot | `npx skills add github/awesome-copilot --skill web-design-reviewer` | revue visuelle par captures |
| Web Quality | addyosmani/web-quality-skills | `npx skills add addyosmani/web-quality-skills` | Lighthouse, Core Web Vitals, WCAG 2.2 |
| Playwright Best Practices | currents-dev/playwright-best-practices-skill | `npx skills add currents-dev/playwright-best-practices-skill` | assertions web-first, attentes explicites |

Les skills tiers ont été lus, pas exécutés : aucun script tiers n'a tourné dans le projet.

## DESIGN.md
Le fichier `DESIGN.md` suit l'esprit de designmd.app : un document unique, lisible par les agents, qui fixe couleurs, typographie, composants et interdits.
