let obj = {   // Object
  name: '梅老板',
  age: 18,
  health: 100,
  smoking: function() {
    console.log('来根华子');
    this.health--
  },
  drink: function() {
    console.log('来杯台子');
    this.health++
  }
}

// obj.age = obj.age + 1   // obj.age++

// obj.smoking()
// obj.smoking()
// obj.smoking()
// obj.drink()
// obj.drink()
// obj.drink()
// obj.drink()

// obj.girlfriend = '章若楠'

// let meiGirl = 'myGirl'
// obj[meiGirl] = '章若楠'

delete obj.smoking






let obj2 = new Object({
  name: '胡总',
  age: 19,
})

// console.log(obj2);