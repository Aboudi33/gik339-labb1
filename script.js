// console.log(namn);
// console.log(ålder);
console.log(stad);

{
    const namn = "John Doe";
    let ålder = 30;
    var stad = "Stockholm";
    console.log(`Namn: ${namn}, Ålder: ${ålder}, Stad: ${stad}`);

    /* 
    
    relefktion uppgift 2:
    
    1. Vad är skillnaden mellan const, let och var?
    var: är inte begränsad till blocket och kan därför användas utanför blocket.
    let:har block scope och kan inte användas utanför blocket. den är endast tillgänglig inom blocket där den deklarerades.
    const: har också block scope men till skillnad från let kan den inte tilldelas ett nytt värde.
    
    
    2. vad som händer vid olika placeringar av console.log()?
    placeringen av console log () avgör vilka variabler som är tillgängliga. var påverkas inte av console.log() eftersom den är tillgänglig utanför blocket och ger undefined. let och const påverkas däremot före blocket och efter blocket och ger felmeddelanden. inuti blocket fungerar alla tre variabler och ger rätt värden. efter blocket fungerar endast var.
    
    */


}

// console.log(namn);
// console.log(ålder);
// console.log(stad); 

// upgift 3:
const add = (num1, num2) => {
    console.log(num1 == 0);
    console.log(num2 === '0');
    console.log(num2 === 0);
    console.log(num1 == NaN);

    console.log(num1 ? 'truthy' : 'falsy');
    if (
        num1 !== null &&
        num2 !== null &&
        num1 !== undefined &&
        num2 !== undefined &&
        typeof num1 === 'number' &&
        typeof num2 === 'number' &&
        !isNaN(num1) &&
        !isNaN(num2)





    ) {

        return num1 + num2;
    }


};
console.log(add(5, 10));

/*. 
refllektion uppgift 3:
1. Vad skulle hänt ifall jag använt nyckelordet let istället för const?
funktionen skulle fortfarande fungera på samma sätt, men med let kan variabeln add tilldelas ett nytt värde. med const är inte detta möjligt.

2. funktions deklaration med kod!
function add(num1,num2) { return num1 + num2; } skulle fungera på samma sätt som arrow functionen.

3. vad innebär det att en funktion retunerar något?
det innebär att funktionen skickar tillbaka ett värde där funktionen anropas

*/

/*
reflektion uppgift 4:
vad är en ternary operator? och hur skiljer den sig från en if-sats?
en ternaryoperator är ett kortare sätt att skriva en if-sats. den utvärderar ett villkor och returnerar ett vörde om det sant och ett annat värde om det är falskt. en if sats kan däremot innehålla flera olika villkor och kodbklock

vad är skillnaden mellan == och ===?
== jämför värden och tillåter automatisk typomvandling.
=== jämför både värden och datatyper utan typomvandling.

hur löste jag if satsen villkor som kontrollerar att parametrarna inte är null?
jag använde operatorn !== för att kontrollera att parametrarna inte är null och undefined. jag kombinerade kontrollerna med && för att säkerställa att samtliga villkor måste vara sanna innan summan returneras.




*/

// uppgift 5:
const num1 = 0;
let arg1;
let sum = false;

// test 1 
add(sum, 1);
// test 2
add("0", 3);

// test 3
add(3, "num1");

//test 4
add(-5, num1);

// test 5
add(arg1, 7);

// test 6
add();
console.log(num1);
console.log(sum);

/*
reflektion uppgift 5:
1. skillnaden mellan parametrar, variabler och argument?
parameter är ett namn som definieras i en funktion och tar emot ett värde när funktionen anropas. variabel är en namngiven plats för ett värde som kan användas i programmet.
argument är det faktiska värdet som skickas till funktionen när den anropas.

2. vilken output får jag för num1 och varför?
värdet på num1 är 0. det är för att variabeln utanför funktionen och parametern i funktionen har olika scope. funktionsanropen förändrar därför inte den ursprungliga variabeln.

3. vad händer i funktionen när den anropas?

test 4: add(-5, num1);
när funktionen anropas får paramtern num 1 värdet -5 och parametern num2 0.

jämförelserne ger dessa resultat:
num1 == 0 ger false.
num2 === '0' ger false.
num2 === 0 ger true.
num1 == NaN ger false.

villkorsoperatorn ger "truthy" eftersom -5 är ett sant värde.

if satsens villkor returnerar -5 + 0 = -5. detta är för båda parametrarna är tal och inte null, undefined eller NaN.

Övriga tester:
test 1: retunernar undefined eftsersom sum är en boolean.
test 2: retunernar undefined eftersom num1 är en sträng och inte ett tal.
test 3: retunernar undefined eftersom num2 är en sträng och inte ett tal.
test 5: retunernar undefined eftersom arg1 är undefined.
test 6: retunernar undefined eftersom båda parametrarna är undefined.

dem returneras undefined eftersom if satsens villkor inte uppfylls och därför returneras inget värde.




*/


