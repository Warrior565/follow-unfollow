var istatus =document.querySelector("h5")
var btn = document.getElementById("btn");
var check = 0
btn.addEventListener("click", function(){
    if(check==0)
    {
        istatus.innerHTML = "Friends"
        istatus.style.color = "green"
        btn.innerHTML = "Unfollow"
        check = 1
    }
    else{
        istatus.innerHTML = "Stranger"
        istatus.style.color = "red"
        btn.innerHTML = "follow"
        check = 0
    }
})