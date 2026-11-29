(() => {
  const toc = document.querySelector('article > .post-toc');
  if (!toc) return;

  const prose = toc.parentElement.querySelector('.prose');
  const headings = [...prose.querySelectorAll('h1, h2, h3, h4, h5, h6')]
    .filter(heading => heading.textContent.trim() && !heading.closest('pre, code'));
  if (headings.length <= 5) return;

  const root = toc.querySelector('ul');
  const ancestors = [];

  headings.forEach((heading, index) => {
    if (!heading.id || document.getElementById(heading.id) !== heading) {
      let id = `section-${index + 1}`;
      while (document.getElementById(id)) id += '-section';
      heading.id = id;
    }

    const level = Number(heading.tagName.slice(1));
    while (ancestors.length && ancestors[ancestors.length - 1].level >= level) ancestors.pop();
    const parent = ancestors[ancestors.length - 1];
    let list = root;
    if (parent) {
      if (!parent.children) {
        parent.children = document.createElement('ul');
        parent.item.append(parent.children);
      }
      list = parent.children;
    }

    const item = document.createElement('li');
    const link = document.createElement('a');
    link.href = `#${encodeURIComponent(heading.id)}`;
    link.textContent = heading.textContent.trim();
    item.append(link);
    list.append(item);
    ancestors.push({ level, item });
  });

  const summary = toc.querySelector('summary');
  toc.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || !toc.open) return;
    summary.focus();
    toc.open = false;
  });
  toc.hidden = false;
})();
