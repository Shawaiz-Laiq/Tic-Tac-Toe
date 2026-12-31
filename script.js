// // let UserName = prompt("Enter your Name")
// // UserName = UserName.trim();

// // for (i = 0; i <= UserName.length ; i++) {
// //     if(UserName[i] === " ") {
// //         UserName = UserName.replace(" " , "");
// //         i--;
// //     } 
// // }

// // let n = UserName ;
// // n = n.toLowerCase();
// // if(n === "wania" || n === "waniakhan" || n === "wanialaiq") {
// //     alert(`Your User Name is\n@${n}DADDU`);
// // } else {
// //     alert(`Your User Name is\n@${n}${n.length}`);
// //  }





// let marks = [97, 78, 98, 56, 98, 89, 76, 30, 20,34, 18, 21, 65 ];
// let marks2 = [45, 56, 65, 78, 89, 23, 67, 23, 98, 99, 32, 23, 12, 42 ];

// let heroes = ["spiderman", "superman" , "badman"]

// // let sum = 0;

// // for (let i of marks) {
// //     sum = sum + i;
    
// // }
// // len = marks.length; 
// // console.log("Average of students",  sum / len)

// // let indx = 0;

// // for (let val of marks) {
  
// //     let off = val / 10;
// //     marks[indx] = marks[indx] - off;
// //     console.log(marks[indx])  
    
// //     indx++;


// // }
// // let str = "       asdsd        asdsd    ";


// // marks.push(99);
// // marks.unshift(00, 01)
// // marks3  = marks.toString()

// // marks4 = marks + marks2;
// // marks5 =  marks.concat(marks2)


// // let companies = ["bloomberg" , "Microsotf" , "Uber" , "Google" , "IBM" , "Netflix"]
// // companies.shift(1);
// // companies.splice(1 , 1 , "Ola");
// // companies.push("Amazon")



// // function hello (a , b) {
// //     sum = a + b;
// // return sum;
// // }

// // let sh = hello(3,4);
// // console.log(sh)


// // sum = (a,b) => {
// //     console.log(a + b);
// //     alert()
// // }

// // let user = prompt("Enter Name");
// // user = user.toLowerCase();

// //  const vol = ["a" , "e" , "i" , "o", "u"];
// let vol = [1 ,2 , 3 ]

// // let count = 0;

// // function vowel () {
// //     for(i= 0 ; i < user.length ; i++) {
// //         for (j = 0; j < vol.length ; j++) {
// //             if(user[i] === vol[j]) {
// //                 console.log(user[i])
// //                 count = count + 1;
// //             }
// //         }
// //     }
// // }

// // vowel();
// // console.log(count)


// // vol.forEach( function v(val) {
// //     console.log(val)
// // }  ) ; 
// // let newmarks = marks.filter( (val ) => {
// //     return val >= 80;
// // } )



// // let output = marks2.reduce((ret , curr) => {
// //     // console.log(ret);
// //     // console.log(curr)
// //      return ret > curr ? ret : curr;
    
// // })

// // console.log(newmarks)




// // let number = prompt('enter umber')

// // let arr = [];

// // for(let i = 0; i < number ; i++) {
// //     arr[i] = i + 1;
// // }

// // let sum = arr.reduce((val , curr) => {
// //     return val + curr;
// // })

// // let mut = arr.reduce((val , curr) => {
// //     return val * curr;
// // })

// // let min = arr.reduce((val , curr) => {
// //     return val - curr;
// // })


// // console.log(arr);
// // console.log(mut);
// // console.log(sum);
// // console.log(min )


// let div = document.querySelector("body");

// // let classname = div.setAttribute("class" , "Third")
// // div.style.backgroundColor = "blue"
 


// // let newbtn = document.createElement("button");
// // newbtn.innerText = "Click Me"

// // // div.append(newbtn);
// // div.prepend(newbtn);
// // // div.after(newbtn)

// // console.log(newbtn)


// let newbtn = document.createElement("butten");
// newbtn.innerText = "click me";
// newbtn.style.backgroundColor = "red";
// newbtn.style.color = "white";

// div.prepend(newbtn)




// // let pera = document.querySelector("p");
// // pera.classList.add("darknew");

// // newbtn.onclick=(console.log("click"))\

// // newbtn.onclick = () => {
// //     if (pera.innerText === "") {
// //         pera.innerText = "lorem ipsum dolor sit amet consectetur adipisicing elit. Fugit, molestias. Dicta reprehenderit autem expedita soluta recusandae omnis beatae inventore sapiente corporis minus quisquam optio, natus aliquam quae dolorem? Eaque, soluta."
// //     } else {
// //           pera.innerText = "";
// //     }
// // } 


// // let gff = (val) => {
// //     if (pera.innerText === "") {
// //         pera.innerText = "lorem ipsum dolor sit amet consectetur adipisicing elit. Fugit, molestias. Dicta reprehenderit autem expedita soluta recusandae omnis beatae inventore sapiente corporis minus quisquam optio, natus aliquam quae dolorem? Eaque, soluta."
// //     } else {
// //           pera.innerText = "";
// //     }

// //     console.log(val)
// // }

// //   newbtn.addEventListener("click" , gff);
// //   newbtn.removeEventListener("click" , gff);




let box = document.querySelectorAll(".box");
let hide = document.getElementById("hiden");
let winner = document.querySelector(".winnername");
let btn = document.querySelector(".btn1");
let reset = document.getElementById("reset");
let userO = document.getElementById("O");
let userX = document.getElementById("X");
let Onumber = document.getElementById("Onumber");
let Xnumber = document.getElementById("Xnumber");

let turn = true;


let disable = 0;
let Opoint = 0;
let Xpoint = 0;

const win = [ [0,1,2] , [3,4,5] , [6,7,8] ,[0,3,6] , [1,4,7] , [2,5,8] ,[0,4,8] ,[2,4,6] ];


for (let i = 0; i < box.length; i++) {
   
    box[i].onclick = () => {
        if (turn === true && box[i].innerText === "" && disable !== 1) {
            box[i].innerText = "X"
            turn = false; 
            truncheck();
           

        } else if (turn === false && box[i].innerText === "" && disable !== 1)  {
            box[i].innerText = "O";
            turn = true; 
            truncheck()
        }
        checkbox();
    }
}

const checkbox = () => {
for (let val of win) {
        
         let postion1 = box[val[0]].innerText;
         let postion2 = box[val[1]].innerText;
         let postion3 = box[val[2]].innerText;

         if(postion1 === postion2 && postion2 === postion3  && disable !== 1) {
            if(postion1 !== "" && postion1 !== "" && postion3 !== "" ) { 
            console.log("win  " + postion1)
            disable = 1;      
            winner.innerText = postion1;
            hide.classList.remove("hidden");
            if(postion1 === "X") {
                Xpoint++;
                Xnumber.innerText = Xpoint;
            } else if (postion1 === "O") {
                Opoint++;
                Onumber.innerText = Opoint;
            }
            }
        }
    }
}


btn.onclick = () => {
    for (let i = 0; i < box.length; i++) {
        box[i].innerText = "";
         disable = 0;  
         turn = true;
         hide.classList.add("hidden");
         truncheck();
    }
}

reset.onclick = () => {
    for (let i = 0; i < box.length; i++) {
        box[i].innerText = "";
        turn = true;
        disable = 0; 
        hide.classList.add("hidden");
        truncheck();
    }
}

const truncheck = () => {
      if(userX.className === "userFont black" && turn === true ) {
                userX.classList.add("white");
                userX.classList.remove("black")
                userO.classList.add("black");
                userO.classList.remove("white");
      } else if(userO.className === "userFont black" && turn === false ) {
                userO.classList.add("white");
                userO.classList.remove("black");
                userX.classList.add("black");
                userX.classList.remove("white")
            }
}

