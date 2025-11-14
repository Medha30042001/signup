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

function login(userName, password){
    let arr1 = ['Medha', 'Monica', 'Rachel', 'Phoebe'];
    for(let i=0; i<arr1.length; i++){
        if(arr1[i]==userName && password=='Emo@123'){
            console.log('Login Sucessfull...');
        }else if(arr1[i]==userName && password!='Emo@123'){
            console.log('Wrong Password....');
        }
        else{
            console.log('User Not Found, Please Signup');
        }
    }
}