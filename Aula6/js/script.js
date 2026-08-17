function somarNotas(a, b, c, d) {
  let somatoria = a + b + c + d;
  return somatoria;
}

function media(a, b, c, d, e) {
  let resultado = somarNotas(a, b, c, d);
  let media = resultado / e;
  return media;
}

console.log(media(10, 10, 10, 10, 8));