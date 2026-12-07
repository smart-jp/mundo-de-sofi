// Quita el fondo (como "levantar sujeto" de Fotos) y encuadra el personaje
// para que todas las imágenes queden del mismo tamaño y posición.
//
// Uso:  swift tools/procesar.swift <sofi|cleo|accesorio> entrada.png salida.png
//   sofi      -> lienzo 1000x1500, personaje de pie, pies abajo, altura 94%
//   cleo      -> lienzo 1000x1000, altura 92%, abajo
//   accesorio -> lienzo 1000x1000, centrado, ocupando 88%
import AppKit
import CoreImage
import Vision

let args = CommandLine.arguments
guard args.count == 4 else {
  print("Uso: swift tools/procesar.swift <sofi|cleo|accesorio> entrada salida.png"); exit(1)
}
let kind = args[1], inURL = URL(fileURLWithPath: args[2]), outURL = URL(fileURLWithPath: args[3])

guard let input = CIImage(contentsOf: inURL, options: [.applyOrientationProperty: true]) else {
  print("No pude abrir \(args[2])"); exit(1)
}

// 1) Recortar el sujeto
let handler = VNImageRequestHandler(ciImage: input)
let req = VNGenerateForegroundInstanceMaskRequest()
try handler.perform([req])
guard let obs = req.results?.first else { print("No encontré sujeto en \(args[2])"); exit(1) }
let buf = try obs.generateMaskedImage(ofInstances: obs.allInstances, from: handler, croppedToInstancesExtent: true)
let subject = CIImage(cvPixelBuffer: buf)

// 2) Encuadrar
let (W, H, fill): (CGFloat, CGFloat, CGFloat) = {
  switch kind {
  case "sofi": return (1000, 1500, 0.94)
  case "cleo": return (1000, 1000, 0.92)
  default: return (1000, 1000, 0.88)
  }
}()
let e = subject.extent
var scale = (H * fill) / e.height
if e.width * scale > W * 0.98 { scale = (W * 0.98) / e.width }
let w = e.width * scale, h = e.height * scale
let x = (W - w) / 2
let y: CGFloat = kind == "accesorio" ? (H - h) / 2 : H * 0.02  // CoreImage: y=0 es abajo
let placed = subject
  .transformed(by: CGAffineTransform(translationX: -e.minX, y: -e.minY))
  .transformed(by: CGAffineTransform(scaleX: scale, y: scale))
  .transformed(by: CGAffineTransform(translationX: x, y: y))
  .cropped(to: CGRect(x: 0, y: 0, width: W, height: H))

let ctx = CIContext()
let cs = CGColorSpace(name: CGColorSpace.sRGB)!
try ctx.writePNGRepresentation(of: placed.composited(over: CIImage(color: .clear).cropped(to: CGRect(x: 0, y: 0, width: W, height: H))),
                               to: outURL, format: .RGBA8, colorSpace: cs)
print("✓ \(outURL.lastPathComponent)")
