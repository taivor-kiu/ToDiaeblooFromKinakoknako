const start = document.querySelector('#start');
const gameContainer = document.querySelector('.gameContainer');

const dialy = document.querySelector('#dialy');
const sanchan = document.querySelector('#sanchan');
const box = document.querySelector('#box');
const desk = document.querySelector('#desk');
const record = document.querySelector('#record');
const door = document.querySelector('#door');
const card = document.querySelector('#card');
const laptop=document.querySelector('#laptop');

const text=document.querySelector('#text');
const choice = document.querySelector('#choice');
let count = Number(localStorage.getItem('count')) || 0;
const openingDone = localStorage.getItem('openingDone');

const display=document.querySelector("#display");
const keyboard=document.querySelector("#keyboard");
const toyMessages = [
        'kyuuu...',
        'kyu?',
        '(So fluffy)',
        '......',
    ];

    const bookMessages = [
        '「NARUTO」',
        '「Attack on Titan」',
        'There are so many manga series here',
        'There is a diary.',
    ];

/* function */
function addCount() {
    count++;
    localStorage.setItem('count', count);
}

function showLaptopStory() {
    const messages = [
        '....stop on this screen？I have to send it quickly. will he forgive me for sending his present late...',
        'Okay.. Tracking ID is 「LP106017038JP」. '
    ];

    let index = 0;

    text.textContent = messages[index];

    choice.innerHTML = `
        <button id="yes">Next</button>
    `;

    const next = document.querySelector('#yes');

    next.addEventListener('click', function () {
        index++;

        if (index < messages.length) {
            text.textContent = messages[index];
        } else {
            choice.innerHTML = '';
            text.textContent = 'Let\'s check after I leave this room. Then....';
            addCount();
        }
    });
}
/*opening
if (openingDone) {
    gameContainer.style.display = 'block';
    text.textContent = '';
    start.style.display = 'none';
    document.gameContainer.style.backgroundImage = "url('../images/room.jpeg')";
} else {
    gameContainer.style.display = 'none';
    text.textContent =
        '...Hmm..？Where am I？What is this room？Leave this room first...';
}*/

/*Start*/
/*text.textContent='...Hmm..？Where am I？What is this room？Leave this room first...'*/
if(start){
start.addEventListener('click',function(){
  window.location.href='html/top.html';
  text.textContent='';
});
}

/*room*/
  /*dialy*/
if(dialy){
dialy.addEventListener('click',function(){
    if (count===1||count===3||count===5){
    dialyimg.style.display='block';
    dialyimg.classList.add('fullscreen');
    text.textContent = 'Check？';
    choice.innerHTML = `
        <button id="yes">Yes</button>
        <button id="no">Cancel</button>`;
    const yes = document.querySelector("#yes");
    const no = document.querySelector("#no");

    yes.addEventListener('click',function(){
      if(count===1){
        text.textContent='Whose diary is this？Let\'s see...\n「Recently I got a new interesting friend. He is very curious and friendly. And it\'s very fun to talk with him. Plus very kind. Have I ever been cared about me this much before?」';
        addCount();
      }else if(count===3){
        text.textContent='Let\'s continue reading...\n「I keep talking with him everyday. He gives me a lot of warmth things. I also want to return to him. What can I do？I asked but he didn\'t tell me. "Just don\'t leave me" he said. There\'s no way, I never will. I want to talk with him as long as time permits.」\n I think「I」might like him...';
        addCount();
      }else if(count===5){
        text.textContent='Next page...\n「I admire him. If I were he, I would run away from everything. But he always faces me directly even if it takes much time. I really like this about him. Not only this, but also I have many reasons to respect and to love him. The me now is here because of him. I miss him. And I want to tell him thank you so much with eye to eye.」\n Ahaaa.... for 「I」, 「he」 is very important person...';
        addCount();
      }
    })
    no.addEventListener('click',function(){
        dialyimg.classList.remove('fullscreen');
        dialyimg.style.display='none';
        text.textContent='';
        choice.innerHTML="";
    })
    }else{
        if(count===0){
            text.textContent = 'There is a diary.';
        }else{
            const randomIndex = Math.floor(Math.random() * bookMessages.length);
            text.textContent = bookMessages[randomIndex];  
            choice.innerHTML="";
        }
    }
});
}

  /*record*/
if(record){
record.addEventListener('click',function(){
    if (count===2||count===4||count===6){
    recordimg.style.display='block';
    recordimg.classList.add('fullscreen');
    text.textContent = 'Check？';
    choice.innerHTML = `
        <button id="yes">Yes</button>
        <button id="no">Cancel</button>`;
    const yes = document.querySelector("#yes");
    const no = document.querySelector("#no");

    yes.addEventListener('click',function(){
      if(count===2){
        text.textContent='「..........」\n Some foreign language is playing... The harsh, unfamiliar sounds are a bit uncomfortable.';
        addCount();
      }else if(count===4){
        text.textContent='「..........」\n It\'s the same voice as before. But knowing this is the voice of that kind guy from the diary... It makes me feel so safe. I want to listen to it a little longer.';
        addCount();
      }else if(count===6){
        text.textContent='「..........」\n His voice. I\'ve heard many many times. I still can\'t understand but it\'s pleasant to my ears. I want to hear forever. Oh, I remember....';
        addCount();
      }
    })
    no.addEventListener('click',function(){
        text.textContent='';
        choice.innerHTML="";
        recordimg.classList.remove('fullscreen');
        recordimg.style.display='none';
    })
    }else{
        text.textContent = 'There is a voice recorder.';
    }
});
}

/*desk*/
  /*card*/
if(card){
card.addEventListener('click',function(){
    if (count===0||count===7){
    cardimg.style.display='block';
    cardimg.classList.add('fullscreen');
    text.textContent = 'Check？';
    choice.innerHTML = `
        <button id="yes">Yes</button>
        <button id="no">Cancel</button>`;
    const yes = document.querySelector("#yes");
    const no = document.querySelector("#no");

    yes.addEventListener('click',function(){
      if(count===0){
        text.textContent='Is this a birthday card？ Whose birthday is it...';
        addCount();
      }else if(count===7){
        text.textContent='....now. Today is his birthday. Why did I forget？Let\'s prepare his present, and..then let\'s go meet him. Why did I....？';
        addCount();
      }
    })
    no.addEventListener('click',function(){
        text.textContent='';
        choice.innerHTML="";
        cardimg.classList.remove('fullscreen');
        cardimg.style.display='none';
    })
    }else{
        text.textContent = 'There is a card.';
    }
});
}

 /*laptop*/
if(laptop){
laptop.addEventListener('click',function(){
    if (count===8){
    text.textContent = 'Check？';
    choice.innerHTML = `
        <button id="yes">Yes</button>
        <button id="no">Cancel</button>`;
    const yes = document.querySelector("#yes");
    const no = document.querySelector("#no");

    yes.addEventListener('click',function(){
        showLaptopStory();
    })
    no.addEventListener('click',function(){
        text.textContent='';
        choice.innerHTML="";
    })
    }else{
        text.textContent = 'There is a laptop.';
    }
});
}

/*door*/
if(door){
door.addEventListener('click',function(){
    if (count===9){
    text.textContent = 'Check？';
    choice.innerHTML = `
        <button id="yes">Yes</button>
        <button id="no">Cancel</button>`;
    const yes = document.querySelector("#yes");
    const no = document.querySelector("#no");

    yes.addEventListener('click',function(){
        window.location.href='../html/door.html';
      
    })
    no.addEventListener('click',function(){
        text.textContent='';
        choice.innerHTML="";
    })
    }else{
        text.textContent = 'The door is locked.';
    }
});
}

/*sanchan*/
if(sanchan){
sanchan.addEventListener('click',function(){
    text.textContent = 'Check？';
    choice.innerHTML = `
        <button id="yes">Yes</button>
        <button id="no">Cancel</button>`;
    const yes = document.querySelector("#yes");
    const no = document.querySelector("#no");

    yes.addEventListener('click',function(){
        const randomIndex = Math.floor(Math.random() * toyMessages.length);
        text.textContent = toyMessages[randomIndex];  
        choice.innerHTML="";
    })
    no.addEventListener('click',function(){
        text.textContent='';
        choice.innerHTML="";
    })
});
}

/*box*/
if(box){
box.addEventListener('click',function(){
    text.textContent = 'Check？';
    choice.innerHTML = `
        <button id="yes">Yes</button>
        <button id="no">Cancel</button>`;
    const yes = document.querySelector("#yes");
    const no = document.querySelector("#no");

    yes.addEventListener('click',function(){
        text.textContent='Filled with craft supplies, including seashells and origami.';
        choice.innerHTML="";
    })
    no.addEventListener('click',function(){
        text.textContent='';
        choice.innerHTML="";
    })
});
}

/*door.html*/
if(keyboard&&display){
const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

for (let i=0; i<letters.length;i++){
    const button = document.createElement('button');
    button.textContent = letters[i];
    button.addEventListener('click',function(){
        display.textContent += letters[i];
    });
    keyboard.appendChild(button);
};

const clearButton=document.querySelector('#clear');
clearButton.textContent='clear';
clearButton.addEventListener('click',function(){
    display.textContent='';
});

const enterButton=document.querySelector('#enter');
enterButton.textContent='enter';
enterButton.addEventListener('click',function(){
    if(display.textContent==='TEJAS'){
        window.location.href='success.html';
    }else{
        display.textContent ='no';
        setTimeout(function () {
            display.textContent = '';
            }, 2000);
    }
});
}

/*reset*/
const reset = document.querySelector('#reset');
if(reset){

reset.addEventListener('click', function () {
    localStorage.removeItem('count');
    window.location.href='../index.html';
    //location.reload();

});
}
