const doctorsData = {
    "Д-р Коваленко О.М.": [
        { time: "09:00", status: "done", patient: "Іванов Петро", day: "Понеділок" },
        { time: "10:00", status: "booked", patient: "Сидоренко Анна", day: "Понеділок" },
        { time: "11:00", status: "free", patient: "-", day: "Понеділок" }
    ],
    "Д-р Мельник В.С.": [
        { time: "09:30", status: "booked", patient: "Кравченко Олег", day: "Вівторок" },
        { time: "10:30", status: "free", patient: "-", day: "Вівторок" },
        { time: "11:30", status: "done", patient: "Павленко Марія", day: "Вівторок" }
    ]
};

document.addEventListener('DOMContentLoaded', () => {
    const docButtons = document.querySelectorAll('.doc-btn');
    const scheduleList = document.getElementById('schedule-list');
    const currentDocTitle = document.getElementById('current-doctor');
    const currentSpecText = document.getElementById('current-spec');

    function renderSchedule(docName) {
        scheduleList.innerHTML = "";
        const visits = doctorsData[docName] || [];

        if (visits.length === 0) {
            scheduleList.innerHTML = "<p>На сьогодні записів немає.</p>";
            return;
        }

        visits.forEach(visit => {
            const card = document.createElement('div');
            card.className = `visit-card status-${visit.status}`;
            
            let badgeText = visit.status === 'done' ? 'Виконано' : (visit.status === 'booked' ? 'Записано' : 'Вільно');
            let badgeClass = `badge-${visit.status}`;

            card.innerHTML = `
                <span class="status-badge ${badgeClass}">${badgeText}</span>
                <span class="visit-time">${visit.time} — ${visit.day}</span>
                <p class="visit-patient"><strong>Пацієнт:</strong> ${visit.patient}</p>
            `;
            scheduleList.appendChild(card);
        });
    }

    docButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelector('.doc-btn.active').classList.remove('active');
            btn.classList.add('active');
            
            const name = btn.dataset.name;
            currentDocTitle.textContent = name;
            currentSpecText.textContent = btn.dataset.spec;
            
            renderSchedule(name);
        });
    });

    // Початковий рендер для першого лікаря
    renderSchedule("Д-р Коваленко О.М.");
});