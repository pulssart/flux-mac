(() => {
  'use strict';

  const DAY = 86400000;
  const end = Date.UTC(2026, 11, 10) / DAY;
  const weekday = day => (day + 3) % 7; // Monday is zero.
  const start = end - 51 * 7 - weekday(end);
  const periods = [7, 30, 90];
  const tones = ['tense', 'neutral', 'positive'];
  const sources = [
    { name: 'Carnet de curiosités', art: 'mountain', weight: 20, tense: .39, neutral: .44 },
    { name: 'Le Goût du monde', art: 'forest', weight: 16, tense: .38, neutral: .40 },
    { name: 'Les Petites Échappées', art: 'coast', weight: 14, tense: .19, neutral: .55 },
    { name: 'Carnets d’orbite', art: 'orbit', weight: 13, tense: .15, neutral: .50 },
    { name: 'L’Atelier des formes', art: 'studio', weight: 10, tense: .08, neutral: .50 },
    { name: 'La Revue des idées', art: 'ideas', weight: 11, tense: .24, neutral: .44 },
    { name: 'Matière vivante', art: 'living', weight: 9, tense: .06, neutral: .51 },
    { name: 'Regards de traverse', art: 'journey', weight: 7, tense: .27, neutral: .40 }
  ];
  const labels = {
    fr: {
      tone: ['Sous tension', 'Factuel', 'Positif'], opened: 'article ouvert', openedPlural: 'articles ouverts',
      headline: 'titre analysé', headlines: 'titres analysés', noSample: 'Aucun titre analysé',
      readingDays: 'Jours de lecture', sourceSelect: 'Choisir une source', calendar: 'Jour du calendrier de lecture',
      calendarHelp: 'Les flèches haut et bas changent de jour. Les flèches gauche et droite changent de semaine.',
      trend: 'Articles ouverts chaque jour', distribution: 'Répartition quotidienne des titres par ton',
      current: 'Période sélectionnée', previous: 'Période précédente', of: 'sur',
      sourceCount: (count, source, length) => `Vous avez lu ${count} sources. Vous consultez ${source.name} le plus régulièrement, ${source.days} ${source.days === 1 ? 'jour' : 'jours'} sur ${length}.`,
      interval: n => `${n} jours`, selectSource: name => `Afficher la comparaison pour ${name}`
    },
    en: {
      tone: ['Tense', 'Neutral', 'Positive'], opened: 'article opened', openedPlural: 'articles opened',
      headline: 'headline sampled', headlines: 'headlines sampled', noSample: 'No headlines sampled',
      readingDays: 'Reading days', sourceSelect: 'Choose a source', calendar: 'Day in the reading calendar',
      calendarHelp: 'Use the up and down arrows to move by day. Use the left and right arrows to move by week.',
      trend: 'Articles opened each day', distribution: 'Daily share of sampled headlines by tone',
      current: 'Selected period', previous: 'Previous period', of: 'of',
      sourceCount: (count, source, length) => `You read ${count} sources. You returned to ${source.name} most often, on ${source.days} of ${length} days.`,
      interval: n => `${n} days`, selectSource: name => `Show the comparison for ${name}`
    }
  };

  // Fixed fixture: the same inputs always describe the same library, dates and devices.
  function fraction(day, slot) {
    let x = Math.imul(day + 19, 170347) ^ Math.imul(slot + 11, 155921);
    x = Math.imul(x ^ (x >>> 16), 0x7feb352d);
    x = Math.imul(x ^ (x >>> 15), 0x846ca68b);
    return ((x ^ (x >>> 16)) >>> 0) / 4294967296;
  }

  function makeLibrary() {
    const history = new Map();
    const library = [];
    for (let day = start - 2; day <= end; day++) {
      const editions = sources.map((source, index) => {
        const titles = [];
        const size = 2 + Math.floor(fraction(day, 13 + index) * 5);
        for (let issue = 0; issue < size; issue++) {
          const value = fraction(day, 100 + 12 * index + issue);
          const tone = value < source.tense ? 0 : value < source.tense + source.neutral ? 1 : 2;
          titles.push({ id: `${day}/${index}/${issue}`, source: index, tone });
        }
        return titles;
      });
      library.push(editions);
      if (library.length > 3) library.shift();
      if (day < start) continue;

      // The editorial sample uses publication dates and is independent of article opens.
      const sample = [0, 0, 0];
      if (fraction(day, 300) > .14) {
        for (const [source, titles] of editions.entries()) {
          for (const [issue, title] of titles.entries()) {
            if (fraction(day, 312 + source * 10 + issue) < .41) sample[title.tone]++;
          }
        }
      }
      const dayOfWeek = weekday(day);
      const recentWeeks = Math.floor((day - start) / 7);
      const availability = dayOfWeek < 5 ? .82 : .63;
      const season = [.9, 1.15, .95, .75, .64, .9, 1.18][Math.floor(recentWeeks / 8)];
      const count = fraction(day, 420) < availability ? 1 + Math.floor(fraction(day, 421) * (dayOfWeek < 5 ? 13 : 10) * season) : 0;
      const opened = new Map();
      for (let i = 0; i < count; i++) {
        let choice = fraction(day, 440 + i) * 100;
        const source = sources.findIndex(item => (choice -= item.weight) < 0);
        const age = Math.floor(fraction(day, 480 + i) * library.length);
        const titles = library[age][source];
        const title = titles[Math.floor(fraction(day, 526 + i) * titles.length)];
        opened.set(title.id, title.source); // Reopening a URL on another device still counts once that day.
      }
      const reads = sources.map(() => 0);
      for (const source of opened.values()) reads[source]++;
      history.set(day, { day, count: opened.size, reads, sample });
    }
    return history;
  }

  const history = makeLibrary();
  const sum = values => values.reduce((total, value) => total + value, 0);
  function periodData(length) {
    const first = end - length + 1;
    const rows = [];
    const ranking = sources.map(({ name, art }, id) => ({ id, name, art, reads: 0, previous: 0, days: 0 }));
    const sample = [0, 0, 0];
    for (let day = first - length; day <= end; day++) {
      const row = history.get(day);
      if (day < first) {
        ranking.forEach(source => { source.previous += row.reads[source.id]; });
      } else {
        rows.push(row);
        ranking.forEach(source => {
          source.reads += row.reads[source.id];
          if (row.reads[source.id]) source.days++;
        });
        row.sample.forEach((value, tone) => { sample[tone] += value; });
      }
    }
    ranking.sort((a, b) => b.reads - a.reads || (a.reads === 0 ? b.previous - a.previous : 0) || a.name.localeCompare(b.name));
    const mostRegular = ranking.reduce((regular, source) => source.days > regular.days ||
      (source.days === regular.days && source.reads > regular.reads) ? source : regular);
    return { length, first, rows, ranking: ranking.filter(s => s.reads || s.previous), mostRegular, sample,
      opens: sum(rows.map(row => row.count)), activeDays: rows.filter(row => row.count).length,
      previous: sum(ranking.map(source => source.previous)), headlines: sum(sample) };
  }

  function percentages(values) {
    const total = sum(values);
    if (!total) return values.map(() => 0);
    const exact = values.map(value => value * 100 / total);
    const rounded = exact.map(Math.floor);
    const remainders = exact.map((value, i) => ({ i, fraction: value - rounded[i] })).sort((a, b) => b.fraction - a.fraction);
    for (const { i } of remainders.slice(0, 100 - sum(rounded))) rounded[i]++;
    return rounded;
  }

  function html(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }
  function svg(tag, attributes = {}, text) {
    const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, value);
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function init() {
    const root = document.getElementById('mac-trends-demo');
    if (!root) return;
    const outputs = Object.fromEntries([...root.querySelectorAll('[data-trends-out]')].map(node => [node.dataset.trendsOut, node]));
    const buttons = [...root.querySelectorAll('[data-trends-period]')];
    const picker = root.querySelector('[data-trends-source]');
    let length = Number(buttons.find(button => button.getAttribute('aria-pressed') === 'true')?.dataset.trendsPeriod) || 30;
    if (!periods.includes(length)) length = 30;
    let model = periodData(length);
    let selectedSource = model.ranking[0].id;
    let selectedDay = end;
    let lang, words, shortDate, longDate, rangeDate, monthDate, percent, integer;
    function updateLocale() {
      lang = document.documentElement.lang.startsWith('en') ? 'en' : 'fr';
      words = labels[lang];
      const locale = lang === 'fr' ? 'fr-FR' : 'en-US';
      const dates = options => new Intl.DateTimeFormat(locale, { timeZone: 'UTC', ...options });
      shortDate = dates({ day: 'numeric', month: 'short' });
      longDate = dates({ weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
      rangeDate = dates({ month: 'short', day: 'numeric', year: 'numeric' });
      monthDate = dates({ month: 'short' });
      percent = new Intl.NumberFormat(locale, { style: 'percent', maximumFractionDigits: 0 });
      integer = new Intl.NumberFormat(locale);
    }
    const instant = day => new Date(day * DAY + DAY / 2);
    const range = (first, last) => rangeDate.formatRange(instant(first), instant(last));
    const readsLabel = value => `${integer.format(value)} ${value === 1 ? words.opened : words.openedPlural}`;
    const titlesLabel = value => `${integer.format(value)} ${value === 1 ? words.headline : words.headlines}`;
    const set = (key, value) => { if (outputs[key]) outputs[key].textContent = value; };
    const widthOf = node => Math.max(100, Math.round(node.getBoundingClientRect().width) || 640);

    function plot(kind) {
      const target = outputs[kind];
      if (!target) return;
      const isTone = kind === 'tone';
      const width = widthOf(target), height = isTone ? 132 : 86;
      const left = isTone ? 37 : 5, right = width - 5, top = 7, bottom = height - 23;
      const title = isTone ? words.distribution : words.trend;
      const total = isTone ? titlesLabel(model.headlines) : readsLabel(model.opens);
      const chart = svg('svg', { class: 'trends-plot', viewBox: `0 0 ${width} ${height}`, width: '100%', height, role: 'img', 'aria-label': `${title}, ${range(model.first, end)}, ${total}` });
      chart.append(svg('title', {}, `${title} · ${total}`));
      const labelsY = isTone ? [0, .5, 1] : [0];
      for (const y of labelsY) {
        const yy = bottom - (bottom - top) * y;
        chart.append(svg('line', { class: 'trends-gridline', x1: left, x2: right, y1: yy, y2: yy }));
        if (isTone) chart.append(svg('text', { class: 'trends-axis-label', x: left - 5, y: yy + 3, 'text-anchor': 'end', 'font-size': 11 }, percent.format(y)));
      }
      const step = (right - left) / model.rows.length;
      const x = index => isTone ? left + step * (index + .5) : left + index / (model.rows.length - 1) * (right - left);
      const max = Math.max(1, ...model.rows.map(row => row.count));
      const y = count => bottom - count / max * (bottom - top);
      if (!isTone) {
        const line = model.rows.map((row, i) => `${i ? 'L' : 'M'}${x(i).toFixed(2)} ${y(row.count).toFixed(2)}`).join(' ');
        chart.append(svg('path', { class: 'trends-area', d: `${line} L${right} ${bottom} L${left} ${bottom} Z` }));
        chart.append(svg('path', { class: 'trends-line', d: line }));
      }
      model.rows.forEach((row, i) => {
        const group = svg('g', { 'data-trends-day': row.day });
        const date = longDate.format(instant(row.day));
        if (isTone) {
          const count = sum(row.sample);
          const splits = percentages(row.sample);
          const summary = count ? `${titlesLabel(count)} · ${splits.map((p, index) => `${words.tone[index]} ${percent.format(p / 100)}`).join(', ')}` : words.noSample;
          group.append(svg('title', {}, `${date} · ${summary}`));
          group.append(svg('rect', { x: left + i * step, y: top, width: step, height: bottom - top, fill: 'transparent' }));
          let lower = bottom;
          row.sample.forEach((part, tone) => {
            if (!part) return;
            const segment = part / count * (bottom - top);
            lower -= segment;
            const gap = Math.min(1.7, step * .14);
            group.append(svg('rect', { class: `tone-${tones[tone]}`, x: left + i * step + gap / 2, y: lower + .35,
              width: Math.max(.5, step - gap), height: Math.max(.5, segment - .7), rx: Math.min(2, step / 7) }));
          });
        } else {
          group.append(svg('title', {}, `${date} · ${readsLabel(row.count)}`));
          group.append(svg('rect', { x: Math.max(left, x(i) - step / 2), y: top, width: Math.min(step, right - Math.max(left, x(i) - step / 2)), height: bottom - top, fill: 'transparent' }));
          if (model.length <= 30) group.append(svg('circle', { cx: x(i), cy: y(row.count), r: 2, fill: 'var(--trend-teal)' }));
        }
        chart.append(group);
      });
      const ticks = width > 540 ? [0, .25, .5, .75, 1] : [0, .5, 1];
      for (const tick of ticks) {
        const index = Math.round(tick * (model.length - 1));
        chart.append(svg('text', { class: 'trends-axis-label', x: left + (right-left)*tick, y: height - 3,
          'text-anchor': tick === 0 ? 'start' : tick === 1 ? 'end' : 'middle', 'font-size': 11 }, shortDate.format(instant(model.rows[index].day))));
      }
      target.replaceChildren(chart);
    }

    function drawLegend() {
      if (!outputs.legend) return;
      const percentagesByTone = percentages(model.sample);
      outputs.legend.replaceChildren(...tones.map((tone, index) => {
        const item = html('span', 'trends-legend-item');
        const dot = html('i', `tone-${tone}`);
        dot.setAttribute('aria-hidden', 'true');
        item.append(dot, html('span', '', words.tone[index]), html('strong', '', percent.format(percentagesByTone[index] / 100)));
        item.title = titlesLabel(model.sample[index]);
        return item;
      }));
    }

    function sourceOptions() {
      if (!model.ranking.some(item => item.id === selectedSource)) selectedSource = model.ranking[0].id;
      if (picker) {
        picker.setAttribute('aria-label', words.sourceSelect);
        picker.replaceChildren(...model.ranking.map(source => {
          const option = html('option', '', source.name);
          option.value = String(source.id);
          return option;
        }));
        picker.value = String(selectedSource);
      }
      const ranking = outputs.ranking;
      if (!ranking) return;
      ranking.replaceChildren(...model.ranking.filter(source => source.reads).slice(0, 4).map(source => {
        const button = html('button', 'trends-rank');
        button.type = 'button';
        button.dataset.trendsRank = source.id;
        button.setAttribute('aria-label', `${words.selectSource(source.name)}, ${readsLabel(source.reads)}`);
        const cover = html('span', `editorial-art ${source.art}`);
        cover.setAttribute('aria-hidden', 'true');
        const countLabel = `${integer.format(source.reads)} ${source.reads === 1 ? 'article' : 'articles'}`;
        button.append(cover, html('span', 'trends-rank-name', source.name), html('span', 'trends-rank-count', countLabel));
        return button;
      }));
    }

    function drawComparison() {
      const source = model.ranking.find(item => item.id === selectedSource);
      if (picker) picker.value = String(selectedSource);
      root.querySelectorAll('[data-trends-rank]').forEach(button => button.setAttribute('aria-pressed', String(Number(button.dataset.trendsRank) === selectedSource)));
      if (!outputs['source-comparison'] || !source) return;
      const windowBar = (first, last, count, total, previous) => {
        const row = html('div', 'trends-compare-row' + (previous ? ' is-previous' : ''));
        const header = html('div', 'trends-compare-meta');
        const ratio = total ? count / total : 0;
        const string = percent.format(ratio);
        header.append(html('span', '', range(first, last)), html('strong', '', `${integer.format(count)}/${integer.format(total)} · ${string}`));
        row.setAttribute('aria-label', `${previous ? words.previous : words.current}, ${range(first, last)}, ${source.name}, ${count} ${words.of} ${total}, ${string}`);
        const track = html('div', 'trends-compare-track');
        track.setAttribute('aria-hidden', 'true');
        const bar = html('i');
        bar.style.width = `${ratio * 100}%`;
        track.append(bar); row.append(header, track);
        return row;
      };
      outputs['source-comparison'].replaceChildren(windowBar(model.first, end, source.reads, model.opens, false),
        windowBar(model.first - length, model.first - 1, source.previous, model.previous, true),
        html('p', 'trends-source-days', `${words.readingDays} · ${integer.format(source.days)}/${integer.format(length)}`));
    }

    function setCalendarDay(day) {
      selectedDay = Math.max(start, Math.min(end, day));
      const chart = outputs.calendar?.querySelector('svg');
      if (!chart) return;
      const value = history.get(selectedDay).count;
      const caption = `${longDate.format(instant(selectedDay))} · ${readsLabel(value)}`;
      chart.setAttribute('aria-valuenow', selectedDay - start);
      chart.setAttribute('aria-valuetext', caption);
      const last = chart.querySelector('[data-selected]');
      if (last) { last.removeAttribute('data-selected'); }
      const cell = chart.querySelector(`[data-calendar-day="${selectedDay}"]`);
      cell.setAttribute('data-selected', 'true');
      outputs.calendar.querySelector('.trends-calendar-caption').textContent = caption;
    }
    function drawCalendar() {
      const target = outputs.calendar;
      if (!target) return;
      const wasFocused = document.activeElement === target.querySelector('svg');
      const width = widthOf(target), labelWidth = width < 360 ? 26 : 34;
      const column = (width - labelWidth - 2) / 52, row = Math.min(17, Math.max(8, column));
      const top = 18, height = top + row * 7 + 1;
      const chart = svg('svg', { class: 'trends-calendar-chart', viewBox: `0 0 ${width} ${height}`, width: '100%', height,
        tabindex: 0, role: 'slider', 'aria-label': words.calendar, 'aria-description': words.calendarHelp,
        'aria-orientation': 'horizontal', 'aria-valuemin': 0, 'aria-valuemax': end - start });
      chart.append(svg('title', {}, words.calendar));
      let previousMonth = -1, lastLabel = -100;
      for (let week = 0; week < 52; week++) {
        const monday = start + week * 7;
        const month = instant(monday).getUTCMonth();
        const x = labelWidth + week * column;
        const changed = month !== previousMonth;
        previousMonth = month;
        if (changed && x - lastLabel > 35 && x < width - 30) {
          chart.append(svg('text', { class: 'trends-axis-label', x, y: 11, 'font-size': 11 }, monthDate.format(instant(monday))));
          lastLabel = x;
        }
        for (let dow = 0; dow < 7; dow++) {
          const day = monday + dow;
          if (day > end) break;
          const count = history.get(day).count;
          const level = count === 0 ? 0 : count === 1 ? 1 : count <= 3 ? 2 : count <= 7 ? 3 : 4;
          const cell = svg('rect', { class: `trends-day level-${level}`, 'data-calendar-day': day, x, y: top + dow * row,
            width: Math.max(1, column - 1.3), height: row - 1.3, rx: Math.min(2.4, column / 4), 'stroke-width': 1.5 });
          chart.append(cell);
        }
      }
      const weekdays = lang === 'fr' ? ['lun.', 'mer.', 'ven.'] : ['Mon', 'Wed', 'Fri'];
      weekdays.forEach((name, i) => chart.append(svg('text', { class: 'trends-axis-label', x: 0, y: top + (i*2+.72)*row, 'font-size': 11 }, name)));
      target.replaceChildren(chart, html('p', 'trends-calendar-caption'));
      setCalendarDay(selectedDay);
      if (wasFocused) chart.focus({ preventScroll: true });
    }

    function render() {
      buttons.forEach(button => {
        const n = Number(button.dataset.trendsPeriod);
        button.setAttribute('aria-pressed', String(n === length));
        button.setAttribute('aria-label', words.interval(n));
      });
      set('range', range(model.first, end)); set('opens', integer.format(model.opens)); set('days', integer.format(model.activeDays));
      set('headlines', integer.format(model.headlines)); set('source-count', words.sourceCount(model.ranking.filter(source => source.reads).length, model.mostRegular, length));
      set('calendar-range', range(start, end));
      sourceOptions(); drawComparison(); plot('line'); plot('tone'); drawLegend();
    }
    function selectSource(id, announce) {
      if (!model.ranking.some(item => item.id === id)) return;
      selectedSource = id; drawComparison();
      if (announce) {
        const source = model.ranking.find(item => item.id === id);
        set('announcement', `${source.name} · ${readsLabel(source.reads)} · ${range(model.first, end)}`);
      }
    }
    buttons.forEach(button => button.addEventListener('click', () => {
      const next = Number(button.dataset.trendsPeriod);
      if (!periods.includes(next) || next === length) return;
      length = next; model = periodData(length); render();
      set('announcement', `${range(model.first, end)} · ${readsLabel(model.opens)} · ${titlesLabel(model.headlines)}`);
    }));
    picker?.addEventListener('change', () => selectSource(Number(picker.value), true));
    outputs.ranking?.addEventListener('click', event => {
      const button = event.target.closest('[data-trends-rank]');
      if (button) selectSource(Number(button.dataset.trendsRank), true);
    });
    function pointAtDay(event) {
      const cell = event.target.closest('[data-calendar-day]');
      if (cell && Number(cell.dataset.calendarDay) !== selectedDay) setCalendarDay(Number(cell.dataset.calendarDay));
    }
    outputs.calendar?.addEventListener('pointermove', event => { if (event.pointerType === 'mouse') pointAtDay(event); });
    outputs.calendar?.addEventListener('click', pointAtDay);
    outputs.calendar?.addEventListener('keydown', event => {
      const moves = { ArrowLeft: -7, ArrowRight: 7, ArrowUp: -1, ArrowDown: 1, Home: start - selectedDay, End: end - selectedDay };
      if (!(event.key in moves)) return;
      event.preventDefault(); setCalendarDay(selectedDay + moves[event.key]);
    });
    updateLocale();
    // The plots need the visible window's width before their first render.
    root.hidden = false;
    render();
    drawCalendar();
    const fallback = root.parentElement.querySelector('[data-trends-fallback]');
    if (fallback) fallback.hidden = true;
    new MutationObserver(() => {
      const next = document.documentElement.lang.startsWith('en') ? 'en' : 'fr';
      if (next === lang) return;
      updateLocale(); render(); drawCalendar(); set('announcement', '');
    }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    const widths = new WeakMap();
    const resized = new Set();
    let nextFrame = 0;
    const observer = new ResizeObserver(entries => {
      for (const { target, contentRect } of entries) {
        const width = Math.round(contentRect.width);
        if (width <= 0 || widths.get(target) === width) continue;
        widths.set(target, width);
        resized.add(target);
      }
      // WebKit can deliver layout notifications for newly sized SVGs in this same frame.
      if (nextFrame || !resized.size) return;
      nextFrame = requestAnimationFrame(() => {
        nextFrame = 0;
        for (const target of resized) {
          if (target === outputs.calendar) drawCalendar();
          else plot(target.dataset.trendsOut);
        }
        resized.clear();
      });
    });
    [outputs.line, outputs.tone, outputs.calendar].filter(Boolean).forEach(target => observer.observe(target));
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
