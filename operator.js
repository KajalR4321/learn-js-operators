//Assigment oprator
let num=20;
let num6=60
console.log(num+num6);
console.log(num*num6);
console.log(num-num6);
 console.log(num/num6);
 console.log(num==num6);
 let num7=20;
let num8= "60";
 console.log(num7===num8);

 



console.log();
// logical operator
let num1=30;
let num2=40;
let num3=50;
//and operator
console.log(num1<num2 && num3 <num2 )
//true false ->false
console.log(num1<num2 || num3 <num2 )
//false true ->true
console.log(!(num1<num3))
//false
//it means i use null it gives 30 because in this operator it gives false so it provide 30 when i use 1 it give i=one because it assign 1 it is true
let num4=null;
let num5=num4 ?? 30;
console.log("num4:" , num5);
//if else
    if(true){
        console.log("hello");
    }else if(false){
        console.log("hii");

  } else{
        console.log("byee")

  }
  //switch case
  let color="red";
  switch(color){
    case "red":
        console.log("byee")
        break;
case "green":
        console.log("you can go")


  }



