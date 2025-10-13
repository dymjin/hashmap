import { LinkedList } from "./LinkedList.js";
class Bucket extends LinkedList {
  constructor(head) {
    super(head);
  }
  find(key) {
    let curr = this.head;
    let counter = 0;
    while (curr !== null) {
      if (curr.value.key === key) return counter;
      curr = curr.nextNode;
      counter++;
    }
    return null;
  }
}
const MAX_CAPACITY = 1024;
export class HashMap {
  #buckets;
  #bucketCount = 0;
  constructor(capacity = 16, loadFactor = 0.75) {
    if (capacity > MAX_CAPACITY) {
      throw new Error(`Capacity cannot exceed ${MAX_CAPACITY}`);
    }
    this.capacity = capacity;
    this.loadFactor = loadFactor;
    this.#buckets = Array(capacity);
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
    // load factor check
    if (this.#bucketCount === Math.floor(this.capacity * this.loadFactor)) {
      this.#buckets.push(...Array(this.capacity));
    }
    this.#bucketCount++;
    const hashCode = this.hash(key);
    const bucket = this.#buckets[hashCode];
    if (bucket) {
      const bucketNode = new Bucket();
      bucketNode.append(bucket);
      bucketNode.append({ key, value });
      this.#buckets[hashCode] = bucketNode;
      return;
    }
    this.#buckets[hashCode] = { key, value };
  }
  get(key) {
    const hashCode = this.hash(key);
    const bucket = this.#buckets[hashCode];
    if (bucket?.size) {
      const bucketNode = bucket.at(bucket.find(key));
      return bucketNode?.value ? bucketNode?.value.value : null;
    }
    return bucket.value;
  }
  has(key) {
    const hashCode = this.hash(key);
    const bucket = this.#buckets[hashCode];
    return !!bucket;
  }
  remove(key) {
    const hashCode = this.hash(key);
    const bucket = this.#buckets[hashCode];
    if (bucket?.size) {
      bucket.removeAt(bucket.find(key));
    }
    if (!bucket) return false;
    this.#buckets[hashCode] = undefined;
  }
  length() {
    let counter = 0;
    for (let bucket of this.#buckets) {
      if (bucket?.size) {
        counter += bucket.size();
      }
      if (bucket?.key) {
        counter++;
      }
    }
    return counter;
  }
  clear() {
    this.capacity = 16;
    this.#buckets = Array(this.capacity);
  }
  keys() {
    let keys = [];
    for (let bucket of this.#buckets) {
      if (bucket?.size) {
        for (let i = 0; i < bucket.size(); i++) {
          keys.push(bucket.at(i).value.key);
        }
      }
      if (bucket?.key) {
        keys.push(bucket.key);
      }
    }
    return keys;
  }
  values() {
    let values = [];
    for (let bucket of this.#buckets) {
      if (bucket?.size) {
        for (let i = 0; i < bucket.size(); i++) {
          values.push(bucket.at(i).value.value);
        }
      }
      if (bucket?.key) {
        values.push(bucket.value);
      }
    }
    return values;
  }
  entries() {
    let entries = [];
    for (let bucket of this.#buckets) {
      if (bucket?.size) {
        for (let i = 0; i < bucket.size(); i++) {
          const bucketNode = bucket.at(i);
          entries.push([bucketNode.value.key, bucketNode.value.value]);
        }
      }
      if (bucket?.key) {
        entries.push([bucket.key, bucket.value]);
      }
    }
    return entries;
  }
}
