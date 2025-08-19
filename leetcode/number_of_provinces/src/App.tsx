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

function findCircleNum(isConnected: number[][]): number {
    const n = isConnected.length;
    const uf = new UnionFind(n);

    for (let i = 0; i < n; i++) {
        for (let j = i + 1; j < n; j++) {
            if (isConnected[i][j] === 1) {
                uf.union(i, j);
            }
        }
    }

    // Count unique roots
    const uniqueRoots = new Set<number>();
    for (let i = 0; i < n; i++) {
        uniqueRoots.add(uf.find(i));
    }

    return uniqueRoots.size;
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
        <button onClick={() => console.log(findCircleNum([[1,1,0], [1,1,0], [0,0,1]]))}>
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
