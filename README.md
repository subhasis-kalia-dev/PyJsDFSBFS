# Graph Traversal Visualizer (Web)

A browser app that shows depth-first (DFS) and breadth-first (BFS) search on a sample graph.

## Run

Needs Python 3.

```bash
git clone https://github.com/subhasis-kalia-dev/PyJsDFSBFS.git
cd PyJsDFSBFS
pip install -r requirements.txt
flask --app app101 run
```

Then open http://127.0.0.1:5000, choose an algorithm and a start node, and select **Run**.

## How it works

- `app101.py` - Flask server that provides the page and the graph data (`/graph`)
- `static/script.js` - draws the graph and runs the search in the browser

To use a different graph, edit `graph` and `node_positions` in `app101.py`.

A desktop version is in [Graph-Visualizer](https://github.com/subhasis-kalia-dev/Graph-Visualizer).
