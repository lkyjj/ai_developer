# 说说你对 css 盒子模型的理解
- 是什么
 浏览器渲染页面时，会根据标准将容器渲染成一个包含内容、内边距、边框、外边距的盒子

- 特性
  1. 标准盒模型 （width = content宽度）
  2. IE(怪异)盒模型 （width = content宽度 + 内边距 + 边框）

- 属性
  box-sizing: content-box; 标准盒模型
  box-sizing: border-box; IE(怪异)盒模型

# css选择器有哪些？优先级？
 1. id 选择器
 2. 类名选择器
 3. 标签选择器
 4. 后代选择器
 5. 子代选择器
 6. 相邻选择器
 7. 群组选择器
 8. 属性选择器

!important > id 选择器 > 后代选择器 == 子代选择器 == 相邻选择器 == 属性选择器 > 类名选择器 > 标签选择器

 9. 伪类选择器
 10. 伪元素选择器

# 说说 em/px/rem/vw/vh 单位的区别
- 是什么
  相对单位： em, rem, vw, vh
  绝对单位: px

- 特点
 1. em 相对于父元素的字体大小
 2. rem 相对于根元素的字体大小
 3. vw 相对于视口宽度
 4. vh 相对于视口高度

- 场景
 做响应式布局，和 做移动端适配时，使用相对单位

# css 中有哪些隐藏元素的方法，区别是什么？
1. display: none;  不占据文档流， 不响应事件
2. visibility: hidden;  占据文档流， 不响应事件
3. opacity: 0;  占据文档流， 响应事件
4. width: 0; height: 0; overflow: hidden;  不占据文档流， 不响应事件
5. clip-path: polygon(0 0, 0 0, 0 0, 0 0);  占据文档流， 不响应事件


# 说说你对 BFC 的理解
- 是什么
 块级格式化上下文，是一种独立的渲染区域，内部拥有一套属于它自己的渲染规则

- 特点
  1. 同普通容器一样，BFC 容器中的元素依然是垂直排列的
  2. 同普通容器一样，BFC 容器中的元素在垂直方向上同样存在 margin 重叠
  3. BFC容器在垂直方向上的 margin 不会与子元素的 margin 重叠
  4. BFC容器在计算高度时，会将浮动元素的高度也计算在内

  创建 BFC 的方式：
  1. overflow: 不为 visible
  2. float: 不为 none
  3. position: absolute | fixed;
  4. display: inline-xxxx | table-xxx

- 场景
1. 清除浮动
2. 防止 margin 重叠

# 元素水平垂直居中的方法有哪些
 1. 弹性
 2. 定位 + margin负值 (需要知道元素的宽度和高度)
 3. 定位 + transform
 4. grid布局
 5. table布局 


# 如何实现多栏布局
1. 两栏布局 
   1. 弹性
   2. calc() 计算右侧宽度
   3. 浮动

2. 三栏布局
  1. 弹性 + order （主体内容优先加载）
  2. grid 布局 
  3. 圣杯布局  (浮动 + 定位 + 负 margin)
  4. 双飞翼布局  (浮动 + 负 margin)
