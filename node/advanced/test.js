// const arr = ['gzip', 'deflate', 'br']

// console.log(arr.indexOf('gzip'))

const arr = [56, 35, 67, 97, 39]
// const res = arr.some((item, i, array) => {
//   return item >= 60
// })

const res = arr.every((item, i, array) => {
  return item >= 60
})
console.log(res)
