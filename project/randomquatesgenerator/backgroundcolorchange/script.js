const button1 = document.getElementById('button1');
const button2 = document.getElementById('button2');
const button3 = document.getElementById('button3');
const button4 = document.getElementById('button4');
const body = document.querySelector('body');

const div = document.querySelector('div');

div.addEventListener('click',(e)=>{
    const target = e.target;
   body.style.backgroundColor= target.value;
})


// button1.addEventListener('click',()=>{
//   body.style.backgroundColor = "blue";     
// })

// button2.addEventListener('click',()=>{
//   body.style.backgroundColor = "red";     
// })

// button3.addEventListener('click',()=>{
//   body.style.backgroundColor = "yellow";     
// })

// button4.addEventListener('click',()=>{
//   body.style.backgroundColor = "green";     
// })
