(() => {
  const root = document.querySelector('[data-figure="duel"]');
  if (!root) return;
  const choices = ['THH','HHH','HTH','THT','TTH','HHT','TTT','HTT'];
  let round = 0, player = 'TTH';
  const buttons = root.querySelectorAll('[data-player] button');
  const single = root.querySelector('[data-single]');
  const run = root.querySelector('[data-run]');
  const result = root.querySelector('output');
  const score = root.querySelector('.score');
  const flip = side => side === 'H' ? 'T' : 'H';

  // C(x,y) counts suffix-prefix overlaps with fair-coin weights.
  function overlap(x,y) {
    let sum = 0;
    for (let k = 1; k <= x.length; k++) {
      if (x.endsWith(y.slice(0,k))) sum += 2 ** k;
    }
    return sum;
  }

  function render() {
    const rival = choices[round];
    root.querySelector('[data-opponent]').replaceChildren(...[...rival].map(side => {
      const coin = document.createElement('span');
      coin.textContent = side;
      return coin;
    }));
    buttons.forEach((button,i) => {
      button.textContent = player[i];
      button.setAttribute('aria-label','你的第 ' + (i+1) + ' 位为 ' + player[i] + '，点击切换为 ' + flip(player[i]));
    });
    single.disabled = run.disabled = player === rival;
    score.classList.remove('played');
    result.textContent = run.disabled ? '两组相同，请点击你的任一字母切换正反面。' :
      '电脑选了 ' + rival + '，你选了 ' + player + '。谁会先赢？';
  }
  buttons.forEach((button,i) => button.onclick = () => {
    player = player.slice(0,i) + flip(player[i]) + player.slice(i+1);
    render();
  });
  root.querySelector('[data-next]').onclick = () => {
    round = (round + 1) % choices.length;
    render();
  };

  function play() {
    let tosses = '';
    do {
      tosses += Math.random() < .5 ? 'H' : 'T';
    } while (!tosses.endsWith(player) && !tosses.endsWith(choices[round]));
    return tosses;
  }
  single.onclick = () => {
    const tosses = play();
    const winner = document.createElement('strong');
    winner.textContent = tosses.slice(-3);
    const won = tosses.endsWith(player);
    winner.className = won ? 'player-win' : 'opponent-win';
    score.classList.remove('played');
    result.replaceChildren('抛了 ' + tosses.length + ' 次，' +
      (won ? '你赢了。' : '电脑赢了。'),
      document.createElement('br'), tosses.slice(0,-3), winner);
  };
  run.onclick = () => {
    const rival = choices[round];
    let wins = 0;
    for (let i=0; i<1000; i++) {
      if (play().endsWith(player)) wins++;
    }
    const a = overlap(rival,rival)-overlap(rival,player);
    const b = overlap(player,player)-overlap(player,rival);
    const probability = a/(a+b);
    score.style.setProperty('--wins',wins/10+'%');
    score.classList.add('played');
    const reply = flip(rival[1]) + rival.slice(0,2);
    result.textContent = '你赢了 '+wins+' 局，模拟胜率 '+(wins/10).toFixed(1)+'%，理论胜率 '+(100*probability).toFixed(1)+'%。' +
      (a > b ? '你占优。' : (a === b ? '双方机会相同。' : '电脑占优。') + '试试 '+reply+'。');
  };
  render();
  root.querySelector('.duel-match').hidden = false;
})();
