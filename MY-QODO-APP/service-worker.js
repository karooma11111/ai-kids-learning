self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open('my-qodo-app-cache').then((cache) => {
            return cache.addAll([
                '/',
                '/public/index.html',
                '/public/intro.html',
                '/public/manifest.json',
                '/assets/video/intro.mp4',
                '/assets/audio/robot-speech.mp3',
                '/src/styles/main.css',
                '/src/styles/animations.css',
                '/src/scripts/app.js',
                '/src/scripts/router.js',
                '/src/scripts/animations.js',
                '/src/scripts/audio-manager.js',
                '/src/components/robot/robot.html',
                '/src/components/video-player/video-player.html',
                '/src/components/lesson-player/lesson-player.html',
                '/src/components/quiz-widget/quiz.html',
                '/src/components/games/memory-game.html',
                '/src/components/games/drag-drop-game.html',
                '/src/components/games/classification-game.html',
                // Add other necessary files here
            ]);
        })
    );
});

self.addEventListener('fetch', (event) => {
    event.respondWith(
        caches.match(event.request).then((response) => {
            return response || fetch(event.request);
        })
    );
});

self.addEventListener('activate', (event) => {
    const cacheWhitelist = ['my-qodo-app-cache'];
    event.waitUntil(
        caches.keys().then((cacheNames) => {
            return Promise.all(
                cacheNames.map((cacheName) => {
                    if (cacheWhitelist.indexOf(cacheName) === -1) {
                        return caches.delete(cacheName);
                    }
                })
            );
        })
    );
});