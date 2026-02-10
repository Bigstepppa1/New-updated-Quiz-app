const questions = [
    {
        text:'What is my favourite color?',
        options:['Blue' , 'White' , 'Yellow'],
        correct:'Blue'

    },

    {
        text:"Where do i live?",
        options:['Uhuru', 'Ronga', 'Mombasa'],
        correct:'Ronga'
    },

    {
        text:'Whats my nationality?',
        options:['Kenya', 'Uganda' , 'British'],
        correct: 'Kenya'
    }, 

    {
        text:'Do i love school?',
        options:['Yes' , 'Maybe' , 'No'],
        correct: 'No'
    }
]

let playerscore = document.querySelector("#pscore");
let computerscore = document.querySelector("#cscore");
const questionArea = document.querySelector("#question-area");
const answerbtn = document.querySelectorAll(".answer-btn");
const answertab = document.querySelectorAll(".answer-tab");
const nextbutton = document.querySelector("#nextbtn");
const body = document.querySelector("#body");
const nextbtn = document.querySelector("#nextbtn");
let totalPlayerscore = 0;
let totalComputerscore = 0;
let currentquestion = 0;

questionArea.textContent = questions[currentquestion].text;
answerbtn.forEach((button , i)=>{
    button.textContent = questions[currentquestion].options[i];

    button.addEventListener('click' , (e)=>{
        if(button.textContent == questions[currentquestion].correct){
            body.style.background = "yellow";
            setTimeout(() => {
                nextquestion();
                
            }, 2000);
            totalPlayerscore++;
            playerscore.textContent = totalPlayerscore;
            questionArea.textContent = "Correct ✅";
    }
    else{
        body.style.background = "red";
        totalComputerscore++;
        computerscore.textContent = totalComputerscore; 
        e.preventDefault();
        if(totalComputerscore == 5){
            questionArea.textContent = "You are out of trys!";
            questionArea.style.color ="red";
            answertab.forEach((button, i)=>{
                button.textContent = "";
            })
        }

    }
})
})
nextbtn.addEventListener('click' , ()=>{
    nextquestion();
})

function nextquestion(){
    currentquestion++;
    if(currentquestion < questions.length){
        body.style.background = "";
        questionArea.textContent = questions[currentquestion].text;
        answerbtn.forEach((button , i)=>{
            button.textContent = questions[currentquestion].options[i];
        })
    }
    else{
        answertab.forEach((button , i)=>{
            button.textContent = "";
        })
        questionArea.style.color = "yellow";
        questionArea.textContent = "YOU WON CONGRATULATIONS🎉";

    }
    
}
