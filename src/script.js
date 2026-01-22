document.addEventListener('DOMContentLoaded', () => {
    const talks = window.TALK_DATA; // Data will be injected globally by the build script
    const scheduleContainer = document.getElementById('schedule');
    const categorySearchInput = document.getElementById('category-search');

    const eventStartTime = new Date();
    eventStartTime.setHours(10, 0, 0, 0); // Event starts at 10:00 AM

    const renderSchedule = (filteredTalks = talks) => {
        scheduleContainer.innerHTML = ''; // Clear previous schedule

        let currentTime = new Date(eventStartTime);
        let talkCounter = 0;

        filteredTalks.forEach((talk, index) => {
            if (talkCounter === 3) { // After 3rd talk, add lunch break
                const lunchEndTime = new Date(currentTime.getTime() + 60 * 60 * 1000); // 1 hour lunch
                scheduleContainer.innerHTML += `
                    <div class="lunch-break">
                        1:20 PM - 2:20 PM: Lunch Break
                    </div>
                `;
                currentTime = new Date(lunchEndTime); // Move time past lunch
            }

            const talkEndTime = new Date(currentTime.getTime() + talk.duration * 60 * 1000); // Add talk duration
            const talkTime = `${currentTime.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })} - ${talkEndTime.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}`;

            const talkElement = document.createElement('div');
            talkElement.classList.add('talk-card');
            talkElement.innerHTML = `
                <p class="time">${talkTime}</p>
                <h2>${talk.title}</h2>
                <p class="speakers">Speaker(s): ${talk.speakers.join(', ')}</p>
                <p class="categories">Categories: ${talk.category.join(', ')}</p>
                <p>${talk.description}</p>
            `;
            scheduleContainer.appendChild(talkElement);

            currentTime = new Date(talkEndTime.getTime() + 10 * 60 * 1000); // Add 10 mins transition
            talkCounter++;
        });
    };

    categorySearchInput.addEventListener('input', (event) => {
        const searchTerm = event.target.value.toLowerCase();
        const filteredTalks = talks.filter(talk =>
            talk.category.some(cat => cat.toLowerCase().includes(searchTerm))
        );
        renderSchedule(filteredTalks);
    });

    // Initial render of the schedule
    renderSchedule();
});
