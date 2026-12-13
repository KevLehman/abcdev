// Keep the compiler and its worker on the build side. An image isolates SVG styles and IDs.
export async function renderD2(source) {
  const { D2 } = await import('@d2lang/d2');
  const d2 = new D2();
  try {
    const svg = await d2.renderSVG(source, {
      pad: 12,
      scale: 1.15,
      themeOverrides: { n7: '#efefea', b1: '#2347ff', b2: '#2347ff', b6: '#ffffff' },
      darkThemeID: 200,
      darkThemeOverrides: { n7: '#121519', b1: '#99afff', b2: '#99afff', b6: '#1b1f25' },
    });
    return 'data:image/svg+xml;base64,' + Buffer.from(svg).toString('base64');
  } finally {
    await d2.dispose();
  }
}
