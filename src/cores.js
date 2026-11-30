// Cores padrão das barras (usadas quando o consultor não tem cor própria).
// A cor padrão depende da posição do consultor na coluna "ordem" do tipo dele.
export const CP = ['#118F40', '#A2BD30', '#3d7a52', '#7a4fae', '#2f7da6', '#b5394f', '#4f8f6f', '#9a5fae', '#3f6fae', '#5fa68f', '#ae4f7a', '#6f8f3f', '#7f5f3f', '#2f9a6a', '#6fae4f'];
export const CE = ['#DC931A', '#e8a838', '#f0c060', '#c8790a', '#f0d090', '#d0891a', '#e8b048', '#c86e00', '#f0a840'];

export const corValida = (c) => typeof c === 'string' && /^#[0-9a-f]{6}$/i.test(c.trim());

/** Cor padrão para a posição i (0, 1, 2…) dentro do tipo. */
export function corPadrao(tipo, i) {
  const pal = tipo === 'ead' ? CE : CP;
  return pal[i % pal.length];
}
