const navDialogue = document.querySelector(".nav-dialogue")
function handelMenu() {
    // console.log("poka")
    navDialogue.classList.toggle("hidden");
}

const initialTranslateLTR = -48*4;
const initialTranslateRTL = 36*4;

function setupIntersectionObserver(row, lftToRight, speed) {
    const intersectionCallback = (entries) => {
        const isIntersecting = entries[0].isIntersecting;
        // console.log(row, isIntersecting);
        if (isIntersecting) {
            document.addEventListener("scroll", scrollHandler);
        } else {
            document.removeEventListener("scroll", scrollHandler);
        }
    }
    const intersectionObserver = new IntersectionObserver(intersectionCallback);

    intersectionObserver.observe(row);

    function scrollHandler(){
        const translateX = (window.innerHeight - row.getBoundingClientRect().top)*speed;

        let totalTranslate = 0;
        if(lftToRight){
            totalTranslate = translateX+initialTranslateLTR;
        } else {
            totalTranslate = -(translateX+initialTranslateRTL);
        }
        row.style.transform = `translateX(${totalTranslate}px)`
    }
}
const row1 = document.querySelector(".row-1");
const row2 = document.querySelector(".row-2");
const row3 = document.querySelector(".row-3");
const loop = document.querySelector(".loop");

setupIntersectionObserver(row1, true, 0.15);
setupIntersectionObserver(row2, false, 0.15);
setupIntersectionObserver(row3, true, 0.15);



// FAQ logic \\
const dtElement = document.querySelectorAll("dt");
dtElement.forEach(element => {
    element.addEventListener("click", ()=> {

    const ddId = element.getAttribute("aria-controls");
    const ddElement = document.getElementById(ddId)
    const ddArrow = element.querySelectorAll('i')[0];

    ddElement.classList.toggle("hidden");
    ddArrow.classList.toggle("-rotate-180")

    })


})