// 람다 표현식 (expression -> 값으로 평가될 수 있는 코드 조각)
let m11 = function (){ // <-익명함수
    return 1;
}
let r1 = m11(); // 1. 실행이 되면 값이 되니까, 표현식이다.
console.log(r1);
// 람다표현식 (함수라는 값을 만들어내는 표현식)
let m22 = function(){}
// 변수에 함수를 담는 방법들
let m33 = ()=>{
    return 5;
}
let r3 = m33();
console.log(r3);
let m44 = ()=> 5;
// 람다 표현식 (expression -> 값으로 평가될 수 있는 코드 조각)
// 람다 : 이름 없는 함수
// 함수 값!!
let m = function m1(){
    return 1;
}
let m1 = function(){
}
// 람다 표현식 (ES6)
let m2 = ()=>3;
let m3 = (x)=>x+1;
let m4 = (x,y)=>{
    let r = x+y;
    return r/2;
};
let m5 = (x,y)=>(x+y)/2;
let m6 = (x,y)=>{
    let r = x+y;
};