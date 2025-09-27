const txtbet = document.querySelector('#bet');
const elwin = document.querySelector('#el-win');
const txtwin = document.querySelector('#win');
const elmoney = document.querySelector('#el-money');
const txtmoney = document.querySelector('#money');
const elgame = document.querySelector('#game-area');
const btnspin = document.querySelector('#btn-spin');
const btnputmn = document.querySelector('#btn-putmoney');
const inputBet = document.getElementById('input-bet');

let money = 0;
let bet = 1;
const arr = ['🍏', '🍎', '🍐', '🍊', '🍋', '🍌', '🍉', '🍇', '🍓', '🍒', '🥭', '🥝'];

function getItem(i) {
    return arr[i];
}

const cols = document.querySelectorAll('.column');
const col1 = cols[0];
const col2 = cols[1];
const col3 = cols[2];
const col4 = cols[3];
const col5 = cols[4];

window.addEventListener('load', function () {
    // Set the initial money
    money = 100;
    
    // Update the money display
    elmoney.classList.remove('col-red');
    startGame();
});


function startGame() {
    function showMoney() {
        elwin.style.display = 'none';
        elmoney.style.display = '';
        txtmoney.innerHTML = money;
    }

    showMoney();

    function showWin(w) {
        elmoney.style.display = 'none';
        elwin.style.display = '';
        txtwin.innerHTML = w;
        setTimeout(() => {
            showMoney();
            enableBtns();
        }, 2000);
    }

    const audioCash = new Audio('media_cash.mp3');
    const audioClick = new Audio('media_click.mp3');
    const audioSpin = new Audio('media_spin.mp3');
    const audioWin = new Audio('media_win.mp3');
    const audioOver = new Audio('media_over.mp3');
    audioCash.play();

    // Manual Bet Input
    inputBet.addEventListener('input', () => {
        const val = parseInt(inputBet.value, 10);
        if (!isNaN(val) && val > 0) {
            bet = val;
            txtbet.innerHTML = bet;
            elmoney.classList.remove('col-red');
        } else {
            bet = 1;
            txtbet.innerHTML = bet;
        }
    });

    function getRandomInt() {
        return Math.floor(Math.random() * arr.length);
    }

    function addItems(el, n) {
        for (let i = 0; i < n; i++) {
            const ind = getRandomInt();
            const d = document.createElement('div');
            d.setAttribute('data-ind', ind);
            d.innerHTML = `<i>${getItem(ind)}</i>`;
            el.prepend(d);
        }
    }

    function getColumns() {
        col1.innerHTML = '';
        col2.innerHTML = '';
        col3.innerHTML = '';
        col4.innerHTML = '';
        col5.innerHTML = '';

        addItems(col1, 10);
        addItems(col2, 20);
        addItems(col3, 30);
        addItems(col4, 40);
        addItems(col5, 50);
    }

    function getStartItems() {
        for (const c of cols) {
            addItems(c, 3);
        }
    }

    getStartItems();

    function checkMoney() {
        if (money >= bet) {
            return true;
        } else {
            elmoney.classList.add('col-red');
            audioOver.play();
            return false;
        }
    }

    function disableBtns() {
        inputBet.setAttribute('disabled', 'true');
        btnspin.setAttribute('disabled', 'true');
    }

    function enableBtns() {
        inputBet.removeAttribute('disabled');
        btnspin.removeAttribute('disabled');
    }

    function Spin() {
        if (!checkMoney()) return;

        audioSpin.play();
        money -= bet;
        showMoney();
        disableBtns();
        getColumns();

        let tr = 1;
        for (const c of cols) {
            c.style.transition = `${tr}s ease-out`;
            const n = c.querySelectorAll('div').length;
            const b = (n - 3) * 160;
            c.style.bottom = `-${b}px`;
            tr += 0.5;
        }

        col5.ontransitionend = () => {
            checkWin();
            for (const c of cols) {
                const items = c.querySelectorAll('div');
                for (let i = 3; i < items.length; i++) {
                    items[i].remove();
                }
                c.style.transition = '0s';
                c.style.bottom = '0px';
            }
        };
    }

    btnspin.addEventListener('click', Spin, false);

    // Check Win Logic
    function checkWin() {
        const arrLine1 = [];
        const arrLine2 = [];
        const arrLine3 = [];

        for (const c of cols) {
            const l1 = Number(c.querySelectorAll('div')[0].dataset.ind);
            const l2 = Number(c.querySelectorAll('div')[1].dataset.ind);
            const l3 = Number(c.querySelectorAll('div')[2].dataset.ind);
            arrLine1.push(l1);
            arrLine2.push(l2);
            arrLine3.push(l3);
        }

        function copiesArr(arr, copies) {
            const map = new Map();
            for (const elem of arr) {
                const counter = map.get(elem);
                map.set(elem, counter ? counter + 1 : 1);
            }
            const res = [];
            for (const [elem, counter] of map.entries()) {
                if (counter >= copies) {
                    res.push(`${elem}:${counter}`);
                }
            }
            return res;
        }

        function getCountCopies(arr) {
            const str = arr[0];
            return Number(str.split(':')[1]);
        }

        function setBG(arr, row) {
            const str = arr[0];
            const ind = str.split(':')[0];
            for (const c of cols) {
                const bitem = c.querySelectorAll('div')[row];
                if (bitem.dataset.ind === ind) {
                    bitem.classList.add('bg');
                }
            }
        }

        const arrC1 = copiesArr(arrLine1, 3);
        const arrC2 = copiesArr(arrLine2, 3);
        const arrC3 = copiesArr(arrLine3, 3);

        let stopspin = false;
        let resL1 = 0, resL2 = 0, resL3 = 0;

        if (arrC1.length > 0) {
            stopspin = true;
            const cnt = getCountCopies(arrC1);
            setBG(arrC1, 0);
            if (cnt === 3) resL1 = 2 * bet;
            if (cnt === 4) resL1 = 5 * bet;
            if (cnt === 5) resL1 = 1000 * bet;
        }
        if (arrC2.length > 0) {
            stopspin = true;
            const cnt = getCountCopies(arrC2);
            setBG(arrC2, 1);
            if (cnt === 3) resL2 = 100 * bet;
            if (cnt === 4) resL2 = 1000 * bet;
            if (cnt === 5) resL2 = 100000 * bet;
        }
        if (arrC3.length > 0) {
            stopspin = true;
            const cnt = getCountCopies(arrC3);
            setBG(arrC3, 2);
            if (cnt === 3) resL3 = 2 * bet;
            if (cnt === 4) resL3 = 5 * bet;
            if (cnt === 5) resL3 = 1000 * bet;
        }

        if (stopspin) {
            audioWin.play();
            const win = resL1 + resL2 + resL3;
            showWin(win);
            money += win;
        } else {
            enableBtns();
        }
    }
}

// Quit Button Logic
document.getElementById('btn-quit').addEventListener('click', function () {
    const confirmQuit = confirm("Are you sure you want to quit?");
    if (confirmQuit) {
        window.location.href = 'userdashboard.html';
    }
});

function setBG(arr, row) {
    const str = arr[0];
    const ind = str.split(':')[0];
    for (const c of cols) {
        const bitem = c.querySelectorAll('div')[row];
        if (bitem.dataset.ind === ind) {
            bitem.classList.add('bg');
        }
    }
}

// Function to save the balance in localStorage
function saveBalance() {
    localStorage.setItem('userBalance', money);
}

// Function to load the balance from localStorage
function loadBalance() {
    const savedBalance = localStorage.getItem('userBalance');
    if (savedBalance) {
        money = parseInt(savedBalance, 10);
        userBalance.textContent = money;  // Update balance in the UI
    } else {
        money = 100;  // Set default balance if none is found in localStorage
        userBalance.textContent = money;
    }
}

window.onload = function() {
    loadBalance();  // Load the balance from localStorage when the page is opened
}


