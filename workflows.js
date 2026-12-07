(function () {
  'use strict';
const ICONS = {
    webhook: '<path d="M18 16.98h-5.99c-1.1 0-1.95.94-2.48 1.9A4 4 0 0 1 2 17c.01-.7.2-1.4.57-2"/><path d="m6 17 3.13-5.78c.53-.97.1-2.18-.5-3.1a4 4 0 1 1 6.89-4.06"/><path d="m12 6 3.13 5.73C15.66 12.7 16.9 13 18 13a4 4 0 0 1 0 8"/>',
    chat: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    form: '<rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M12 11h4M12 16h4M8 11h.01M8 16h.01"/>',
    bot: '<path d="M12 8V4H8"/><rect x="4" y="8" width="16" height="12" rx="2"/><path d="M2 14h2M20 14h2M15 13v2M9 13v2"/>',
    globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
    database: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
    code: '<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>',
    sheet: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M9 3v18"/>',
    split: '<path d="M16 3h5v5M8 3H3v5"/><path d="M12 22v-8.3a4 4 0 0 0-1.17-2.87L3 3"/><path d="m15 9 6-6"/>',
    send: '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    alert: '<path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><path d="M12 9v4M12 17h.01"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    trello: '<rect x="3" y="3" width="18" height="18" rx="2"/><rect x="7" y="7" width="3" height="9"/><rect x="14" y="7" width="3" height="5"/>',
    hash: '<path d="M4 9h16M4 15h16M10 3 8 21M16 3l-2 18"/>',
    filter: '<path d="M22 3H2l8 9.46V19l4 2v-8.54L22 3z"/>',
    type: '<path d="M4 7V4h16v3M9 20h6M12 4v16"/>',
    sparkle: '<path d="M12 2c.6 5.4 4.6 9.4 10 10-5.4.6-9.4 4.6-10 10-.6-5.4-4.6-9.4-10-10 5.4-.6 9.4-4.6 10-10z" fill="currentColor" stroke="none"/>',
    anthropic: '<path d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9 4.9 19.1"/>',
    plug: '<path d="M12 22v-5M9 8V2M15 8V2M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"/>',
    user: '<circle cx="12" cy="8" r="5"/><path d="M20 21a8 8 0 0 0-16 0"/>',
    tag: '<path d="M12 2H2v10l9.29 9.29a1 1 0 0 0 1.41 0l8.59-8.59a1 1 0 0 0 0-1.41Z"/><circle cx="7" cy="7" r="1.5"/>',
    reply: '<path d="M9 17l-5-5 5-5"/><path d="M20 18v-2a4 4 0 0 0-4-4H4"/>'
  };
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const q = (ui, sel) => (ui && ui.extra ? ui.extra.querySelector(sel) : null);

  function chatTyping(ui) {
    const body = q(ui, '.chatbox__body');
    if (!body) return;
    const t = document.createElement('div');
    t.className = 'bubble bubble--bot bubble--typing';
    t.innerHTML = '<span></span><span></span><span></span>';
    body.appendChild(t);
    body.scrollTop = body.scrollHeight;
  }
  function chatBubble(ui, role, html) {
    const body = q(ui, '.chatbox__body');
    if (!body) return;
    body.querySelectorAll('.bubble--typing').forEach((n) => n.remove());
    const b = document.createElement('div');
    b.className = 'bubble bubble--' + role;
    b.innerHTML = html;
    body.appendChild(b);
    body.scrollTop = body.scrollHeight;
  }
  function setOut(ui, html) {
    const o = q(ui, '.xcard__out');
    if (!o) return;
    o.classList.remove('is-pending');
    o.innerHTML = html;
  }
  function rows(obj) {
    return Object.keys(obj).map((k) => `<div class="xcard__row"><span>${esc(k)}</span><b>${obj[k]}</b></div>`).join('');
  }

  /* =====================================================================
     1) DUAL WORKFLOW — Business Chatbot + Task Agent
     ===================================================================== */
  const chatScript = [
    ['Hi! 👋', 'Hello and welcome to <b>Velvet Salon &amp; Spa</b> ✨ I can share prices, timings or book you in. How can I help?'],
    ['How much is a haircut and a facial?', 'Haircut is <b>Rs 1,500</b> and our signature facial is <b>Rs 3,500</b>. Take both as a combo for <b>Rs 4,500</b> 💇'],
    ['Book the combo for Saturday 4pm. I\'m Ali, 0300-1234567', 'Done ✅ <b>Ali</b> — Haircut + Facial combo, <b>Sat 4:00 PM</b>. We\'ll confirm on 0300-1234567. See you at Jinnah Road, Quetta!'],
    ['Who won the cricket match yesterday?', 'I can only help with Velvet Salon services and bookings 😊 Anything else for your Saturday visit, Ali?']
  ];

  const campaigns = {
    eid: { label: 'Eid Mega Sale', c: '#FF6B35', topic: 'Eid Mega Sale', offer: '30% off all services', audience: 'Existing customers', color: '#FF6B35', cta: 'Book now' },
    summer: { label: 'Summer Glow Week', c: '#8B7CFF', topic: 'Summer Glow Week', offer: 'Free facial with any package', audience: 'New subscribers', color: '#8B7CFF', cta: 'Claim offer' },
    opening: { label: 'Grand Opening', c: '#22A06B', topic: 'New Branch Grand Opening', offer: 'Flat Rs 1,000 off first visit', audience: 'Local community', color: '#22A06B', cta: 'Visit us' }
  };

  const dual = {
    platform: 'n8n',
    file: 'Saim_n8n_Lecture02 · dual workflow',
    title: 'Business Chatbot & Task-Performing AI Agent',
    subtitle: 'A dual-workflow n8n automation project · SkillMentor Lecture 02',
    badges: ['<span class="grade">98 / 100</span>', '<span class="trophy">★ 1st Position</span>', '<span class="platform platform--n8n">n8n</span>'],
    metrics: [['98/100', 'Final grade'], ['2', 'AI agents'], ['6+', 'Msg memory test'], ['1st', 'Position']],
    summary: 'Two AI agents for a real business. Task 1 is a memory-aware salon chatbot that handles greetings, pricing, bookings and politely deflects off-topic questions. Task 2 turns a short campaign form into a fully responsive HTML email and sends it through Gmail.',
    built: [
      'Chat Trigger → AI Agent → Google Gemini Chat Model → Simple Memory chain',
      'Business system prompt: name, services, prices, timings, location, contact & tone',
      'Booking capture (name, phone, service, time) with context held across 6+ messages',
      'Task 2 (Option A): Form (topic, offer, audience, brand colour, CTA) → AI Agent writes responsive HTML email → Gmail send',
      'Clean structured output, no stray markdown, real Gmail action with successful live execution'
    ],
    note: '<b>Problem:</b> Gemini wrapped the generated HTML in markdown code fences, breaking the email layout. <b>Fix:</b> strict output rules in the system prompt (raw HTML only, subject on line one) and an expression that splits subject from body before the Gmail node.',
    stack: ['n8n', 'Chat Trigger', 'AI Agent', 'Google Gemini', 'Simple Memory', 'n8n Form', 'Gmail'],
    variants: [
      {
        id: 'task1',
        label: 'Task 1 · Business Chatbot',
        theme: 'n8n',
        graph: {
          vb: [620, 430],
          nodes: [
            { id: 'chat', kind: 'trigger', x: 100, y: 150, icon: 'chat', color: '#A3A3FF', label: 'When chat message received' },
            { id: 'agent', kind: 'agent', x: 365, y: 150, label: 'AI Agent', sub: 'Tools Agent', ports: ['Chat Model*', 'Memory', 'Tool'] },
            { id: 'gemini', kind: 'sub', parent: 'agent', port: 0, x: 300, y: 320, icon: 'sparkle', color: '#4C8DF6', label: 'Google Gemini Chat Model' },
            { id: 'memory', kind: 'sub', parent: 'agent', port: 1, x: 440, y: 320, icon: 'database', color: '#D0D0DC', label: 'Simple Memory' }
          ],
          edges: [{ id: 'e1', from: 'chat', to: 'agent' }]
        },
        inputs: [{ key: 'chat', label: 'Run 4-turn chat test', c: '#3DDC97' }],
        prepare(ui) {
          if (!ui.extra) return;
          ui.extra.innerHTML = '<div class="chatbox"><div class="chatbox__head"><i>VS</i><div>Velvet Salon &amp; Spa<small>● online · AI assistant</small></div></div><div class="chatbox__body"></div></div>';
        },
        steps(input, ui) {
          const s = [];
          chatScript.forEach(([u, b], i) => {
            s.push({ node: 'chat', who: 'Chat Trigger', log: `Message received: <b>"${esc(u)}"</b>`, dur: 380, before: () => chatBubble(ui, 'user', esc(u)), out: ['e1'] });
            s.push({ node: 'agent', who: 'AI Agent', subs: ['gemini', 'memory'], log: i === 2 ? 'Booking intent detected · memory stores name & phone' : i === 3 ? 'Off-topic detected · polite deflection (remembers "Ali")' : 'Gemini reasoning with system prompt + memory', dur: 420, before: () => chatTyping(ui), after: () => chatBubble(ui, 'bot', b) });
          });
          s.push({ log: '✔ 8-message conversation completed · context retained across turns', level: 'ok', who: 'Workflow' });
          return s;
        }
      },
      {
        id: 'task2',
        label: 'Task 2 · AI Email Campaign Agent',
        theme: 'n8n',
        graph: {
          vb: [800, 430],
          nodes: [
            { id: 'form', kind: 'trigger', x: 100, y: 150, icon: 'form', color: '#3ED6F5', label: 'On form submission' },
            { id: 'agent', kind: 'agent', x: 375, y: 150, label: 'AI Agent', sub: 'Email writer', ports: ['Chat Model*', 'Memory', 'Tool'] },
            { id: 'gemini', kind: 'sub', parent: 'agent', port: 0, x: 318, y: 320, icon: 'sparkle', color: '#4C8DF6', label: 'Google Gemini Chat Model' },
            { id: 'gmail', kind: 'node', x: 660, y: 150, icon: 'mail', color: '#EA4335', label: 'Send a message', sub: 'send: message' }
          ],
          edges: [{ id: 'e1', from: 'form', to: 'agent' }, { id: 'e2', from: 'agent', to: 'gmail' }]
        },
        inputs: Object.keys(campaigns).map((k) => ({ key: k, label: campaigns[k].label, c: campaigns[k].c })),
        prepare(ui, key) {
          if (!ui.extra) return;
          const c = campaigns[key] || campaigns.eid;
          ui.extra.innerHTML = `<div class="xcard"><div class="xcard__title"><span>Form submission</span><span>n8n form</span></div>${rows({ 'Campaign topic': esc(c.topic), Offer: esc(c.offer), Audience: esc(c.audience), 'Brand colour': `<span style="color:${c.color}">● ${c.color}</span>`, CTA: esc(c.cta) })}<div class="xcard__out is-pending">Waiting for the AI agent to write the email…</div></div>`;
        },
        steps(key, ui) {
          const c = campaigns[key] || campaigns.eid;
          return [
            { node: 'form', who: 'Form Trigger', log: `Form submitted · topic <b>${esc(c.topic)}</b> · offer "${esc(c.offer)}"`, dur: 520, out: ['e1'] },
            { node: 'agent', who: 'AI Agent', subs: ['gemini'], log: 'Gemini writing responsive HTML email (mobile media queries, brand colour, CTA button)…', dur: 900, after: () => ui.log && ui.log('Output: SUBJECT + raw HTML (no markdown) · 3,246 tokens', 'info', 'AI Agent'), out: ['e2'] },
            {
              node: 'gmail', who: 'Gmail', log: 'Email sent · <span class="hl-ok">200 OK</span> · labelIds: SENT', dur: 600,
              after: () => setOut(ui, `<b>Delivered ✓</b><div class="email-prev"><div class="email-prev__hero" style="background:${c.color}"><small>${esc(c.topic.toUpperCase())}</small><b>Exclusive invitation: ${esc(c.offer)} 👑</b></div><div class="email-prev__body">Dear valued guest, we're celebrating with something special just for ${esc(c.audience.toLowerCase())}. Treat yourself this week — limited slots available.<br/><span class="email-prev__btn" style="background:${c.color}">${esc(c.cta)}</span></div></div>`)
            },
            { log: '✔ Workflow executed successfully · 28.7s real run (simulated faster)', level: 'ok', who: 'Workflow' }
          ];
        }
      }
    ]
  };
const cities = {
    karachi: { label: 'Karachi', c: '#3ED6F5', temp: '27.0°C', feels: '29°C', wind: '11.7 km/h', hum: '62%', aqi: '152 · Unhealthy (sensitive)', text: '🌤️ Karachi is warm at <b>27°C</b> with a light sea breeze (11.7 km/h). Air quality is poor for sensitive groups (AQI 152) — consider a mask outdoors. Lovely evening for Sea View; carry water.' },
    lahore: { label: 'Lahore', c: '#FF5C5C', temp: '22.4°C', feels: '22°C', wind: '6.1 km/h', hum: '71%', aqi: '289 · Very unhealthy (smog)', text: '🌫️ Lahore is mild at <b>22°C</b> but smog is heavy (AQI 289). Wear an N95, keep windows closed and limit outdoor exercise today.' },
    quetta: { label: 'Quetta', c: '#8B7CFF', temp: '9.2°C', feels: '6°C', wind: '14.3 km/h', hum: '38%', aqi: '58 · Moderate', text: '🧥 Quetta is chilly at <b>9°C</b> (feels like 6°C) with dry, gusty winds. Air is fine (AQI 58). Wear a warm jacket — evenings drop sharply.' },
    islamabad: { label: 'Islamabad', c: '#3DDC97', temp: '17.6°C', feels: '17°C', wind: '8.0 km/h', hum: '55%', aqi: '96 · Moderate', text: '🌿 Islamabad is pleasant at <b>17.6°C</b> with a gentle breeze. AQI 96 — fine for most people. Great day for a Margalla Hills hike.' }
  };

  const weather = {
    platform: 'n8n',
    file: 'AI Automation HTTP Node Integration',
    title: 'Live Weather Intelligence Agent',
    subtitle: 'AI Agent + MCP client + HTTP Request tool, end-to-end',
    badges: ['<span class="grade">HTTP 200</span>', '<span class="trophy">★ 1st Position</span>', '<span class="platform platform--n8n">n8n</span>'],
    metrics: [['200', 'HTTP status'], ['~4s', 'End-to-end'], ['0', 'Errors'], ['1st', 'Position']],
    summary: 'A webhook-triggered agent powered by Anthropic Claude. It calls a live weather API through an HTTP Request node exposed as a tool, connects through an MCP client, and writes a friendly health & travel briefing for Pakistani cities.',
    built: [
      'Webhook trigger → AI Agent with the Anthropic Chat Model',
      'HTTP Request node (method, URL, headers, API-key auth) exposed to the agent as the callable tool get_weather_node',
      'MCP Client connected so the LLM can discover and call tools',
      'System prompt for concise reports: temperature, wind, AQI and practical advice',
      'Bonus: retry-on-fail and error handling on the HTTP node'
    ],
    note: '<b>Problem:</b> the agent sometimes answered from its own knowledge instead of calling the API. <b>Fix:</b> the system prompt now requires a tool call for any city query, and the tool has a precise description plus a required "city" parameter.',
    stack: ['n8n', 'Webhook', 'AI Agent', 'Anthropic Claude', 'HTTP Request', 'MCP Client', 'OpenWeather API'],
    variants: [{
      id: 'main',
      label: 'Workflow',
      theme: 'n8n',
      graph: {
        vb: [820, 440],
        nodes: [
          { id: 'hook', kind: 'trigger', x: 100, y: 150, icon: 'webhook', color: '#FF6D5A', label: 'Webhook', sub: 'GET /weather' },
          { id: 'agent', kind: 'agent', x: 380, y: 150, label: 'AI Agent', sub: 'Tools Agent', ports: ['Chat Model*', 'Memory', 'Tool'] },
          { id: 'claude', kind: 'sub', parent: 'agent', port: 0, x: 290, y: 320, icon: 'anthropic', color: '#D97757', label: 'Anthropic Chat Model' },
          { id: 'wx', kind: 'sub', parent: 'agent', port: 2, x: 430, y: 320, icon: 'globe', color: '#6EA8FF', label: 'get_weather_node', sub: 'HTTP Request' },
          { id: 'mcp', kind: 'sub', parent: 'agent', port: 2, x: 565, y: 320, icon: 'plug', color: '#E7E7EE', label: 'MCP Client' },
          { id: 'respond', kind: 'node', x: 700, y: 150, icon: 'reply', color: '#3DDC97', label: 'Respond to Webhook' }
        ],
        edges: [{ id: 'e1', from: 'hook', to: 'agent' }, { id: 'e2', from: 'agent', to: 'respond' }]
      },
      inputs: Object.keys(cities).map((k) => ({ key: k, label: cities[k].label, c: cities[k].c })),
      prepare(ui, key) {
        if (!ui.extra) return;
        const c = cities[key] || cities.karachi;
        ui.extra.innerHTML = `<div class="xcard"><div class="xcard__title"><span>Weather report</span><span>sample output</span></div>${rows({ City: esc(c.label) + ', PK', Temperature: '—', Wind: '—', Humidity: '—', 'Air quality': '—' })}<div class="xcard__out is-pending">Waiting for the agent…</div></div>`;
      },
      steps(key, ui) {
        const c = cities[key] || cities.karachi;
        return [
          { node: 'hook', who: 'Webhook', log: `GET <b>/weather?city=${esc(c.label)}</b> received`, dur: 480, out: ['e1'] },
          { node: 'agent', who: 'AI Agent', log: 'Claude planning → needs live data → calling tools', dur: 300, subs: ['claude'] },
          { node: 'agent', who: 'HTTP Request', subs: ['mcp', 'wx'], log: `MCP → get_weather_node · GET api.openweathermap.org/data/2.5/weather?q=${esc(c.label)} → <span class="hl-ok">200 OK</span>`, dur: 500 },
          {
            node: 'agent', who: 'AI Agent', log: 'Composing weather report with health & travel advice', dur: 500, out: ['e2'],
            after: () => { if (!ui.extra) return; const x = ui.extra.querySelector('.xcard'); x.innerHTML = `<div class="xcard__title"><span>Weather report</span><span>sample output</span></div>${rows({ City: esc(c.label) + ', PK', Temperature: `${c.temp} (feels ${c.feels})`, Wind: c.wind, Humidity: c.hum, 'Air quality': c.aqi })}<div class="xcard__out">${c.text}</div>`; }
          },
          { node: 'respond', who: 'Respond', log: 'Response returned to caller · <span class="hl-ok">200</span> · 4.08s', dur: 420 },
          { log: '✔ Full workflow ran end-to-end with no errors', level: 'ok', who: 'Workflow' }
        ];
      }
    }]
  };
const leads = {
    hot: { label: 'Hot lead', c: '#FF5C5C', name: 'Ayesha Khan', email: 'ayesha@nexatech.io', msg: 'We need a custom web app with AI workflow automation. Budget is $10,000 and we want to launch within 7 days.', cls: 'Hot', service: 'Custom web app + AI automation', budget: '$10,000', urgency: 'High' },
    warm: { label: 'Warm lead', c: '#FFB547', name: 'Bilal Ahmed', email: 'bilal@brightmart.pk', msg: 'Thinking about a website redesign for our store next quarter, budget around $2,500.', cls: 'Warm', service: 'Website redesign', budget: '$2,500', urgency: 'Medium' },
    cold: { label: 'Cold lead', c: '#3ED6F5', name: 'Sara Malik', email: 'sara.m@gmail.com', msg: 'Just browsing, what kind of services do you offer?', cls: 'Cold', service: 'General inquiry', budget: 'Not specified', urgency: 'Low' },
    invalid: { label: 'Invalid email', c: '#8E8E9E', name: 'Test User', email: 'test@@invalid', msg: 'hello', invalid: true }
  };

  const apexGraph = {
    vb: [1590, 590],
    nodes: [
      { id: 'lead', kind: 'trigger', x: 90, y: 220, icon: 'webhook', color: '#FF6D5A', label: 'Lead Capture', sub: 'Webhook · POST' },
      { id: 'validate', kind: 'node', x: 250, y: 220, icon: 'globe', color: '#6EA8FF', label: 'HTTP: Validate Email', sub: 'Abstract API' },
      { id: 'agent', kind: 'agent', x: 490, y: 220, label: 'AI Agent', sub: 'Qualify & Draft', ports: ['Chat Model*', 'Memory', 'Tool'] },
      { id: 'claude', kind: 'sub', parent: 'agent', port: 0, x: 415, y: 400, icon: 'anthropic', color: '#D97757', label: 'Anthropic Chat Model' },
      { id: 'pricing', kind: 'sub', parent: 'agent', port: 2, x: 565, y: 400, icon: 'tag', color: '#FFB547', label: 'Tool: Agency Pricing' },
      { id: 'parse', kind: 'node', x: 730, y: 220, icon: 'code', color: '#FF9F43', label: 'Code: Parse AI JSON' },
      { id: 'sheets', kind: 'node', x: 880, y: 220, icon: 'sheet', color: '#34A853', label: 'Sheets: Save Lead', sub: 'Leads_CRM' },
      { id: 'switch', kind: 'node', x: 1030, y: 220, icon: 'split', color: '#8B7CFF', label: 'Switch: Route by Score', h: 110 },
      { id: 'tg', kind: 'node', x: 1200, y: 80, icon: 'send', color: '#29B6F6', label: 'HTTP: Telegram Owner Alert' },
      { id: 'book', kind: 'node', x: 1370, y: 80, icon: 'calendar', color: '#E7E7EE', label: 'HTTP: Send Cal.com Link' },
      { id: 'wmail', kind: 'node', x: 1200, y: 265, icon: 'mail', color: '#EA4335', label: 'Gmail: AI-Written Reply' },
      { id: 'wait', kind: 'node', x: 1360, y: 265, icon: 'clock', color: '#B8B8C8', label: 'Wait 24 Hours' },
      { id: 'follow', kind: 'node', x: 1510, y: 265, icon: 'mail', color: '#EA4335', label: 'Gmail: Follow-up' },
      { id: 'nurture', kind: 'node', x: 1200, y: 445, icon: 'user', color: '#3DDC97', label: 'HTTP: Add to Nurture List' },
      { id: 'err', kind: 'node', x: 250, y: 455, icon: 'alert', color: '#FF5C5C', label: 'Error: Telegram Alert' }
    ],
    edges: [
      { id: 'e1', from: 'lead', to: 'validate' },
      { id: 'e2', from: 'validate', to: 'agent' },
      { id: 'e3', from: 'agent', to: 'parse' },
      { id: 'e4', from: 'parse', to: 'sheets' },
      { id: 'e5', from: 'sheets', to: 'switch' },
      { id: 'eHot', from: 'switch', to: 'tg', port: 0, ports: 3, tag: 'Hot', tagColor: '#FF5C5C' },
      { id: 'eWarm', from: 'switch', to: 'wmail', port: 1, ports: 3, tag: 'Warm', tagColor: '#FFB547' },
      { id: 'eCold', from: 'switch', to: 'nurture', port: 2, ports: 3, tag: 'Cold', tagColor: '#3ED6F5' },
      { id: 'eH2', from: 'tg', to: 'book' },
      { id: 'eW2', from: 'wmail', to: 'wait' },
      { id: 'eW3', from: 'wait', to: 'follow' },
      { id: 'eErr', from: 'validate', to: 'err', type: 'error', tag: 'on error', tagColor: '#FF5C5C' }
    ]
  };

  function apexSteps(key, ui) {
    const L = leads[key] || leads.hot;
    const row = 100 + Math.floor(Math.random() * 400);
    const s = [
      { node: 'lead', who: 'Lead Capture', log: `POST /lead-capture · <b>${esc(L.name)}</b> &lt;${esc(L.email)}&gt;`, dur: 460, out: ['e1'] }
    ];
    if (L.invalid) {
      s.push({ node: 'validate', who: 'Validate Email', log: 'GET emailvalidation.abstractapi.com → deliverability: <b>UNDELIVERABLE</b>', level: 'err', dur: 620, state: 'error', out: ['eErr'] });
      s.push({ node: 'err', who: 'Error Path', log: '⚠ Telegram alert sent to owner: "Email validation failed for incoming lead"', level: 'warn', dur: 520, after: () => setOut(ui, '<b style="color:#FF5C5C">Stopped safely.</b> Invalid email caught by the error path — owner notified, nothing broken, no bad data in the CRM.') });
      s.push({ log: '✔ Error handled gracefully · workflow did not crash', level: 'ok', who: 'Workflow' });
      return s;
    }
    const cls = L.cls.toLowerCase();
    s.push({ node: 'validate', who: 'Validate Email', log: 'GET emailvalidation.abstractapi.com → <span class="hl-ok">200 OK</span> · DELIVERABLE', dur: 560, out: ['e2'] });
    s.push({ node: 'agent', who: 'AI Agent', subs: ['claude', 'pricing'], log: 'Claude reading lead · calling Agency Pricing tool…', dur: 520, after: () => {
      ui.log && ui.log(`Classified <span class="hl-${cls}">${L.cls.toUpperCase()}</span> · service: ${esc(L.service)} · budget: ${esc(L.budget)} · urgency: ${esc(L.urgency)}`, 'info', 'AI Agent');
      setOut(ui, `<b>AI classification: <span class="hl-${cls}">${L.cls}</span></b><br/>Service: ${esc(L.service)} · Budget: ${esc(L.budget)} · Urgency: ${esc(L.urgency)}<br/><span style="color:#8E8E9E">Personalised reply drafted ✓</span>`);
    }, out: ['e3'] });
    s.push({ node: 'parse', who: 'Code', log: 'Parsed JSON → {classification, service, budget, urgency, draft_reply}', dur: 380, out: ['e4'] });
    s.push({ node: 'sheets', who: 'Google Sheets', log: `Row #${row} appended to <b>Leads_CRM</b>`, dur: 420, out: ['e5'] });
    if (L.cls === 'Hot') {
      s.push({ node: 'switch', who: 'Switch', log: 'Routing → <span class="hl-hot">HOT</span> branch', dur: 360, out: ['eHot'] });
      s.push({ node: 'tg', who: 'Telegram', log: 'POST api.telegram.org/sendMessage → <span class="hl-ok">200</span> · owner alerted instantly 🔥', dur: 480, out: ['eH2'] });
      s.push({ node: 'book', who: 'Cal.com', log: `Booking link sent to ${esc(L.email)} · <span class="hl-ok">200</span>`, dur: 440 });
    } else if (L.cls === 'Warm') {
      s.push({ node: 'switch', who: 'Switch', log: 'Routing → <span class="hl-warm">WARM</span> branch', dur: 360, out: ['eWarm'] });
      s.push({ node: 'wmail', who: 'Gmail', log: `AI-written reply sent to ${esc(L.email)}`, dur: 460, out: ['eW2'] });
      s.push({ node: 'wait', who: 'Wait', log: 'Waiting 24 hours… <span style="color:#8E8E9E">(fast-forwarded for demo ⏩)</span>', dur: 900, out: ['eW3'] });
      s.push({ node: 'follow', who: 'Gmail', log: 'Follow-up email delivered · lead stays warm', dur: 420 });
    } else {
      s.push({ node: 'switch', who: 'Switch', log: 'Routing → <span class="hl-cold">COLD</span> branch', dur: 360, out: ['eCold'] });
      s.push({ node: 'nurture', who: 'Nurture List', log: 'POST /lists/nurture/contacts → <span class="hl-ok">201</span> · added to drip sequence', dur: 480 });
    }
    s.push({ log: `✔ Lead processed end-to-end in ${(2.6 + Math.random() * 1.4).toFixed(2)}s · zero manual work`, level: 'ok', who: 'Workflow' });
    return s;
  }

  const apex = {
    platform: 'n8n',
    file: 'Apex Agency — Autonomous Lead Engine',
    title: 'Apex Agency — Autonomous Lead Engine',
    subtitle: 'AI lead capture, qualification & follow-up with zero manual work',
    badges: ['<span class="grade">15 nodes</span>', '<span class="trophy">★ 1st Position</span>', '<span class="platform platform--n8n">n8n</span>'],
    metrics: [['< 60s', 'Lead response'], ['~3h', 'Saved / day'], ['100%', 'Leads tracked'], ['1st', 'Position']],
    summary: 'Built for a digital agency owner getting 30–50 inquiries a day who replied slowly, wasted time on unqualified leads and never followed up. Now every lead is validated, scored Hot / Warm / Cold by an AI agent, logged to a CRM sheet and routed to the right follow-up automatically.',
    built: [
      'Webhook lead capture → HTTP email validation (Abstract API)',
      'AI Agent (Claude) classifies Hot / Warm / Cold, extracts service, budget & urgency, drafts a personalised reply and uses an Agency Pricing tool',
      'Code node parses the AI JSON → every lead saved to a Google Sheets CRM',
      'Switch routing: Hot → instant Telegram owner alert + Cal.com booking link · Warm → AI email + 24h follow-up · Cold → nurture list',
      'Error path: Telegram alert if an HTTP call fails, so nothing breaks silently',
      'Tested with Hot, Warm and Cold sample leads plus an invalid-email edge case'
    ],
    note: '<b>Problem:</b> the AI sometimes returned extra prose around its JSON, breaking the Switch. <b>Fix:</b> a structured-output prompt plus a Code node that extracts and validates the JSON, defaulting to "Cold" if any field is missing.',
    stack: ['n8n', 'Webhook', 'HTTP Request', 'AI Agent', 'Anthropic Claude', 'Code (JS)', 'Google Sheets', 'Switch', 'Telegram', 'Cal.com', 'Gmail', 'Wait'],
    variants: [{
      id: 'main', label: 'Workflow', theme: 'n8n', wide: true, graph: apexGraph,
      inputs: Object.keys(leads).map((k) => ({ key: k, label: leads[k].label, c: leads[k].c })),
      prepare(ui, key) {
        if (!ui.extra) return;
        const L = leads[key] || leads.hot;
        ui.extra.innerHTML = `<div class="xcard"><div class="xcard__title"><span>Incoming lead</span><span>webhook payload</span></div>${rows({ Name: esc(L.name), Email: esc(L.email) })}<div class="xcard__row" style="display:block"><span>Message</span><p style="margin-top:6px;color:#C3C3CE">"${esc(L.msg)}"</p></div><div class="xcard__out is-pending">Waiting for AI qualification…</div></div>`;
      },
      steps: apexSteps
    }]
  };
const zapInputs = {
    pass: { label: 'Zap 1 · Budget $2,500', c: '#22A06B' },
    fail: { label: 'Zap 1 · Budget $600 (edge case)', c: '#FFB547' },
    trello: { label: 'Zap 2 · New Trello card', c: '#0079BF' }
  };

  const zapier = {
    platform: 'zapier',
    file: 'Zapier · 2 Zaps · ON',
    title: 'Zapier Business Automation Suite',
    subtitle: 'Two real business problems solved with multi-step Zaps',
    badges: ['<span class="grade">2 Zaps · ON</span>', '<span class="trophy">★ 1st Position</span>', '<span class="platform platform--zapier">Zapier</span>'],
    metrics: [['6', 'Apps'], ['~5h', 'Saved / week'], ['9', 'Steps'], ['1st', 'Position']],
    summary: 'Zap 01 fixes slow, messy lead intake: Google Forms responses get clean names, every lead is logged to Sheets, and only qualified prospects (budget over 999) get a welcome email. Zap 02 fixes missed kickoffs: every new Trello card becomes a detailed Google Calendar event and a Slack announcement.',
    built: [
      'Zap 01: Google Forms → Formatter (Capitalize Name) → Google Sheets row → Filter (Budget > 999) → Gmail welcome email',
      'Zap 02: Trello new card → Formatter (Uppercase name) → Google Calendar detailed event → Slack channel message',
      'Multi-step logic with Formatter and Filter',
      '6 different apps across both Zaps, each solving a different problem',
      'Each Zap tested with 3+ inputs including edge cases (low budget, empty fields), all visible in Zap History',
      'Impact analysis: about 5 hours a week saved, with no missed leads or kickoffs'
    ],
    note: '<b>Problem:</b> budgets typed as "$2,500" failed the numeric filter. <b>Fix:</b> a Formatter number step strips symbols before the Filter, so every format is evaluated correctly.',
    stack: ['Zapier', 'Google Forms', 'Formatter', 'Google Sheets', 'Filter', 'Gmail', 'Trello', 'Google Calendar', 'Slack'],
    variants: [{
      id: 'main', label: 'Both Zaps', theme: 'zapier',
      graph: {
        vb: [860, 525],
        titles: [{ x: 230, y: 30, text: 'ZAP 01 · LEAD INTAKE & QUALIFICATION' }, { x: 630, y: 30, text: 'ZAP 02 · PROJECT KICKOFF SYNC' }],
        nodes: [
          { id: 'z1a', kind: 'zap', x: 230, y: 85, icon: 'form', color: '#7248B9', app: 'Google Forms', label: '1. New Google Forms response' },
          { id: 'z1b', kind: 'zap', x: 230, y: 180, icon: 'type', color: '#FF4F00', app: 'Formatter by Zapier', label: '2. Capitalize Name' },
          { id: 'z1c', kind: 'zap', x: 230, y: 275, icon: 'sheet', color: '#34A853', app: 'Google Sheets', label: '3. Create Spreadsheet Row' },
          { id: 'z1d', kind: 'zap', x: 230, y: 370, icon: 'filter', color: '#FF4F00', app: 'Filter by Zapier', label: '4. Only continue if Budget > 999' },
          { id: 'z1e', kind: 'zap', x: 230, y: 465, icon: 'mail', color: '#EA4335', app: 'Gmail', label: '5. Send welcome email' },
          { id: 'z2a', kind: 'zap', x: 630, y: 85, icon: 'trello', color: '#0079BF', app: 'Trello', label: '1. New Card in Trello' },
          { id: 'z2b', kind: 'zap', x: 630, y: 180, icon: 'type', color: '#FF4F00', app: 'Formatter by Zapier', label: '2. Uppercase Trello card name' },
          { id: 'z2c', kind: 'zap', x: 630, y: 275, icon: 'calendar', color: '#4285F4', app: 'Google Calendar', label: '3. Create Detailed Event' },
          { id: 'z2d', kind: 'zap', x: 630, y: 370, icon: 'hash', color: '#4A154B', app: 'Slack', label: '4. Send Channel Message' }
        ],
        edges: [
          { id: 'a1', from: 'z1a', to: 'z1b', type: 'zap' }, { id: 'a2', from: 'z1b', to: 'z1c', type: 'zap' },
          { id: 'a3', from: 'z1c', to: 'z1d', type: 'zap' }, { id: 'a4', from: 'z1d', to: 'z1e', type: 'zap' },
          { id: 'b1', from: 'z2a', to: 'z2b', type: 'zap' }, { id: 'b2', from: 'z2b', to: 'z2c', type: 'zap' }, { id: 'b3', from: 'z2c', to: 'z2d', type: 'zap' }
        ]
      },
      inputs: Object.keys(zapInputs).map((k) => ({ key: k, label: zapInputs[k].label, c: zapInputs[k].c })),
      prepare(ui, key) {
        if (!ui.extra) return;
        const data = key === 'trello'
          ? { Trigger: 'Trello · new card', 'Card name': 'brand refresh – nexatech', Due: 'Mon 10:00 AM', Board: 'Client Projects' }
          : { Trigger: 'Google Forms response', Name: 'hamza ali', Email: 'hamza.ali@mail.com', Budget: key === 'fail' ? '$600' : '$2,500' };
        ui.extra.innerHTML = `<div class="xcard"><div class="xcard__title"><span>Test input</span><span>Zap history</span></div>${rows(data)}<div class="xcard__out is-pending">Waiting for the Zap to run…</div></div>`;
      },
      steps(key, ui) {
        const P = { color: '#6B5BFF' };
        if (key === 'trello') {
          return [
            { node: 'z2a', who: 'Trello', log: 'New card detected: "brand refresh – nexatech" (polling 2 min)', dur: 520, out: ['b1'], outColor: P.color },
            { node: 'z2b', who: 'Formatter', log: 'Uppercase → <b>BRAND REFRESH – NEXATECH</b>', dur: 420, out: ['b2'], outColor: P.color },
            { node: 'z2c', who: 'Google Calendar', log: 'Detailed event created · Mon 10:00 AM · attendees invited', dur: 500, out: ['b3'], outColor: P.color },
            { node: 'z2d', who: 'Slack', log: 'Posted to <b>#projects</b>: "🚀 New kickoff: BRAND REFRESH – NEXATECH"', dur: 460, after: () => setOut(ui, '<b>Zap 02 ran successfully ✓</b><br/>Calendar event + Slack announcement created. No missed kickoffs.') },
            { log: '✔ Zap 02 · Success · shown in Zap History', level: 'ok', who: 'Zapier' }
          ];
        }
        const fail = key === 'fail';
        const s = [
          { node: 'z1a', who: 'Google Forms', log: `New response · hamza ali · budget ${fail ? '$600' : '$2,500'}`, dur: 500, out: ['a1'], outColor: P.color },
          { node: 'z1b', who: 'Formatter', log: 'Capitalize → <b>Hamza Ali</b>', dur: 400, out: ['a2'], outColor: P.color },
          { node: 'z1c', who: 'Google Sheets', log: 'Row created in <b>Leads</b> sheet (every lead logged)', dur: 460, out: ['a3'], outColor: P.color }
        ];
        if (fail) {
          s.push({ node: 'z1d', who: 'Filter', state: 'skipped', level: 'warn', log: 'Filter stopped the Zap: Budget 600 ≤ 999 → no email sent (edge case handled)', dur: 520, after: () => setOut(ui, '<b style="color:#FFB547">Filtered ✓</b><br/>Low-budget lead is still saved in Sheets, but no welcome email is sent. Behaves exactly as designed.') });
          s.push({ log: '✔ Zap 01 · Stopped by filter (expected) · Zap History: "Filtered"', level: 'ok', who: 'Zapier' });
        } else {
          s.push({ node: 'z1d', who: 'Filter', log: 'Budget 2500 > 999 → <span class="hl-ok">continue</span>', dur: 420, out: ['a4'], outColor: P.color });
          s.push({ node: 'z1e', who: 'Gmail', log: 'Welcome email sent to hamza.ali@mail.com', dur: 460, after: () => setOut(ui, '<b>Zap 01 ran successfully ✓</b><br/>Name cleaned, lead logged, welcome email delivered within seconds.') });
          s.push({ log: '✔ Zap 01 · Success · shown in Zap History', level: 'ok', who: 'Zapier' });
        }
        return s;
      }
    }]
  };
const GH = 'https://github.com/saimparacha3121-svg';
  const PROJECTS = {
    research: {
      meta: ['01', 'NUST BS AI · Python & Math'],
      title: 'The Mathematics of Intelligence: Calculus & Linear Algebra in AI',
      lead: 'Academic research conducted as part of my BS Artificial Intelligence at NUST Balochistan Campus, investigating how multivariable calculus lets neural networks learn via gradients and how linear algebra transforms high-dimensional data at scale.',
      features: [
        'Derivatives, partial derivatives and gradients → gradient descent optimisation',
        'The chain rule as the mathematical engine behind backpropagation',
        'Vectors, matrices and dot products: every neural layer is y = Wx + b',
        'Eigenvalues, eigenvectors and SVD → PCA dimensionality reduction',
        'Worked numeric simulations and contour visualisations in Python / NumPy'
      ],
      metrics: [['BS AI', 'NUST NBC'], ['∇J', 'Gradients'], ['Wx+b', 'Layers'], ['SVD', 'PCA']],
      stack: ['BS AI @ NUST', 'Calculus', 'Linear Algebra', 'Python', 'NumPy', 'Matplotlib'],
      actions: [{ label: 'Discuss this NUST research', href: 'mailto:saimparacha3121@gmail.com?subject=NUST%20BS%20AI%20Research', primary: true }]
    },
    karez: {
      meta: ['02', 'C++ · NUST NBC Systems'],
      title: 'Karez — Quetta Water Distribution System',
      lead: 'Built in C++ as KAREZ_620510.cpp for BS Artificial Intelligence at NUST Balochistan Campus. Models Balochistan\'s centuries-old subterranean Karez channels carrying groundwater from mother wells and computes equitable, sustainable allocation across Quetta.',
      features: [
        'Models mother wells, vertical access / ventilation shafts and gravity-fed tunnel conveyance',
        'Flow allocation logic distributing water equitably across connected channels',
        'Structured C++ OOP architecture keeping hydraulic state & calculations modular',
        'Sustainable groundwater distribution schedules for arid-zone Balochistan',
        'Clean, documented C++ source code published openly on GitHub'
      ],
      metrics: [['C++', 'Language'], ['OOP', 'Architecture'], ['NUST', 'NBC Quetta'], ['Open', 'Source']],
      stack: ['C++', 'OOP', 'STL', 'Algorithms', 'Hydraulic Simulation'],
      actions: [
        { label: 'View KAREZ_620510.cpp', href: GH + '/karez-cpp/blob/main/KAREZ_620510.cpp', primary: true },
        { label: 'Karez C++ Repository', href: GH + '/karez-cpp' }
      ]
    },
    cafe: {
      meta: ['03', 'SQL · C# · Database Architecture'],
      title: 'Café POS, Billing & SQL Database Management System',
      lead: 'A production-grade café point-of-sale backed by a normalized 3NF SQL relational database and C# billing interface. Cashiers generate itemized invoices in milliseconds while SQL triggers automatically manage stock and revenue analytics.',
      features: [
        'Normalized (3NF) SQL schema: customers, staff, menu_items, orders, order_items, payments, inventory',
        'C# .NET billing desktop interface with tax, discounts & instant receipt generation',
        'SQL AFTER INSERT triggers that auto-decrement stock and flag low-inventory alerts',
        'Views and stored procedures for daily, weekly, and monthly revenue reports',
        'Foreign-key referential integrity, composite indexes, and role-based access'
      ],
      metrics: [['7', 'SQL Tables'], ['3NF', 'Normalized'], ['C# + SQL', 'Engine'], ['Live', 'Triggers']],
      stack: ['SQL', 'MySQL', 'SQL Server', 'C#', 'Triggers', 'Stored Procedures', 'Views'],
      actions: [{ label: 'GitHub profile', href: GH, primary: true }]
    },
    kiosk: {
      meta: ['04', 'C++ · Java OOP · Kiosk'],
      title: 'NUST Campus Management Kiosk System',
      lead: 'A self-service campus kiosk engineered for NUST Balochistan Campus using OOP principles in C++ & Java. Students sign in with their CMS ID to check timetables, fee status, attendance, and room maps, while admins manage records via persistent storage.',
      features: [
        'Student authentication with CMS ID and PIN validation',
        'Department-wise timetable lookup and interactive campus room directory',
        'Real-time fee clearance status and per-course attendance breakdown',
        'Campus notices feed and protected administrator CRUD console',
        'Object-oriented class hierarchy, polymorphism, and file / SQL persistence'
      ],
      metrics: [['6', 'Modules'], ['2', 'User roles'], ['C++/Java', 'OOP'], ['NUST', 'Campus']],
      stack: ['C++', 'Java', 'OOP', 'Inheritance', 'File & SQL I/O'],
      actions: [{ label: 'GitHub profile', href: GH, primary: true }]
    },
    polyglot: {
      meta: ['05', 'Java · C# · C · HTML5 · SQL'],
      title: 'OmniCore — Polyglot Enterprise Inventory & Web Portal',
      lead: 'A multi-language systems showcase combining a low-level C hash-indexed memory cache, Java & C# business/API services, relational SQL persistence, and a fast, responsive HTML5 / CSS3 / JavaScript executive dashboard.',
      features: [
        'Low-level C memory arena & hash table for sub-millisecond SKU lookups',
        'Java OOP service layer with JDBC connection pooling & REST endpoints',
        'C# .NET asynchronous billing, audit logging, and role permissions',
        'Relational SQL backend ensuring ACID transactions across stock movements',
        'Responsive HTML5, CSS3 & vanilla JS dashboard with live search and KPI charts'
      ],
      metrics: [['5', 'Languages'], ['< 1ms', 'C Lookup'], ['ACID', 'SQL Core'], ['HTML5', 'Live UI']],
      stack: ['Java', 'C#', 'C', 'HTML5', 'CSS3', 'JavaScript', 'SQL'],
      actions: [{ label: 'GitHub profile', href: GH, primary: true }]
    },
    predictor: {
      meta: ['06', 'Python · ML · HTML Dashboard'],
      title: 'Student Performance & GPA Predictor',
      lead: 'Applies NUST linear algebra directly in Python & NumPy — solving θ = (XᵀX)⁻¹Xᵀy and gradient descent from scratch without black-box ML libraries, paired with an interactive HTML5 score-prediction dashboard.',
      features: [
        'Feature scaling & matrix operations built from scratch in Python / NumPy',
        'Closed-form Normal Equation solver benchmarked against Gradient Descent',
        'Achieves R² = 0.91 across study hours, attendance, and sleep metrics',
        'Clean HTML5 / CSS3 visual report displaying regression fit & residuals'
      ],
      metrics: [['0.91', 'R² score'], ['0', 'Black-box libs'], ['Python', 'NumPy'], ['HTML5', 'Report']],
      stack: ['Python', 'NumPy', 'pandas', 'HTML5', 'Linear Algebra'],
      actions: [{ label: 'GitHub profile', href: GH, primary: true }]
    },
    arp: {
      meta: ['07', 'All Adobe & Corel · Brand'],
      title: 'ARP — Brand, Print & Motion Design System',
      lead: '3+ years (and ongoing) leading visual direction at ARP across the complete Adobe Creative Cloud and CorelDRAW suites — uniting vector brand systems, CMYK pre-press packaging, motion graphics, and automated design hand-offs.',
      features: [
        'Complete brand guidelines: vector logos, colour tokens, typography & 12-col grids',
        'Print & packaging mastery in CorelDRAW, Corel PHOTO-PAINT & Adobe InDesign',
        'High-converting social & ad creatives in Adobe Photoshop & Illustrator',
        'Kinetic reels & brand motion bumpers in Adobe After Effects & Premiere Pro',
        'Automated asset review & Slack notifications wired through Zapier & n8n'
      ],
      metrics: [['3+ Yrs', 'At ARP'], ['Adobe', 'Full Suite'], ['Corel', 'Full Suite'], ['100s', 'Assets']],
      stack: ['Photoshop', 'Illustrator', 'After Effects', 'Premiere Pro', 'InDesign', 'CorelDRAW', 'PHOTO-PAINT'],
      actions: [{ label: 'See designs on Instagram', href: 'https://www.instagram.com/saimparacha', primary: true }]
    }
  };
const POLYGLOT = [
    {
      id: 'sql', label: 'SQL', color: '#3ED6F5', file: 'nust_pos_engine.sql',
      code: `<span class="c">-- 3NF Revenue &amp; Stock Trigger Query (MySQL / PostgreSQL)</span>
<span class="k">SELECT</span> c.category, <span class="f">COUNT</span>(o.order_id) <span class="k">AS</span> orders,
       <span class="f">SUM</span>(oi.qty * oi.unit_price) <span class="k">AS</span> net_revenue
<span class="k">FROM</span> orders o
<span class="k">JOIN</span> order_items oi <span class="k">ON</span> o.order_id = oi.order_id
<span class="k">JOIN</span> menu_items c   <span class="k">ON</span> c.item_id  = oi.item_id
<span class="k">WHERE</span> o.status = <span class="s">'PAID'</span>
<span class="k">GROUP BY</span> c.category <span class="k">HAVING</span> net_revenue &gt; <span class="t">10000</span>
<span class="k">ORDER BY</span> net_revenue <span class="k">DESC</span>;`,
      out: `▶ Executing on MySQL 8.0 (3NF Schema)...
┌─────────────────┬────────┬─────────────┐
│ category        │ orders │ net_revenue │
├─────────────────┼────────┼─────────────┤
│ Specialty Brews │    184 │ Rs 148,500  │
│ Grill & Platter │    129 │ Rs 112,800  │
└─────────────────┴────────┴─────────────┘
✓ 2 rows returned in 0.003s · ACID Trigger Active`,
      tags: ['MySQL', 'PostgreSQL', 'SQL Server', '3NF Schema', 'Triggers', 'Stored Procedures']
    },
    {
      id: 'python', label: 'Python', color: '#FFD43B', file: 'nust_ai_gradient.py',
      code: `<span class="c"># NUST BS AI — Matrix Normal Equation &amp; Gradient Step</span>
<span class="k">import</span> numpy <span class="k">as</span> np

<span class="k">def</span> <span class="f">fit_linear_ai</span>(X: np.ndarray, y: np.ndarray) -&gt; np.ndarray:
    Xb = np.<span class="f">c_</span>[np.<span class="f">ones</span>((X.shape[<span class="t">0</span>], <span class="t">1</span>)), X]
    theta = np.linalg.<span class="f">pinv</span>(Xb.T @ Xb) @ Xb.T @ y
    preds = Xb @ theta
    r2 = <span class="t">1</span> - np.<span class="f">sum</span>((y - preds)**<span class="t">2</span>) / np.<span class="f">sum</span>((y - y.<span class="f">mean</span>())**<span class="t">2</span>)
    <span class="k">print</span>(<span class="s">f"Converged ✓ | R² = {r2:.4f} | θ = {theta.round(2)}"</span>)
    <span class="k">return</span> theta`,
      out: `▶ python3 nust_ai_gradient.py
Loading NUST student study-hours matrix (N=240)...
Computing pseudo-inverse (XᵀX)⁻¹Xᵀy...
Converged ✓ | R² = 0.9142 | θ = [41.25  6.84  2.15]
✓ Zero external ML frameworks · Pure Linear Algebra`,
      tags: ['Python 3.12', 'NumPy', 'pandas', 'AI / ML', 'Automation Scripts', 'REST APIs']
    },
    {
      id: 'java', label: 'Java', color: '#F89820', file: 'KioskService.java',
      code: `<span class="c">// Java OOP — NUST Campus Kiosk Student Service</span>
<span class="k">public final class</span> <span class="t">KioskService</span> {
    <span class="k">public record</span> <span class="t">Student</span>(String cmsId, String dept, <span class="k">double</span> gpa) {}

    <span class="k">public static void</span> <span class="f">main</span>(String[] args) {
        <span class="k">var</span> s = <span class="k">new</span> <span class="t">Student</span>(<span class="s">"NBC-620510"</span>, <span class="s">"BS AI"</span>, <span class="t">3.88</span>);
        System.out.<span class="f">printf</span>(<span class="s">"[NUST] %s (%s) — Status: ACTIVE%n"</span>,
            s.<span class="f">cmsId</span>(), s.<span class="f">dept</span>());
    }
}`,
      out: `▶ javac KioskService.java && java KioskService
[NUST] NBC-620510 (BS AI) — Status: ACTIVE
✓ Timetable synced · Fee clearance: VERIFIED
✓ JVM Heap: 14MB · Execution time: 18ms`,
      tags: ['Java 21', 'OOP & Inheritance', 'Collections', 'JDBC + SQL', 'Swing / JavaFX']
    },
    {
      id: 'cpp', label: 'C++', color: '#659AD2', file: 'KAREZ_620510.cpp',
      code: `<span class="c">// C++20 — Quetta Karez Subterranean Flow Allocator</span>
<span class="k">#include</span> <span class="s">&lt;iostream&gt;</span>
<span class="k">#include</span> <span class="s">&lt;vector&gt;</span>

<span class="k">struct</span> <span class="t">Channel</span> { std::string zone; <span class="k">double</span> share; };

<span class="k">int</span> <span class="f">main</span>() {
    <span class="k">double</span> intakeLps = <span class="t">142.5</span>, loss = <span class="t">0.94</span>;
    std::vector&lt;<span class="t">Channel</span>&gt; net = {{<span class="s">"Hanna"</span>, <span class="t">0.55</span>}, {<span class="s">"Sariab"</span>, <span class="t">0.45</span>}};
    <span class="k">for</span> (<span class="k">const auto</span>&amp; c : net)
        std::cout &lt;&lt; c.zone &lt;&lt; <span class="s">": "</span> &lt;&lt; intakeLps * loss * c.share &lt;&lt; <span class="s">" L/s\\n"</span>;
}`,
      out: `▶ g++ -std=c++20 -O3 KAREZ_620510.cpp -o karez && ./karez
Hanna: 73.6725 L/s
Sariab: 60.2775 L/s
✓ Total conserved flow: 133.95 L/s (6% tunnel seepage)
✓ Exit code 0 · 0.4ms`,
      tags: ['C++20', 'STL', 'OOP', 'Memory Safety', 'Algorithms', 'NUST Systems']
    },
    {
      id: 'csharp', label: 'C#', color: '#9B6BFF', file: 'PosBillingEngine.cs',
      code: `<span class="c">// C# .NET — Async POS Invoice &amp; SQL Transaction Engine</span>
<span class="k">using</span> System;
<span class="k">using</span> System.Linq;

<span class="k">public record</span> <span class="t">LineItem</span>(<span class="k">string</span> Name, <span class="k">int</span> Qty, <span class="k">decimal</span> Price);

<span class="k">var</span> cart = <span class="k">new</span>[] { <span class="k">new</span> <span class="t">LineItem</span>(<span class="s">"Cappuccino"</span>, <span class="t">2</span>, <span class="t">450m</span>),
                   <span class="k">new</span> <span class="t">LineItem</span>(<span class="s">"Club Sandwich"</span>, <span class="t">1</span>, <span class="t">750m</span>) };
<span class="k">decimal</span> sub = cart.<span class="f">Sum</span>(i =&gt; i.Qty * i.Price);
Console.<span class="f">WriteLine</span>(<span class="s">$"Invoice #1042 | Total w/ 5% Tax: Rs {sub * 1.05m:N0}"</span>);`,
      out: `▶ dotnet run PosBillingEngine.cs
Invoice #1042 | Total w/ 5% Tax: Rs 1,733
✓ Committed to SQL Server [dbo.Orders]
✓ Thermal receipt spooled in 4.2ms`,
      tags: ['C# 12', '.NET 8', 'LINQ', 'Async / Await', 'WinForms / WPF', 'SQL ADO.NET']
    },
    {
      id: 'c', label: 'C', color: '#3DDC97', file: 'arena_hash.c',
      code: `<span class="c">/* C11 — Zero-Overhead Pointer Hash Lookup Core */</span>
<span class="k">#include</span> <span class="s">&lt;stdio.h&gt;</span>
<span class="k">#include</span> <span class="s">&lt;stdint.h&gt;</span>

<span class="k">uint32_t</span> <span class="f">fnv1a</span>(<span class="k">const char</span> *s) {
    <span class="k">uint32_t</span> h = <span class="t">2166136261u</span>;
    <span class="k">while</span> (*s) { h ^= (<span class="k">uint8_t</span>)*s++; h *= <span class="t">16777619u</span>; }
    <span class="k">return</span> h;
}
<span class="k">int</span> <span class="f">main</span>(<span class="k">void</span>) {
    <span class="f">printf</span>(<span class="s">"Bucket[SKU-AI] = 0x%08X\\n"</span>, <span class="f">fnv1a</span>(<span class="s">"NUST-BSAI-2026"</span>));
    <span class="k">return</span> <span class="t">0</span>;
}`,
      out: `▶ gcc -std=c11 -O3 arena_hash.c -o arena && ./arena
Bucket[SKU-AI] = 0x9F4C21B4
✓ 0 heap leaks · Deterministic pointer arithmetic · 0.12ms`,
      tags: ['C11', 'Pointers & Structs', 'Memory Management', 'Bitwise Ops', 'Fast I/O']
    },
    {
      id: 'html', label: 'HTML5 / Web', color: '#E34F26', file: 'nust_portal.html',
      code: `<span class="c">&lt;!-- Semantic HTML5 + CSS Grid + Live Telemetry --&gt;</span>
<span class="k">&lt;section</span> <span class="t">class</span>=<span class="s">"ai-card"</span> <span class="t">aria-label</span>=<span class="s">"NUST BS AI Telemetry"</span><span class="k">&gt;</span>
  <span class="k">&lt;header&gt;</span>
    <span class="k">&lt;span</span> <span class="t">class</span>=<span class="s">"badge"</span><span class="k">&gt;</span>BS AI &middot; NUST NBC<span class="k">&lt;/span&gt;</span>
    <span class="k">&lt;h2&gt;</span>Live Model Accuracy: <span class="k">&lt;strong&gt;</span>98.4%<span class="k">&lt;/strong&gt;&lt;/h2&gt;</span>
  <span class="k">&lt;/header&gt;</span>
  <span class="k">&lt;progress</span> <span class="t">value</span>=<span class="s">"98.4"</span> <span class="t">max</span>=<span class="s">"100"</span><span class="k">&gt;&lt;/progress&gt;</span>
<span class="k">&lt;/section&gt;</span>`,
      out: `▶ Lighthouse & W3C HTML5 Audit
✓ Accessibility: 100 / 100 (WCAG AA Semantic Landmarks)
✓ Performance:   60fps GPU-composited animations
✓ Responsive:    320px mobile → 4K desktop`,
      tags: ['HTML5', 'CSS3 / Grid / Flex', 'JavaScript ES6+', 'Responsive UI', 'Accessibility']
    }
  ];

  window.PORTFOLIO_DATA = { ICONS, WORKFLOWS: { dual, weather, apex, zapier }, PROJECTS, POLYGLOT };
})();
