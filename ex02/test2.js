// 추가 수정 삭제 검색

// 기존데이터는 불변해야 비교할 수 있다.
let list = [1,2,3,4,5];

// for문을 돌면서 새로운 리스트를 만들어주는 함수 (깊은 복사) 수정
let newlist = list.map((i)=>i*2);
console.log("list",list);
console.log("newlist",newlist);

console.log("-----------------------------------");

// 2. 추가(전개연산자 -> 자기의 타입을 버리고, 알맹이만 뿌린다.)
let addlist = [...list,9];
//1,2,3,4,5 == ...list
console.log("list", list);
console.log("addlist",addlist);
console.log("-----------------------------------");


// 3. 검색
let searchList = list.filter((i) => i ==3);
console.log("list", list);
console.log("searchList",searchList);
console.log("-----------------------------------");

// 4. 삭제
let delList = list.filter((i) => i !=3);
console.log("list", list);
console.log("delList",delList);
console.log("-----------------------------------");







