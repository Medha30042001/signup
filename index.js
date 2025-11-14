function signup(userName){
    let arr = ['Medha', 'Monica', 'Rachel', 'Phoebe'];
    for(let i=0; i<arr.length; i++){
        if(arr[i]==userName){
            console.log('User Already Regsistered, Please Login');
        }else {
            arr.push(userName);
            console.timeLog('Signup Sucessfull, Please Login');
        }
    }
}