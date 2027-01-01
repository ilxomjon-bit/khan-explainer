// A 12-second lesson in Uzbek (Latin script): the agent loop, translated from examples/ai-agents.js.
// Uzbek speech needs ElevenLabs — Phonon, Kokoro and the OS voices don't speak it.
// Set ELEVENLABS_API_KEY and run with: node scripts/render.js examples/uzbek.js uzbek.mp4
scene({
  eleven: { voice: 'lfURk3CpW1Pit4p2rQoL', model: 'eleven_v3' }, // Akmal — Uzbek male, calm narrator
  beats: [
    { say: "Sun'iy intellekt agenti nima?", draw: p => {
        write("Sun'iy intellekt agenti nima?", 60, 85, seg(p, 0, .8), { size: 48, color: C.yellow });
        stroke(curve([58, 104], [700, 102], [380, 112]), seg(p, .8, 1), { color: C.yellow, width: 4 });
    } },
    { say: "U til modelidan foydalanib o'ylaydi,", draw: p => {
        stroke(oval(300, 330, 160, 82), seg(p, 0, .4), { color: C.blue });
        write('1. OʻYLAYDI', 300, 328, seg(p, .4, .7), { size: 34, color: C.blue, center: true });
        write('til modeli', 300, 364, seg(p, .7, 1), { size: 26, center: true });
    } },
    { say: "vositani tanlaydi va harakat qiladi.", draw: p => {
        arrow([460, 290], [825, 290], seg(p, 0, .3), { ctrl: [640, 215] });
        stroke(oval(980, 330, 160, 82), seg(p, .25, .55), { color: C.orange });
        write('2. HARAKAT', 980, 328, seg(p, .55, .75), { size: 34, color: C.orange, center: true });
        write('vositadan foydalanadi', 980, 364, seg(p, .75, 1), { size: 24, center: true });
    } },
    { say: "Soʻngra natijaga qaraydi,", draw: p => {
        arrow([965, 420], [818, 592], seg(p, 0, .3), { ctrl: [945, 545] });
        stroke(oval(640, 600, 180, 76), seg(p, .25, .55), { color: C.pink });
        write('3. KUZATADI', 640, 598, seg(p, .55, .75), { size: 34, color: C.pink, center: true });
        write('natijani tekshiradi', 640, 634, seg(p, .75, 1), { size: 24, center: true });
    } },
    { say: "va maqsadga yetguncha takrorlaydi.", draw: p => {
        arrow([460, 592], [318, 420], seg(p, 0, .3), { ctrl: [338, 545] });
        write('maqsadga yetguncha', 640, 405, seg(p, .3, .6), { size: 30, color: C.yellow, center: true });
        write('takrorlaydi', 620, 455, seg(p, .6, .9), { size: 38, color: C.green, center: true });
        check(738, 418, seg(p, .9, 1));
    } },
  ],
});
