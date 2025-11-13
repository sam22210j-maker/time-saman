function updateClock() {
    let date = new Date();
    let hours = now.getHouts().toString().padStart(2,'0');
    let minutes = now.getMinutes().toString().padStart(2, '0');
    let seconds = now.getSeconds().toString().padStart(2, '0');

    document.getElementById('time').textContent = `${hours}:${minutes}:${seconds}`
}

setInterval(updateClock, 1000);
updateClock();