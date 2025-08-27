// Login button funtionality
document.getElementById('loginButton').addEventListener('click',function(event){
    event.preventDefault()
    const mobileNumber = 01604730185;
    const pinNumber = 1234;
    const mobileNumberValue = document.getElementById('mobile-number').value;
    const mobileNumberValueConverted =parseInt(mobileNumberValue)
    const pinNumberValue = document.getElementById('pin-number').value;
    const pinNumberValueConverted =parseInt(pinNumberValue )
    // console.log(pinNumberValueConverted,mobileNumberValueConverted)
    if(mobileNumberValueConverted === mobileNumber && pinNumberValueConverted === pinNumber){
        window.location.href ="./home.html"
    }
    else{
        alert('not allow')
    }
})