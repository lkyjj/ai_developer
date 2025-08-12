let stack = [];  // 主观上说它是一个栈，它就是一个栈。

stack.push('小布丁')
stack.push('老冰棍')
stack.push('巧乐兹')
stack.push('可爱多')
stack.push('东北大板')

// for (let i = stack.length - 1; i >= 0; i--) {  // 就不是栈了
//   console.log(`我爱吃${stack.pop()}`);
// }

while(stack.length) {
  console.log(`我爱吃${stack.pop()}`);
}