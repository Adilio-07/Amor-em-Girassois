// Lista dos 100 "Eu Te Amo"
const loves = [
  "Eu Te Amo", "I Love You", "أحبك", "Je T’aime", "Ti Amo", "Ich Liebe Dich", "Eu Te Iubesc", "Szeretlek", "Kocham Cię", "Amo-te", "Te Quiero", "Ya Lyublyu Tebya", "Ik Hou Van Jou", "Jeg Elsker Dig", "Jag Älskar Dig", "Jeg Elsker Deg", "Minä Rakastan Sinua", "Ek Het Jou Lief", "Volim Te", "Ljubim Te", "Te Dua", "Miluji Tě", "Ľúbim Ťa", "Obicham Te", "S’agapo", "Ani Ohev Otach", "Ana Uhibbuka", "Seni Seviyorum", "Main Tumse Pyar Karta Hoon", "Ami Tomake Bhalobashi", "Tôi Yêu Bạn", "Saya Cinta Kamu", "Aku Cinta Kamu", "Mahal Kita", "Naku Penda", "Wo Ai Ni", "Ngo Oi Nei", "Aishiteru", "Saranghae", "Chan Rak Khun", "Mi Amo You", "Te Sakam", "Iskreno Te Volim", "Mo Ni Fe Re", "Ina Son Ka", "Ke Aloha Au Ia Oe", "Au Alofa Ia Te Oe", "Me Do Wo", "Ana Bahebak", "Mina Elskar Dig", "Es Tevi Mīlu", "Aš Tave Myliu", "Ta Pyan Tal", "Ngiyakuthanda", "Ti Voglio Bene", "Mən Səni Sevirəm", "Aroha Ana Au I A Koe", "Ez Te Hez Dikim", "Te Dua Shumë", "Kimi Wo Aishiteru", "Salanghaeyo", "Ua Aloha Au Ia Oe", "Nakupenda Sana", "Aku Sayang Kamu", "Eu Amo Você", "Te Amo Demais", "I Really Love You", "Je T’aime Beaucoup", "Ti Amo Tanto", "Jag Tycker Om Dig", "Minä Rakastan Sinua Paljon", "Anh Yêu Em"
];

// completa até 100 se faltar
while (loves.length < 100) {
  loves.push("Eu Te Amo ❤️");
}

let index = 0;
const button = document.getElementById("loveButton");
const text = document.getElementById("loveText");

button.addEventListener("click", () => {
  index++;
  if (index >= 100) index = 0;

  text.style.opacity = 0;
  setTimeout(() => {
    text.innerText = `${index + 1}° ${loves[index]}`;
    text.style.opacity = 1;
  }, 200);
});

// Criar corações
const heartsContainer = document.querySelector(".hearts");

setInterval(() => {
  const heart = document.createElement("span");
  heart.innerHTML = "❤️";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = Math.random() * 20 + 10 + "px";
  heartsContainer.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 6000);
}, 400);
