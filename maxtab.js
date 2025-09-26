let tab = [4,2,5,3];
function maxtab(tab){
    let max = 0;
    for(let i = 0 ; i < tab.length ;i++)
       if(tab[i] > max ){
        max = tab[i]
       }

            
     return max ;
}
console.log(maxtab(tab));
