document.addEventListener('DOMContentLoaded', () => {
    const memoInput = document.getElementById('memo-input');
    const addBtn = document.getElementById('add-btn');
    const memoList = document.getElementById('memo-list');

    // Load memos from Local Storage
    let memos = JSON.parse(localStorage.getItem('memos')) || [];

    // Render all memos
    function renderMemos() {
        memoList.innerHTML = '';
        memos.forEach(memo => {
            const memoEl = createMemoElement(memo);
            memoList.appendChild(memoEl);
        });
    }

    // Create a single memo DOM element
    function createMemoElement(memo) {
        const div = document.createElement('div');
        div.className = 'memo-item';
        div.dataset.id = memo.id;

        const textDiv = document.createElement('div');
        textDiv.className = 'memo-text';
        textDiv.textContent = memo.text;

        const footerDiv = document.createElement('div');
        footerDiv.className = 'memo-footer';

        const dateSpan = document.createElement('span');
        dateSpan.className = 'memo-date';
        dateSpan.textContent = new Date(memo.date).toLocaleString();

        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'delete-btn';
        deleteBtn.innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="3 6 5 6 21 6"></polyline>
                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                <line x1="10" y1="11" x2="10" y2="17"></line>
                <line x1="14" y1="11" x2="14" y2="17"></line>
            </svg>
        `;
        deleteBtn.setAttribute('aria-label', 'Delete Memo');
        
        deleteBtn.addEventListener('click', () => {
            deleteMemo(memo.id);
        });

        footerDiv.appendChild(dateSpan);
        footerDiv.appendChild(deleteBtn);

        div.appendChild(textDiv);
        div.appendChild(footerDiv);

        return div;
    }

    // Add a new memo
    function addMemo() {
        const text = memoInput.value.trim();
        if (!text) return;

        const newMemo = {
            id: Date.now().toString(),
            text: text,
            date: new Date().toISOString()
        };

        memos.unshift(newMemo); // Add to the beginning
        saveMemos();
        renderMemos();
        
        memoInput.value = '';
        memoInput.focus();
    }

    // Delete a memo
    function deleteMemo(id) {
        // Add a small delay for animation if we wanted, but immediate is fine for simple app
        memos = memos.filter(m => m.id !== id);
        saveMemos();
        renderMemos();
    }

    // Save to Local Storage
    function saveMemos() {
        localStorage.setItem('memos', JSON.stringify(memos));
    }

    // Event Listeners
    addBtn.addEventListener('click', addMemo);

    memoInput.addEventListener('keydown', (e) => {
        // Allow Shift+Enter for new lines, Enter to submit
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            addMemo();
        }
    });

    // Initial render
    renderMemos();
});
