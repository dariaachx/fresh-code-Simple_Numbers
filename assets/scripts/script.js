'use strict'



outside: for(let i = 0; i <= 55; i++){
    inside: for(let j = 0; j <= 50; j++){
        if(i === 51) break outside;
        if(j === 0) continue inside;
        console.log(i+j)
    }
}



