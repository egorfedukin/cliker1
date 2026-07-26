// =====================================
// BRAINROT CLICKER
// LANGUAGE SYSTEM
// RU / EN
// =====================================



const translations = {


ru:{


title:"🧠 Brainrot Clicker",


click:"Клик",

auto:"Автоклик",


shop:"🛒 Магазин",


clickShop:"👆 Улучшения клика",


autoShop:"⚙️ Автоклики",


bonus:"🎁 Получить бонус",


bonusReady:"🎁 Бонус доступен",


bonusWait:"⏳ Бонус через",


changeName:"👤 Изменить ник",


leaders:"🏆 Лидерборд",


close:"Закрыть",


coins:"Монеты",


level:"Уровень",


xp:"Опыт",


damage:"Урон",


buy:"Купить",


levelUpgrade:"Уровень",


price:"Цена",


perSecond:"в секунду",


notEnough:"❌ Недостаточно монет",


bought:"✅ Улучшение куплено",


namePrompt:"Введите новый ник:",


soundOn:"🔊 Звук включен",


soundOff:"🔇 Звук выключен",


musicOn:"🎵 Музыка включена",


musicOff:"🎵 Музыка выключена",


finalBoss:"🔥 Ты победил финального босса!"



},






en:{


title:"🧠 Brainrot Clicker",


click:"Click",

auto:"Auto",


shop:"🛒 Shop",


clickShop:"👆 Click upgrades",


autoShop:"⚙️ Auto clickers",


bonus:"🎁 Get bonus",


bonusReady:"🎁 Bonus ready",


bonusWait:"⏳ Bonus in",


changeName:"👤 Change nickname",


leaders:"🏆 Leaderboard",


close:"Close",


coins:"Coins",


level:"Level",


xp:"Experience",


damage:"Damage",


buy:"Buy",


levelUpgrade:"Level",


price:"Price",


perSecond:"per second",


notEnough:"❌ Not enough coins",


bought:"✅ Upgrade purchased",


namePrompt:"Enter nickname:",


soundOn:"🔊 Sound enabled",


soundOff:"🔇 Sound disabled",


musicOn:"🎵 Music enabled",


musicOff:"🎵 Music disabled",


finalBoss:"🔥 You defeated the final boss!"



}



};








// ================================
// ТЕКУЩИЙ ЯЗЫК
// ================================



let currentLanguage =

localStorage.getItem(
"language"
)

||

"ru";








function translate(key){


return translations[currentLanguage][key]

|| key;


}









function changeLanguage(lang){


currentLanguage = lang;



localStorage.setItem(

"language",

lang

);



updateLanguageUI();



}









function updateLanguageUI(){



document.title =

translate("title");






let title =

document.getElementById(
"gameTitle"
);



if(title)

title.innerText =

translate("title");







let shop =

document.getElementById(
"shopTitle"
);



if(shop)

shop.innerText =

translate("shop");







let bonus =

document.getElementById(
"bonus"
);



if(bonus)

bonus.innerText =

translate("bonus");







let nameBtn =

document.getElementById(
"changeName"
);



if(nameBtn)

nameBtn.innerText =

translate("changeName");







let leaders =

document.getElementById(
"leaders"
);



if(leaders)

leaders.innerText =

translate("leaders");







let clickShop =

document.getElementById(
"clickShop"
);



if(clickShop)

clickShop.innerText =

translate("clickShop");







let autoShop =

document.getElementById(
"autoShop"
);



if(autoShop)

autoShop.innerText =

translate("autoShop");






}