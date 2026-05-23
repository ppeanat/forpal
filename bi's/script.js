let currentSlide = 0;

const slides =
  document.querySelectorAll(".slide");

const slider =
  document.querySelector(".slider");


// NEXT

function nextSlide(){

  if(currentSlide < slides.length - 1){

    currentSlide++;

    updateSlide();

  }

}


// PREV

function prevSlide(){

  if(currentSlide > 0){

    currentSlide--;

    updateSlide();

  }

}


// UPDATE

function updateSlide(){

  slider.style.transform =
    `translateX(-${currentSlide * 100}vw)`;

}


// RESTART

function restartSlides(){

  currentSlide = 0;

  updateSlide();

}


// OPEN GIFT

function openGift(){

  const box =
    document.querySelector(".gift-box");

  box.classList.add("open");

  setTimeout(()=>{

    document
      .getElementById("surprise")
      .style.display = "block";

    confetti();

  },1000);

}


// LOVE MESSAGE

function showLove(){

  const messages = [

    "Cie tua mwehehe 🎂",

    "You are the best gamer 🎮",

    "Pacar terbokem 🤪",

    "Love u to the moon and back 🌙",

    "Makasi udah memilih dan usaha 💙"

  ];

  const random =
    messages[
      Math.floor(
        Math.random()*messages.length
      )
    ];

  document
    .getElementById("loveText")
    .innerHTML = random;

}


// CONFETTI

function confetti(){

  for(let i=0;i<80;i++){

    const pixel =
      document.createElement("div");

    pixel.style.position = "fixed";

    pixel.style.width = "10px";
    pixel.style.height = "10px";

    pixel.style.background =
      `hsl(${Math.random()*360},
      100%,50%)`;

    pixel.style.left =
      Math.random()*100 + "vw";

    pixel.style.top = "-20px";

    pixel.style.zIndex = "999";

    document.body.appendChild(pixel);

    const anim =
      pixel.animate([

      {
        transform:
        `translateY(0px)
        rotate(0deg)`
      },

      {
        transform:
        `translateY(100vh)
        rotate(720deg)`
      }

    ],{

      duration:
      2000 + Math.random()*3000

    });

    anim.onfinish = () => {
      pixel.remove();
    }

  }

}

// KEYBOARD

document.addEventListener(
  "keydown",
  (e)=>{

    if(e.key === "ArrowRight"){
      nextSlide();
    }

    if(e.key === "ArrowLeft"){
      prevSlide();
    }

  }
);

// AUTOPLAY FIX

document.body.addEventListener(
  "click",
  () => {

    const music =
      document.getElementById("bgMusic");

    music.play();

  },
  { once:true }
);