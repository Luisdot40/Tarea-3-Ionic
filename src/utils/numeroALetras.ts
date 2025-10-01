export function numeroALetras(n: number): string {
    if (!Number.isInteger(n) || n < 1 || n > 1000) throw new Error("Fuera de rango (1–1000)");
    if (n === 1000) return "mil";
  
    const unidades = [
      "", "uno", "dos", "tres", "cuatro", "cinco", "seis", "siete", "ocho", "nueve",
      "diez", "once", "doce", "trece", "catorce", "quince", "dieciséis", "diecisiete", "dieciocho", "diecinueve"
    ];
  
    const decenas = [
      "", "", "veinte", "treinta", "cuarenta", "cincuenta",
      "sesenta", "setenta", "ochenta", "noventa"
    ];
  
    const centenas = [
      "", "ciento", "doscientos", "trescientos", "cuatrocientos",
      "quinientos", "seiscientos", "setecientos", "ochocientos", "novecientos"
    ];
  
    // 1–19
    if (n < 20) return unidades[n];
  
    // 20–29
    if (n < 30) return n === 20 ? "veinte" : "veinti" + unidades[n - 20];
  
    // 30–99
    if (n < 100) {
      const d = Math.floor(n / 10);
      const u = n % 10;
      return decenas[d] + (u ? " y " + unidades[u] : "");
    }
  
    // 100 exacto
    if (n === 100) return "cien";
  
    // 101–199
    if (n < 200) return "ciento " + numeroALetras(n - 100);
  
    // 200–999
    if (n < 1000) {
      const c = Math.floor(n / 100);
      const resto = n % 100;
      return centenas[c] + (resto ? " " + numeroALetras(resto) : "");
    }
  
    return "";
  }
  