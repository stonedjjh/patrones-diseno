/**
 * ! Patrón Prototype:

 * Es un patrón de diseño creacional que nos permite copiar objetos existentes sin hacer
 * que el código dependa de sus clases.
 * 
 * * Es útil cuando queremos duplicar el contenido, 
 * * el título y el autor de un documento, por ejemplo o cualquier objeto complejo.
 * 
 * https://refactoring.guru/es/design-patterns/prototype
 */

class Document {
  public title: string;
  private content: string;
  public author: string;

  constructor(title: string, content: string, author: string) {
    this.title = title;
    this.content = content;
    this.author = author;
  }

  // Método para clonar el objeto
  clone(): Document {
    return new Document(this.title, this.content, this.author);
  }

  displayInfo(): void {
    console.log(`
        Title: ${this.title}
        Content: ${this.content}
        Author: ${this.author}`);
  }
}

function main() {
  const document = new Document("Cotización", "500 dólares", "Stone");

  console.log({ document });
  document.displayInfo();

  //el tipo del objecto se pierde
  const document1 = { ...document }; // Clonación superficial (shallow copy)
  document1.title = "Nueva contización";
  console.log({ document1 });
  document.displayInfo(); // Error: document1.displayInfo is not a function

  //clonación profunda usando el método clone
  const document2 = document.clone();
  document2.title = "Nueva contización";
  console.log({ document2 });
  document2.displayInfo();
}
