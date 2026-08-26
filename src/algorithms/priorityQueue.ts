export type Comparator<T> = (a: T, b: T) => number;

/**
 * Production-quality generic Binary Heap Priority Queue implementation.
 *
 * Space Complexity: O(n)
 * Time Complexity:
 * - push(item): O(log n)
 * - pop(): O(log n)
 * - peek(): O(1)
 * - size(): O(1)
 * - isEmpty(): O(1)
 */
export class PriorityQueue<T> {
  private heap: T[] = [];
  private comparator: Comparator<T>;

  /**
   * Creates a new PriorityQueue.
   * @param comparator Function returning a negative number if `a` has higher priority than `b`.
   */
  constructor(comparator: Comparator<T>) {
    this.comparator = comparator;
  }

  /**
   * Pushes a new item into the priority queue and restores heap invariant.
   * Complexity: O(log n)
   */
  push(item: T): void {
    this.heap.push(item);
    this.siftUp(this.heap.length - 1);
  }

  /**
   * Removes and returns the element with the highest priority.
   * Complexity: O(log n)
   */
  pop(): T | undefined {
    if (this.isEmpty()) {
      return undefined;
    }
    const top = this.heap[0];
    const bottom = this.heap.pop()!;
    if (this.heap.length > 0) {
      this.heap[0] = bottom;
      this.siftDown(0);
    }
    return top;
  }

  /**
   * Returns the element with the highest priority without removing it.
   * Complexity: O(1)
   */
  peek(): T | undefined {
    return this.heap[0];
  }

  /**
   * Returns the total number of items currently in the queue.
   * Complexity: O(1)
   */
  size(): number {
    return this.heap.length;
  }

  /**
   * Checks whether the priority queue is empty.
   * Complexity: O(1)
   */
  isEmpty(): boolean {
    return this.heap.length === 0;
  }

  /**
   * Clears all items from the priority queue.
   */
  clear(): void {
    this.heap = [];
  }

  /**
   * Returns an array of elements ordered by extraction priority without mutating the queue.
   */
  toArray(): T[] {
    const tempQueue = new PriorityQueue<T>(this.comparator);
    tempQueue.heap = [...this.heap];
    const result: T[] = [];
    while (!tempQueue.isEmpty()) {
      result.push(tempQueue.pop()!);
    }
    return result;
  }

  private siftUp(index: number): void {
    let current = index;
    while (current > 0) {
      const parent = Math.floor((current - 1) / 2);
      if (this.comparator(this.heap[current], this.heap[parent]) < 0) {
        this.swap(current, parent);
        current = parent;
      } else {
        break;
      }
    }
  }

  private siftDown(index: number): void {
    let current = index;
    const length = this.heap.length;
    while (true) {
      const left = 2 * current + 1;
      const right = 2 * current + 2;
      let highest = current;

      if (left < length && this.comparator(this.heap[left], this.heap[highest]) < 0) {
        highest = left;
      }
      if (right < length && this.comparator(this.heap[right], this.heap[highest]) < 0) {
        highest = right;
      }

      if (highest !== current) {
        this.swap(current, highest);
        current = highest;
      } else {
        break;
      }
    }
  }

  private swap(i: number, j: number): void {
    const temp = this.heap[i];
    this.heap[i] = this.heap[j];
    this.heap[j] = temp;
  }
}
