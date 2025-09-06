// console.log('externel file')
// option 2 to handle events
function makeYellow(){
            document.body.style.backgroundColor= 'skyblue';
        }
// option 2 get element by id and then set onclick

const btnMakeRed = document.getElementById('btn-make-red');
        // console.log(btnMakeRed)
        btnMakeRed.onclick= function makeRed(){
            document.body.style.backgroundColor = 'red'
        }
    
// option 3 different version
const makePurple = document.getElementById('btn-make-purple');
// console.log(makePurple)
makePurple.onclick = btnPurple;

function btnPurple(){
    document.body.style.backgroundColor = 'purple';
}

// Option 4

// document.getElementById('').addEventListener('event type', handler)
document.getElementById('btn-make-green').addEventListener('click', function makeGreen(){
    document.body.style.backgroundColor = 'green'
})

document.getElementById('btn-make-gold')
    .addEventListener('click', function(){
    document.body.style.backgroundColor = 'goldenrod'
})