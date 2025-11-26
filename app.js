
let hrs = document.getElementById("hrs")
let min = document.getElementById("min")
let sec = document.getElementById("sec")



function updateClock(){
    let currentTime = new Date()

    hrs.textContent = currentTime.getHours()
    min.textContent = currentTime.getMinutes()
    sec.textContent = currentTime.getSeconds()
}

setInterval(updateClock, 1000)

updateClock()

