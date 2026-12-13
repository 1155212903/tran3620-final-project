(function () {
  'use strict';

  // ---------- constants ----------
  var CATS = ['L', 'C', 'G', 'P', 'E'];
  var REGIONS = ['Hong Kong', 'Taiwan'];

  var CAT_INFO = {
    L: { en: 'L · Faithful rendering', zh: 'L · 忠實對應（直譯／音譯）' },
    C: { en: 'C · Colloquial domestication', zh: 'C · 口語歸化' },
    G: { en: 'G · Genre framing', zh: 'G · 類型框定' },
    P: { en: 'P · Transcreative re-naming', zh: 'P · 創意改寫' },
    E: { en: 'E · Plot explication', zh: 'E · 劇情明示' }
  };

  var REGION_INFO = {
    'Hong Kong': { en: 'Hong Kong', zh: '香港' },
    'Taiwan': { en: 'Taiwan', zh: '台灣' }
  };

  var GENRE_INFO = {
    'Drama': { en: 'Drama', zh: '劇情' },
    'Comedy': { en: 'Comedy', zh: '喜劇' },
    'Action & Adventure': { en: 'Action & Adventure', zh: '動作與冒險' },
    'Science Fiction & Fantasy': { en: 'Science Fiction & Fantasy', zh: '科幻與奇幻' },
    'Crime, Horror & Thriller': { en: 'Crime, Horror & Thriller', zh: '犯罪、恐怖與驚悚' },
    'Documentary': { en: 'Documentary', zh: '紀錄片' },
    'Family, Music & Romance': { en: 'Family, Music & Romance', zh: '家庭、音樂與愛情' },
    'Other': { en: 'Other', zh: '其他' }
  };

  var CAT_COLOR = {
    L: '#1B263B',
    C: '#C08A3E',
    G: '#7C8C6A',
    P: '#8062A8',
    E: '#4E7A9B'
  };
  var REGION_COLOR = { 'Hong Kong': '#B5483A', 'Taiwan': '#2E6F73' };

  var I18N = {
    en: {
      title: 'Same Film, Two Worlds?',
      subtitle: 'English–Chinese film-title transcreation — Hong Kong vs. Taiwan',
      stats: 'n = 500 · χ² = 40.47 · p < 0.0001 · Cramér’s V = 0.285 · 40.4% same code',
      langLabel: '繁中',
      navExplorer: 'Explorer',
      navCodebook: 'Codebook',
      navReport: 'Report',
      navAI: 'AI Declaration',
      filters: 'Filters',
      search: 'Search English or Chinese title',
      clear: 'Clear',
      all: 'All',
      results: 'entries',
      region: 'Region',
      category: 'Category',
      checked: 'Human check',
      checkedYes: 'Checked',
      checkedNo: 'Unchecked',
      genre: 'Genre',
      decade: 'Decade',
      emptyNotice: 'No entries match the current filters.',
      barTitle: 'Category distribution by region',
      barCount: 'Count',
      barPercent: 'Share of region (%)',
      barCountShort: 'Count',
      barPercentShort: 'Share of region (%)',
      hk: 'Hong Kong',
      tw: 'Taiwan',
      sankeyTitle: 'HK → TW category shifts',
      sankeyNote: 'Clear the region filter to see the Hong Kong → Taiwan flow.',
      lblTopn: 'Top-N links',
      lblMinw: 'Min weight',
      treemapTitle: 'Region → strategy',
      heatmapTitle: 'Category × decade',
      kwicTitle: 'Word search',
      kwicHint: 'Click a word to search the corpus.',
      tableTitle: 'Corpus table',
      thId: 'ID',
      thEn: 'English title',
      thZh: 'Chinese title',
      thRegion: 'Region',
      thCategory: 'Category',
      thYear: 'Year',
      thGenre: 'Genre',
      thChecked: 'Checked',
      thSource: 'Source',
      yes: 'yes',
      no: 'no',
      pairDetail: 'Title pair',
      pairHidden: 'This pair is hidden by the current filters.',
      clearFiltersBtn: 'Clear filters',
      clearPair: 'Clear pair',
      lblSearch: 'Search',
      lblRegion: 'Region',
      lblCategory: 'Category',
      lblChecked: 'Human check',
      lblGenre: 'Genre',
      lblDecade: 'Decade',
      capBarNum: 'Figure 1.',
      capBarText: 'Which strategy does each region use? Number of titles per category, split by region.',
      capSankeyNum: 'Figure 2.',
      capSankeyText: 'When the two regions rename a film differently, which strategy moves where?',
      capTreemapNum: 'Figure 3.',
      capTreemapText: 'Each region\u2019s titles, broken down by the strategy used.',
      capHeatmapNum: 'Figure 4.',
      capHeatmapText: 'Does the mix of strategies change across decades?',
      capTableNum: 'Table 1.',
      capTableText: 'The full filtered corpus. Click a column to sort; click a row to see the same film\u2019s other regional title.',
      csvLabel: 'Download CSV',
      footer: 'Source: Wikidata (CC0 1.0) · retrieved 2026-12-02 · sample seed 2026 · n = 500'
    },
    zh: {
      title: '同一部電影，兩個世界？',
      subtitle: '英中電影譯名創譯——香港 vs. 台灣',
      stats: 'n = 500 · χ² = 40.47 · p < 0.0001 · Cramér’s V = 0.285 · 40.4% 兩地同碼',
      langLabel: 'EN',
      navExplorer: '探索器',
      navCodebook: 'Codebook',
      navReport: '報告',
      navAI: 'AI 聲明',
      filters: '篩選',
      search: '搜尋英文或中文片名',
      clear: '清除',
      all: '全部',
      results: '筆',
      region: '地區',
      category: '類別',
      checked: '人工核對',
      checkedYes: '已核對',
      checkedNo: '未核對',
      genre: '類型',
      decade: '年代',
      emptyNotice: '沒有符合目前篩選條件的條目。',
      barTitle: '類別分佈（按地區）',
      barCount: '筆數',
      barPercent: '地區內佔比（%）',
      barCountShort: '筆數',
      barPercentShort: '地區內佔比（%）',
      hk: '香港',
      tw: '台灣',
      sankeyTitle: '香港 → 台灣 類別轉移',
      sankeyNote: '請先清除「地區」篩選，才能顯示香港 → 台灣的流向。',
      lblTopn: '顯示前 N 條',
      lblMinw: '最小流量',
      treemapTitle: '地區 → 策略',
      heatmapTitle: '類別 × 年代',
      kwicTitle: '詞彙搜尋',
      kwicHint: '點擊任何詞彙即可搜尋語料。',
      tableTitle: '語料表',
      thId: 'ID',
      thEn: '英文片名',
      thZh: '中文片名',
      thRegion: '地區',
      thCategory: '類別',
      thYear: '年份',
      thGenre: '類型',
      thChecked: '核對',
      thSource: '來源',
      yes: '是',
      no: '否',
      pairDetail: '片名對',
      pairHidden: '此片名對被目前的篩選條件隱藏。',
      clearFiltersBtn: '清除篩選',
      clearPair: '清除片名對',
      lblSearch: '搜尋',
      lblRegion: '地區',
      lblCategory: '類別',
      lblChecked: '人手核對',
      lblGenre: '類型',
      lblDecade: '年代',
      capBarNum: '圖一',
      capBarText: '兩地各自採用哪一種策略？按類別與地區統計片名數目。',
      capSankeyNum: '圖二',
      capSankeyText: '當兩地為同一部片取不同譯名時，策略由哪一類流向哪一類？',
      capTreemapNum: '圖三',
      capTreemapText: '兩地各自的片名，按所用策略分佈。',
      capHeatmapNum: '圖四',
      capHeatmapText: '策略組合是否隨年代改變？',
      capTableNum: '表一',
      capTableText: '完整語料表。點欄位排序；點任一列查看同一部片的另一地區譯名。',
      csvLabel: '下載 CSV',
      footer: '資料來源：Wikidata（CC0 1.0）· 檢索 2026-12-02 · 抽樣種子 2026 · n = 500'
    }
  };

  // ---------- state ----------
  var state = {
    lang: 'en',
    region: 'all',
    category: 'all',
    checked: 'all',
    genre: 'all',
    decade: 'all',
    q: '',
    pair: null,
    barMode: 'count',
    sortCol: 'id',
    sortDir: 'asc',
    sankeyTopN: 25,
    sankeyMinW: 1
  };

  var charts = {};
  var DATA = window.CORPUS || [];
  var GENRES = [];
  var DECADES = [];
  var searchTimer = null;

  function collectFacets() {
    var genreSet = {};
    var decadeSet = {};
    DATA.forEach(function (e) {
      if (e.genre_bucket) genreSet[e.genre_bucket] = true;
      var d = decadeOf(e.year);
      if (d) decadeSet[d] = true;
    });
    GENRES = Object.keys(genreSet).sort();
    DECADES = Object.keys(decadeSet).sort();
  }

  // ---------- helpers ----------
  function t(key) { return I18N[state.lang][key] !== undefined ? I18N[state.lang][key] : key; }
  function catName(c) { return CAT_INFO[c][state.lang]; }
  function regionName(r) { return REGION_INFO[r][state.lang]; }
  function genreName(g) { return GENRE_INFO[g] ? GENRE_INFO[g][state.lang] : g; }
  function decadeOf(year) {
    var y = parseInt(year, 10);
    if (!y) return null;
    return String(Math.floor(y / 10) * 10) + 's';
  }

  function filteredData() {
    var q = state.q.trim().toLowerCase();
    return DATA.filter(function (e) {
      if (state.region !== 'all' && e.region !== state.region) return false;
      if (state.category !== 'all' && e.category !== state.category) return false;
      if (state.checked !== 'all' && e.human_checked !== state.checked) return false;
      if (state.genre !== 'all' && e.genre_bucket !== state.genre) return false;
      if (state.decade !== 'all' && decadeOf(e.year) !== state.decade) return false;
      if (q) {
        var hay = ((e.source_text || '') + ' ' + (e.target_text || '') + ' ' + (e.id || '') + ' ' + (e.wikidata_id || '')).toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });
  }

  function sortEntries(entries) {
    if (!state.sortCol) return entries;
    var col = state.sortCol;
    var dir = state.sortDir === 'desc' ? -1 : 1;
    return entries.slice().sort(function (a, b) {
      var av = a[col], bv = b[col];
      if (col === 'year') { av = parseInt(av, 10) || 0; bv = parseInt(bv, 10) || 0; }
      else if (col === 'region') { av = regionName(av); bv = regionName(bv); }
      else if (col === 'category') { av = catName(av); bv = catName(bv); }
      else if (col === 'genre_bucket') { av = genreName(av); bv = genreName(bv); }
      else if (col === 'human_checked') { av = av === 'yes' ? 1 : 0; bv = bv === 'yes' ? 1 : 0; }
      else { av = String(av || '').toLowerCase(); bv = String(bv || '').toLowerCase(); }
      if (av < bv) return -1 * dir;
      if (av > bv) return 1 * dir;
      return 0;
    });
  }

  function visibleEntries() { return sortEntries(filteredData()); }

  function pairsFrom(entries) {
    var byPair = {};
    entries.forEach(function (e) {
      if (!e.pair_id) return;
      (byPair[e.pair_id] = byPair[e.pair_id] || []).push(e);
    });
    return byPair;
  }

  // ---------- URL state ----------
  function stateFromURL() {
    var p = new URLSearchParams(window.location.search);
    var langParam = p.get('lang');
    var storedLang = null;
    try { storedLang = localStorage.getItem('tran3620-lang'); } catch (e) {}
    var next = {
      lang: langParam === 'zh' ? 'zh' : (langParam === 'en' ? 'en' : (storedLang === 'zh' ? 'zh' : 'en')),
      region: p.get('region') || 'all',
      category: p.get('category') || 'all',
      checked: p.get('checked') || 'all',
      genre: p.get('genre') || 'all',
      decade: p.get('decade') || 'all',
      q: p.get('q') || '',
      pair: p.get('pair') || null,
      barMode: p.get('bar') === 'percent' ? 'percent' : 'count',
      sortCol: p.get('sort') || 'id',
      sortDir: p.get('dir') === 'desc' ? 'desc' : 'asc',
      sankeyTopN: clampInt(p.get('topn'), 5, 25, 25),
      sankeyMinW: clampInt(p.get('minw'), 1, 25, 1)
    };
    if (REGIONS.indexOf(next.region) === -1) next.region = 'all';
    if (CATS.indexOf(next.category) === -1) next.category = 'all';
    if (['yes', 'no'].indexOf(next.checked) === -1) next.checked = 'all';
    if (GENRES.indexOf(next.genre) === -1) next.genre = 'all';
    if (DECADES.indexOf(next.decade) === -1) next.decade = 'all';
    var validCols = ['id', 'source_text', 'target_text', 'region', 'category', 'year', 'genre_bucket', 'human_checked'];
    if (validCols.indexOf(next.sortCol) === -1) next.sortCol = 'id';
    return next;
  }

  function clampInt(v, min, max, dflt) {
    var n = parseInt(v, 10);
    if (isNaN(n)) return dflt;
    return Math.max(min, Math.min(max, n));
  }

  function stateToURL() {
    var p = new URLSearchParams();
    if (state.lang === 'zh') p.set('lang', 'zh');
    if (state.region !== 'all') p.set('region', state.region);
    if (state.category !== 'all') p.set('category', state.category);
    if (state.checked !== 'all') p.set('checked', state.checked);
    if (state.genre !== 'all') p.set('genre', state.genre);
    if (state.decade !== 'all') p.set('decade', state.decade);
    if (state.q) p.set('q', state.q);
    if (state.pair) p.set('pair', state.pair);
    if (state.barMode === 'percent') p.set('bar', 'percent');
    if (state.sortCol !== 'id') p.set('sort', state.sortCol);
    if (state.sortDir !== 'asc') p.set('dir', 'desc');
    if (state.sankeyTopN !== 25) p.set('topn', String(state.sankeyTopN));
    if (state.sankeyMinW !== 1) p.set('minw', String(state.sankeyMinW));
    var qs = p.toString();
    var url = window.location.pathname + (qs ? '?' + qs : '');
    window.history.replaceState(null, '', url);
  }

  function setState(patch, opts) {
    var key;
    for (key in patch) {
      if (patch.hasOwnProperty(key)) state[key] = patch[key];
    }
    if (opts && opts.noUrl) return;
    stateToURL();
  }

  // ---------- element access ----------
  function el(id) { return document.getElementById(id); }

  // ---------- chart helpers ----------
  function initChart(id) {
    if (!charts[id]) charts[id] = echarts.init(el(id));
    return charts[id];
  }

  function renderAll() {
    renderText();
    renderFilters();
    renderBar();
    renderSankey();
    renderTreemap();
    renderHeatmap();
    renderKwic();
    renderTable();
    renderSortIndicators();
    var n = filteredData().length;
    el('empty-notice').hidden = n > 0;
    el('empty-notice').textContent = t('emptyNotice');
    stateToURL();
  }

  function renderText() {
    document.documentElement.lang = state.lang;
    el('site-title').textContent = t('title');
    el('site-subtitle').textContent = t('subtitle');
    el('site-stats').textContent = t('stats');
    el('lang-toggle').textContent = t('langLabel');
    el('nav-explorer').textContent = t('navExplorer');
    el('nav-codebook').textContent = t('navCodebook');
    el('nav-report').textContent = t('navReport');
    el('nav-ai').textContent = t('navAI');
    el('filter-heading').textContent = t('filters');
    el('search').placeholder = t('search');
    el('clear-filters').textContent = t('clear');
    el('bar-title').textContent = t('barTitle');
    el('bar-toggle').textContent = state.barMode === 'count' ? t('barPercentShort') : t('barCountShort');
    el('sankey-title').textContent = t('sankeyTitle');
    el('treemap-title').textContent = t('treemapTitle');
    el('heatmap-title').textContent = t('heatmapTitle');
    el('kwic-title').textContent = t('kwicTitle');
    el('kwic-hint').textContent = t('kwicHint');
    el('table-title').textContent = t('tableTitle');
    el('th-id').firstChild.textContent = t('thId');
    el('th-en').firstChild.textContent = t('thEn');
    el('th-zh').firstChild.textContent = t('thZh');
    el('th-region').firstChild.textContent = t('thRegion');
    el('th-category').firstChild.textContent = t('thCategory');
    el('th-year').firstChild.textContent = t('thYear');
    el('th-genre').firstChild.textContent = t('thGenre');
    el('th-checked').firstChild.textContent = t('thChecked');
    el('th-source').textContent = t('thSource');
    el('footer-note').textContent = t('footer');
    el('lbl-search').textContent = t('lblSearch');
    el('lbl-region').textContent = t('lblRegion');
    el('lbl-category').textContent = t('lblCategory');
    el('lbl-checked').textContent = t('lblChecked');
    el('lbl-genre').textContent = t('lblGenre');
    el('lbl-decade').textContent = t('lblDecade');
    el('lbl-topn').textContent = t('lblTopn');
    el('lbl-minw').textContent = t('lblMinw');
    el('csv-export').textContent = t('csvLabel');
    el('cap-bar-num').textContent = t('capBarNum');
    el('cap-bar-text').textContent = t('capBarText');
    el('cap-sankey-num').textContent = t('capSankeyNum');
    el('cap-sankey-text').textContent = t('capSankeyText');
    el('cap-treemap-num').textContent = t('capTreemapNum');
    el('cap-treemap-text').textContent = t('capTreemapText');
    el('cap-heatmap-num').textContent = t('capHeatmapNum');
    el('cap-heatmap-text').textContent = t('capHeatmapText');
    el('cap-table-num').textContent = t('capTableNum');
    el('cap-table-text').textContent = t('capTableText');
    el('bar-chart').setAttribute('aria-label', t('barTitle'));
    el('sankey-chart').setAttribute('aria-label', t('sankeyTitle'));
    el('treemap-chart').setAttribute('aria-label', t('treemapTitle'));
    el('heatmap-chart').setAttribute('aria-label', t('heatmapTitle'));
  }

  function renderFilters() {
    var entries = filteredData();
    el('results-count').textContent = entries.length + ' / ' + DATA.length + ' ' + t('results');
    fillSelect('region-filter', [['all', t('all')]].concat(REGIONS.map(function (r) { return [r, regionName(r)]; })), state.region);
    fillSelect('category-filter', [['all', t('all')]].concat(CATS.map(function (c) { return [c, catName(c)]; })), state.category);
    fillSelect('checked-filter', [['all', t('all')], ['yes', t('checkedYes')], ['no', t('checkedNo')]], state.checked);
    fillSelect('genre-filter', [['all', t('all')]].concat(GENRES.map(function (g) { return [g, genreName(g)]; })), state.genre);
    fillSelect('decade-filter', [['all', t('all')]].concat(DECADES.map(function (d) { return [d, d]; })), state.decade);
    el('search').value = state.q;
    el('sankey-topn').value = String(state.sankeyTopN);
    el('sankey-topn-val').textContent = String(state.sankeyTopN);
    el('sankey-minw').value = String(state.sankeyMinW);
    el('sankey-minw-val').textContent = String(state.sankeyMinW);
  }

  function fillSelect(id, options, value) {
    var sel = el(id);
    sel.innerHTML = '';
    options.forEach(function (o) {
      var opt = document.createElement('option');
      opt.value = o[0];
      opt.textContent = o[1];
      sel.appendChild(opt);
    });
    sel.value = value;
  }

  // ---------- bar chart ----------
  function renderBar() {
    var entries = filteredData();
    var counts = { 'Hong Kong': {}, 'Taiwan': {} };
    REGIONS.forEach(function (r) { CATS.forEach(function (c) { counts[r][c] = 0; }); });
    entries.forEach(function (e) { counts[e.region][e.category] += 1; });

    var totals = { 'Hong Kong': 0, 'Taiwan': 0 };
    REGIONS.forEach(function (r) { CATS.forEach(function (c) { totals[r] += counts[r][c]; }); });

    var activeRegions = state.region !== 'all' ? [state.region] : REGIONS;

    function valueFor(r, c) {
      if (state.barMode === 'percent') {
        return totals[r] ? +(counts[r][c] / totals[r] * 100).toFixed(1) : 0;
      }
      return counts[r][c];
    }

    var narrow = window.innerWidth < 720;
    var chart = initChart('bar-chart');
    chart.setOption({
      color: activeRegions.map(function (r) { return REGION_COLOR[r]; }),
      tooltip: {
        trigger: 'axis',
        axisPointer: { type: 'shadow' },
        formatter: function (params) {
          var lines = params.map(function (p) {
            var r = p.seriesName;
            var c = p.name;
            var cnt = counts[r][c];
            var pct = totals[r] ? (cnt / totals[r] * 100).toFixed(1) : '0.0';
            return p.marker + ' ' + regionName(r) + ' · ' + catName(c) + '<br>&nbsp;&nbsp;' +
              (state.barMode === 'percent' ? p.value + '% (' + cnt + ')' : cnt + ' (' + pct + '%)');
          });
          return lines.join('<br>');
        }
      },
      legend: { data: activeRegions, bottom: 0, formatter: function (name) { return regionName(name); } },
      grid: { left: 10, right: 10, top: 20, bottom: 58, containLabel: true },
      xAxis: {
        type: 'category',
        data: CATS,
        axisLabel: {
          formatter: function (c) { return CAT_INFO[c][state.lang]; },
          interval: 0,
          rotate: narrow ? 35 : 0,
          width: narrow ? 110 : undefined,
          overflow: narrow ? 'truncate' : undefined,
          fontSize: narrow ? 9 : 11
        }
      },
      yAxis: {
        type: 'value',
        name: state.barMode === 'percent' ? t('barPercent') : t('barCount'),
        nameLocation: 'middle',
        nameGap: 42
      },
      series: activeRegions.map(function (r) {
        return {
          name: r,
          type: 'bar',
          data: CATS.map(function (c) { return valueFor(r, c); }),
          itemStyle: { color: REGION_COLOR[r], borderRadius: [3, 3, 0, 0] },
          barMaxWidth: 30
        };
      })
    }, true);

    chart.off('click');
    chart.on('click', function (params) {
      if (params.componentType === 'series') {
        setState({ category: params.name === state.category ? 'all' : params.name });
        renderAll();
      }
    });
  }

  // ---------- sankey ----------
  function renderSankey() {
    var chart = initChart('sankey-chart');
    if (state.region !== 'all') {
      chart.clear();
      el('sankey-note').hidden = false;
      el('sankey-note').textContent = t('sankeyNote');
      return;
    }
    el('sankey-note').hidden = true;

    var pairs = pairsFrom(filteredData());
    var linksMap = {};
    Object.keys(pairs).forEach(function (pid) {
      var arr = pairs[pid];
      var hk = null, tw = null;
      arr.forEach(function (e) {
        if (e.region === 'Hong Kong') hk = e;
        if (e.region === 'Taiwan') tw = e;
      });
      if (hk && tw) {
        var key = hk.category + '->' + tw.category;
        linksMap[key] = (linksMap[key] || 0) + 1;
      }
    });

    var nodes = [];
    CATS.forEach(function (c) { nodes.push({ name: 'HK ' + c, itemStyle: { color: CAT_COLOR[c] } }); });
    CATS.forEach(function (c) { nodes.push({ name: 'TW ' + c, itemStyle: { color: CAT_COLOR[c] } }); });

    var links = Object.keys(linksMap).map(function (key) {
      var parts = key.split('->');
      return { source: 'HK ' + parts[0], target: 'TW ' + parts[1], value: linksMap[key] };
    }).filter(function (l) { return l.value >= state.sankeyMinW; })
      .sort(function (a, b) { return b.value - a.value; })
      .slice(0, state.sankeyTopN);

    function nodeLabel(name) {
      var parts = name.split(' ');
      var side = parts[0] === 'HK' ? '港' : '台';
      return state.lang === 'en' ? parts[0] + ' · ' + parts[1] : side + ' · ' + parts[1];
    }

    chart.setOption({
      tooltip: {
        trigger: 'item',
        formatter: function (p) {
          if (p.dataType === 'edge') {
            var s = p.data.source.split(' ')[1];
            var tg = p.data.target.split(' ')[1];
            return catName(s) + ' → ' + catName(tg) + '<br>' + p.data.value + ' ' + t('results');
          }
          return p.name;
        }
      },
      series: [{
        type: 'sankey',
        left: 16, right: 16, top: 16, bottom: 16,
        nodeWidth: 16,
        nodeGap: 10,
        data: nodes,
        links: links,
        nodeAlign: 'left',
        label: { formatter: function (p) { return nodeLabel(p.name); }, fontSize: 11 },
        lineStyle: { color: 'gradient', opacity: 0.35, curveness: 0.5 }
      }]
    }, true);

    chart.off('click');
    chart.on('click', function (params) {
      if (params.dataType === 'node') {
        var c = params.name.split(' ')[1];
        setState({ category: c === state.category ? 'all' : c });
        renderAll();
      }
    });
  }

  // ---------- treemap ----------
  function renderTreemap() {
    var entries = filteredData();
    var counts = {};
    CATS.forEach(function (c) { counts[c] = { 'Hong Kong': 0, 'Taiwan': 0 }; });
    entries.forEach(function (e) { counts[e.category][e.region] += 1; });

    var data = REGIONS.map(function (r) {
      var children = CATS.map(function (c) { return { name: c, value: counts[c][r] }; });
      var total = CATS.reduce(function (sum, c) { return sum + counts[c][r]; }, 0);
      return { name: r, value: total, itemStyle: { color: REGION_COLOR[r] }, children: children };
    });

    var chart = initChart('treemap-chart');
    chart.setOption({
      color: [REGION_COLOR['Hong Kong'], REGION_COLOR['Taiwan']],
      tooltip: {
        formatter: function (p) {
          var label;
          if (p.name in CAT_INFO) label = catName(p.name);
          else if (p.name in REGION_INFO) label = regionName(p.name);
          else label = p.name;
          return label + '<br>' + p.value + ' ' + t('results');
        }
      },
      series: [{
        type: 'treemap',
        roam: false,
        sort: null,
        nodeClick: 'zoomToNode',
        breadcrumb: { show: false },
        label: {
          show: true,
          fontSize: 12,
          formatter: function (p) {
            if (p.name in CAT_INFO) return p.name;
            if (p.name in REGION_INFO) return regionName(p.name);
            return p.name;
          }
        },
        upperLabel: { show: true, height: 26, fontSize: 12 },
        itemStyle: { borderColor: '#fff', borderWidth: 1, gapWidth: 1 },
        levels: [
          { itemStyle: { borderWidth: 2, gapWidth: 2 } },
          { colorSaturation: [0.35, 0.6] }
        ],
        data: data
      }]
    }, true);

    chart.off('click');
    chart.on('click', function (params) {
      if (params.name in REGION_INFO) {
        setState({ region: params.name === state.region ? 'all' : params.name });
      } else if (params.name in CAT_INFO) {
        setState({ category: params.name === state.category ? 'all' : params.name });
      }
      renderAll();
    });
  }

  // ---------- heatmap ----------
  function renderHeatmap() {
    var entries = filteredData();
    var grid = {};
    CATS.forEach(function (c) { grid[c] = {}; DECADES.forEach(function (d) { grid[c][d] = 0; }); });
    entries.forEach(function (e) {
      var d = decadeOf(e.year);
      if (d && grid[e.category] && grid[e.category][d] !== undefined) grid[e.category][d] += 1;
    });

    var data = [];
    var maxVal = 0;
    DECADES.forEach(function (d, xi) {
      CATS.forEach(function (c, yi) {
        var v = grid[c][d];
        if (v > maxVal) maxVal = v;
        if (v > 0) data.push([xi, yi, v]);
      });
    });

    var chart = initChart('heatmap-chart');
    chart.setOption({
      tooltip: {
        position: 'top',
        formatter: function (p) {
          var c = CATS[p.value[1]];
          var d = DECADES[p.value[0]];
          return catName(c) + ' · ' + d + '<br>' + p.value[2] + ' ' + t('results');
        }
      },
      grid: { left: 212, right: 20, top: 18, bottom: 76 },
      xAxis: { type: 'category', data: DECADES, splitArea: { show: true } },
      yAxis: {
        type: 'category',
        data: CATS,
        splitArea: { show: true },
        axisLabel: { formatter: function (c) { return CAT_INFO[c][state.lang]; }, fontSize: 11, width: 190, overflow: 'truncate' }
      },
      visualMap: {
        min: 0,
        max: maxVal || 1,
        calculable: true,
        orient: 'horizontal',
        left: 'center',
        bottom: 0,
        inRange: { color: ['#F7F5F0', '#1B263B'] }
      },
      series: [{
        type: 'heatmap',
        data: data,
        label: { show: true, fontSize: 9 },
        emphasis: { itemStyle: { shadowBlur: 6, shadowColor: 'rgba(0,0,0,0.3)' } }
      }]
    }, true);

    chart.off('click');
    chart.on('click', function (params) {
      var d = DECADES[params.value[0]];
      var c = CATS[params.value[1]];
      setState({
        decade: d === state.decade ? 'all' : d,
        category: c === state.category ? 'all' : c
      });
      renderAll();
    });
  }

  // ---------- KWIC ----------
  var STOPWORDS = {
    the: 1, a: 1, an: 1, and: 1, of: 1, to: 1, in: 1, for: 1, on: 1, with: 1,
    is: 1, it: 1, its: 1, as: 1, at: 1, by: 1, or: 1, be: 1, film: 1, movie: 1
  };

  function renderKwic() {
    var box = el('kwic-chips');
    box.innerHTML = '';
    var counts = {};
    function add(w) {
      if (!w || w.length < 2) return;
      counts[w] = (counts[w] || 0) + 1;
    }
    filteredData().forEach(function (e) {
      String(e.source_text || '').toLowerCase().replace(/[^a-z0-9']+/g, ' ').split(' ').forEach(function (w) {
        if (w.length >= 3 && !STOPWORDS[w]) add(w);
      });
      var cjk = String(e.target_text || '').replace(/[^\u4e00-\u9fff]+/g, '');
      for (var i = 0; i + 2 <= cjk.length; i++) add(cjk.slice(i, i + 2));
    });
    var items = Object.keys(counts).map(function (w) { return { w: w, n: counts[w] }; })
      .filter(function (it) {
        return /[\u4e00-\u9fff]/.test(it.w) ? it.n >= 3 : it.n >= 2;
      })
      .sort(function (a, b) { return b.n - a.n; })
      .slice(0, 40);
    items.forEach(function (it) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'kwic-chip';
      b.textContent = it.w;
      var s = document.createElement('span');
      s.className = 'kwic-count';
      s.textContent = String(it.n);
      b.appendChild(s);
      b.addEventListener('click', function () {
        setState({ q: it.w });
        renderAll();
        el('search').scrollIntoView({ behavior: 'smooth', block: 'center' });
        el('search').focus();
      });
      box.appendChild(b);
    });
  }

  // ---------- table ----------
  function renderTable() {
    var entries = visibleEntries();
    var tbody = el('table-body');
    tbody.innerHTML = '';

    entries.forEach(function (e) {
      var tr = document.createElement('tr');
      tr.tabIndex = 0;
      tr.setAttribute('role', 'button');
      if (state.pair && e.pair_id === state.pair) tr.className = 'pair-highlight';

      var tdId = document.createElement('td');
      tdId.textContent = e.id;

      var tdEn = document.createElement('td');
      tdEn.textContent = e.source_text;

      var tdZh = document.createElement('td');
      tdZh.textContent = e.target_text;

      var tdRegion = document.createElement('td');
      tdRegion.textContent = regionName(e.region);

      var tdCat = document.createElement('td');
      var badge = document.createElement('span');
      badge.className = 'cat-badge';
      badge.style.background = CAT_COLOR[e.category];
      badge.textContent = e.category;
      tdCat.appendChild(badge);
      tdCat.appendChild(document.createTextNode(' ' + catName(e.category)));

      var tdYear = document.createElement('td');
      tdYear.textContent = e.year;

      var tdGenre = document.createElement('td');
      tdGenre.textContent = genreName(e.genre_bucket);

      var tdChecked = document.createElement('td');
      tdChecked.textContent = e.human_checked === 'yes' ? t('yes') : t('no');

      var tdSource = document.createElement('td');
      if (e.wikidata_id) {
        var a = document.createElement('a');
        a.className = 'src-link';
        a.href = 'https://www.wikidata.org/entity/' + encodeURIComponent(e.wikidata_id);
        a.target = '_blank';
        a.rel = 'noopener';
        a.textContent = '↗';
        a.setAttribute('aria-label', e.id + ' Wikidata');
        tdSource.appendChild(a);
      } else {
        tdSource.textContent = '—';
      }

      tr.appendChild(tdId);
      tr.appendChild(tdEn);
      tr.appendChild(tdZh);
      tr.appendChild(tdRegion);
      tr.appendChild(tdCat);
      tr.appendChild(tdYear);
      tr.appendChild(tdGenre);
      tr.appendChild(tdChecked);
      tr.appendChild(tdSource);

      function togglePair() {
        setState({ pair: state.pair === e.pair_id ? null : e.pair_id });
        renderTable();
        renderPairDetail();
        if (state.pair) scrollToPair();
      }
      tr.addEventListener('click', togglePair);
      tr.addEventListener('keydown', function (ev) {
        if (ev.key === 'Enter' || ev.key === ' ') {
          ev.preventDefault();
          togglePair();
        }
      });

      tbody.appendChild(tr);
    });

    renderPairDetail();
  }

  function renderSortIndicators() {
    ['id', 'source_text', 'target_text', 'region', 'category', 'year', 'genre_bucket', 'human_checked'].forEach(function (key) {
      var th = document.querySelector('th[data-key="' + key + '"]');
      if (!th) return;
      var ind = th.querySelector('.sort-indicator');
      if (ind) ind.textContent = state.sortCol === key ? (state.sortDir === 'asc' ? '↑' : '↓') : '';
      th.setAttribute('aria-sort', state.sortCol === key ? (state.sortDir === 'asc' ? 'ascending' : 'descending') : 'none');
    });
  }

  function scrollToPair(opts) {
    if (!state.pair) return;
    var wrap = el('corpus-table').closest('.table-wrap');
    var panel = el('corpus-table').closest('.table-panel');
    var hl = document.querySelector('#table-body tr.pair-highlight');
    if (wrap && hl) {
      var rect = hl.getBoundingClientRect();
      var wrapRect = wrap.getBoundingClientRect();
      var target = wrap.scrollTop + (rect.top - wrapRect.top) - wrap.clientHeight / 2;
      wrap.scrollTop = Math.max(0, target);
    }
    if (panel && (!opts || opts.page !== false)) {
      var root = document.documentElement;
      var prev = root.style.scrollBehavior;
      root.style.scrollBehavior = 'auto';  // temporarily disable CSS smooth
      window.scrollTo(0, panel.getBoundingClientRect().top + window.pageYOffset - 12);
      root.style.scrollBehavior = prev;
    }
  }

  // Recompute after layout/fonts settle: row heights change once the webfont loads,
  // which makes the first scrollTop calculation too small.
  function settlePairScroll() {
    if (!state.pair) return;
    var tries = 0;
    function once() {
      scrollToPair({ smooth: false, page: tries === 0 });
      tries += 1;
      if (tries < 3) setTimeout(once, 250);
    }
    requestAnimationFrame(function () {
      once();
      if (document.fonts && document.fonts.ready && document.fonts.ready.then) {
        document.fonts.ready.then(once);
      }
      window.addEventListener('load', once, { once: true });
    });
  }

  function renderPairDetail() {
    var box = el('pair-detail');
    if (!state.pair) {
      box.hidden = true;
      box.innerHTML = '';
      return;
    }
    var pairEntries = DATA.filter(function (e) { return e.pair_id === state.pair; });
    if (!pairEntries.length) {
      box.hidden = true;
      return;
    }

    var inView = filteredData().some(function (e) { return e.pair_id === state.pair; });
    box.hidden = false;
    box.innerHTML = '';

    var h = document.createElement('h3');
    h.textContent = t('pairDetail') + ' · ' + pairEntries[0].source_text;
    box.appendChild(h);

    if (!inView) {
      var warn = document.createElement('p');
      warn.className = 'pair-warn';
      warn.textContent = t('pairHidden');
      box.appendChild(warn);
      var clearFilters = document.createElement('button');
      clearFilters.className = 'chip-btn';
      clearFilters.type = 'button';
      clearFilters.textContent = t('clearFiltersBtn');
      clearFilters.addEventListener('click', function () {
        setState({ region: 'all', category: 'all', checked: 'all', genre: 'all', decade: 'all', q: '' });
        renderAll();
        scrollToPair();
      });
      box.appendChild(clearFilters);
    }

    var row = document.createElement('div');
    row.className = 'pair-row';
    pairEntries.forEach(function (e) {
      var item = document.createElement('div');
      item.className = 'pair-item';
      var title = document.createElement('div');
      title.className = 'title';
      title.textContent = regionName(e.region) + ' · ' + e.target_text;
      var meta = document.createElement('div');
      meta.textContent = catName(e.category) + ' · ' + e.year;
      item.appendChild(title);
      item.appendChild(meta);
      row.appendChild(item);
    });
    box.appendChild(row);

    var clearPair = document.createElement('button');
    clearPair.className = 'chip-btn';
    clearPair.type = 'button';
    clearPair.textContent = t('clearPair');
    clearPair.addEventListener('click', function () {
      setState({ pair: null });
      renderAll();
    });
    box.appendChild(clearPair);
  }

  // ---------- CSV export ----------
  function exportCSV() {
    var rows = visibleEntries();
    var cols = ['id', 'pair_id', 'source_text', 'target_text', 'region', 'category',
                'year', 'genre', 'genre_bucket', 'human_checked'];
    function esc(v) {
      v = (v === undefined || v === null) ? '' : String(v);
      return '"' + v.replace(/"/g, '""') + '"';
    }
    var lines = [cols.join(',')].concat(rows.map(function (e) {
      return cols.map(function (c) { return esc(e[c]); }).join(',');
    }));
    var blob = new Blob(['\ufeff' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8;' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = 'translation-corpus.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  // ---------- events ----------
  function bindEvents() {
    el('csv-export').addEventListener('click', exportCSV);
    el('lang-toggle').addEventListener('click', function () {
      state.lang = state.lang === 'en' ? 'zh' : 'en';
      try { localStorage.setItem('tran3620-lang', state.lang); } catch (e) {}
      renderAll();
    });

    el('search').addEventListener('input', function () {
      var val = el('search').value;
      clearTimeout(searchTimer);
      searchTimer = setTimeout(function () {
        setState({ q: val });
        renderAll();
      }, 250);
    });

    el('region-filter').addEventListener('change', function () { setState({ region: el('region-filter').value }); renderAll(); });
    el('category-filter').addEventListener('change', function () { setState({ category: el('category-filter').value }); renderAll(); });
    el('checked-filter').addEventListener('change', function () { setState({ checked: el('checked-filter').value }); renderAll(); });
    el('genre-filter').addEventListener('change', function () { setState({ genre: el('genre-filter').value }); renderAll(); });
    el('decade-filter').addEventListener('change', function () { setState({ decade: el('decade-filter').value }); renderAll(); });

    el('clear-filters').addEventListener('click', function () {
      setState({ region: 'all', category: 'all', checked: 'all', genre: 'all', decade: 'all', q: '', pair: null });
      renderAll();
    });

    el('bar-toggle').addEventListener('click', function () {
      state.barMode = state.barMode === 'count' ? 'percent' : 'count';
      renderText();
      renderBar();
      stateToURL();
    });

    el('sankey-topn').addEventListener('input', function () {
      state.sankeyTopN = clampInt(this.value, 5, 25, 25);
      el('sankey-topn-val').textContent = String(state.sankeyTopN);
      renderSankey();
      stateToURL();
    });
    el('sankey-minw').addEventListener('input', function () {
      state.sankeyMinW = clampInt(this.value, 1, 25, 1);
      el('sankey-minw-val').textContent = String(state.sankeyMinW);
      renderSankey();
      stateToURL();
    });

    document.querySelectorAll('th[data-key]').forEach(function (th) {
      th.addEventListener('click', function () {
        var key = th.getAttribute('data-key');
        if (state.sortCol === key) {
          state.sortDir = state.sortDir === 'asc' ? 'desc' : 'asc';
        } else {
          state.sortCol = key;
          state.sortDir = 'asc';
        }
        renderTable();
        renderSortIndicators();
        stateToURL();
      });
      th.addEventListener('keydown', function (ev) {
        if (ev.key === 'Enter' || ev.key === ' ') {
          ev.preventDefault();
          th.click();
        }
      });
    });

    window.addEventListener('resize', function () {
      Object.keys(charts).forEach(function (id) { charts[id].resize(); });
    });

    window.addEventListener('popstate', function () {
      state = stateFromURL();
      renderAll();
      if (state.pair) settlePairScroll();
    });
  }

  // ---------- init ----------
  function init() {
    collectFacets();
    state = stateFromURL();
    try { localStorage.setItem('tran3620-lang', state.lang); } catch (e) {}
    bindEvents();
    renderAll();
    if (state.pair) settlePairScroll();
  }

  if (typeof echarts === 'undefined') {
    document.body.insertAdjacentHTML('afterbegin', '<div style="padding:16px;background:#fdecea;color:#a33;border:1px solid #f5c6c6;">Error: echarts.min.js failed to load.</div>');
  } else if (!DATA.length) {
    document.body.insertAdjacentHTML('afterbegin', '<div style="padding:16px;background:#fdecea;color:#a33;border:1px solid #f5c6c6;">Error: corpus data failed to load.</div>');
  } else {
    init();
  }
})();
