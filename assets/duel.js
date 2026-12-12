(() => {
  const root = document.querySelector('[data-figure="duel"]');
  if (!root) return;
  const choices = ['THH','HHH','HTH','THT','TTH','HHT','TTT','HTT'];
  let round = 0, player = 'HTH';
  const buttons = root.querySelectorAll('[data-player] button');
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
      button.setAttribute('aria-label','第 ' + (i+1) + ' 枚为 ' + player[i] + '，切换为 ' + flip(player[i]));
    });
    run.disabled = player === rival;
    score.style.setProperty('--wins','50%');
    score.classList.remove('played');
    result.textContent = run.disabled ? '序列相同会同时命中，翻一枚再试。' : '猜一猜，你的胜率能超过一半吗？';
  }
  buttons.forEach((button,i) => button.onclick = () => {
    player = player.slice(0,i) + flip(player[i]) + player.slice(i+1);
    render();
  });
  root.querySelector('[data-next]').onclick = () => {
    round = (round + 1) % choices.length;
    render();
  };
  run.onclick = () => {
    const rival = choices[round];
    let wins = 0;
    for (let i=0; i<1000; i++) {
      let tail = '';
      while (tail !== rival && tail !== player) {
        tail = tail.slice(-2) + (Math.random() < .5 ? 'H' : 'T');
      }
      if (tail === player) wins++;
    }
    const a = overlap(rival,rival)-overlap(rival,player);
    const b = overlap(player,player)-overlap(player,rival);
    const probability = a/(a+b);
    score.style.setProperty('--wins',wins/10+'%');
    score.classList.add('played');
    const reply = flip(rival[1]) + rival.slice(0,2);
    result.textContent = '你赢了 '+wins+' 局（'+(wins/10).toFixed(1)+'%），理论胜率 '+(100*probability).toFixed(1)+'%。' +
      (a > b ? '你占优。换一组对手序列试试。' :
        (a === b ? '双方机会相同。' : '玉子占优。') + '试试 '+reply+'，让后两枚接上玉子的开头。');
  };
  render();
  root.querySelector('.duel-match').hidden = false;
  root.querySelector('.actions').hidden = false;
})();
