(() => {
    const example = document.getElementById('inquiry-example');
    const topic = document.getElementById('example-topic');
    const text = document.getElementById('example-text');
    const copy = document.getElementById('copy-example');
    const status = document.getElementById('copy-status');

    function showExample() {
        text.textContent = topic.selectedOptions[0].dataset.text;
        status.textContent = '';
    }

    example.querySelector('.example-picker').hidden = false;
    example.querySelector('.copy-example').hidden = false;
    showExample();
    topic.addEventListener('change', showExample);
    window.addEventListener('pageshow', showExample);

    for (const link of document.querySelectorAll('[data-example]')) {
        link.hidden = false;
        link.addEventListener('click', event => {
            if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
            topic.value = link.dataset.example;
            showExample();
        });
    }

    copy.addEventListener('click', async () => {
        const value = text.textContent;
        try {
            await navigator.clipboard.writeText(value);
            if (text.textContent === value) status.textContent = 'コピーしました。フォームに貼り付けてお使いください。';
        } catch {
            if (text.textContent !== value) return;
            const range = document.createRange();
            range.selectNodeContents(text);
            const selection = window.getSelection();
            selection.removeAllRanges();
            selection.addRange(range);
            status.textContent = '選択した例文を手動でコピーしてください。';
        }
    });
})();
