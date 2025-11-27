const para=document.querySelector("p");
 const character="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    const text=para.innerText

   

     let iteration=0;
    function randomtext(){
        const str=text.split("").map((char,idx)=>{
            if(idx<iteration){
                return char;
            }
            return character.split("")[Math.floor(Math.random()*53)]
        }).join('')
        para.innerText=str ;
        iteration+=0.2;
        console.log(iteration);
        
    }

    
   
setInterval(randomtext,30)