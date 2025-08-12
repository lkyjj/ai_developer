// function EventEmitter() {
//   this.a = 1
// }
// EventEmitter.prototype.b = 2


class EventEmitter {
  constructor() {
    this.eventList = {
      // 'hasHouse': [kang, wrap],
      // 'hasCar': [cheng]
    }
  }

  on(eventName, cb) {
    if (!this.eventList[eventName]) {
      this.eventList[eventName] = []
    }

    this.eventList[eventName].push(cb)
  }
  emit(eventName) {
    if (this.eventList[eventName]) {
      const handlers = this.eventList[eventName].slice()   // 
      handlers.forEach((item) => {
        item()
      })
    }
  }
  off(eventName, cb) {
    const callbacks = this.eventList[eventName]
    const index = callbacks.indexOf(cb)
    if (index !== -1) {
      callbacks.splice(index, 1)
    }
  }
  once(eventName, cb) {
    const wrap = () => {
      cb()
      this.off(eventName, wrap)
    }
    this.on(eventName, wrap)
  }
}


let _event = new EventEmitter() 



function kang() {
  console.log('康总买房')
}
function ji() {
  console.log('老骥买房');
}
function cheng() {
  console.log('成哥买车位');
}


_event.on('hasHouse', kang)
_event.once('hasHouse', ji)
// _event.off('hasHouse', ji)  // 取消订阅

_event.on('hasCar', cheng)



_event.emit('hasHouse')   // 发布  =》  kang函数的调用
_event.emit('hasHouse') 
