const randomQuotes = [
  "The only way to make sense out of change is to plunge into it, move with it, and join the dance. — Alan Watts",
  "We suffer more often in imagination than in reality. — Seneca",
  "The privilege of a lifetime is to become who you truly are. — Carl Jung",
  "Everything has beauty, but not everyone sees it. — Confucius",
  "Life is not a problem to be solved, but a reality to be experienced. — Søren Kierkegaard",
  "Do one thing every day that scares you. — Eleanor Roosevelt",
  "The best time to plant a tree was 20 years ago. The second best time is now. — Chinese Proverb",
  "It always seems impossible until it's done. — Nelson Mandela",
  "Don't count the days, make the days count. — Muhammad Ali",
  "Everything youvve ever wanted is on the other side of fear. — George Addair",
  "People who think they know everything are a great annoyance to those of us who do. — Isaac Asimov",
  "I am so clever that sometimes I don't understand a single word of what I am saying. — Oscar Wilde",
  "The trouble with having an open mind, of course, is that people will insist on coming along and trying to put things in it. — Terry Pratchett",
  "I haven't failed. I've just found 10,000 ways that won't work. — Thomas Edison",
  "If you think you are too small to make a difference, try sleeping with a mosquito. — Dalai Lama",
  "Not all those who wander are lost. — J.R.R. Tolkien",
  "There is no greater agony than bearing an untold story inside you. — Maya Angelou",
  "Grow old along with me! The best is yet to be. — Robert Browning",
  "To live is the rarest thing in the world. Most people exist, that is all. — Oscar Wilde",
  "Whatever our souls are made of, his and mine are the same. — Emily Brontë"
];

const quate = document.querySelector('h1');
const button = document.querySelector('button');

button.addEventListener('click',()=>{
const index = Math.floor(Math.random()*20);
quate.textContent =  randomQuotes[index];
})

