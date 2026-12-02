/**
 * A work queue shared by worker threads: every worker holds the whole list and takes the next
 * item whenever it is free, so no thread idles while another still has a long share left (a
 * build pairing takes from about 10 to over 30 seconds). Every pairing is independent and
 * deterministic, so which thread plays it changes nothing.
 */

/** The queue's position, shared by the threads it is passed to (in workerData). */
export function sharedCounter(): Int32Array {
  return new Int32Array(new SharedArrayBuffer(Int32Array.BYTES_PER_ELEMENT));
}

/** The items this thread takes from `items`, one at a time, until the shared counter passes the end. */
export function* takeFrom<T>(items: readonly T[], counter: Int32Array): Generator<T> {
  for (;;) {
    const next = Atomics.add(counter, 0, 1);
    if (next >= items.length) return;
    yield items[next]!;
  }
}
