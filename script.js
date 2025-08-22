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
  
  // Agregar una arista dirigida (u -> v)
   agregarArista(origen, destino) {
    if (this.vertices.includes(origen) && this.vertices.includes(destino)) {
      this.listaAdyacencia[origen].push(destino);
    } else {
      console.log("Error: vértice no existe");
    }
  }

    // Generar matriz de adyacencia
  generarMatrizAdyacencia() {
    let n = this.vertices.length;
    let matriz = Array.from({ length: n }, () => Array(n).fill(0));

    for (let i = 0; i < n; i++) {
      let origen = this.vertices[i];
      for (let destino of this.listaAdyacencia[origen]) {
        let j = this.vertices.indexOf(destino);
        matriz[i][j] = 1;
      }
    }
    return matriz;
  }

 // Imprimir lista de adyacencia
  imprimirLista() {
    console.log("Lista de Adyacencia:");
    for (let vertice of this.vertices) {
      console.log(vertice + " -> " + this.listaAdyacencia[vertice].join(", "));
    }
  }