"use strict";
/* Countdown line on the Home page, dates and text are in js/settings.js */
(function () {
    const DAY_MS = 86400000;
    const site = window.SITE;
    const settings = site && site.countdown;
    const line = document.getElementById("countdown");
    if (!site || !settings || !line)
        return;
    /* today's date in the site's time zone */
    function today(zone) {
        const parts = new Intl.DateTimeFormat("en-GB", {
            timeZone: zone, year: "numeric", month: "numeric", day: "numeric"
        }).formatToParts(new Date());
        const get = (type) => Number(parts.filter((p) => p.type === type)[0].value);
        const year = get("year");
        return { year: year, time: Date.UTC(year, get("month") - 1, get("day")) };
    }
    function daysUntil(event, now) {
        let date = Date.UTC(now.year, event.month - 1, event.day);
        if (date < now.time)
            date = Date.UTC(now.year + 1, event.month - 1, event.day);
        return Math.round((date - now.time) / DAY_MS);
    }
    function countdownText(config, zone) {
        const now = today(zone);
        const next = config.events
            .map((event) => ({ event: event, days: daysUntil(event, now) }))
            .sort((a, b) => a.days - b.days)[0];
        if (!next || next.days > config.showWithin)
            return "";
        if (next.days === 0)
            return next.event.message;
        return next.days + (next.days === 1 ? " day" : " days") + " until " + next.event.name;
    }
    function update() {
        const text = countdownText(settings, site.timeZone);
        if (line.textContent !== text)
            line.textContent = text;
        line.hidden = !text;
    }
    update();
    /* changes by itself at midnight */
    setInterval(update, 30000);
})();
