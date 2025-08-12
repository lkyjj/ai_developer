Object.prototype.sex = 'boy'
let obj = {
  name: '康少',
  age: 18,
  like: {
    a: '唱',
    b: '跳',
    c: 'rap',
  }
}


function shallowCopy(obj) {
  let newObj = {}
  for (let key in obj) {
    if (obj.hasOwnProperty(key)) { // 判断 key 是不是obj 显示拥有的
      newObj[key] = obj[key]
    }
  }

  return newObj
}

console.log(shallowCopy(obj));



// Object.prototype.d = 4
// let o = {
//   a: 1,
//   b: 2,
//   c: 3,
// }

// for (let key in o) {
//   console.log(key);
// }

