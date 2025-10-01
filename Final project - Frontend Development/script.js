let anime = document.getElementById("anime");
let anime1 = document.getElementById("anime1");
let anime2 = document.getElementById("anime2");
let anime3 = document.getElementById("anime3");
let anime4 = document.getElementById("anime4");

anime1.addEventListener ('click', () => {
    console.log("clicking");
    anime.style.backgroundImage = "url('images/anime1.jpg')"
});
anime2.addEventListener ('click', () => {
    anime.style.backgroundImage = "url('images/anime2.jpg')"
});
anime3.addEventListener ('click', () => {
    anime.style.backgroundImage = "url('images/anime3.jpg')"
});
anime4.addEventListener ('click', () => {
    anime.style.backgroundImage = "url('images/anime4.jpg')"
});