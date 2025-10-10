class Node {
  constructor(value = null, nextNode = null) {
    this.value = value;
    this.nextNode = nextNode;
  }
}

export class LinkedList {
  constructor() {
    this.head = null;
  }
  append(value) {
    if (this.head === null) this.prepend(value);
    else this.tail().nextNode = new Node(value, null);
  }
  prepend(value) {
    this.head = new Node(value, this.head);
  }
  size() {
    if (this.head === null) return 0;
    let temp = this.head;
    let count = 0;
    while (temp) {
      temp = temp.nextNode;
      count++;
    }
    return count;
  }
  getHead() {
    return this.head;
  }
  tail() {
    if (this.head === null) return null;
    let temp = this.head;
    while (temp.nextNode !== null) temp = temp.nextNode;
    return temp;
  }
  at(index) {
    if (this.head === null) return null;
    let curr = this.head;
    let counter = 0;
    while (curr !== null) {
      if (counter === index) return curr;
      curr = curr.nextNode;
      counter++;
    }
  }
  pop() {
    if (this.head === null) return null;
    let temp = this.head;
    let prev = null,
      cur = temp;
    while (temp.nextNode !== null) {
      temp = temp.nextNode;
      prev = cur;
      cur = temp;
    }
    prev.nextNode = null;
  }
  contains(value) {
    if (this.head === null) return false;
    let temp = this.head;
    while (temp !== null) {
      if (temp.value === value) return true;
      temp = temp.nextNode;
    }
    return false;
  }
  find(value) {
    if (this.head === null) return null;
    let temp = this.head;
    let counter = 0;
    while (temp !== null) {
      if (temp.value === value) return counter;
      temp = temp.nextNode;
      counter++;
    }
    return null;
  }
  toString() {
    if (this.head === null) return null;
    let temp = this.head,
      str = "";
    while (temp) {
      str += `( ${temp.value} )`;
      str += ` -> `;
      temp = temp.nextNode;
    }
    str += temp;
    return str;
  }
  insertAt(value, index) {
    if (this.head === null) return null;
    let temp = this.head;
    let prev = null,
      cur = temp,
      counter = 0;
    while (temp !== null) {
      if (counter === index) {
        prev.nextNode = new Node(value, cur);
      }
      temp = temp.nextNode;
      prev = cur;
      cur = temp;
      counter++;
    }
  }
  removeAt(index) {
    if (this.head === null) return null;
    let temp = this.head;
    let prev = null,
      cur = temp,
      counter = 0;
    while (temp !== null) {
      if (counter === index && prev === null) {
        this.head = cur.nextNode;
        break;
      }
      if (counter === index) {
        prev.nextNode = cur.nextNode;
        break;
      }
      temp = temp.nextNode;
      prev = cur;
      cur = temp;
      counter++;
    }
  }
}
