// Three questions to ask in person, written from the player's own answers, and a report to copy.
// The page grades none of this. A short talk about your own choices is harder to hand off than a score.
const FU = (() => {
  let report = '';
  const strip = (s) => String(s).replace(/<br\s*\/?>/g, '. ').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ').trim();
  const end = (s) => (/[.?!]$/.test(strip(s)) ? s : s + '.');
  // items: [{ topic, said, ok, conf }], conf 0 guessing, 1 fairly sure, 2 very sure
  const build = (items, apply) => {
    const miss = items.filter((i) => i.ok === false).sort((a, b) => (b.conf ?? 0) - (a.conf ?? 0))[0], hits = items.filter((i) => i.ok), hit = hits.sort((a, b) => (a.conf ?? 1) - (b.conf ?? 1))[0], Q = [];
    // a phrase that already starts with "You" stands as it is; an answer is quoted
    const say = (i, lead) => (/^You /.test(i.said) ? end(i.said) : `${lead} \u201c${String(i.said).replace(/\.$/, '')}.\u201d`);
    if (miss) Q.push(`<b>${end(miss.topic)}</b> ${say(miss, 'You first said')}${miss.conf === 2 ? ' You were very sure.' : ''} What made it look right, and what showed you it was not?`);
    else Q.push('Every first answer was right. Which one were you least sure of, and what settled it?');
    if (hit) Q.push(`<b>${end(hit.topic)}</b> ${say(hit, 'You said')}${hit.conf === 0 ? ' You were guessing.' : ''} Explain why to someone who chose another answer.`);
    else Q.push('Pick one answer you would change now. What would you look at first next time?');
    Q.push(apply); return Q;
  };
  const css = '.fu{border:1px solid var(--line,rgba(255,255,255,.2));border-radius:16px;padding:18px 20px;margin:26px 0 18px;background:rgba(255,255,255,.05)}.fu h3{margin:0 0 8px!important}.fu ol{margin:0;padding-left:1.3em}.fu li{margin:0 0 12px;line-height:1.5}.fu .furow{display:flex;flex-wrap:wrap;gap:12px;align-items:center;margin-top:12px}.fu textarea{width:100%;min-height:180px;margin-top:12px;font:inherit;font-size:16px;color:inherit;background:rgba(0,0,0,.35);border:1px solid var(--line,rgba(255,255,255,.2));border-radius:10px;padding:10px}';
  if (typeof document !== 'undefined') {
    const s = document.createElement('style'); s.textContent = css; document.head.appendChild(s);
    document.addEventListener('click', (e) => {
      const b = e.target.closest && e.target.closest('[data-fu]'); if (!b) return; const box = b.closest('.fu'), say = box.querySelector('[role=status]');
      const manual = () => { let t = box.querySelector('textarea'); if (!t) { t = document.createElement('textarea'); t.readOnly = true; t.setAttribute('aria-label', 'Report'); t.value = report; box.appendChild(t); } t.focus(); t.select(); say.textContent = 'Select the text and copy it.'; };
      try { navigator.clipboard.writeText(report).then(() => { say.textContent = 'Copied.'; }, manual); } catch (x) { manual(); }
    });
  }
  return {
    build, strip,
    // copy: false when the page already has its own copy button
    html({ name, questions, log = [], effort = '', copy = true, cls = '' }) {
      report = [`${name}. Report, ${new Date().toLocaleDateString()}`, '', 'My answers', ...log.map((l) => '- ' + strip(l)), '', ...(effort ? [effort, ''] : []), 'Three questions to ask in person', ...questions.map((q, i) => `${i + 1}. ${strip(q)}`), '', 'Notes from the conversation:'].join('\n');
      return `<section class="fu ${cls}"><h3>Three questions to ask in person</h3><p>Written from your own answers. About two minutes. The page does not grade them.</p><ol>${questions.map((q) => `<li>${q}</li>`).join('')}</ol>${copy ? '<div class="furow"><button class="btn" type="button" data-fu="copy">Copy the report</button><span role="status"></span></div>' : ''}</section>`;
    },
    text: (questions) => ['Three questions to ask in person:', ...questions.map((q, i) => `${i + 1}. ${strip(q)}`)].join('\n'),
  };
})();
export { FU };
