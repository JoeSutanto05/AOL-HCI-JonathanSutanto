const form = document.getElementById("myform")

form.addEventListener("submit", function(event) {
    event.preventDefault()
    let name = document.getElementById("name").value
    let email = document.getElementById("email").value
    let phone = document.getElementById("phone").value
    let dob = document.getElementById("dob").value
    let gender = ""
    let female = document.getElementById("female").checked
    let male = document.getElementById("male").checked
    let check = document.getElementById("tick").checked

    if(name.length <= 0) {
        window.alert("Enter your name!")
    }

    if(email.length <= 0) {
        window.alert("Enter your email!")
    }

    if(!email.includes("@") || !email.includes(".")) {
        window.alert("Enter a valid email!")
    }

    if(phone.length <= 0) {
        window.alert("Enter your phone number!")
    }

    if(dob.length <= 0) {
        window.alert("Enter your date of birth!")
    }

    if(male == true && female == false) {
        gender = "Male"
    } else if(male == false && female == true) {
        gender = "Female"
    } else if(male == false && female == false) {
        window.alert("Check a gender!")
    }

    if(check == false) {
        window.alert("Please accpet the terms and conditions!")
    }

})

const back = document.getElementById("back")
back.addEventListener("click", function(Event) {
    window.history.back();
})