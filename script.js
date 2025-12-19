// script.js - Luxury UI Redesign

document.addEventListener('DOMContentLoaded', () => {

    const voteButtons = document.querySelectorAll('.vote-btn');

    // Define the SVG checkmark icon for the 'voted' state.
    const checkmarkIcon = `
        <svg class="icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M20 6L9 17l-5-5"></path>
        </svg>
    `;

    const handleVote = (event) => {
        const clickedButton = event.currentTarget;

        // Prevent any further clicks during the process
        if (clickedButton.disabled) {
            return;
        }

        // 1. Disable all vote buttons immediately to prevent multiple votes.
        voteButtons.forEach(button => {
            button.disabled = true;
        });

        // 2. Add the '.voted' class to the clicked button.
        // The CSS will handle the visual transformation (color, scale).
        clickedButton.classList.add('voted');

        // 3. Update the button's content to show the checkmark and "Voted" text.
        clickedButton.innerHTML = `${checkmarkIcon} Voted`;

        // 4. For all other buttons, apply a 'fade out' style to reduce their prominence.
        // This enhances the focus on the user's selected choice.
        voteButtons.forEach(button => {
            if (button !== clickedButton) {
                button.style.opacity = '0.4';
                button.style.transform = 'scale(0.95)';
                button.style.pointerEvents = 'none'; // Extra insurance
            }
        });
    };

    // Attach the event listener to each vote button.
    voteButtons.forEach(button => {
        button.addEventListener('click', handleVote);
    });

});
