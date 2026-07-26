// =====================================
// BRAINROT CLICKER
// SCRIPT.JS
// ЧАСТЬ 1
// ОСНОВА ИГРЫ
// =====================================



// ================================
// ЭЛЕМЕНТЫ
// ================================


const coinsEl = document.getElementById("coins");
const levelEl = document.getElementById("level");
const nicknameEl = document.getElementById("nickname");

const xpText = document.getElementById("xpText");
const xpFill = document.getElementById("xpFill");

const bossNameEl = document.getElementById("bossName");
const bossImage = document.getElementById("bossImage");

const hpFill = document.getElementById("hpFill");
const hpText = document.getElementById("hpText");

const clickPowerEl = document.getElementById("clickPower");
const autoPowerEl = document.getElementById("autoPower");

const music = document.getElementById("music");
const clickSound = document.getElementById("clickSound");







// ================================
// ИГРОК
// ================================


let player = {


coins:0,


level:1,


xp:0,


xpNeed:100,



nickname:"Игрок",



clickPower:1,


autoPower:0,



bossIndex:0,


bossHP:0,



bonusReady:true,


bonusCooldown:0,



sound:true,


music:true


};








// ================================
// БОССЫ
// ================================


const bosses = [


{
ru:"Пиццанини Бананини 🍕🍌",
en:"Pizzanini Bananini 🍕🍌",
hp:500,
reward:1000,
img:"hero1.png"
},



{
ru:"Сушини Мандарини 🍣🍊",
en:"Sushini Mandarini 🍣🍊",
hp:5000,
reward:10000,
img:"hero2.png"
},



{
ru:"Бургерелло Пингвинелло 🍔🐧",
en:"Burgerello Pinguinello 🍔🐧",
hp:50000,
reward:100000,
img:"hero3.png"
},



{
ru:"Макарони Крокодилони 🍝🐊",
en:"Macaroni Crocodiloni 🍝🐊",
hp:700000,
reward:1500000,
img:"hero4.png"
},



{
ru:"Кефирино Жирафини 🥛🦒",
en:"Kefirino Giraffini 🥛🦒",
hp:15000000,
reward:30000000,
img:"hero5.png"
},



{
ru:"Пончини Лисини 🍩🦊",
en:"Poncini Foxini 🍩🦊",
hp:300000000,
reward:700000000,
img:"hero6.png"
},



{
ru:"Котлеттини Спагеттини 🥩🍝",
en:"Kotlettini Spaghettini 🥩🍝",
hp:10000000000,
reward:20000000000,
img:"hero7.png"
},



{
ru:"Арбузелло Крабелло 🍉🦀",
en:"Arbuzello Crabello 🍉🦀",
hp:500000000000,
reward:1000000000000,
img:"hero8.png"
},



{
ru:"Пельменини Драконини 🥟🐉",
en:"Pelmenini Dragonini 🥟🐉",
hp:50000000000000,
reward:100000000000000,
img:"hero9.png"
},



{
ru:"Омлеттини Фламингини 🍳🦩",
en:"Omelettini Flamingini 🍳🦩",
hp:10000000000000000,
reward:30000000000000000,
img:"hero10.png"
},



{
ru:"Такосини Лососини 🌮🐟",
en:"Tacosini Salmonini 🌮🐟",
hp:1000000000000000000,
reward:5000000000000000000,
img:"hero11.png"
},



{
ru:"Грибелло Хомячелло 🍄🐹",
en:"Gribello Hamsterello 🍄🐹",
hp:100000000000000000000,
reward:500000000000000000000,
img:"hero12.png"
},



{
ru:"Апельсини Пингвинини 🍊🐧",
en:"Apelsini Pinguinini 🍊🐧",
hp:10000000000000000000000,
reward:50000000000000000000000,
img:"hero13.png"
},



{
ru:"Круассанини Енотини 🥐🦝",
en:"Croissantini Raccoonini 🥐🦝",
hp:1000000000000000000000000,
reward:5000000000000000000000000,
img:"hero14.png"
},



{
ru:"Бублини Павлини 🥯🦚",
en:"Bublini Peacockini 🥯🦚",
hp:100000000000000000000000000,
reward:1000000000000000000000000000,
img:"hero15.png"
},



{
ru:"Картофеллини Енотини 🥔🦝",
en:"Potatellini Raccoonini 🥔🦝",
hp:10000000000000000000000000000,
reward:100000000000000000000000000000,
img:"hero16.png"
},



{
ru:"Лимончелло Бегемотелло 🍋🦛",
en:"Limoncello Hipopotello 🍋🦛",
hp:999999999999999999999999999999,
reward:9999999999999999999999999999999,
img:"hero17.png"
}


];









// ================================
// ФОРМАТ ЧИСЕЛ
// ================================


function formatNumber(num){


if(num < 1000)

return Math.floor(num);



let units=[

"",
"тыс.",
"млн.",
"млрд.",
"трлн.",
"квдр."

];



let index=0;



while(num>=1000 && index<units.length-1){

num/=1000;

index++;

}



return num.toFixed(1)+" "+units[index];


}









// ================================
// СОХРАНЕНИЕ
// ================================


function saveGame(){


localStorage.setItem(

"brainrotClicker",

JSON.stringify(player)

);


}







function loadGame(){


let save =

localStorage.getItem(
"brainrotClicker"
);



if(save){


player={

...player,

...JSON.parse(save)

};


}


}

// =====================================
// SCRIPT.JS
// ЧАСТЬ 2
// БОСС + КЛИК + XP
// =====================================






// ================================
// ТЕКУЩИЙ БОСС
// ================================


function getCurrentBoss(){

    return bosses[player.bossIndex];

}









// ================================
// ЗАГРУЗКА БОССА
// ================================


function loadBoss(){


    let boss = getCurrentBoss();



    bossNameEl.innerText =

    currentLanguage === "ru"

    ?

    boss.ru

    :

    boss.en;




    bossImage.src =

    "assets/" + boss.img;



    if(player.bossHP <= 0){

        player.bossHP = boss.hp;

    }



    updateUI();



}









// ================================
// ОБНОВЛЕНИЕ ЭКРАНА
// ================================


function updateUI(){



    coinsEl.innerText =

    formatNumber(
        player.coins
    );



    levelEl.innerText =

    player.level;



    nicknameEl.innerText =

    player.nickname;





    clickPowerEl.innerText =

    formatNumber(
        player.clickPower
    );



    autoPowerEl.innerText =

    formatNumber(
        player.autoPower
    );







    // XP


    let xpPercent =

    (
        player.xp /

        player.xpNeed

    ) * 100;



    xpFill.style.width =

    Math.min(
        100,
        xpPercent
    )

    +

    "%";




    xpText.innerText =


    translate("xp")

    +

    ": "

    +

    formatNumber(player.xp)

    +

    " / "

    +

    formatNumber(player.xpNeed);







    // HP босса


    let boss = getCurrentBoss();



    let hpPercent =

    (
        player.bossHP /

        boss.hp

    )

    * 100;



    hpFill.style.width =


    Math.max(
        0,
        hpPercent
    )

    +

    "%";





    hpText.innerText =


    "❤️ "

    +

    formatNumber(
        player.bossHP
    )

    +

    " / "

    +

    formatNumber(
        boss.hp
    );



}









// ================================
// ДОБАВЛЕНИЕ XP
// ================================


function addXP(amount){



    player.xp += amount;



    while(
        player.xp >= player.xpNeed
    ){


        player.xp -= player.xpNeed;


        player.level++;



        player.xpNeed =


        Math.floor(

            player.xpNeed * 1.35

        );



        showCoinFloat(
            "⭐ LEVEL UP!"
        );



    }



}









// ================================
// КЛИК ПО БОССУ
// ================================



bossImage.onclick = ()=>{



    let damage =

    player.clickPower;





    // снимаем HP


    player.bossHP -= damage;






    // даём деньги


    player.coins += damage;






    // XP


    addXP(

        Math.floor(
            damage / 5
        )

    );






    // показываем монетки


    showCoinFloat(

        "💰 +"

        +

        formatNumber(damage)

    );







    playClick();







    if(player.bossHP <= 0){


        defeatBoss();


    }





    updateUI();

    saveGame();



};









// ================================
// ПОБЕДА НАД БОССОМ
// ================================



function defeatBoss(){



    let boss = getCurrentBoss();





    // награда


    player.coins += boss.reward;



    addXP(

        Math.floor(
            boss.reward / 10
        )

    );







    showCoinFloat(

        "🏆 +"

        +

        formatNumber(
            boss.reward
        )

    );








    // следующий босс


    if(

        player.bossIndex < bosses.length - 1

    ){



        player.bossIndex++;



        player.bossHP =

        bosses[player.bossIndex].hp;



        loadBoss();

        maybeShowInterstitialAd();



    }

    else{



        alert(

        currentLanguage==="ru"

        ?

        "🔥 Ты победил Лимончелло Бегемотелло!"

        :

        "🔥 You defeated the final boss!"

        );



    }



}









// ================================
// ВСПЛЫВАЮЩИЕ МОНЕТЫ
// ================================


function showCoinFloat(text){



    let coin = document.createElement(
        "div"
    );



    coin.className =
    "coin-float";



    coin.innerText =
    text;






    let rect =

    bossImage.getBoundingClientRect();






    coin.style.left =

    (
        rect.left +

        rect.width/2

    )

    +

    "px";






    coin.style.top =

    (
        rect.top +

        rect.height/2

    )

    +

    "px";







    document.body.appendChild(
        coin
    );






    setTimeout(()=>{


        coin.remove();


    },1000);



}









// ================================
// КЛИК-ЗВУК
// ================================


function playClick(){


    if(!player.sound)

    return;




    clickSound.currentTime = 0;


    clickSound.volume = 0.5;



    clickSound.play()
    .catch(()=>{});



}

// =====================================
// SCRIPT.JS
// ЧАСТЬ 3
// БЕСКОНЕЧНЫЕ УЛУЧШЕНИЯ
// =====================================




// ================================
// НАСТРОЙКИ ЭКОНОМИКИ
// ================================


const UPGRADE_GROWTH = 1.18;







// ================================
// УЛУЧШЕНИЯ КЛИКА
// ================================


const clickUpgrades = [


["🍌 Банановый палец ярости",5],

["🍕 Пицца-тапок",10],

["🥟 Пельменный удар",15],

["🐸 Лягушачий тычок",20],

["⚡ Палец-молния",25],

["🔥 Горящий указатель",30],

["🦾 Кибер-рука 3000",40],

["🍔 Бургерный удар",50],

["🐉 Коготь дракона",60],

["💎 Алмазный палец",75],


["🚀 Ракетный кликер",90],

["🌪️ Палец торнадо",110],

["👑 Королевский тап",130],

["🧠 Нейро-клик",150],

["👽 Инопланетный палец",180],

["🌋 Вулканический удар",220],

["🌌 Космический клик",260],

["☄️ Метеорный тап",300],

["🦖 Дино-коготь",350],

["⚔️ Меч кликов",400],


["🧬 ДНК кликера",500],

["🌀 Портал касаний",600],

["👁️ Око клика",700],

["🧿 Магический палец",800],

["🏰 Императорский тап",1000],

["⚡ Электро-пальцы",1200],

["🌙 Лунный клик",1500],

["☀️ Солнечный удар",1800],

["🌈 Радужный тап",2200],

["💀 Черепной клик",2600],


["🔥 Адский палец",3000],

["❄️ Ледяной тап",3500],

["🌊 Океанический клик",4000],

["🪐 Планетарный удар",5000],

["🌠 Галактический палец",6000],

["🤖 Робо-клик",7500],

["🧪 Химический тап",9000],

["⚗️ Эликсир силы",11000],

["🛸 НЛО-клик",14000],

["👑 Бог кликов",20000],


["🌌 Создатель касаний",30000],

["💫 Бесконечный палец",50000],

["🔥 Абсолютная рука",75000],

["🧠 Мозг кликов",100000],

["🌍 Разрушитель миров",150000],

["🕳️ Палец чёрной дыры",250000],

["♾️ Бесконечный клик",500000],

["👑 Повелитель тапов",1000000],

["🌟 Легенда кликов",2000000],

["💎 Вечный кликер",5000000]


];









// ================================
// АВТОКЛИКИ
// ================================


const autoUpgrades = [


["🐹 Хомяк-работяга",2],

["🤖 Маленький робот",4],

["🍌 Банановая фабрика",6],

["🥟 Пельменный завод",10],

["⚙️ Старый механизм",15],

["🏭 Мини-фабрика",20],

["🐝 Армия пчёл",30],

["🦾 Железный помощник",40],

["🚜 Авто-добытчик",50],

["🤖 Робот Тапыч",70],


["🏭 Большой завод",100],

["🧠 Нейро-машина",150],

["🚀 Ракетная станция",200],

["🌌 Космическая ферма",300],

["👽 Инопланетный завод",400],

["⚡ Электро-станция",500],

["🔥 Огненный генератор",700],

["❄️ Ледяной процессор",900],

["🌊 Морская фабрика",1200],

["🪐 Планетарный завод",1500],


["🌠 Галактический комбайн",2000],

["🤖 Армия роботов",3000],

["🏰 Империя машин",4000],

["🧬 Биофабрика",5000],

["🛸 НЛО-производство",7000],

["☄️ Метеорный добытчик",9000],

["🌋 Вулканическая станция",12000],

["🌈 Радужный генератор",15000],

["👑 Королевская фабрика",20000],

["💎 Алмазный завод",25000],


["🧠 Суперкомпьютер",35000],

["🌌 Созвездие машин",50000],

["♾️ Бесконечный генератор",70000],

["🕳️ Черная дыра энергии",100000],

["🌍 Планетарная сеть",150000],

["🔥 Адский завод",200000],

["❄️ Ледяная империя",250000],

["⚡ Молниеносный комплекс",300000],

["👁️ Всевидящая машина",500000],

["👑 Император автоматизации",700000],


["🚀 Вселенская фабрика",1000000],

["🌠 Машина галактик",1500000],

["🪐 Повелитель планет",2000000],

["💫 Генератор реальности",3000000],

["🧠 Искусственный бог",5000000],

["♾️ Вечный автомат",7000000],

["🌌 Создатель миров",10000000],

["👑 Абсолют машины",20000000],

["💎 Бесконечная фабрика",50000000],

["🌟 Бог автоматизации",100000000]


];









// ================================
// СОЗДАНИЕ УРОВНЕЙ УЛУЧШЕНИЙ
// ================================


let upgrades = {


click:[],


auto:[]


};






clickUpgrades.forEach((u,index)=>{


upgrades.click.push({

id:index,


name:u[0],


power:u[1],


level:0,


basePrice:

Math.floor(

100 * Math.pow(2,index/5)

)


});


});







autoUpgrades.forEach((u,index)=>{


upgrades.auto.push({

id:index,


name:u[0],


power:u[1],


level:0,


basePrice:

Math.floor(

500 * Math.pow(2,index/5)

)


});


});









// ================================
// ЦЕНА УЛУЧШЕНИЯ
// ================================


function upgradePrice(upgrade){


return Math.floor(

upgrade.basePrice *

Math.pow(

UPGRADE_GROWTH,

upgrade.level

)

);


}
// =====================================
// SCRIPT.JS
// ЧАСТЬ 4
// МАГАЗИН + АВТОКЛИК + КРИТЫ
// =====================================






// ================================
// СТАТУС МАГАЗИНА
// ================================


let shopType = "click";



const shopList =

document.getElementById(
"shopList"
);








// ================================
// ОТРИСОВКА МАГАЗИНА
// ================================



function drawShop(){


    shopList.innerHTML="";



    let list =

    shopType==="click"

    ?

    upgrades.click

    :

    upgrades.auto;






    list.forEach(upgrade=>{



        let item =

        document.createElement(
        "div"
        );



        item.className =
        "shop-item";






        let price =

        upgradePrice(
        upgrade
        );





        item.innerHTML = `

        <b>${upgrade.name}</b>

        <br>

        ⚡ +${formatNumber(upgrade.power)}

        <br>

        📈 Уровень: ${upgrade.level}

        <br>

        💰 Цена: ${formatNumber(price)}

        `;







        item.onclick = ()=>{


            buyUpgrade(
            upgrade
            );


        };






        shopList.appendChild(
        item
        );



    });



}









// ================================
// ПОКУПКА
// ================================



function buyUpgrade(upgrade){



    let price =

    upgradePrice(
    upgrade
    );





    if(player.coins < price){


        showCoinFloat(
        translate("notEnough")
        );


        return;


    }







    player.coins -= price;





    upgrade.level++;







    if(shopType==="click"){


        player.clickPower +=

        upgrade.power;



    }

    else{


        player.autoPower +=

        upgrade.power;



    }








    showCoinFloat(

    "🔥 +"

    +

    formatNumber(
    upgrade.power
    )

    );






    drawShop();


    updateUI();


    saveGame();



}









// ================================
// КНОПКИ МАГАЗИНА
// ================================



document
.getElementById("clickShop")
.onclick=()=>{


    shopType="click";


    drawShop();


};






document
.getElementById("autoShop")
.onclick=()=>{


    shopType="auto";


    drawShop();


};









// ================================
// АВТОКЛИК
// ================================



setInterval(()=>{



    if(player.autoPower<=0)

    return;






    let damage =

    player.autoPower;






    player.bossHP -= damage;


    player.coins += damage;






    addXP(

    Math.floor(
    damage/10
    )

    );






    showCoinFloat(

    "⚙️ 💰 +"

    +

    formatNumber(
    damage
    )

    );







    if(player.bossHP<=0){


        defeatBoss();


    }






    updateUI();


    saveGame();




},1000);









// ================================
// КРИТИЧЕСКИЙ КЛИК
// ================================



function getClickDamage(){



    let damage =

    player.clickPower;






    let chance = 0.05;





    if(
    Math.random() < chance
    ){



        damage *=5;



        showCoinFloat(

        "💥 КРИТ! x5"

        );



    }





    return damage;



}









// ================================
// ЗАМЕНА ОБЫЧНОГО УРОНА
// ================================


// заменяем обработчик клика босса


bossImage.onclick = ()=>{



    let damage =

    getClickDamage();






    player.bossHP -= damage;



    player.coins += damage;






    addXP(

    Math.floor(
    damage/5
    )

    );






    showCoinFloat(

    "💰 +"

    +

    formatNumber(
    damage
    )

    );





    playClick();






    if(player.bossHP<=0){


        defeatBoss();


    }






    updateUI();


    saveGame();



};









// ================================
// СОХРАНЕНИЕ УЛУЧШЕНИЙ
// ================================



function saveUpgrades(){


    localStorage.setItem(

    "brainrotUpgrades",

    JSON.stringify(
    upgrades
    )

    );


}









function loadUpgrades(){



    let save =

    localStorage.getItem(
    "brainrotUpgrades"
    );





    if(!save)

    return;





    let data =

    JSON.parse(save);






    upgrades = data;







    // пересчитываем силу



    player.clickPower=1;


    player.autoPower=0;






    upgrades.click.forEach(u=>{


        player.clickPower +=

        u.power*u.level;


    });





    upgrades.auto.forEach(u=>{


        player.autoPower +=

        u.power*u.level;


    });



}









setInterval(()=>{


saveUpgrades();



},5000);

// =====================================
// SCRIPT.JS
// ЧАСТЬ 5
// ФИНАЛЬНАЯ СБОРКА
// =====================================






// ================================
// БОНУС
// ================================


const BONUS_COOLDOWN = 300; // 5 минут




function giveBonus(){



    if(!player.bonusReady){


        showCoinFloat(

        "⏳ "

        +

        player.bonusCooldown

        +

        " сек."

        );


        return;


    }





    let reward =


    Math.floor(

        player.level *

        1000

    );

    // Показываем рекламу с вознаграждением.
    // Награда начисляется в onReward — то есть только
    // тем, кто реально досмотрел ролик до конца.
    showRewardedAd(() => grantBonusReward(reward));
}

function grantBonusReward(reward){




    player.coins += reward;



    addXP(100);






    player.bonusReady=false;



    player.bonusCooldown = BONUS_COOLDOWN;






    showCoinFloat(

    "🎁 +"

    +

    formatNumber(
    reward
    )

    );





    updateUI();


    saveGame();



}







document
.getElementById("bonus")
.onclick = giveBonus;









setInterval(()=>{



    if(!player.bonusReady){



        player.bonusCooldown--;





        if(player.bonusCooldown<=0){



            player.bonusReady=true;



            player.bonusCooldown=0;



        }



    }



},1000);









// ================================
// НИК
// ================================



document
.getElementById("changeName")
.onclick=()=>{



    let name = prompt(

    translate("namePrompt"),

    player.nickname

    );






    if(name){


        player.nickname =

        name.substring(0,20);



        updateUI();


        saveGame();



    }



};









// ================================
// ЛИДЕРБОРД
// ================================



const leaderboardWindow =

document.getElementById(
"leaderboardWindow"
);



const leaderboardList =

document.getElementById(
"leaderboardList"
);






function getLeaderboard(){



    return JSON.parse(

    localStorage.getItem(
    "brainrotLeaderboard"
    )

    )

    ||

    [];



}









function saveLeaderboard(){



    let list =

    getLeaderboard();






    let old =

    list.find(

    p=>p.name===player.nickname

    );







    if(old){


        old.coins = player.coins;

        old.level = player.level;


    }

    else{


        list.push({

        name:player.nickname,

        coins:player.coins,

        level:player.level


        });



    }






    list.sort(

    (a,b)=>

    b.coins-a.coins

    );






    localStorage.setItem(

    "brainrotLeaderboard",

    JSON.stringify(

    list.slice(0,10)

    )

    );



}









function openLeaderboard(){



    saveLeaderboard();




    leaderboardList.innerHTML="";




    let list =

    getLeaderboard();






    list.forEach((p,index)=>{



        let div =

        document.createElement(
        "div"
        );



        div.innerHTML=



        `

        ${index+1}. 👤 ${p.name}

        <br>

        ⭐ ${p.level}

        |

        💰 ${formatNumber(p.coins)}

        <hr>

        `;



        leaderboardList.appendChild(div);



    });






    leaderboardWindow
    .classList
    .remove("hidden");



}









document
.getElementById("leaders")
.onclick=openLeaderboard;








document
.getElementById("closeLeaderboard")
.onclick=()=>{


leaderboardWindow
.classList
.add("hidden");


};









// ================================
// ЯЗЫК
// ================================



document
.getElementById("ruBtn")
.onclick=()=>{


changeLanguage("ru");


loadBoss();


drawShop();


};






document
.getElementById("enBtn")
.onclick=()=>{


changeLanguage("en");


loadBoss();


drawShop();


};









// ================================
// МУЗЫКА
// ================================



document
.getElementById("musicBtn")
.onclick=()=>{


    player.music =

    !player.music;





    if(player.music){


        music.play()
        .catch(()=>{});


    }

    else{


        music.pause();


    }




    saveGame();



};









// ================================
// ЗВУК
// ================================



document
.getElementById("soundBtn")
.onclick=()=>{


    player.sound =

    !player.sound;





    document
    .getElementById("soundBtn")
    .innerText =



    player.sound

    ?

    "🔊"

    :

    "🔇";






    saveGame();



};









// ================================
// ЗАПУСК
// ================================



function startGame(){



    loadGame();



    loadUpgrades();



    loadBoss();



    drawShop();



    updateUI();



    updateLanguageUI();





    if(player.music){


        music.volume=0.3;


    }





}








// ================================
// АВТОСОХРАНЕНИЕ
// ================================



setInterval(()=>{


    saveGame();


    saveUpgrades();


    saveLeaderboard();


},10000);






window.addEventListener(

"beforeunload",

()=>{


saveGame();


saveUpgrades();


saveLeaderboard();


}

);






startGame();
