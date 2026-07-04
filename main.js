// -------------------------
// Elementlar
// -------------------------

const loading = document.getElementById("loading");
const giftSection = document.getElementById("giftSection");
const envelopeSection = document.getElementById("envelopeSection");
const photoSection = document.getElementById("photoSection");
const finalSection = document.getElementById("finalSection");

const openGift = document.getElementById("openGift");
const continueBtn = document.getElementById("continue");
const lastBtn = document.getElementById("lastBtn");

const envelope = document.querySelector(".envelope");

const music = document.getElementById("music");
const hearts = document.getElementById("hearts");


// -------------------------
// Loading
// -------------------------

setTimeout(() => {

    loading.style.display = "none";

    document.body.style.overflow = "auto";

    giftSection.style.display = "flex";

}, 6000);


// -------------------------
// Sovg'ani ochish
// -------------------------

openGift.onclick = () => {

    giftSection.style.display = "none";

    envelopeSection.style.display = "flex";

    music.play().catch(()=>{});

}


// -------------------------
// Konvert ochish
// -------------------------

envelope.onclick = () => {

    envelope.classList.add("open");

}


// -------------------------
// Davom et
// -------------------------

continueBtn.onclick = () => {

    envelopeSection.style.display = "none";

    photoSection.style.display = "flex";

}


// -------------------------
// Yakun
// -------------------------

lastBtn.onclick = () => {

    photoSection.style.display = "none";

    finalSection.style.display = "flex";

    createHearts();

}



// -------------------------
// Yuraklar
// -------------------------

function createHearts(){

setInterval(()=>{

const heart=document.createElement("div");

heart.className="heart";

heart.innerHTML="❤️";

heart.style.left=Math.random()*100+"%";

heart.style.fontSize=(20+Math.random()*35)+"px";

heart.style.animationDuration=(5+Math.random()*5)+"s";

hearts.appendChild(heart);

setTimeout(()=>{

heart.remove();

},10000);

},250);

}