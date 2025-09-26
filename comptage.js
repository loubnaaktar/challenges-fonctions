let tab = [4,2,4,6,4,4,3];

function comp(tab, val){

count=0;
for(i = 0 ; i < tab.length ; i++)
    if(tab[i] === val ){
       
count++;
}
    return count
}
console.log(comp(tab, 3));
