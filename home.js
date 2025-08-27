document.getElementById('add-money').addEventListener('click',function(event){
    event.preventDefault()
    const validPin = 1234
    const bank = document.getElementById('bank').value
    const accountNumber = document.getElementById('account-number').value
    const amount= parseInt(document.getElementById('add-amount').value)
    const pin= parseInt(document.getElementById('pin-number').value)
   const availableBlance =parseInt(document.getElementById('available-balance').innerText)
   if(accountNumber.length <11)
{
    alert('please provide valid account number')
    return
}
   if(validPin !== pin)
{
    alert('please provide valid pin  number')
    return
}
   const totalAvailableBalance = amount+availableBlance
   document.getElementById('available-balance').innerText = totalAvailableBalance
})

// toggling
document.getElementById('add-button').addEventListener('click',function(){
    document.getElementById('add-money-parent').style.display ="block"
    document.getElementById('cash-out-parent').style.display ="none"
})

document.getElementById('cash-out-button').addEventListener('click',function(){
    document.getElementById('cash-out-parent').style.display ="block"
    document.getElementById('add-money-parent').style.display ="none"
})

// withdraw money
document.getElementById('withdraw-money-button').addEventListener('click',function(event){
    event.preventDefault()
    const validPin=1234
     const amount= parseInt(document.getElementById('withdraw-amount').value)
      const agentNumber = document.getElementById('agent-number').value
      const pin= parseInt(document.getElementById('pin-number').value)
    const availableBlance =parseInt(document.getElementById('available-balance').innerText)

   if(agentNumber.length <11)
{
    alert('please provide valid agent number')
    return
}
   if(validPin !== pin)
{
    alert('please provide valid pin  number')
    return
}
   const totalAvailableBalance = availableBlance-amount
   document.getElementById('available-balance').innerText = totalAvailableBalance
})