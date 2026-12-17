"use strict";
/* Christmas decorations around the avatar, dates are in js/settings.js */
(function () {
    const SVG = "http://www.w3.org/2000/svg";
    const GREENS = ["#14532d", "#1f7a43", "#34a862"];
    const LIGHTS = ["#f472b6", "#fcd34d", "#c084fc", "#f87171", "#5eead4"];
    const GAP = 12; /* distance from the photo to the outer line */
    const site = window.SITE;
    const settings = site && site.decorations;
    const frame = document.querySelector(".ahalo");
    if (!site || !settings || !settings.enabled || !frame)
        return;
    /* true between the two dates, also when they cross New Year */
    function inSeason(config, zone) {
        const parts = new Intl.DateTimeFormat("en-GB", {
            timeZone: zone, month: "numeric", day: "numeric"
        }).formatToParts(new Date());
        const get = (type) => Number(parts.filter((p) => p.type === type)[0].value);
        const now = get("month") * 100 + get("day");
        const from = config.from.month * 100 + config.from.day;
        const to = config.to.month * 100 + config.to.day;
        return from <= to ? now >= from && now <= to : now >= from || now <= to;
    }
    function add(parent, tag, attrs) {
        const node = document.createElementNS(SVG, tag);
        Object.keys(attrs).forEach((key) => node.setAttribute(key, String(attrs[key])));
        parent.appendChild(node);
        return node;
    }
    /* same order of "random" numbers every time, so it never jumps on resize */
    function randomiser(seed) {
        return () => {
            seed = (seed * 16807) % 2147483647;
            return seed / 2147483647;
        };
    }
    function drawGarland(svg, wire, size) {
        const random = randomiser(7);
        const length = wire.getTotalLength();
        const needles = ["", "", ""];
        for (let at = 0; at < length; at += 2.2 * size) {
            const p = wire.getPointAtLength(at);
            const q = wire.getPointAtLength(Math.min(at + 1, length));
            const along = Math.atan2(q.y - p.y, q.x - p.x);
            [-1, 1].forEach((side) => {
                const angle = along + side * (0.5 + random() * 0.8);
                const reach = (7 + random() * 6) * size;
                needles[Math.floor(random() * 3)] +=
                    "M" + p.x.toFixed(1) + " " + p.y.toFixed(1) +
                        "L" + (p.x + Math.cos(angle) * reach).toFixed(1) + " " + (p.y + Math.sin(angle) * reach).toFixed(1);
            });
        }
        needles.forEach((d, i) => add(svg, "path", {
            d: d, stroke: GREENS[i], "stroke-width": 1.9 * size, "stroke-linecap": "round", fill: "none"
        }));
    }
    function drawLights(svg, wire, size) {
        const length = wire.getTotalLength();
        const count = Math.round(length / (44 * size));
        for (let i = 0; i < count; i++) {
            const p = wire.getPointAtLength((length * (i + 0.5)) / count);
            const light = add(svg, "g", { class: "xmas-light", style: "animation-delay:" + ((i * 0.7) % 2.8).toFixed(1) + "s" });
            const colour = LIGHTS[i % LIGHTS.length];
            add(light, "circle", { cx: p.x, cy: p.y, r: 9 * size, fill: colour, opacity: 0.28 });
            add(light, "circle", { cx: p.x, cy: p.y, r: 4.2 * size, fill: colour });
            add(light, "circle", { cx: p.x - 1.3 * size, cy: p.y - 1.3 * size, r: 1.2 * size, fill: "#fff", opacity: 0.85 });
        }
    }
    function drawBauble(svg, x, y, drop, colour, size) {
        const r = 8.5 * size;
        const top = y + drop * size;
        add(svg, "path", { d: "M" + x + " " + y + "V" + top, stroke: "#e9d5ff", "stroke-width": 1, opacity: 0.6 });
        add(svg, "rect", { x: x - 2.4 * size, y: top, width: 4.8 * size, height: 3.4 * size, rx: 1, fill: "#fcd34d" });
        add(svg, "circle", { cx: x, cy: top + 3 * size + r, r: r, fill: colour });
        add(svg, "path", {
            d: "M" + (x - r) + " " + (top + 3 * size + r) + "q" + r + " " + r * 0.6 + " " + r * 2 + " 0",
            stroke: "#fff", "stroke-width": 1.4 * size, opacity: 0.45, fill: "none"
        });
        add(svg, "circle", { cx: x - r * 0.35, cy: top + 3 * size + r * 0.6, r: r * 0.24, fill: "#fff", opacity: 0.7 });
    }
    function drawBow(svg, x, y, size) {
        const bow = add(svg, "g", { transform: "translate(" + x + " " + y + ") scale(" + size + ")", stroke: "#7f1d1d", "stroke-width": 1, "stroke-linejoin": "round" });
        add(bow, "path", { d: "M-2 3L-15 27L-8 25L-4 31L3 5Z", fill: "#b91c1c" });
        add(bow, "path", { d: "M2 3L15 27L8 25L4 31L-3 5Z", fill: "#b91c1c" });
        add(bow, "path", { d: "M0 0C-8 -14 -27 -16 -27 -2C-27 12 -8 10 0 0Z", fill: "#dc2626" });
        add(bow, "path", { d: "M0 0C8 -14 27 -16 27 -2C27 12 8 10 0 0Z", fill: "#dc2626" });
        add(bow, "path", { d: "M-5 -1C-11 -7 -20 -8 -21 -2M5 -1C11 -7 20 -8 21 -2", fill: "none", stroke: "#fca5a5", opacity: 0.6 });
        add(bow, "rect", { x: -5.5, y: -5.5, width: 11, height: 11, rx: 3.5, fill: "#ef4444" });
    }
    function drawSnow(svg, left, right, y, size) {
        const random = randomiser(21);
        const bumps = 8;
        const step = (right - left) / bumps;
        const base = y - 5 * size;
        let d = "M" + left + " " + (y + 3 * size) + "V" + base;
        for (let i = 0; i < bumps; i++)
            d += "q" + step / 2 + " " + -(5 + random() * 11) * size + " " + step + " 0";
        d += "V" + (y + 3 * size);
        for (let i = 0; i < bumps * 2; i++)
            d += "q" + -step / 4 + " " + (2 + random() * 9) * size + " " + -step / 2 + " 0";
        add(svg, "path", { d: d + "Z", fill: "#f3eefa" });
        add(svg, "path", { d: "M" + left + " " + (y + 3 * size) + "H" + right, stroke: "#cdbbe8", "stroke-width": 2 * size, opacity: 0.45 });
    }
    function drawHolly(svg, x, y, flip, size) {
        const leaf = "M0 0Q3 -8 8 -6Q10 -13 16 -9Q20 -14 25 -8Q30 -9 35 0Q30 9 25 8Q20 14 16 9Q10 13 8 6Q3 8 0 0Z";
        const holly = add(svg, "g", { transform: "translate(" + x + " " + y + ") scale(" + size * flip + " " + size + ")" });
        [[-152, "#1f7a43"], [-28, "#1f7a43"], [-90, "#2b9152"]].forEach((item) => {
            const turned = add(holly, "g", { transform: "rotate(" + item[0] + ")" });
            add(turned, "path", { d: leaf, fill: item[1], stroke: "#14532d", "stroke-width": 1 });
            add(turned, "path", { d: "M3 0H30", stroke: "#86d6a4", "stroke-width": 1, opacity: 0.6 });
        });
        [[-5, 1], [5, 1], [0, -7]].forEach((p) => {
            add(holly, "circle", { cx: p[0], cy: p[1], r: 5.2, fill: "#dc2626", stroke: "#7f1d1d", "stroke-width": 0.8 });
            add(holly, "circle", { cx: p[0] - 1.6, cy: p[1] - 1.6, r: 1.3, fill: "#fff", opacity: 0.75 });
        });
    }
    const svg = document.createElementNS(SVG, "svg");
    svg.setAttribute("class", "xmas");
    svg.setAttribute("aria-hidden", "true");
    function draw() {
        const w = frame.clientWidth;
        const h = frame.clientHeight;
        if (!w || !h)
            return;
        svg.textContent = "";
        const size = Math.max(0.62, Math.min(1, w / 372));
        const left = -GAP, right = w + GAP, top = -GAP, bottom = h + GAP;
        const r = Math.min(120, (right - left) / 2);
        const wire = add(svg, "path", {
            d: "M" + left + " " + bottom + "V" + (top + r) + "A" + r + " " + r + " 0 0 1 " + (left + r) + " " + top +
                "H" + (right - r) + "A" + r + " " + r + " 0 0 1 " + right + " " + (top + r) + "V" + bottom,
            fill: "none", stroke: "#14532d", "stroke-width": 3 * size
        });
        /* height of the arch at a given x */
        const archY = (x) => {
            const from = x < left + r ? left + r : x > right - r ? right - r : x;
            return top + r - Math.sqrt(r * r - (x - from) * (x - from));
        };
        [[0.12, 16, "#db2777"], [0.25, 30, "#fbbf24"], [0.75, 30, "#a855f7"], [0.88, 16, "#dc2626"]].forEach((b) => {
            const x = w * Number(b[0]);
            drawBauble(svg, x, archY(x), Number(b[1]), String(b[2]), size);
        });
        drawGarland(svg, wire, size);
        drawLights(svg, wire, size);
        drawBow(svg, w / 2, top, size);
        drawSnow(svg, left - 8 * size, right + 8 * size, bottom, size);
        drawHolly(svg, left, bottom, 1, size);
        drawHolly(svg, right, bottom, -1, size);
    }
    function update() {
        const show = inSeason(settings, site.timeZone);
        if (show && !svg.parentNode) {
            frame.appendChild(svg);
            draw();
        }
        else if (!show && svg.parentNode) {
            frame.removeChild(svg);
        }
    }
    update();
    setInterval(update, 60000);
    if (window.ResizeObserver)
        new ResizeObserver(() => { if (svg.parentNode)
            draw(); }).observe(frame);
})();
