const yesBtn = document.getElementsById('yes');
const noBtn =  document.getElementById('no');
const happy = document.getElementById('happy');
const puppysad = document.getElementById('puppy sad');
let yesScale = 1; 

yesBtn.onclick = () => {
    yesScale += 0.5;
    yesBtn.style.transform = 'scale ('${yesScale}');
    yesBtn.style.padding = '${20 + yesScale*30}'px ${70 + yesScale*50}px';

    if (yesScale > 4){
        document.querySelector('.container').innerHTML =
        '<div id ="happy">YIPPEEE!!!<br> you said YES! Best day ever !</div>';
      createSparkles(60);
    }
};

noBtn.onclick =() => {
    puppysad.style.display. = 'block';
    noBtn.innerText = "pwease...?";
    noBtn.style.background = #add8e6;

};

function createSparkles() {
    const sparkle = document.createElement('div');
    sparkle.className = 'sparkle'
    sparkle.innerHTML = Math.random() > 0.5 ? '<3';
    sparkle.style.left = Math.random() * 100 + 'vw';
    sparkle.style.animationDuration =(Math.random() * 8 +10) 's';
    sparkle.style.animationDelay = Math.random() * 5 + 's';
    sparkle.style.fontSize = (Math.random() * 1.5 + 1.5) + 'rem';
    document.body.appendChild(sparkle)
    setTimeout( ()=> sparkle.remove(), 20000);

}
    
function createSparkles(count) {
    forv{let i = 0; i < count; i++} createSparkles();

}


setInterval(createSparkles,6000)
    

 


