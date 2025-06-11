let graph = {};
let positions = {};
let ctx;
let nodeRadius = 20;
let traversalOrder = [];
let animating = false;

window.onload = async function() {
    ctx = document.getElementById('graphCanvas').getContext('2d');
    let res = await fetch('/graph');
    let data = await res.json();
    graph = data.graph;
    positions = data.positions;
    populateStartNodes();
    drawGraph();
};

function populateStartNodes() {
    let select = document.getElementById('startNode');
    select.innerHTML = '';
    Object.keys(graph).forEach(node => {
        let opt = document.createElement('option');
        opt.value = node;
        opt.text = node;
        select.appendChild(opt);
    });
}

function drawGraph(highlightedNodes = {}, highlightedEdges = {}) {
    ctx.clearRect(0, 0, 600, 400);
    // Draw edges
    for (let u in graph) {
        for (let v of graph[u]) {
            if (u < v) { // avoid duplicates
                ctx.strokeStyle = highlightedEdges[`${u}-${v}`] || 'gray';
                ctx.lineWidth = highlightedEdges[`${u}-${v}`] ? 4 : 2;
                ctx.beginPath();
                ctx.moveTo(...positions[u]);
                ctx.lineTo(...positions[v]);
                ctx.stroke();
            }
        }
    }
    // Draw nodes
    for (let node in positions) {
        ctx.beginPath();
        ctx.arc(...positions[node], nodeRadius, 0, 2 * Math.PI);
        ctx.fillStyle = highlightedNodes[node] || 'lightblue';
        ctx.fill();
        ctx.strokeStyle = 'black';
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.fillStyle = 'black';
        ctx.font = 'bold 16px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(node, positions[node][0], positions[node][1]);
    }
}

async function runTraversal() {
    if (animating) return;
    animating = true;
    let algo = document.getElementById('algorithm').value;
    let start = document.getElementById('startNode').value;
    if (algo === 'DFS') await visualizeDFS(start);
    else await visualizeBFS(start);
    animating = false;
}

async function visualizeDFS(start) {
    let visited = {};
    let stack = [start];
    let highlightedNodes = {};
    let highlightedEdges = {};
    let order = [];
    while (stack.length) {
        let node = stack.pop();
        if (!visited[node]) {
            order.push(node); // Track order
            highlightedNodes[node] = 'yellow';
            drawGraph(highlightedNodes, highlightedEdges);
            await sleep(700);
            visited[node] = true;
            highlightedNodes[node] = 'deepskyblue';
            drawGraph(highlightedNodes, highlightedEdges);
            await sleep(700);
            for (let neighbor of [...graph[node]].reverse()) {
                if (!visited[neighbor]) {
                    highlightedEdges[`${[node, neighbor].sort().join('-')}`] = 'lightcoral';
                    stack.push(neighbor);
                    drawGraph(highlightedNodes, highlightedEdges);
                    await sleep(400);
                }
            }
        }
    }
    showResult(order, "DFS");
}

async function visualizeBFS(start) {
    let visited = {};
    let queue = [start];
    let highlightedNodes = {};
    let highlightedEdges = {};
    let order = [];
    visited[start] = true;
    highlightedNodes[start] = 'yellow';
    drawGraph(highlightedNodes, highlightedEdges);
    await sleep(700);
    while (queue.length) {
        let node = queue.shift();
        order.push(node); // Track order
        highlightedNodes[node] = 'deepskyblue';
        drawGraph(highlightedNodes, highlightedEdges);
        await sleep(700);
        for (let neighbor of graph[node]) {
            if (!visited[neighbor]) {
                visited[neighbor] = true;
                queue.push(neighbor);
                highlightedNodes[neighbor] = 'yellow';
                highlightedEdges[`${[node, neighbor].sort().join('-')}`] = 'lightcoral';
                drawGraph(highlightedNodes, highlightedEdges);
                await sleep(700);
            }
        }
    }
    showResult(order, "BFS");
}

function showResult(order, algo) {
    document.getElementById('result').innerHTML =
        `<b>${algo} Traversal Order:</b> [ ${order.join(' → ')} ]`;
}

function resetGraph() {
    drawGraph();
    document.getElementById('result').innerHTML = '';
}

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}