---
title: Yu-Gi-Oh! Chains and Priority Explained: The 2010 Rules
date: 2026-12-08
description: How Chains, Spell Speed and priority work under the April 2010 rules that Edison format uses, with one Chain walked through step by step.
cards: edison/Heavy Storm | edison/Dust Tornado | edison/Solemn Judgment
---
Two rules decide the order things happen in a duel: what happens when both players respond to each other, and who gets to act first. Here is how both work under the April 2010 rules that Edison format uses.

## What a Chain is

When a card or effect is activated, the other player can answer with a card of their own. The answers stack up into a **Chain**. The first card is Chain Link 1, the answer to it is Chain Link 2, and so on.

When neither player wants to add anything, the Chain resolves **backwards**. The last card added happens first, and Chain Link 1 happens last.

## Spell Speed: what can answer what

Every card and effect has a Spell Speed. It decides what it can respond to.

| Spell Speed | Cards | Can respond to |
|---|---|---|
| 1 | Normal, Equip, Continuous, Field and Ritual Spells; Ignition, Trigger and Flip effects | Nothing. It can only start a Chain. |
| 2 | Normal and Continuous Traps, Quick-Play Spells, Quick Effects | Spell Speed 1 or 2 |
| 3 | Counter Traps | Anything. Only another Counter Trap can answer it. |

## One Chain, step by step

It is your Main Phase. You have 8000 LP and a **Solemn Judgment** you Set on an earlier turn. Your opponent has a **Dust Tornado** they Set on an earlier turn.

1. **Chain Link 1:** you activate **Heavy Storm**. It is Spell Speed 1, so it can start a Chain but could never answer one.
2. **Chain Link 2:** your opponent answers with Dust Tornado, a Spell Speed 2 Trap, aimed at your Set Solemn Judgment.
3. **Chain Link 3:** you answer with Solemn Judgment. It is a Counter Trap, Spell Speed 3, so your opponent could only respond with another Counter Trap. They have none.

Now the Chain resolves from the top:

- **Link 3:** you pay half your LP (down to 4000). Solemn Judgment negates Dust Tornado's activation and destroys it.
- **Link 2:** Dust Tornado was negated, so nothing happens.
- **Link 1:** Heavy Storm resolves and destroys every Spell and Trap still on the field.

Because the last card resolves first, a late answer like Solemn acts before the cards under it.

## Priority: who acts first

The **turn player** always gets the first chance to act in each phase and step. They also get the first chance to respond right after one of their own cards is activated. When the turn player moves to the next phase, the chance passes to the opponent, who can still say "before you leave this phase, I activate this".

### Ignition priority, a 2010 rule

In Edison, right after you summon a monster, if the summon did not start a Chain, you can activate that monster's **Ignition Effect** as Chain Link 1 before your opponent can respond.

So if you Special Summon **Chaos Sorcerer** and nothing triggers, you can banish a monster with it first. Your opponent can still chain **Bottomless Trap Hole** after that, but your effect is already on the Chain and still resolves.

You lose that window if the summon itself starts a Chain. Use **Sangan** as Synchro Material, for example, and Sangan's effect triggers and starts a Chain, so your new Synchro can't go first.

## Effects that trigger together

When several Trigger Effects activate at the same moment, they go on one Chain in this order:

1. The turn player's mandatory effects
2. The opponent's mandatory effects
3. The turn player's optional effects
4. The opponent's optional effects

Tribute Sangan to summon **Caius the Shadow Monarch** and both effects trigger at once. Both are mandatory and both are yours, so they share the first group on the same Chain.

### Missing the timing

An optional effect worded "**When** ... you can" can miss its timing if something else happened last. An effect worded "**If**" never misses its timing. Read each card's wording.

## What can't be chained to

Summoning, Tributing, changing a position and paying a cost are not activations, so nothing can be chained to them. Cards that negate the summon itself, like Solemn Judgment, are the exception.

## Learn more

Every 2010 timing rule is on our [Rules page](/edison/rules/), with this topic in the [Chains section](/edison/rules/chains/). The course covers Chains from scratch in [Chains and Priority](/edison/lessons/0-6-chains-and-priority/) and the finer timing in [Lesson 10](/edison/lessons/10-rules-timing-and-old-card-text/).

## Sources

- Official Rulebook, version 7.0 (Konami, 2009), hosted on [edisonformat.net](https://edisonformat.net/rules/rulebook): Chains, Chain Links, Spell Speed, priority, and what can't be chained to, as summarized on this site's Rules page.
- [Time Wizard Rulings](https://timewizzardrulings.vercel.app/), Edison rules 6 and 7: ignition priority after a summon, and the order of effects that trigger together.
- Learn Retro Edison lesson 10: the Chaos Sorcerer, Bottomless Trap Hole and Sangan examples, and missing the timing.
- Card effects: each card's Edison text on this site's card pages (edisonformat.net card data).
