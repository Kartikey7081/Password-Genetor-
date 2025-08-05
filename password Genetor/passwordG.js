
const inputSlider=document.querySelector("[data-lengthslider]")

const lengthDisplay = document.querySelector(".data-lengthNumber");
const passwordDisplay =document.querySelector("[data-passwordDisplay]")
const copyBtn =document.querySelector("[data-copy]")
const copyMsg =document.querySelector("[data-copymsg]")
const uppercaseCheck =document.querySelector("#uppercase")
const lowercaseCheck =document.querySelector("#lowercase")
const numbersCheck =document.querySelector("#numbers")
const symbolsCheck  =document.querySelector("#symbols")
const indicator=document.querySelector("[data-indicator]")
const GeneraterBtn=document.querySelector(".GeneratorButton")
const allCheckBox=document.querySelectorAll("input[type=checkbox]")
 const symbol="!@#$%^&*()_+-={}[]:\";'<>?,./|\\`~";
let password=""
let passwordLength=10;
let checkCount=0;
 handleSlider()

// str strength circle color  to gray
 function handleSlider(){
    inputSlider.value=passwordLength;
    lengthDisplay.textContent=passwordLength;

    const min=inputSlider.min;
    const max=inputSlider.max;
    inputSlider.style.backgroundSize=((passwordLength-min)*100/(max-min))+"% 100%"

 }


function setindicator(color){
    indicator.style.backgroundColor=color;
    indicator.style.boxShadow = `0px 0px 12px 1px ${color}`;
                   }

function getRanInteger(min,max){
    return Math.floor( Math.random()*(max-min))+min;
}
function generateInteger(){
    return getRanInteger(0,9);
}
function generateLowerCase(){
    return String.fromCharCode( getRanInteger(97,123));
}
function generateUpperCase(){
    return String.fromCharCode( getRanInteger(65,91));
}

function generateSymbol(){
    const rendNum=getRanInteger(0,symbol.length);
    return symbol.charAt(rendNum);
}

function calcStrength(){
let hasUpper=false;
let hasLower=false;
let hasNum=false;
let hasSym=false;
if(uppercaseCheck.checked) hasUpper=true;
if(lowercaseCheck.checked) hasLower=true;
if(numbersCheck.checked) hasNum=true;
if(symbolsCheck.checked) hasSym=true;

if(hasUpper && hasLower && (hasNum||hasSym) && passwordLength>=8){
    setindicator("#0f0");
}else if(( hasLower || hasUpper) && (hasNum||hasSym)&& passwordLength>=6){
    setindicator("#ff0");
}
else{
    setindicator("#f00");
}
}

async function  copyContent(){
try{
    navigator.clipboard.writeText(passwordDisplay.value)
    copyMsg.innerText="copied";
}
catch(e){
    copyMsg.innerText="Failed";

}
// to make copy wala span visible
copyMsg.classList.add('active');
setTimeout(()=>{
    copyMsg.classList.remove('active');

},2000);
}

function shufflePassword(array) {
for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
}
return array.join('');
}

function handleCheckboxchange(){
checkCount=0;
allCheckBox.forEach((checkbox)=>{
    if(checkbox.checked){
        checkCount++;
    }
});
// spacel case 
if(passwordLength<checkCount){
    passwordLength=checkCount;
    handleSlider();
}
}

allCheckBox.forEach((checkbox)=>{
checkbox.addEventListener('change',handleCheckboxchange);
})

inputSlider.addEventListener('input',(e)=>{
passwordLength=e.target.value;
handleSlider(); 
})
copyBtn.addEventListener('click',()=>{
if(passwordDisplay.value){
copyContent();
}
})

GeneraterBtn.addEventListener('click', () => {
if (checkCount === 0) return;

if (passwordLength < checkCount) {
passwordLength = checkCount;
handleSlider();
}

let functionArr = [];
if (uppercaseCheck.checked) functionArr.push(generateUpperCase);
if (lowercaseCheck.checked) functionArr.push(generateLowerCase);
if (numbersCheck.checked) functionArr.push(generateInteger);
if (symbolsCheck.checked) functionArr.push(generateSymbol);

// Reset password before generating
password = "";

// Ensure each selected character type appears at least once
functionArr.forEach(fn => password += fn());

// Fill the rest of the password randomly
for (let i = functionArr.length; i < passwordLength; i++) {
let randIndex = getRanInteger(0, functionArr.length);
password += functionArr[randIndex]();
}

// Shuffle the password
password = shufflePassword(Array.from(password));

// Display the password
passwordDisplay.value = password;

// Calculate password strength
calcStrength();
});

