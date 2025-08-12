// function foo() {
//   var a = 1
//   var b = a
//   a = 2
//   console.log(a);  // 2
//   console.log(b);  // 1
// }
// foo()


function foo() {
  var a = {name: '成哥'}
  var b = a
  a.name = '周圣'
  console.log(a);  // { name: '周圣' }
  console.log(b);  // { name: '周圣' }
}
foo()