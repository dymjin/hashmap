import { LinkedList } from "./LinkedList.js";
const MAX_CAPACITY = 1024;
export class HashMap {
  constructor(capacity = 16, loadFactor = 0.75) {
    if (capacity > MAX_CAPACITY) {
      throw new Error(`Capacity cannot exceed ${MAX_CAPACITY}`);
    }
    this.capacity = capacity;
    this.loadFactor = loadFactor;
    this.buckets = [];
    for (let i = 0; i < capacity; i++) {
      this.buckets.push(new LinkedList());
    }
  }
  hash(key) {
    let hashCode = 0;
    const primeNumber = 31;
    for (let i = 0; i < key.length; i++) {
      hashCode = (primeNumber * hashCode + key.charCodeAt(i)) % this.capacity;
    }
    return hashCode;
  }
  set(key, value) {
    const hashCode = this.hash(key);
    const bucket = this.buckets[hashCode];
    const bucketNodeValue = bucket?.head?.value;
    if (bucketNodeValue && bucketNodeValue?.key === key) {
      bucketNodeValue.value = value;
      return;
    }
    bucket.append({ key, value });
  }
}
