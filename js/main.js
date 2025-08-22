let quotes = [
  {
    auther: "Oscar Wilde",
    quote: "“Be yourself; everyone else is already taken.”",
  },
  {
    auther: "Albert Einstein",
    quote:
      "“Two things are infinite: the universe and human stupidity; and I'm not sure about the universe.”",
  },
  {
    auther: "William W. Purkey",
    quote:
      "“You've gotta dance like there's nobody watching Love like you'll never be hurt Sing like there's nobody listening And live like it's heaven on earth.”",
  },
  {
    auther: "Mae West",
    quote: "“You only live once, but if you do it right, once is enough.”",
  },
  {
    auther: "Mark Twain",
    quote: "“If you tell the truth, you don't have to remember anything.”",
  },
  {
    auther: "Oscar Wilde",
    quote:
      "“To live is the rarest thing in the world. Most people exist, that is all.”",
  },
  {
    auther: "Elbert Hubbard",
    quote: "“A friend is someone who knows all about you and still loves you.”",
  },
  {
    auther: "Ralph Waldo Emerson",
    quote:
      "“To be yourself in a world that is constantly trying to make you something else is the greatest accomplishment.”",
  },
  {
    auther: "Albert Einstein",
    quote:
      "“There are only two ways to live your life. One is as though nothing is a miracle. The other is as though everything is a miracle.”",
  },
  {
    auther: "Allen Saunders",
    quote: "“Life is what happens to us while we are making other plans.”",
  },
  {
    auther: "Bill Keane",
    quote:
      "“Yesterday is history, tomorrow is a mystery, today is a gift of God, which is why we call it the present.”",
  },
  {
    auther: "Thomas A. Edison",
    quote: "“I have not failed. I've just found 10,000 ways that won't work.”",
  },
  {
    auther: "Dr. Seuss",
    quote:
      "“I like nonsense, it wakes up the brain cells. Fantasy is a necessary ingredient in living.”",
  },
  {
    auther: "Ralph Waldo Emerson",
    quote:
      "“For every minute you are angry you lose sixty seconds of happiness.”",
  },
  {
    auther: "Anaïs Nin",
    quote: "“We don't see things as they are, we see them as we are.”",
  },
];

let dice = document.getElementById("dice");
function generateQuote() {
  let quote = document.getElementById("quote");
  let auther = document.getElementById("auther");
  let diceContainer = document.getElementById("diceContainer");
  diceContainer.classList.add("rolling");
  quote.classList.remove("show");
  setTimeout(() => {
    let random = Math.floor(Math.random() * quotes.length);
    quote.innerHTML = quotes[random].quote;
    auther.innerHTML = quotes[random].auther;
    quote.classList.add("show");
    diceContainer.classList.remove("rolling");
  }, 2000);
}
dice.addEventListener("click", () => {
  dice.classList.remove("spin");
  void dice.offsetWidth;
  dice.classList.add("spin");
  generateQuote();
});
