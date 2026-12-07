# Calculadora de jardinera de madera

Aplicación estática en HTML, CSS y JavaScript para el proyecto académico de la jardinera rectangular.

## Requisitos

- Node.js instalado (sin paquetes adicionales).

## Iniciar

Abre una terminal en esta carpeta y ejecuta:

```bash
npm start
```

Después visita http://localhost:3000. También puedes abrir `index.html` directamente en un navegador, aunque el servidor local es la forma recomendada.

## Apartados

1. **Modelo geométrico:** largo, ancho, alto, orificios y diámetro; presenta áreas bruta, descontada y neta en cm² y m². Las dimensiones deben ser números mayores que cero.
2. **Costos:** valores académicos del documento y cálculo del costo para la cantidad de unidades seleccionada.
3. **Propuesta:** compara desperdicio del 10 % frente al 5 % y estima el ahorro indicado en el planteamiento.
4. **Imprimir informe:** crea una vista para imprimir o guardar como PDF desde el diálogo del navegador.

Los importes del planteamiento se conservan como valores supuestos: diseño/plantilla $50.000 COP por lote y costo variable de $37.000 COP por unidad. La propuesta usa $36.000 COP variables por unidad.
