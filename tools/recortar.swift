// Recorta una imagen dejando solo la parte de arriba (fracción 0-1).
// Uso: swift tools/recortar.swift entrada salida.png 0.62 [abajo]
// Con "abajo" deja la parte de abajo en vez de la de arriba.
import AppKit
import CoreImage
let a = CommandLine.arguments
let im = CIImage(contentsOf: URL(fileURLWithPath: a[1]))!
let f = CGFloat(Double(a[3])!)
let e = im.extent
let keep = e.height * f
let bottom = a.count > 4 && a[4] == "abajo"
let out = im.cropped(to: CGRect(x: e.minX, y: bottom ? e.minY : e.maxY - keep, width: e.width, height: keep))
try! CIContext().writePNGRepresentation(of: out, to: URL(fileURLWithPath: a[2]), format: .RGBA8, colorSpace: CGColorSpace(name: CGColorSpace.sRGB)!)
