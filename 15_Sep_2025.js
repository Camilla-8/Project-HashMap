class HashMap {
  constructor(capacity = 16, sizeFactor = 0.75) {
    this.capacity = capacity;
    this.sizeFactor = sizeFactor;
    this.size = 0;
    this.buckets = new Array(this.capacity).fill(null).map(() => []);
  }

  _hash(key) {
    if (typeof key !== 'string') throw new TypeError("Only String Key Supported");
    let hashCode = 0;
    const primeNumber = 31;
    for (let i = 0; i < key.length; i++) {
      hashCode = (primeNumber * hashCode + key.charCodeAt(i)) % this.capacity;
    }
    return hashCode;
  }

  set(key, value) {
    const index = this._hash(key);
    const bucket = this.buckets[index];

    for (let pair of bucket) {
      if (pair[0] === key) {
        pair[1] = value;
        return
      }
    }
      
    bucket.push([key, value]);
    this.size++;

    if ( this.size / this.capacity > this.sizeFactor) {
      this._resize();
    }
  }
  

  get(key) {
    const index = this._hash(key);
    const bucket = this.buckets[index];
    for (let pair of bucket) {
      if (pair[0] === key) return pair[1]
    }
    return null;
  }

  has(key) {
    return this.get(key) !== null;
  }

  remove(key) {
    const index = this._hash(key);
    const bucket = this.buckets[index];

    for (let i = 0; i < bucket.length; i++) {
      if (bucket[i][0] === key) {
        bucket.splice(i, 1);
        this.size--;
        return true;
      }
    }
    return false;
  }

  length() {
    return this.size;
  }

  clear() {
    this.buckets = new Array(this.capacity).fill(null).map(() => []);
    this.size = 0;
  }

  keys() {
    const AllKeys = [];
    for (let bucket of this.buckets) {
      for (let i of bucket) {
        AllKeys.push(i[0]);
      }
    }
    return AllKeys;
  }

  values() {
    const AllValues = [];
    for (let bucket of this.buckets) {
      for (let i of bucket) {
        AllValues.push(i[1]);
      }
    }
    return AllValues;
  }

  entries() {
    const allEntries = [];
    for (let bucket of this.buckets) {
      for (let i of bucket) {
        allEntries.push([i[0], i[1]]); 
      }
    }
    return allEntries;
  }

  _resize() {
    const oldBuckets = this.buckets;
    this.capacity = this.capacity *= 2;
    this.buckets = new Array(this.capacity).fill(null).map(() => []);
    this.size = 0;

    for (let bucket of oldBuckets) {
      for (let [key, value] of bucket) {
        this.set(key, value);
      }
    }
  }
}