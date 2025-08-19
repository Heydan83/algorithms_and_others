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

function validTree(n: number, edges: number[][]): boolean {
    // Condition 1: Must have exactly n - 1 edges
    if (edges.length !== n - 1) return false;

    const uf = new UnionFind(n);

    for (const [a, b] of edges) {
        // If already connected, we found a cycle → not a tree
        if (uf.connected(a, b)) {
            return false;
        }
        uf.union(a, b);
    }

    // Condition 2: If edges.length = n - 1 and no cycles → it's connected
    return true;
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
        <button onClick={() => {console.log(validTree(5, [[0,1],[1,2],[2,3],[1,3],[1,4]]))}}>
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
