const value = document.querySelector('#counter');

const inc=document.querySelector('#decrement');
inc.addEventListener("click",decrement=() =>{
    let modify=parseInt(value.innerText);
    modify=modify-1;
    value.textContent=modify;
});

const dec=document.querySelector('#increment');
dec.addEventListener("click",increment=()=>{
    let modify=parseInt(value.innerText);
    modify=modify+1;
    value.textContent=modify;
});

//