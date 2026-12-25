// Adds a Copy button to each code block of a post.
for (const pre of document.querySelectorAll('article pre')) {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = 'Copy';
  button.onclick = async () => {
    button.textContent = (await copy(pre.textContent)) ? 'Copied' : 'Could not copy';
    clearTimeout(button.timer);
    button.timer = setTimeout(() => { button.textContent = 'Copy'; }, 2000);
  };
  const box = document.createElement('div');
  box.className = 'code';
  pre.replaceWith(box);
  box.append(button, pre);
}

async function copy(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Browsers only offer the clipboard on https and localhost, so fall back to the old way.
    const area = document.createElement('textarea');
    area.value = text;
    area.style.position = 'fixed';
    document.body.append(area);
    area.select();
    const ok = document.execCommand('copy');
    area.remove();
    return ok;
  }
}
