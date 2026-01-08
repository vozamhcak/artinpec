// Инициализация Plyr
document.addEventListener('DOMContentLoaded', () => {
    const player = new Plyr('#demoVideo', {
        controls: ['play', 'progress', 'current-time', 'mute', 'fullscreen'],
        muted: true,       // без звука
        loop: { active: false },
        clickToPlay: true
    });
});
