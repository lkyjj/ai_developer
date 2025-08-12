let obj = {
  name: '康少',
  age: 18,
  like: {
    a: '唱',
    b: '跳',
    c: 'rap',
  },
  a: undefined,
  b: null,
  c: function() {},
  d: Symbol(1),
  e: {}
}
obj.a = obj.e
obj.e.n = obj.a


// let newObj = JSON.parse(JSON.stringify(obj))
// obj.like.a = '篮球'

// console.log(newObj);
