class UnionFindQuickFind {
    private root: number[] = [];

    constructor(size: number) {
        for (let i = 0; i < size; i++) {
            this.root[i] = i;
        }
    }

    public find(x: number): number {
        return this.root[x];
    }

    public union(x: number, y: number): void {
        const rootX = this.find(x);
        console.log(`root of ${x} = ${rootX}`);
        const rootY = this.find(y);
        console.log(`root of ${y} = ${rootY}`);

        if (rootX !== rootY) {
            for (let i = 0; i < this.root.length; i++) {
                if (this.root[i] === rootY) this.root[i] = rootX;
            }
        }
    }

    public connected(x: number, y: number): boolean {
        return this.find(x) === this.find(y);
    }

    public showUnion(): number[] {
        return this.root;
    }
}

const uf = new UnionFindQuickFind(10);

console.log(uf.showUnion());

uf.union(1, 2);
console.log(uf.showUnion());

uf.union(2, 5);
console.log(uf.showUnion());

uf.union(5, 6);
console.log(uf.showUnion());

uf.union(6, 7);
console.log(uf.showUnion());

uf.union(3, 8);
console.log(uf.showUnion());

uf.union(8, 9);
console.log(uf.showUnion());
