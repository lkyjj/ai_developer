let s = "{[()]}}"  // 112233
// 字符串从左往右但凡是朝左的括号，就入栈，但凡碰到朝右的括号，就出栈一个元素，
// 每一个出站的元素都到 obj 中查找另一半
// 再和右边比较

var isValid = function(s) {
  const obj = {
    '(': ')',
    '[': ']',
    '{': '}'
  }
  let stack = [];
  
  for (let i = 0; i < s.length; i++) {
    if (obj[s[i]] !== undefined) { // 朝左的
      stack.push(s[i]);
    } else { // 朝右的
      let left = stack.pop();
      if (obj[left] !== s[i]) {
        return false;
      }
    }
  }
  return stack.length === 0;
};

console.log(isValid(s)); // true




function isValid(s) {
    if (s.length % 2 !== 0) return false; // 奇数字符串直接返回
    const stack = [];
    const map = { '(': ')', '[': ']', '{': '}' };
    
    for (const char of s) {
        if (map[char]) { // 左括号：压入对应右括号
            stack.push(map[char]);
        } else { // 右括号：检查栈顶是否匹配
            if (stack.pop() !== char) return false;
        }
    }
    return stack.length === 0;
}