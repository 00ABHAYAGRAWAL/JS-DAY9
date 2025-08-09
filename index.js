//<<<<<<<<<<<<<<<<<<<<//// FUNCTIONS////<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<,
                            
function fun (){
    console.log("regular function");
}
fun();

//<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<,
const num = ()=>{
    console.log("arrow function");
}
num();

//<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<,
const a = function(){
    console.log("function expression");
    
}
a();

//<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<

///                 PARAMETERS      /////////

function z  (name,age){
    console.log("name:",name," ", "age:",age);
    
}
z('abhay',21);

////////////////////       RETURN //////////////////
function y (name,age){
    return console.log("name:",name," ","age:",age);
}
y("manish",22);

/////                              /////////////////
// function a1 (aler,msg){
//     return (alert("hi welcome BOSSS"));
    
    
// a1("do", "fill name");
////////////////////////////////////////////////////////

//Q1
function fun(){
    console.log();
}
fun();

//Q2
const num1 = ()=>{
    console.log();
    
}
num();
//
//Q3
function b1 (firstname,age,lastname){
    return(console.log(firstname,"is",age,lastname))
}
b1("A",99,"years old");

////////////////////////////////////////////////////////////////////
//////////         FIND MAX USING FUNCTION   ////////
function max (arr){
    let m = arr[0];
for(let i=0;i>= arr.length;i++){
    if (arr[i] > max) {
            max = arr[i];  
}
}

return max;
};
let m = [12,45,75,34,90,12];
console.log(max);

//
// let arr=[12,34,56,89,90];
// let m=arr[0];
// for(let i=1;i<arr.length;i++){
//     if(arr[i]>m){
//     m = arr[i];
// }
// }
// console.log("max",m);

