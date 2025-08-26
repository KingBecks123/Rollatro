// audio.js - A generic, reusable audio handling module (classic script version).

// Create our single global object (our "namespace").
const AudioEngine = {};

// Use an IIFE (Immediately Invoked Function Expression) to keep some variables private.
// This is a common pattern to avoid cluttering the global scope.
(function(engine) {
    'use strict';

    // These variables are "private" to our engine, not accessible globally.
    let audioCtx;
    const audioBuffers = new Map();

    /**
     * Initializes the Web Audio API and loads all sounds provided.
     * @param {object} soundsToLoad - An object where keys are friendly names 
     *                                and values are the audio file URLs.
     */
    engine.initialize = async function(soundsToLoad) {
        if (audioCtx) {
            console.warn("Audio has already been initialized.");
            return;
        }

        try {
            audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        } catch (e) {
            console.error("Web Audio API is not supported in this browser");
            return;
        }

        console.log("Loading all audio assets...");
        const loadPromises = [];
        for (const [name, url] of Object.entries(soundsToLoad)) {
            loadPromises.push(loadAndDecodeSound(name, url));
        }
        
        await Promise.all(loadPromises);
        console.log("All audio assets loaded and ready.");
    };

    /**
     * Plays a pre-loaded sound by its friendly name.
     * @param {string} name - The friendly name of the sound to play.
     */
    engine.play = function(name) {
        if (!audioCtx) {
            console.warn("Audio system not initialized. Call AudioEngine.initialize() first.");
            return;
        }

        const soundBuffer = audioBuffers.get(name);
        if (!soundBuffer) {
            console.warn(`Sound '${name}' not found or not loaded yet.`);
            return;
        }
        
        const source = audioCtx.createBufferSource();
        source.buffer = soundBuffer;
        source.connect(audioCtx.destination);
        source.start(0);
    };

    // --- Internal Helper Function (not attached to the engine, so it stays private) ---
    async function loadAndDecodeSound(name, url) {
        try {
            const response = await fetch(url);
            const arrayBuffer = await response.arrayBuffer();
            const decodedBuffer = await audioCtx.decodeAudioData(arrayBuffer);
            audioBuffers.set(name, decodedBuffer);
            console.log(`Sound '${name}' loaded successfully!`);
        } catch (error) {
            console.error(`Error loading audio file '${name}' at ${url}:`, error);
        }
    }

})(AudioEngine); // We pass our global object into the function.