(() => {
    const sample = document.getElementById('consultation-example');
    if (!sample) return;
    const text = sample.querySelector('.sample-text');
    const status = sample.querySelector('[role="status"]');
    const button = sample.querySelector('button');
    sample.querySelector('.sample-tools').hidden = false;

    button.addEventListener('click', async () => {
        status.textContent = '';
        try {
            await navigator.clipboard.writeText(text.textContent);
            status.textContent = 'コピーしました。フォームに貼り付けてお使いください。';
        } catch {
            const range = document.createRange();
            range.selectNodeContents(text);
            const selection = window.getSelection();
            selection.removeAllRanges();
            selection.addRange(range);
            status.textContent = '選択した例文を手動でコピーしてください。';
        }
    });
})();
