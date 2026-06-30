class JikanQueue {
  constructor(requestsPerSecond = 3) {
    this.queue = [];
    this.processing = false;
    this.minInterval = 1000 / requestsPerSecond; // ~333ms between requests
  }

  enqueue(url) {
    return new Promise((resolve, reject) => {
      this.queue.push({ url, resolve, reject });
      this.process();
    });
  }

  async process() {
    if (this.processing) return;
    this.processing = true;

    while (this.queue.length > 0) {
      const { url, resolve, reject } = this.queue.shift();
      try {
        const response = await fetch(url);
        if (!response.ok) {
          if (response.status === 429) {
            // Put it back and wait longer before retrying
            this.queue.unshift({ url, resolve, reject });
            await new Promise(r => setTimeout(r, 1000));
            continue;
          }
          throw new Error(`HTTP error: ${response.status}`);
        }
        const data = await response.json();
        resolve(data);
      } catch (err) {
        reject(err);
      }
      await new Promise(r => setTimeout(r, this.minInterval));
    }

    this.processing = false;
  }
}

export const jikanQueue = new JikanQueue(3);