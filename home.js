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


let srchicon= document.querySelector("#srchicon")
let srchinput= document.querySelector("#search")
srchicon.onclick= function(){
    let srchinputlow= srchinput.value.toLowerCase();
    if (srchinputlow==="menu") {
            window.location.href= "menu.html"
        }
        else if(srchinputlow==="book table"){
            window.location.href= "book.html"
        }
        else if(srchinputlow==="contact us"){
            window.location.href= "contact.html"
        }
        else if(srchinputlow==="policies"){
            window.location.href= "policy.html"
        }
        else if(srchinputlow==="find us"){
            window.location.href= "findUs.html"
        }
        else if(srchinputlow==="sign up"){
            window.location.href= "signup.html"
        }
        else{
            alert("not found")
        }
    }