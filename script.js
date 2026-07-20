const music = document.getElementById("music");
const progress = document.getElementById("bar");

// Mainkan musik saat pengguna pertama kali menyentuh layar
function startMusic() {
    if (music) {
        music.play().catch(() => {});
    }

    document.removeEventListener("click", startMusic);
    document.removeEventListener("touchstart", startMusic);
}

document.addEventListener("click", startMusic);
document.addEventListener("touchstart", startMusic);

// Progress Bar
window.addEventListener("scroll", () => {

    const total =
        document.documentElement.scrollHeight -
        window.innerHeight;

    const current =
        window.scrollY;

    const percent =
        (current / total) * 100;

    if (progress) {
        progress.style.width = percent + "%";
    }

});

// Efek muncul
const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.style.opacity="1";
            entry.target.style.transform="translateY(0)";

        }

    });

},{threshold:0.2});

document.querySelectorAll(".slide,.ending").forEach(el=>{

    el.style.opacity="0";
    el.style.transform="translateY(40px)";
    el.style.transition="1s";

    observer.observe(el);

});

// Fade musik saat ending
const ending=document.querySelector(".ending");

window.addEventListener("scroll",()=>{

    if(!ending || !music) return;

    if(window.scrollY+window.innerHeight>=ending.offsetTop){

        let fade=setInterval(()=>{

            if(music.volume>0.05){

                music.volume-=0.05;

            }else{

                music.volume=0;
                clearInterval(fade);

            }

        },150);

    }

});