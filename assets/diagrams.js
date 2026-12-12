(() => {
  function coin(root, output) {
    const states = [...root.querySelectorAll('[data-state]')];
    const buttons = root.querySelectorAll('[data-toss]');
    const chance = {'': '2/3', T: '2/3', TH: '1/3', TT: '1'};
    const hint = output.textContent;
    let history = '';
    function update(side) {
      history = side ? history + side : '';
      const state = states.map(node => node.dataset.state)
        .filter(s => history.endsWith(s)).sort((a,b) => b.length - a.length)[0];
      states.forEach(node => node.classList.toggle('active', node.dataset.state === state));
      const done = state.length === 3;
      buttons.forEach(button => button.disabled = done);
      const result = done ? (state === 'TTH' ? '章鱼猫' : '玉子') + '获胜！'
        : '当前状态 ' + (state || '∅') + '，章鱼猫的胜率为 ' + chance[state] + '。';
      output.textContent = history ? '第 ' + history.length + ' 次 · ' +
        (history.length > 14 ? '…' : '') + history.slice(-14) + '　' + result : hint;
    }
    buttons.forEach(b => b.onclick = () => update(b.dataset.toss === '?' ?
      (Math.random() < .5 ? 'H' : 'T') : b.dataset.toss));
    root.querySelector('[data-reset]').onclick = () => update('');
  }

  function vc(root, output) {
    const samples = root.querySelectorAll('.sample');
    const keys = root.querySelectorAll('[data-point]');
    const band = root.querySelector('[data-interval]');
    const labels = [1, -1, 1, -1];
    const sign = y => y === 1 ? '+' : '−';
    function redraw() {
      keys.forEach((key,i) => {
        key.textContent = samples[i].querySelector('text').textContent = sign(labels[i]);
        key.setAttribute('aria-label','切换 x' + (i+1) + ' 的标记，当前为 ' + (labels[i] > 0 ? '正' : '负'));
        samples[i].classList.toggle('negative',labels[i] < 0);
      });
      for (const y of [1,-1]) {
        const left = labels.indexOf(y), right = labels.lastIndexOf(y);
        if (left < 0 || labels.slice(left,right+1).some(v => v !== y)) continue;
        band.setAttribute('x',left*100 + 14);
        band.setAttribute('width',(right-left)*100 + 72);
        const range = left === right ? 'x' + (left+1) : 'x' + (left+1) + ' 到 x' + (right+1);
        output.textContent = '可实现。圈住 ' + range + '，区间内标 ' + sign(y) + '，区间外标 ' + sign(-y) + '。';
        return;
      }
      band.setAttribute('width',0);
      output.textContent = '无法实现。这里变号三次，区间只有两个端点。16 种标记中，恰好两种交替标记无法实现。';
    }
    keys.forEach((key,i) => key.onclick = () => { labels[i] *= -1; redraw(); });
    redraw();
  }

  function pac(root, output) {
    const slider = root.querySelector('input');
    const cloud = root.querySelector('[data-cloud]');
    const cursor = root.querySelector('[data-cursor]');
    const x = m => 221 + 2.8*m, y = m => 172 - 156*Math.pow(.9,m);
    root.querySelector('[data-curve]').setAttribute('d',
      Array.from({length:61},(_,m) => (m ? 'L' : 'M') + x(m) + ' ' + y(m)).join(' '));
    let points = [];
    function update() {
      const m = Number(slider.value);
      points.forEach(({dot},i) => dot.style.display = i < m ? '' : 'none');
      const hits = points.slice(0,m).filter(p => p.hit).length;
      cursor.setAttribute('cx',x(m));
      cursor.setAttribute('cy',y(m));
      output.textContent = 'm = ' + m + '，本次有 ' + hits + ' 个点落在外圈。全部漏掉外圈的理论概率为 ' +
        (100*Math.pow(.9,m)).toFixed(2) + '%，' + (m < 29 ? '仍高于' : '已低于') + ' 5%。';
    }
    function sample() {
      cloud.replaceChildren();
      points = Array.from({length:60},() => {
        const u = Math.random(), angle = Math.random()*2*Math.PI, radius = Math.sqrt(u)*83;
        const dot = document.createElementNS('http://www.w3.org/2000/svg','circle');
        dot.setAttribute('cx',92 + radius*Math.cos(angle));
        dot.setAttribute('cy',94 + radius*Math.sin(angle));
        dot.setAttribute('r',u > .9 ? 2.8 : 2);
        dot.setAttribute('fill',u > .9 ? 'var(--ink)' : 'var(--teal)');
        cloud.append(dot);
        return {dot,hit:u > .9};
      });
      update();
    }
    slider.oninput = update;
    root.querySelector('[data-resample]').onclick = sample;
    sample();
  }

  function shapley(root, output) {
    const select = root.querySelector('select');
    const bars = root.querySelectorAll('.bar');
    const toggle = root.querySelector('[data-average]');
    function update(average) {
      const order = select.value;
      const last = order.indexOf('A') > order.indexOf('B') ? 'A' : 'B';
      bars.forEach((bar,i) => {
        const bonus = i === 2 ? 0 : average ? 2 : 'ABC'[i] === last ? 4 : 0;
        bar.querySelector('b').style.width = (10*bonus) + '%';
        bar.querySelector('span').textContent = 10*([2,3,1][i] + bonus);
      });
      toggle.setAttribute('aria-pressed',String(average));
      toggle.textContent = average ? '返回单次顺序' : '对六种顺序取平均';
      output.textContent = average ? 'A、B 各有三次后到，平分协作增量。三人的 Shapley 值依次为 40、50、10 万元，合计 100 万元。'
        : [...order].join(' → ') + '，' + last + ' 加入时 A、B 首次到齐，' + last + ' 的边际贡献增加 40 万元。';
    }
    select.onchange = () => update(false);
    toggle.onclick = () => update(toggle.getAttribute('aria-pressed') !== 'true');
    update(false);
  }

function convex(root, output) {
    const slider = root.querySelector('input');
    function show() {
      const t = slider.value / 100;
      root.querySelectorAll('[data-interpolate]').forEach(p => {
        p.setAttribute('cx',40+120*t);
        p.setAttribute('cy',91-36*t);
      });
      output.textContent = 't = ' + t.toFixed(2) + '。' +
        (t > .25 && t < .75 ? 'P 在左图集合内，落在右图的凹口里。这对端点给出了反例。' :
          'P 同时落在两个集合内。试试 0.25 到 0.75 之间的值。');
    }
    slider.oninput = show;
    root.querySelector('button').onclick = () => {slider.value = 50; show();};
    show();
  }

  function draw(group, tag, attrs) {
    const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const [key,value] of Object.entries(attrs)) el.setAttribute(key,value);
    group.append(el);
    return el;
  }

  function clusters(root, output) {
    const svg = root.querySelector('svg');
    const step = root.querySelector('[data-step]');
    const samples = [[1,3],[1,6],[2,5],[2,7],[3,2],[3,4],[4,5],[4,3],[5,6],[5,4],[6,3],[7,6],
      [9,4],[10,2],[10,5],[11,3],[11,6],[12,4],[12,7],[13,5],[13,3],[14,6],[14,4],[15,5]];
    const seeds = [[0,2],[4,7],[3,14]];
    const colors = ['var(--teal)','var(--red)'];
    const dist = ([x,y],[a,b]) => (x-a)**2+(y-b)**2;
    const screen = ([x,y]) => [8+x*24,207-y*24];
    let seed = 0, centers, labels, round, assign;
    function render(message) {
      svg.replaceChildren();
      let loss = 0;
      samples.forEach((p,i) => {
        const k = labels[i];
        if (k === undefined) return;
        loss += dist(p,centers[k]);
        const [x1,y1] = screen(p), [x2,y2] = screen(centers[k]);
        draw(svg,'line',{x1,y1,x2,y2,stroke:colors[k],'stroke-opacity':.48,'stroke-dasharray':'3 3'});
      });
      samples.forEach((p,i) => {
        const [cx,cy] = screen(p);
        draw(svg,'circle',{cx,cy,r:5,fill:colors[labels[i]] || 'var(--muted)'});
      });
      centers.forEach((c,k) => {
        const [x,y] = screen(c);
        draw(svg,'path',{d:'M0 -10L10 0 0 10 -10 0Z',transform:'translate('+x+' '+y+')',
          stroke:colors[k],fill:'var(--paper)','stroke-width':3});
      });
      step.textContent = step.disabled ? '已收敛' : assign ? '分配样本' : '更新中心';
      output.textContent = round ? '第 '+round+' 轮 · J = '+loss.toFixed(2)+'。'+message : message;
    }
    function restart() {
      centers = seeds[seed].map(i => samples[i]);
      labels = []; round = 0; assign = true; step.disabled = false;
      render('已选好两个初始中心。哪几个点离左边的中心更近？');
    }
    step.onclick = () => {
      if (assign) {
        round++;
        const next = samples.map(p => Number(dist(p,centers[1]) < dist(p,centers[0])));
        const changed = next.filter((k,i) => k !== labels[i]).length;
        labels = next;
        assign = false;
        step.disabled = changed === 0;
        render(!changed ? '分组不再变化。' : round === 1 ? '完成首次分组。' : changed+' 个点换了组。');
      } else {
        centers = centers.map((c,k) => {
          const pts = samples.filter((p,i) => labels[i] === k);
          return pts.length ? c.map((_,j) => pts.reduce((sum,p) => sum+p[j],0)/pts.length) : c;
        });
        assign = true;
        render('中心已移到各组的均值，下一步重新分组。');
      }
    };
    root.querySelector('[data-restart]').onclick = restart;
    root.querySelector('[data-shuffle]').onclick = () => {seed = (seed+1)%seeds.length; restart();};
    restart();
  }

  function projection(root, output) {
    const points = [[8,5],[7,2],[6,4],[5,1],[4,5],[4,2],[3,0],[2,3],[1,-1],[0,2]]
      .flatMap(([x,y]) => [[x,y],[-x,-y]]);
    const xx = points.reduce((a,[x]) => a+x*x,0);
    const yy = points.reduce((a,[,y]) => a+y*y,0);
    const xy = points.reduce((a,[x,y]) => a+x*y,0);
    const angle = Math.atan2(2*xy,xx-yy)*90/Math.PI;
    const slider = root.querySelector('input');
    const plot = root.querySelector('[data-plot]');
    const pos = (x,y) => [200+10*x,113-10*y];
    function show() {
      plot.replaceChildren();
      const rad = Number(slider.value)*Math.PI/180;
      const u = Math.cos(rad), v = Math.sin(rad);
      const end = Math.min(175/Math.abs(u),105/Math.abs(v));
      draw(plot,'line',{x1:200-end*u,y1:113+end*v,x2:200+end*u,y2:113-end*v,stroke:'currentColor','stroke-width':1.5});
      let ss = 0;
      for (const [x,y] of points) {
        const p = x*u+y*v;
        ss += p*p;
        const [x1,y1] = pos(x,y), [x2,y2] = pos(p*u,p*v);
        draw(plot,'line',{x1,y1,x2,y2,stroke:'var(--muted)','stroke-dasharray':'3 3',opacity:.65});
        draw(plot,'circle',{cx:x1,cy:y1,r:4,fill:'var(--teal)'});
        draw(plot,'circle',{cx:x2,cy:y2,r:3.2,fill:'var(--red)'});
      }
      output.textContent = '角度 '+Number(slider.value).toFixed(1)+'°，保留了 '+(100*ss/(xx+yy)).toFixed(1)+'% 的总方差，平均平方投影误差为 '+((xx+yy-ss)/points.length).toFixed(2)+'。';
    }
    slider.oninput = show;
    root.querySelector('button').onclick = () => {slider.value = angle.toFixed(1); show();};
    show();
  }

  function inverse(root, output) {
    const slider = root.querySelector('input');
    function show() {
      const s = slider.value/100;
      const factors = [1/s,s/(s*s+.01)];
      root.querySelectorAll('.bar').forEach((bar,i) => {
        bar.querySelector('i,b').style.width = (95*factors[i]/factors[0])+'%';
        bar.querySelector('span').textContent = Number(factors[i].toFixed(2))+'×';
      });
      output.textContent = 'σ = '+s.toFixed(2)+'。同样的 0.01 单位扰动，伪逆解变化 '+(factors[0]/100).toFixed(3)+'，岭回归解变化 '+(factors[1]/100).toFixed(3)+'。';
    }
    slider.oninput = show;
    root.querySelector('button').onclick = () => {slider.value = 1; show();};
    show();
  }

  function xor(root, output) {
    const bits = [1,0];
    const keys = root.querySelectorAll('button');
    function show() {
      const [a,b] = bits, any = a|b, both = a&b, result = any-both;
      const values = [a,b,any,both,result];
      keys.forEach((key,i) => {
        key.textContent = (i ? 'x₂' : 'x₁')+' = '+bits[i];
        key.setAttribute('aria-pressed',String(Boolean(bits[i])));
      });
      root.querySelectorAll('.state').forEach((g,i) => {
        g.classList.toggle('active',Boolean(values[i]));
        g.querySelector('text').textContent = (i===2?'至少一个 · ':i===3?'两个都是 · ':'')+values[i];
      });
      output.textContent = '('+a+', '+b+') → '+any+' − '+both+' = '+result+'。'+
        (both?'两个单元都激活，输出相抵。':any?'只有上方单元激活。':'两个单元都未激活。');
    }
    keys.forEach((key,i) => key.onclick = () => {bits[i] ^= 1; show();});
    show();
  }

  const diagrams = {coin, vc, pac, shapley, convex, clusters, projection, inverse, xor};
  document.querySelectorAll('[data-figure]').forEach(root => {
    diagrams[root.dataset.figure](root, root.querySelector('output'));
    root.querySelector('.actions').hidden = false;
  });
})();
