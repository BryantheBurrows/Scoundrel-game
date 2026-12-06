(function (root) {
  'use strict';

  const rules = typeof module !== 'undefined' && module.exports ? require('./multiplayer.js') : root.ScoundrelMatches;
  const curses = ['weaken', 'thorns', 'dread'];

  function opponentTurn(match, random) {
    const side = match.sides.guest;
    if (match.mode === 'duel' && match.phase === 'choose' && !match.choices.guest) {
      rules.act(match, 'guest', { type: 'choose', card: Math.floor(random() * 3), boost: match.boosts.guest && random() < 0.35 }, random);
    } else if (match.mode === 'cursed' && match.phase === 'build' && side === 'monster') {
      rules.act(match, 'guest', { type: 'build', card: Math.floor(random() * 3), curse: curses[Math.floor(random() * curses.length)] }, random);
    } else if (match.mode === 'cursed' && match.phase === 'explore' && side === 'weapon') {
      const retreat = random() < 0.2;
      rules.act(match, 'guest', { type: 'explore', retreat, card: Math.floor(random() * 3), boost: !retreat && match.boosts.guest && random() < 0.5 }, random);
    }
  }

  function create(mode, side, random = Math.random) {
    const match = rules.createMatch(mode, side, random);
    rules.joinMatch(match, random);
    opponentTurn(match, random);
    return match;
  }

  function act(match, action, random = Math.random) {
    if (match.phase === 'result' && action.type === 'ready') rules.act(match, 'guest', { type: 'ready' }, random);
    rules.act(match, 'host', action, random);
    opponentTurn(match, random);
    return rules.view(match, 'host');
  }

  const api = { create, act, view: (match) => rules.view(match, 'host') };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.ScoundrelDemo = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);