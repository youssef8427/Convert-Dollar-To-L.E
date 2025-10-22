function convertValue(){
    var dollar = document.getElementById("dollar").value;
    var result = document.getElementById("result");
    result.innerHTML = dollar*50;

    if(dollar==""){
        result.innerHTML ="Enter value";
        return false;
    }
    else if(isNaN(dollar)){
        result.innerHTML="Enter a Number Not Text"
        return false
    }
    else if(dollar<0){
        result.innerHTML="Enter A Positive Number"
        return false
    }
    else if(dollar==0){
        result.innerHTML="Enter Number Rather Than 0"
        return false
    }
    else{
        result.innerHTML=dollar *50+"L.E";
        return false;
    }
}