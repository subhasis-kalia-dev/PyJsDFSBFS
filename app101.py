from flask import Flask, render_template, jsonify, request

app = Flask(__name__)

# Graph data (same as your Python code)
graph = {
    'A': ['B', 'C', 'D'],
    'B': ['A', 'E'],
    'C': ['A', 'F', 'G'],
    'D': ['A', 'H'],
    'E': ['B'],
    'F': ['C'],
    'G': ['C', 'I'],
    'H': ['D'],
    'I': ['G']
}

node_positions = {
    'A': (300, 50),
    'B': (150, 150),
    'C': (300, 150),
    'D': (450, 150),
    'E': (150, 250),
    'F': (250, 250),
    'G': (350, 250),
    'H': (450, 250),
    'I': (350, 350)
}

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/graph')
def get_graph():
    return jsonify({'graph': graph, 'positions': node_positions})

if __name__ == '__main__':
    app.run()