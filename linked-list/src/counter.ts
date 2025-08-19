class NodeUnique {
  data: number;
  next: NodeUnique | undefined;

  constructor(data: number) {
      this.data = data;
  }
}

let nodeA: NodeUnique = new NodeUnique(6);
let nodeB: NodeUnique = new NodeUnique(3);
let nodeC: NodeUnique = new NodeUnique(4);
let nodeD: NodeUnique = new NodeUnique(2);
let nodeE: NodeUnique = new NodeUnique(1);

nodeA.next = nodeB;
nodeB.next = nodeC;
nodeC.next = nodeD;
nodeD.next = nodeE;

class linkedList {
  static countNodes(head: NodeUnique): number {
      let countNodes: number = 0;

      if (head.next !== undefined) countNodes += 1;
      else return countNodes;

      let tempNode: NodeUnique = head.next;

      while (tempNode.next !== undefined) {
          countNodes += 1;
          tempNode = tempNode.next;
      }

      return countNodes;
  }
}

export function setupCounter(element: HTMLButtonElement) {
  let counter = 0
  const setCounter = (count: number) => {
    counter = count
    element.innerHTML = `count is ${counter}`
    console.log(linkedList.countNodes(nodeA));
  }
  element.addEventListener('click', () => setCounter(counter + 1))
  setCounter(0)
}
