const laoji = {
  a: 1
}
let aa = laoji.a

Object.defineProperty(laoji, 'a', {
  // value: 100,  // 初始值
  // writable: false,  // 不能修改
  // configurable: false  // 不能删除
  get() {
    return aa
  },
  set(val) {
    aa = val
    console.log('set', val);
  }
})

laoji.a = 200
console.log(laoji.a);
