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
      const s = Number(slider.value);
      const factors = [1/s,s/(s*s+.01)];
      root.querySelectorAll('.bar').forEach((bar,i) => {
        bar.querySelector('i,b').style.width = (100*Math.log1p(factors[i])/Math.log(101))+'%';
        bar.querySelector('span').textContent = Number(factors[i].toFixed(2))+'×';
      });
      output.textContent = 'σ = '+s.toFixed(2)+'。同样的 0.01 单位扰动，伪逆解变化 '+(factors[0]/100).toFixed(3)+'，岭回归解变化 '+(factors[1]/100).toFixed(3)+'。';
    }
    slider.oninput = show;
    root.querySelector('button').onclick = () => {slider.value = 0.01; show();};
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

  const red = 'var(--red)', teal = 'var(--teal)', ink = 'var(--ink)';
  function line(svg,x1,y1,x2,y2,stroke=ink,width=1.6,dashed=false) {
    return draw(svg,'line',{x1,y1,x2,y2,stroke,'stroke-width':width,'stroke-dasharray':dashed?'4 4':'none'});
  }
  function label(svg,x,y,text,color=ink) {
    const node = draw(svg,'text',{x,y,class:'label',style:'fill:'+color});
    node.textContent = text;
  }
  function dot(svg,cx,cy,r,fill) {
    return draw(svg,'circle',{cx,cy,r,fill});
  }
  function pointerPosition(svg,event) {
    return new DOMPoint(event.clientX,event.clientY).matrixTransform(svg.getScreenCTM().inverse());
  }
  function margin(root,output) {
    const svg = root.querySelector('svg');
    const [tilt,offset] = root.querySelectorAll('input');
    // Symmetric data. The closest pair ±(2,1) bounds the full gap by 2√5.
    const points = [[2,1],[1,3],[4,-2],[5,2],[4,1],[6,-1],[3,3],[5,-3]]
      .flatMap(([x,y]) => [[x,y,1],[-x,-y,-1]]);
    function render() {
      svg.replaceChildren();
      const k = tilt.value/10, b = offset.value/10;
      const gaps = points.map(([x,y,c]) => c*(x+k*y-b));
      const gap = Math.min(...gaps);
      const X = x => 200+22*x, Y = y => 112-22*y;
      const edge = (d,y) => X(b+d-k*y);
      for (let i=-4;i<=4;i++) line(svg,12,Y(i),388,Y(i),'var(--line)',.6);
      if (gap > 0) {
        const band = [[-gap,4],[gap,4],[gap,-4],[-gap,-4]].map(([d,y]) => edge(d,y)+','+Y(y));
        draw(svg,'polygon',{points:band.join(' '),fill:teal,opacity:.09});
        for (const d of [-gap,gap]) line(svg,edge(d,4),Y(4),edge(d,-4),Y(-4),teal,1.4,true);
      }
      line(svg,edge(0,4),Y(4),edge(0,-4),Y(-4),ink,2);
      points.forEach(([x,y,c],i) => {
        const color = c===1 ? red : teal;
        dot(svg,X(x),Y(y),5,color);
        if (Math.abs(gaps[i]-gap)<1e-8 || gaps[i]<=0) {
          draw(svg,'circle',{cx:X(x),cy:Y(y),r:9,fill:'none',stroke:color,'stroke-width':1.5});
        }
      });
      const width = 2*gap/Math.hypot(1,k);
      const prefix = 'x '+(k<0?'− ':'+ ')+Math.abs(k).toFixed(1)+'y = '+b.toFixed(1)+'。';
      output.textContent = prefix + (gap<=0 ? gaps.filter(v=>v<=0).length+' 个点压线或分错了。试着往中间移。' :
        '间隔宽度 '+width.toFixed(3)+'。'+(k===.5 && b===0 ? '达到最大值 2√5，两侧都有点抵住虚线。' :
          b!==0 ? '试着让两侧最近的点同时抵住虚线。' : '两侧已经平衡，转动直线还能改变间隔。'));
    }
    tilt.oninput = offset.oninput = render;
    root.querySelector('button').onclick = () => { tilt.value=5; offset.value=0; render(); };
    render();
  }

  function risk(root,output) {
    const svg = root.querySelector('svg');
    const [prob,cost] = root.querySelectorAll('input');
    function render() {
      svg.replaceChildren();
      const p = prob.value/100, c = Number(cost.value);
      const t = c/(1+c);
      const X = x => 28+344*x, Y = y => 181-140*y/c;
      for(const x of [0,.25,.5,.75,1]) {
        line(svg,X(x),39,X(x),181,'var(--line)',1);
        label(svg,X(x),207,(100*x)+'%');
      }
      line(svg,28,181,372,181);
      label(svg,11,46,c);
      label(svg,11,186,0);
      line(svg,28,Y(c),372,Y(0),red,2.5);
      line(svg,28,Y(0),372,Y(1),teal,2.5);
      line(svg,X(t),Y(t),X(t),181,ink,1.3,true);
      line(svg,X(p),34,X(p),181,ink);
      dot(svg,X(p),Y(c*(1-p)),6,red);
      dot(svg,X(p),Y(p),5,teal);
      label(svg,90,21,'判正 · '+(c*(1-p)).toFixed(2),red);
      label(svg,310,21,'判负 · '+p.toFixed(2),teal);
      output.textContent = 'p = '+prob.value+'%，c = '+c+'，决策阈值为 '+(100*t).toFixed(1)+'%。' +
        (Math.abs(p-t)<1e-8 ? '两种决定的期望损失相等。' : (p>t?'判正':'判负')+'的期望损失更小。'+
        (p>.5 && p<t ? '虽然正类更可能出现，但误报的代价更高。':''));
    }
    prob.oninput = cost.oninput = render;
    render();
  }

  function fit(root,output) {
    const svg = root.querySelector('svg'), slider = root.querySelector('input');
    const data = [1,2.1,1.6,2.3,3.2,2.8,4.2,4].map((y,x) => [x,y]);
    const X = x => 28+28*x, Y = y => 112-8*y;
    function regression(rows) {
      const avg = j => rows.reduce((sum,p) => sum+p[j],0)/rows.length;
      const x0=avg(0), y0=avg(1);
      const slope = rows.reduce((s,[x,y]) => s+(x-x0)*(y-y0),0)/rows.reduce((s,[x]) => s+(x-x0)**2,0);
      return {slope, predict: x => y0+slope*(x-x0)};
    }
    const base = regression(data);
    function render() {
      svg.replaceChildren();
      const h=Number(slider.value), model=regression([...data,[12,h]]);
      for (const y of [-10,-5,0,5,10]) {
        line(svg,28,Y(y),380,Y(y),'var(--line)',1);
        label(svg,11,Y(y)+5,y);
      }
      line(svg,X(0),Y(base.predict(0)),X(12),Y(base.predict(12)),teal,2,true);
      line(svg,X(0),Y(model.predict(0)),X(12),Y(model.predict(12)),red,2);
      data.forEach(([x,y]) => dot(svg,X(x),Y(y),4.8,teal));
      line(svg,X(12),Y(-12),X(12),Y(12),red,1,true);
      dot(svg,X(12),Y(h),15,red).setAttribute('opacity',.15);
      dot(svg,X(12),Y(h),7,red);
      output.textContent = '红点高度 '+h.toFixed(1)+'，斜率从 '+base.slope.toFixed(2)+' 变为 '+model.slope.toFixed(2)+'。'+
        (model.slope<0 ? '前八个点整体向上，加上这一个点，拟合趋势就反转了。' : '往下拉红点，观察实线什么时候开始向下倾斜。');
    }
    function move(event) {
      slider.value = (112-pointerPosition(svg,event).y)/8;
      render();
    }
    svg.onpointerdown = event => {
      if (pointerPosition(svg,event).x<330) return;
      svg.setPointerCapture(event.pointerId);
      move(event);
    };
    svg.onpointermove = event => { if (svg.hasPointerCapture(event.pointerId)) move(event); };
    slider.oninput = render;
    root.querySelector('button').onclick = () => { slider.value=6; render(); };
    render();
  }

  function split(root,output) {
    const svg=root.querySelector('svg'), slider=root.querySelector('input');
    const sets=['000010011111','001010111011','111100000010'];
    let index=0;
    const ones = s => [...s].filter(x=>x==='1').length;
    function entropy(s) {
      const p=ones(s)/s.length;
      return p===0 || p===1 ? 0 : -p*Math.log2(p)-(1-p)*Math.log2(1-p);
    }
    function gains(s) {
      return Array.from({length:s.length-1},(_,i) => {
        const a=s.slice(0,i+1), b=s.slice(i+1);
        return entropy(s)-(a.length*entropy(a)+b.length*entropy(b))/s.length;
      });
    }
    function render() {
      svg.replaceChildren();
      const s=sets[index], scores=gains(s), k=Number(slider.value);
      const peak=Math.max(...scores), gain=scores[k-1];
      [...s].forEach((type,i) => {
        const x=35+30*i;
        if (type==='0') dot(svg,x,24,7,teal);
        else draw(svg,'rect',{x:x-6,y:18,width:12,height:12,fill:red});
      });
      scores.forEach((v,i) => {
        const x=50+30*i, height=90*v/peak;
        draw(svg,'rect',{x:x-10,y:142-height,width:20,height:height+1,fill:i===k-1?red:teal,opacity:i===k-1?1:.45});
        label(svg,x,164,i+1);
      });
      line(svg,20+30*k,5,20+30*k,142,ink,1.6,true);
      line(svg,23,143,377,143);
      [s.slice(0,k),s.slice(k)].forEach((group,i) => {
        label(svg,104+192*i,202,(i?'右':'左')+'组   ● '+(group.length-ones(group))+'   ■ '+ones(group));
      });
      output.textContent = '切在第 '+k+' 个样本后，信息增益为 '+gain.toFixed(3)+' 比特。'+
        (peak-gain<1e-8 ? '这一刀最优！加权熵从 '+entropy(s).toFixed(3)+' 降到 '+(entropy(s)-gain).toFixed(3)+'。' : '离最高增益还差 '+(peak-gain).toFixed(3)+' 比特。');
    }
    svg.onclick = event => { slider.value=Math.round((pointerPosition(svg,event).x-20)/30); render(); };
    slider.oninput=render;
    root.querySelector('[data-best]').onclick=() => {
      const scores=gains(sets[index]);
      slider.value=scores.indexOf(Math.max(...scores))+1;
      render();
    };
    root.querySelector('[data-change]').onclick=() => { index=(index+1)%sets.length; slider.value=6; render(); };
    render();
  }

  function cpu(root,output) {
    const svg=root.querySelector('svg'), mode=root.querySelector('select'), slider=root.querySelector('input');
    function render() {
      svg.replaceChildren();
      const duration=[30,1,1], left=duration.slice(), waits=[];
      const queue=mode.value==='bca' ? [1,2,0] : [0,1,2];
      slider.disabled=mode.value!=='rr';
      const quantum=slider.disabled ? 30 : Number(slider.value);
      const X=t=>40+t*10, Y=i=>30+i*50;
      for (let t=0;t<=32;t++) {
        line(svg,X(t),15,X(t),144,'var(--line)',t%4===0?1.6:.65);
        if (t%4===0) label(svg,X(t),167,t);
      }
      let time=0;
      while (queue.length) {
        const i=queue.shift(), length=Math.min(left[i],quantum);
        draw(svg,'rect',{x:X(time),y:Y(i)-11,width:length*10,height:22,fill:[teal,red,ink][i],rx:2});
        time+=length;
        left[i]-=length;
        if (left[i]) queue.push(i);
        else waits[i]=time-duration[i];
      }
      waits.forEach((w,i) => {
        label(svg,18,Y(i)+5,'ABC'[i]);
        label(svg,70+i*130,207,'ABC'[i]+' 等 '+w+' ms',[teal,red,ink][i]);
      });
      const avg=waits.reduce((a,b)=>a+b)/3;
      output.textContent=(slider.disabled?'':'每片 '+quantum+' 毫秒，')+'平均等待 '+avg.toFixed(2)+' 毫秒。'+
        (mode.value==='bca' ? '两个短任务先完成，平均等待最短。' : waits[0] ? 'A 最先运行，中途让出 CPU 又等了 2 毫秒。' : 'A 一口气跑完，B 和 C 都要等至少 30 毫秒。');
    }
    slider.oninput=mode.onchange=render;
    render();
  }

  function route(root,output) {
    const svg=root.querySelector('svg'), slider=root.querySelector('input');
    const step=root.querySelector('[data-step]');
    const pos=[[35,112],[142,43],[260,43],[200,181],[365,112]];
    const names='SABCT';
    let frame=Infinity;
    function render() {
      svg.replaceChildren();
      const delay=Number(slider.value);
      const edges=[[0,1,20],[1,2,20+delay],[2,4,20],[0,3,55],[3,4,35],[1,3,45]];
      const dist=[0,Infinity,Infinity,Infinity,Infinity], prev=[], visited=[];
      for (let i=0;i<frame;i++) {
        const u=dist.reduce((best,d,j)=>!visited.includes(j) && (best===-1 || d<dist[best])?j:best,-1);
        visited.push(u);
        if (u===4) break;
        for (const [from,to,w] of edges) {
          if (from===u && dist[u]+w<dist[to]) {
            dist[to]=dist[u]+w;
            prev[to]=u;
          }
        }
      }
      const done=visited.includes(4);
      if (done) frame=Infinity;
      const path=[done?4:visited.at(-1)];
      while(path[0]!==0) path.unshift(prev[path[0]]);
      for (const [u,v,w] of edges) {
        const [x,y]=pos[u], [a,b]=pos[v];
        const active=path.includes(v) && prev[v]===u;
        const color=active ? red : 'var(--muted)';
        const angle=Math.atan2(b-y,a-x), dx=Math.cos(angle), dy=Math.sin(angle);
        line(svg,x,y,a,b,color,active?3:1.4);
        draw(svg,'path',{d:'M0 0L-10 -5V5Z',fill:color,transform:'translate('+(a-23*dx)+' '+(b-23*dy)+') rotate('+angle*180/Math.PI+')'});
        label(svg,(x+a)/2+dy*16,(y+b)/2-dx*16+5,w,color);
      }
      pos.forEach(([x,y],i)=>{
        const solid=visited.includes(i);
        draw(svg,'circle',{cx:x,cy:y,r:21,fill:solid?teal:'var(--paper)',stroke:teal,'stroke-width':2});
        label(svg,x,y+5,Number.isFinite(dist[i])?dist[i]:'∞',solid?'var(--paper)':ink);
        label(svg,x,y+(y>150?39:-28),names[i]);
      });
      const routeName=path.map(i=>names[i]).join(' → ');
      step.textContent=done?'逐步搜索':'下一步';
      output.textContent='上路延误 '+delay+' 分钟。'+(done ?
        '最短路 '+routeName+'，用时 '+dist[4]+' 分钟。'+(delay===30?'此时两条路线一样快。':
          delay>30?'绕行节省 '+(delay-30)+' 分钟。':'走上路节省 '+(30-delay)+' 分钟。') :
        '第 '+frame+' 步，确定 '+names[visited.at(-1)]+'，到该点的最短路径为 '+routeName+'。');
    }
    step.onclick=()=>{frame=frame===Infinity?1:frame+1; render();};
    slider.oninput=root.querySelector('[data-finish]').onclick=()=>{frame=Infinity; render();};
    render();
  }

  const diagrams = {coin, vc, pac, shapley, convex, clusters, projection, inverse, xor, margin, risk, fit, split, cpu, route};
  document.querySelectorAll('[data-figure]:not([data-figure=duel])').forEach(root => {
    diagrams[root.dataset.figure](root, root.querySelector('output'));
    root.querySelector('.actions').hidden = false;
  });
})();
