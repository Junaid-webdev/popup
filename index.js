function showModal(){
    document.querySelector('.overlay').classList.add('showoverlay');
    document.querySelector('.loginform').classList.add('showloginform');
    addToStack('first');
}
function closeModal(){
    document.querySelector('.overlay').classList.remove('showoverlay');
    document.querySelector('.loginform').classList.remove('showloginform');
    removeFromStack();
}
var btnlogin=document.querySelector(".btn-login");
btnlogin.addEventListener('click',showModal);

var c=document.querySelector("span");
c.addEventListener("click",closeModal);

// Second Overlay //

function showSecondModal(){
    document.querySelector('.second-overlay').classList.add('show');
    document.querySelector('.second-popup').classList.add('view');
    addToStack('second');
}
function closeSecondModal(){
    document.querySelector('.second-overlay').classList.remove('show');
    document.querySelector('.second-popup').classList.remove('view');
    removeFromStack();
}

var secondBtn=document.querySelector('.loginform button');
secondBtn.addEventListener('click',showSecondModal);

var secondClose=document.querySelector('.second-popup span');
secondClose.addEventListener('click',closeSecondModal);


// Third Popup //

function showthirdModal(){
    document.querySelector('.third-overlay').classList.add('showthird');
    document.querySelector('.third-popup').classList.add('viewthird');
    addToStack('third');
}

function closeThirdModal(){
    document.querySelector('.third-overlay').classList.remove('showthird');
    document.querySelector('.third-popup').classList.remove('viewthird');
    removeFromStack();
}

var thirdBtn = document.querySelector('.second-popup button');
thirdBtn.addEventListener('click',showthirdModal);

var thirdCloseBtn = document.querySelector('.third-popup span');
thirdCloseBtn.addEventListener('click',closeThirdModal);

// Fourth-Overlay //
function showForthModal(){
    document.querySelector('.forth-overlay').classList.add('showforth');
    document.querySelector('.forth-popup').classList.add('viewforth');
    addToStack('forth');
}

function closeForthModal(){
    document.querySelector('.forth-overlay').classList.remove('showforth');
    document.querySelector('.forth-popup').classList.remove('viewforth');
    removeFromStack();
}

var forthBtn = document.querySelector('.third-popup button');
forthBtn.addEventListener('click',showForthModal);

var forthClose = document.querySelector('.forth-popup span');
forthClose.addEventListener('click' , closeForthModal);

// Five-overlay //

function showFiveModal(){
    document.querySelector('.five-overlay').classList.add('showfive');
    document.querySelector('.five-popup').classList.add('viewfive');
    addToStack('five');
}

function closeFiveModal(){
    document.querySelector('.five-overlay').classList.remove('showfive');
    document.querySelector('.five-popup').classList.remove('viewfive');
    removeFromStack();
}

var fiveBtn = document.querySelector('.forth-popup button');
fiveBtn.addEventListener('click', showFiveModal);

var fiveClose = document.querySelector('.five-popup span');
fiveClose.addEventListener('click', closeFiveModal);

// Six-overlay ///

function showSixModal(){
    document.querySelector('.six-overlay').classList.add('showsix');
    document.querySelector('.six-popup').classList.add('viewsix');
    addToStack('six');
}

function closeSixModal(){
    document.querySelector('.six-overlay').classList.remove('showsix');
    document.querySelector('.six-popup').classList.remove('viewsix');
    removeFromStack();
}

var sixBtn = document.querySelector('.five-popup button');
sixBtn.addEventListener('click', showSixModal);

var SixClose = document.querySelector('.six-popup span');
SixClose.addEventListener('click', closeSixModal);

// ESC key functionality //
var openModals = [];

function addToStack(modalName){
    openModals.push(modalName);
}

function removeFromStack(){
    return openModals.pop();
}

document.addEventListener('keydown',function(event){
    if(event.key === 'Escape'){
        var lastModal = removeFromStack();
        if(lastModal === 'six'){
            closeSixModal();
        } else if (lastModal === 'five'){
            closeFiveModal();
        } else if (lastModal === 'forth'){
            closeForthModal();
        } else if (lastModal === 'third'){
            closeThirdModal();
        } else if (lastModal === 'second'){
            closeSecondModal();
        } else if (lastModal === 'first'){
            closeModal();
        }
    }
});