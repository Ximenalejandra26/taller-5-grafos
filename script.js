// Taller #5 - Grafos
// Implementación en JavaScript sin librerías externas
class Grafo {
  constructor() {
    this.vertices = [];              // Lista de vértices
    this.listaAdyacencia = {};       // Representación como lista de adyacencia
  }

    // Agregar un vértice al grafo
    agregarVertice(vertice) {
    if (!this.vertices.includes(vertice)) {
      this.vertices.push(vertice);
      this.listaAdyacencia[vertice] = [];
    }
  }