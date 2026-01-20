// 람다 표현식 
// (expression -> 값으로 평가될 수 있는 코드 조각)

// 람다 : 이름없는 함수
// 표현식은 객체에 담길수 있는 것 

let m11 = function() {  // 익명함수
    return 7; 
}

function s() {
    return 1;
}




let r1 = m11(); // 실행이 되면 값이 되니까, 표현식
console.log(r1);

// 람다표현식 (함수라는 값을 만들어내는 표현식)
let m22 = function(){}

// 변수에 함수를 담는 방법들
let m33 = ()=>{
    return 5;
}

let r3 = m33();
console.log(r3);




let m44 = ()=> 9;


let r4 = m44();
console.log(r4);


let m55 = ()=> {
    console.log("안녕");
    return 11;
};


let r5 =m55();
console.log(r5);



