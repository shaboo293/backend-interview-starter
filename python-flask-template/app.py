from flask import Flask, jsonify
import json

pokemon_data = json.load(open('../data/results.json'))

app = Flask(__name__)

@app.route('/ping')
def ping():
    return jsonify({'message': 'pong'})

@app.route('/pokemon')
def pokemon():
    return jsonify(pokemon_data)

if __name__ == '__main__':
    app.run(debug=True)
