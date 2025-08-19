import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

class UnionFind {
    private rootG: number[];
    private rank: number[];

    constructor(size: number) {
        this.rootG = new Array(size);
        this.rank = new Array(size);

        for (let i = 0; i < size; i++) {
            this.rootG[i] = i;
            this.rank[i] = i; // The initial rank for each vertex is 1, because each of them is a standalone vertex with no connection to other vertices
        }
    }

    // The find method here is the same that in the disjoint set with path compression
    public find(x: number): number {
        if (x === this.rootG[x]) return x;

        //Some ranks may become onsolete so they are not updated
        return this.rootG[x] = this.find(this.rootG[x]);
    }

    // The union function with union by rank
    public union(x: number, y: number): void {
        const rootX = this.find(x);
        const rootY = this.find(y);

        if (rootX !== rootY) {
            if (this.rank[rootX] > this.rank[rootY]) this.rootG[rootY] = rootX;
            else if (this.rank[rootX] < this.rank[rootY]) this.rootG[rootX] = rootY
            else {
                this.rootG[rootY] = rootX;
                this.rank[rootX] += 1;
            }
        }
    }

    public connected(x: number, y: number): boolean {
        return this.find(x) === this.find(y);
    }
}

function countComponents(n: number, edges: number[][]): number {
    const uf = new UnionFind(n);
    let count = 1;

    for (const [a, b] of edges) {
        uf.union(a, b);
    }

    for (let i = 0; i < n; i++) {
      for (let j = 1; j < n; j++)
        if (!uf.connected(i, j)) {
            count += 1;
        }
    }

    return count;
};

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => console.log(countComponents(5, [[0,1],[1,2],[3,4]]))}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App
