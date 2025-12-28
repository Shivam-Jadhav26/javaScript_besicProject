const result = document.getElementById('result');

setInterval(() => {
    const nowdate = new Date();
    const olympicdate = new Date(2028, 6, 26).getTime(); // July 26, 2028

    let resulttime = olympicdate - nowdate;

    if (resulttime < 0) {
        result.textContent = "Olympics have started!";
        return;
    }
    const days = Math.floor(resulttime / (1000 * 60 * 60 * 24));
    resulttime %= (1000 * 60 * 60 * 24);
    const hours = Math.floor(resulttime / (1000 * 60 * 60));
    resulttime %= (1000 * 60 * 60);
    const minutes = Math.floor(resulttime / (1000 * 60));
    resulttime %= (1000 * 60);
    const seconds = Math.floor(resulttime / 1000);

    result.textContent = `${days} days, ${hours} hours, ${minutes} minutes, ${seconds} seconds`;
}, 1000);