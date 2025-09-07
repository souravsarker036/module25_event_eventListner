document.getElementById('btn-update-title')
    .addEventListener('click',function(){
       const pageTitleElement = document.getElementById('page-title')
       console.log(pageTitleElement)

       pageTitleElement.innerText = 'Update page title Text'
})

document.getElementById('btn-login').addEventListener('click',function(){
        const userInfoEl = document.getElementById('user-info');
        userInfoEl.innerText ='User Login successfully';
})    

document.getElementById('btn-update').addEventListener('click',function(){
    // console.log('update button clicked')
    // get the text from input field
    const nameInput = document.getElementById('input-name');
    console.log(nameInput)
    const name = nameInput.value;
    console.log('name', name)

    // set the name
    const nameP = document.getElementById('name');
    nameP.innerText = name;

})
