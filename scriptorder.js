let count = document.querySelector(".count");
let minus = document.querySelector(".minus");
let plus = document.querySelector(".plus");
let price = document.querySelector(".price");
let phninput = document.querySelector("#phone");
let addinput = document.querySelector("#address");
let ntinput = document.querySelector("#notes")
let submit = document.querySelector("#sub")
let urlparams= new URLSearchParams(window.location.search)
let pizzaname=urlparams.get('pizza')
document.querySelector("#name").innerHTML=pizzaname;
document.forms[0].onsubmit= function(e){
    let phnvalid= false;
    let addvalid= false;
    if( phninput.value!=="" && !isNaN(phninput.value)){
        phnvalid= true;
    }
    if( addinput.value!==""){
        addvalid= true;
    }
    if(phnvalid===false||addvalid===false){
        e.preventDefault();
    }
    let orderdata ={
        phone: phninput.value,
        address: addinput.value,
        notes: ntinput.value,
        count: count.innerHTML,
        price: price.innerHTML,
        pizza: pizzaname
    }
    localStorage.setItem("order",JSON.stringify(orderdata));
    alert("Order has been Taken");

};
minus.onclick = function(){
    let curruntcount= parseInt(count.innerHTML);
    if(curruntcount>1){
        curruntcount=curruntcount-1
    }
    document.querySelector(".count").innerHTML
    =curruntcount
    let curruntprice= parseInt(price.innerHTML)
    if(curruntprice>50){
        curruntprice=curruntprice-50
    }
    document.querySelector(".price").innerHTML
    =curruntprice
};
plus.onclick = function(){
    let curruntcountplus= parseInt(count.innerHTML);
    if(curruntcountplus>=1){
        curruntcountplus=curruntcountplus+1
    }
    document.querySelector(".count").innerHTML
    =curruntcountplus
    let curruntprice= parseInt(price.innerHTML)
    if(curruntprice>=50){
        curruntprice=curruntprice+50
    }
    document.querySelector(".price").innerHTML
    =curruntprice
};




const currentTheme = localStorage.getItem('theme');
if (currentTheme === 'dark') {
    document.body.classList.add('darkmode');
}
const switchBtn = document.getElementById('switch');
if (switchBtn) { 
    switchBtn.addEventListener('click', () => {
        document.body.classList.toggle('darkmode');
        if (document.body.classList.contains('darkmode')) {
            localStorage.setItem('theme', 'dark');
        } else {
            localStorage.setItem('theme', 'light');
        }
    });
}