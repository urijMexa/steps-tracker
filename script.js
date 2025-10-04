const form = document.getElementById('steps-form');
const dateInput = document.getElementById('date-input');
const kmInput = document.getElementById('km-input');
const recordsList = document.getElementById('records-list');

let records = [
    { date: '20.07.2019', km: 5.7 },
    { date: '19.07.2019', km: 14.2 },
    { date: '18.07.2019', km: 3.4 }
];

function formatDate(dateStr) {
    const [day, month, year] = dateStr.split('.');
    return new Date(`${year}-${month}-${day}`);
}

function renderRecords() {
    records.sort((a, b) => formatDate(b.date) - formatDate(a.date));

    recordsList.innerHTML = '';

    records.forEach(record => {
        const recordElement = document.createElement('div');
        recordElement.classList.add('record-item');
        recordElement.dataset.date = record.date;

        recordElement.innerHTML = `
            <span>${record.date}</span>
            <span>${record.km}</span>
            <span class="actions">
                <span class="edit-btn">✎</span>
                <span class="delete-btn">✘</span>
            </span>
        `;
        recordsList.appendChild(recordElement);
    });
}

form.addEventListener('submit', (e) => {
    e.preventDefault();
    const date = dateInput.value;
    const km = parseFloat(kmInput.value);

    if (!date || isNaN(km) || km <= 0) {
        return;
    }

    const existingRecord = records.find(rec => rec.date === date);

    if (existingRecord) {
        existingRecord.km = parseFloat((existingRecord.km + km).toFixed(1));
    } else {
        records.push({ date, km });
    }

    form.reset();
    renderRecords();
});

recordsList.addEventListener('click', (e) => {
    const target = e.target;
    const parentItem = target.closest('.record-item');
    if (!parentItem) return;

    const date = parentItem.dataset.date;

    if (target.classList.contains('delete-btn')) {
        records = records.filter(rec => rec.date !== date);
        renderRecords();
    }

    if (target.classList.contains('edit-btn')) {
        const recordToEdit = records.find(rec => rec.date === date);
        if (recordToEdit) {
            dateInput.value = recordToEdit.date;
            kmInput.value = recordToEdit.km;
            records = records.filter(rec => rec.date !== date);
        }
    }
});

renderRecords();
